// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  if (
    typeof window !== 'undefined' &&
    (!window.localStorage || typeof window.localStorage.getItem !== 'function')
  ) {
    const store = new Map<string, string>();
    const memoryStorage: Storage = {
      get length() {
        return store.size;
      },
      clear: () => store.clear(),
      getItem: (key: string) => store.get(key) ?? null,
      key: (index: number) => Array.from(store.keys())[index] ?? null,
      removeItem: (key: string) => {
        store.delete(key);
      },
      setItem: (key: string, value: string) => {
        store.set(key, String(value));
      },
    };
    Object.defineProperty(window, 'localStorage', {
      value: memoryStorage,
      configurable: true,
    });
    Object.defineProperty(globalThis, 'localStorage', {
      value: memoryStorage,
      configurable: true,
    });
  }
});

import { case01Bipolar2 } from '../../data/cases/case01_bipolar2';
import { extractReviewItemsFromDebrief } from '../../engine/reviewQueue';
import { scoreInterview } from '../../engine/scoringEngine';
import {
  askQuestion,
  createInitialSession,
  selectClosingOption,
} from '../../engine/simulationEngine';
import { resolveTheme } from '../../hooks/useTheme';
import { usePsychSimStore } from '../../store/usePsychSimStore';
import { ClosingCommunicationScreen } from '../ClosingCommunicationScreen';
import { DebriefScreen } from '../DebriefScreen';
import { LayoutShell } from '../LayoutShell';
import { ReviewDrillModal } from '../ReviewDrillModal';
import { QuestionAndScratchpadPane } from '../interview/QuestionAndScratchpadPane';
import { TranscriptPane } from '../interview/TranscriptPane';

beforeEach(() => {
  if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = () => {};
  }
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe('PsychSim UI Component & Store Integration Flows', () => {
  it('enforces OSCE blindness in QuestionAndScratchpadPane & TranscriptPane vs Coach mode', () => {
    const osceBase = createInitialSession(
      case01Bipolar2,
      'osce',
      'case-01-bipolar2:attempt-1',
    );
    const osceSession = askQuestion(case01Bipolar2, osceBase, 'q-hpi-open');

    const { rerender } = render(
      <div>
        <TranscriptPane
          clinicalCase={case01Bipolar2}
          session={osceSession}
          onConcludeInterview={() => {}}
        />
        <QuestionAndScratchpadPane
          clinicalCase={case01Bipolar2}
          session={osceSession}
          recallMode={false}
          onToggleRecallMode={() => {}}
          onAskQuestion={() => {}}
          onSetDifferentialTag={() => {}}
          onToggleCriterion={() => {}}
        />
      </div>,
    );

    // OSCE mode hides domain dropdown and per-card category labels
    expect(
      screen.queryByLabelText('Filter questions by clinical domain'),
    ).toBeNull();
    expect(
      screen.queryByText(/Unlocked 2 follow-up questions \(/),
    ).toBeNull();
    expect(screen.getByText(/Unlocked 2 follow-up questions/)).toBeTruthy();
    expect(screen.queryByText(/Mood & Mania/)).toBeNull();

    // Scratchpad hides DIGFAST/SIGECAPS criteria headings and shuffles Bipolar II away from index 0
    fireEvent.click(screen.getByText('Differential scratchpad'));
    expect(
      screen.getByText(/Diagnostic criteria checklists are hidden in OSCE exam mode/),
    ).toBeTruthy();
    expect(screen.queryByText(/DIGFAST/)).toBeNull();

    const groups = screen.getAllByRole('group');
    expect(groups[0]?.getAttribute('aria-label')).not.toContain(
      'Bipolar II Disorder',
    );

    // Coach mode restores domain filter and criteria checklist
    const coachSession = createInitialSession(
      case01Bipolar2,
      'coach',
      'case-01-bipolar2:attempt-1',
    );
    rerender(
      <QuestionAndScratchpadPane
        clinicalCase={case01Bipolar2}
        session={coachSession}
        recallMode={false}
        onToggleRecallMode={() => {}}
        onAskQuestion={() => {}}
        onSetDifferentialTag={() => {}}
        onToggleCriterion={() => {}}
      />,
    );

    fireEvent.click(screen.getByText(/Follow-up questions/));
    expect(
      screen.getByLabelText('Filter questions by clinical domain'),
    ).toBeTruthy();

    fireEvent.click(screen.getByText('Differential scratchpad'));
    expect(screen.getByText(/DIGFAST/)).toBeTruthy();
  });

  it('supports Type-to-Ask Active Recall mode with Enter submission and locked-topic protection', () => {
    const osceSession = createInitialSession(case01Bipolar2, 'osce');
    const onAskQuestion = vi.fn();
    const onToggleRecallMode = vi.fn();

    const { rerender } = render(
      <QuestionAndScratchpadPane
        clinicalCase={case01Bipolar2}
        session={osceSession}
        recallMode={false}
        onToggleRecallMode={onToggleRecallMode}
        onAskQuestion={onAskQuestion}
        onSetDifferentialTag={() => {}}
        onToggleCriterion={() => {}}
      />,
    );

    fireEvent.click(screen.getByText('Active recall'));
    expect(onToggleRecallMode).toHaveBeenCalledWith(true);

    rerender(
      <QuestionAndScratchpadPane
        clinicalCase={case01Bipolar2}
        session={osceSession}
        recallMode={true}
        onToggleRecallMode={onToggleRecallMode}
        onAskQuestion={onAskQuestion}
        onSetDifferentialTag={() => {}}
        onToggleCriterion={() => {}}
      />,
    );

    expect(
      screen.getByText('Active recall mode hides the prompt list.'),
    ).toBeTruthy();

    const input = screen.getByPlaceholderText(/Type a clinical question/i);
    fireEvent.change(input, { target: { value: 'sleep' } });
    expect(
      screen.getByText(/Closest available prompts/),
    ).toBeTruthy();

    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onAskQuestion).toHaveBeenCalledTimes(1);
    expect(onAskQuestion).toHaveBeenCalledWith('q-hpi-sleep');
    expect((input as HTMLInputElement).value).toBe('');

    // Probing a locked-only topic never leaks locked questions
    fireEvent.change(input, {
      target: { value: 'spending money driving fast or taking risks' },
    });
    expect(
      screen.getByText(/That follow-up topic is currently locked/i),
    ).toBeTruthy();
    expect(screen.queryByText(/\$3,200/)).toBeNull();
  });

  it('enforces two-step lock-on-submit in ClosingCommunicationScreen without peeking', () => {
    const session = {
      ...createInitialSession(case01Bipolar2, 'osce', 'seed-close-1'),
      phase: 'closing' as const,
      formulation: {
        primaryDiagnosisId: 'dx-mdd',
        ruleOutIds: ['dx-gad'],
        riskLevel: 'Moderate' as const,
        riskFactors: ['ideation' as const],
        workupIds: ['wu-tsh-cbc-cmp'],
      },
    };
    const onSelectOption = vi.fn();
    const onCompleteDebrief = vi.fn();

    const { rerender } = render(
      <ClosingCommunicationScreen
        clinicalCase={case01Bipolar2}
        session={session}
        onSelectOption={onSelectOption}
        onCompleteDebrief={onCompleteDebrief}
      />,
    );

    const deliverBtn = screen.getByRole('button', {
      name: /Deliver closing response/i,
    });
    expect((deliverBtn as HTMLButtonElement).disabled).toBe(true);

    // Selecting an option drafts it without revealing Patient reaction or locking
    const firstOptionBtn = screen.getAllByRole('button')[0];
    fireEvent.click(firstOptionBtn);
    expect(screen.queryByText('Patient reaction')).toBeNull();
    expect(onSelectOption).not.toHaveBeenCalled();
    expect((deliverBtn as HTMLButtonElement).disabled).toBe(false);

    fireEvent.click(deliverBtn);
    expect(onSelectOption).toHaveBeenCalledTimes(1);
    const chosenId = onSelectOption.mock.calls[0][0] as string;

    // Once committed in session, patient reaction reveals and options lock
    rerender(
      <ClosingCommunicationScreen
        clinicalCase={case01Bipolar2}
        session={selectClosingOption(session, chosenId)}
        onSelectOption={onSelectOption}
        onCompleteDebrief={onCompleteDebrief}
      />,
    );

    expect(screen.getByText('Patient reaction')).toBeTruthy();
    expect(screen.getByText('Response locked in')).toBeTruthy();
    const proceedBtn = screen.getByRole('button', {
      name: /Proceed to OSCE debrief/i,
    });
    fireEvent.click(proceedBtn);
    expect(onCompleteDebrief).toHaveBeenCalledTimes(1);
  });

  it('displays Pharmacotherapy Safety Gate banner and Expert Replay tab in DebriefScreen', () => {
    let session = createInitialSession(case01Bipolar2, 'osce');
    session = askQuestion(case01Bipolar2, session, 'q-hpi-open');
    session = selectClosingOption(session, 'close-therapeutic');
    const formulation = {
      primaryDiagnosisId: 'dx-bipolar2',
      ruleOutIds: ['dx-mdd'],
      riskLevel: 'Moderate' as const,
      riskFactors: ['ideation' as const],
      workupIds: ['wu-start-zoloft'],
    };
    const debrief = scoreInterview(case01Bipolar2, session, formulation);

    render(
      <DebriefScreen
        clinicalCase={case01Bipolar2}
        session={{ ...session, phase: 'debrief', formulation, debrief }}
        debrief={debrief}
        onRetryCase={() => {}}
        onReturnToLibrary={() => {}}
      />,
    );

    expect(
      screen.getByText(/Critical pharmacotherapy and management alert/i),
    ).toBeTruthy();
    expect(screen.getByText(/OSCE threshold not met/)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Expert replay/i }));
    expect(screen.getByText('Time and turns by clinical domain')).toBeTruthy();
    expect(
      screen.getByText('Step-by-step reference interview sequence'),
    ).toBeTruthy();
  });

  it('walks through ReviewDrillModal reveal and SM-2 rating flow', () => {
    const now = '2026-12-13T12:00:00.000Z';
    const session = createInitialSession(case01Bipolar2, 'coach');
    const debrief = scoreInterview(case01Bipolar2, session, {
      primaryDiagnosisId: 'dx-mdd',
      ruleOutIds: [],
      riskLevel: 'Low',
      riskFactors: [],
      workupIds: ['wu-start-zoloft'],
    });
    const cards = extractReviewItemsFromDebrief(
      case01Bipolar2,
      debrief,
      now,
    ).slice(0, 1);

    const onRateItem = vi.fn();
    render(
      <ReviewDrillModal
        mode="due"
        reviewQueue={cards}
        onRateItem={onRateItem}
        onDismissItem={() => {}}
        onClose={() => {}}
      />,
    );

    expect(screen.queryByText(cards[0].answerTitle)).toBeNull();
    fireEvent.click(
      screen.getByRole('button', { name: /Reveal clinical answer/i }),
    );
    expect(screen.getByText(cards[0].answerTitle)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Good/i }));
    expect(onRateItem).toHaveBeenCalledWith(cards[0].id, 'good');
    expect(screen.getByText('All cards in this drill reviewed')).toBeTruthy();
  });

  it('completes a full store encounter and persists attempts and reviewQueue to localStorage', async () => {
    usePsychSimStore.setState({
      completedCases: {},
      attemptHistory: [],
      customCases: [case01Bipolar2],
      preferredMode: 'osce',
      recallMode: false,
      reviewQueue: [],
      activeView: 'library',
      activeSession: null,
      loadedBuiltInCases: { [case01Bipolar2.id]: case01Bipolar2 },
      isLoadingCase: false,
    });

    await usePsychSimStore
      .getState()
      .startCase(case01Bipolar2.id, 'osce');

    let store = usePsychSimStore.getState();
    expect(store.activeView).toBe('workspace');
    expect(store.activeSession?.phase).toBe('interview');

    store.askQuestion('q-hpi-open');
    store.administerScreening('MDQ');
    store.goToFormulation();
    expect(usePsychSimStore.getState().activeSession?.phase).toBe('formulation');

    store.submitFormulation({
      primaryDiagnosisId: 'dx-mdd',
      ruleOutIds: [],
      riskLevel: 'Low',
      riskFactors: [],
      workupIds: ['wu-start-zoloft'],
    });
    expect(usePsychSimStore.getState().activeSession?.phase).toBe('closing');

    store.selectClosingResponse('close-therapeutic');
    store.completeClosingAndScore();

    store = usePsychSimStore.getState();
    expect(store.activeSession?.phase).toBe('debrief');
    expect(store.completedCases[case01Bipolar2.id]?.attempts).toBe(1);
    expect(store.completedCases[case01Bipolar2.id]?.passedPharmacotherapy).toBe(
      false,
    );
    expect(store.attemptHistory).toHaveLength(1);
    expect(store.reviewQueue.length).toBeGreaterThan(0);

    const cardId = store.reviewQueue[0].id;
    store.rateReviewItem(cardId, 'good');
    expect(
      usePsychSimStore.getState().reviewQueue.find((c) => c.id === cardId)
        ?.repetitions,
    ).toBe(1);

    const persisted = window.localStorage.getItem('psychsim-storage-v2');
    expect(persisted).toBeTruthy();
    expect(persisted).toContain(case01Bipolar2.id);
  });

  it('resolves system/manual themes and handles LayoutShell theme toggle', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
    expect(resolveTheme('light', true)).toBe('light');

    const onToggleTheme = vi.fn();
    render(
      <LayoutShell theme="light" onToggleTheme={onToggleTheme}>
        <div>Child content</div>
      </LayoutShell>,
    );

    const toggleBtn = screen.getByRole('button', {
      name: 'Switch to dark mode',
    });
    fireEvent.click(toggleBtn);
    expect(onToggleTheme).toHaveBeenCalledTimes(1);
  });
});
