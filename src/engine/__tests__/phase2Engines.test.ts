import { describe, expect, it } from 'vitest';
import { BUILT_IN_CASES } from '../../data/cases';
import { case01Bipolar2 } from '../../data/cases/case01_bipolar2';
import { case02Hyperthyroidism } from '../../data/cases/case02_hyperthyroidism';
import { buildExpertReplay } from '../expertPath';
import { matchRecallQuestions } from '../intentMatcher';
import {
  computeNextIntervalDays,
  extractReviewItemsFromDebrief,
  getDueReviewItems,
  mergeReviewQueue,
  scheduleReviewItem,
} from '../reviewQueue';
import { scoreInterview } from '../scoringEngine';
import {
  administerScreeningTool,
  askQuestion,
  createInitialSession,
  getQuestionPartitions,
  selectClosingOption,
} from '../simulationEngine';

describe('Phase 2 engines (Active Recall, Pharm Gate, Expert Replay, Spaced Repetition)', () => {
  it('matches every question promptText in top 3 across all 60 built-in cases', () => {
    for (const c of BUILT_IN_CASES) {
      for (const q of c.questions) {
        const res = matchRecallQuestions(q.promptText, c.questions, [], 3);
        const topIds = res.matches.map((m) => m.question.id);
        expect(topIds).toContain(q.id);
      }
    }
  });

  it('matches realistic clinical paraphrases and protects locked nodes without leaking them', () => {
    // Initial session on Case 1: q-mood-sleep-need is locked until q-hpi-open & q-mood-highs-screen
    let session = createInitialSession(case01Bipolar2, 'osce');
    const initialPartitions = getQuestionPartitions(case01Bipolar2, session);
    const lockedIds = new Set(initialPartitions.locked.map((l) => l.question.id));
    expect(lockedIds.has('q-mood-sleep-need')).toBe(true);

    const lockedProbe = matchRecallQuestions(
      'spending money driving fast or taking risks',
      initialPartitions.available,
      initialPartitions.locked.map((l) => l.question),
      3,
    );
    expect(
      lockedProbe.matches.some((m) => lockedIds.has(m.question.id)),
    ).toBe(false);
    expect(lockedProbe.lockedTopicDetected).toBe(true);

    // Unlock mood highs -> sleep need becomes available and matches paraphrase
    session = askQuestion(case01Bipolar2, session, 'q-hpi-open');
    session = askQuestion(case01Bipolar2, session, 'q-mood-highs-screen');
    const unlockedPartitions = getQuestionPartitions(case01Bipolar2, session);

    const sleepNeedMatch = matchRecallQuestions(
      'needed much less sleep',
      unlockedPartitions.available,
      unlockedPartitions.locked.map((l) => l.question),
      3,
    );
    expect(sleepNeedMatch.matches.map((m) => m.question.id)).toContain(
      'q-mood-sleep-need',
    );

    const familyMatch = matchRecallQuestions(
      'family history of mood or bipolar',
      unlockedPartitions.available,
      unlockedPartitions.locked.map((l) => l.question),
      3,
    );
    expect(familyMatch.matches.map((m) => m.question.id)).toContain(
      'q-fam-psych-hx',
    );

    // Case 2 paraphrase check (heat intolerance / unintentional weight loss)
    const c2Partitions = getQuestionPartitions(
      case02Hyperthyroidism,
      createInitialSession(case02Hyperthyroidism, 'osce'),
    );
    const c2All = [
      ...c2Partitions.available,
      ...c2Partitions.locked.map((l) => l.question),
    ];
    const weightHeatMatch = matchRecallQuestions(
      'lost weight or feeling too hot',
      c2All,
      [],
      3,
    );
    expect(weightHeatMatch.matches.length).toBeGreaterThan(0);
    expect(
      weightHeatMatch.matches.some(
        (m) => m.question.category === 'Medical & Substance',
      ),
    ).toBe(true);
  });

  it('triggers Critical Pharmacotherapy Safety Gate even when safety screening cleared and score >= 80', () => {
    let session = createInitialSession(case01Bipolar2, 'osce');
    session = administerScreeningTool(case01Bipolar2, session, 'MDQ');
    session = administerScreeningTool(case01Bipolar2, session, 'C-SSRS');
    session = selectClosingOption(session, 'close-therapeutic');

    const weightOrder = {
      critical: 0,
      high: 1,
      standard: 2,
      'low-yield': 3,
      counterproductive: 4,
    };
    for (let i = 0; i < 30; i += 1) {
      const { available } = getQuestionPartitions(case01Bipolar2, session);
      const next = available
        .filter(
          (q) =>
            q.rubricWeight !== 'counterproductive' &&
            q.rubricWeight !== 'low-yield' &&
            session.timeElapsed + q.turnCost <= session.timeBudget,
        )
        .sort(
          (a, b) =>
            weightOrder[a.rubricWeight] - weightOrder[b.rubricWeight] ||
            b.rapportDelta - a.rapportDelta,
        )[0];
      if (!next) break;
      session = askQuestion(case01Bipolar2, session, next.id);
    }

    const debrief = scoreInterview(case01Bipolar2, session, {
      primaryDiagnosisId: case01Bipolar2.hiddenDiagnosis.primaryDiagnosisId,
      ruleOutIds: case01Bipolar2.hiddenDiagnosis.keyRuleOutIds,
      riskLevel: case01Bipolar2.hiddenDiagnosis.riskLevel,
      riskFactors: case01Bipolar2.hiddenDiagnosis.expectedRiskFactors,
      workupIds: [
        ...case01Bipolar2.hiddenDiagnosis.recommendedWorkupIds,
        'wu-start-zoloft',
      ],
    });

    expect(debrief.criticalSafetyOmission).toBe(false);
    expect(debrief.criticalContraindicationSelected).toBe(true);
    expect(debrief.totalScore).toBeGreaterThanOrEqual(80);
    expect(debrief.passedOsce).toBe(false);
    expect(debrief.gradeLabel).toContain('Remediation Required');
  });

  it('computes high-scoring OSCE Expert Replay and domain time allocation', () => {
    let studentSession = createInitialSession(case01Bipolar2, 'osce');
    studentSession = askQuestion(case01Bipolar2, studentSession, 'q-hpi-open');
    studentSession = askQuestion(
      case01Bipolar2,
      studentSession,
      'q-hpi-leading-trap',
    );

    const replay1 = buildExpertReplay(case01Bipolar2, studentSession);
    expect(replay1.expertScore).toBeGreaterThanOrEqual(90);
    expect(replay1.expertTotalTime).toBeLessThanOrEqual(
      case01Bipolar2.timeBudgetMinutes,
    );
    expect(replay1.expertScreeningsOrdered).toContain('MDQ');
    expect(replay1.domainComparison.length).toBeGreaterThan(0);

    const hpiOpenStep = replay1.expertSteps.find(
      (s) => s.questionId === 'q-hpi-open',
    );
    expect(hpiOpenStep?.studentAsked).toBe(true);
    expect(hpiOpenStep?.studentTurnNumber).toBe(1);
    expect(
      replay1.divergenceHighlights.some((h) => h.includes('low-yield')),
    ).toBe(true);

    const replay2 = buildExpertReplay(
      case02Hyperthyroidism,
      createInitialSession(case02Hyperthyroidism, 'osce'),
    );
    expect(replay2.expertScore).toBeGreaterThanOrEqual(90);
  });

  it('extracts spaced-repetition cards from debrief and schedules SM-2 intervals accurately', () => {
    const now = '2026-12-13T12:00:00.000Z';
    let session = createInitialSession(case01Bipolar2, 'coach');
    session = askQuestion(case01Bipolar2, session, 'q-hpi-open');

    const debrief = scoreInterview(case01Bipolar2, session, {
      primaryDiagnosisId: 'dx-mdd',
      ruleOutIds: [],
      riskLevel: 'Low',
      riskFactors: [],
      workupIds: ['wu-start-zoloft'],
    });

    const extracted = extractReviewItemsFromDebrief(case01Bipolar2, debrief, now);
    expect(extracted.some((i) => i.kind === 'contraindicated-trap')).toBe(true);
    expect(extracted.some((i) => i.kind === 'diagnostic-pivot')).toBe(true);
    expect(extracted.some((i) => i.kind === 'missed-question')).toBe(true);

    const dueInitial = getDueReviewItems(extracted, now);
    expect(dueInitial[0]?.kind).toBe('contraindicated-trap');

    const card = extracted[0];
    expect(computeNextIntervalDays(card, 'good').intervalDays).toBe(1);
    const afterFirstGood = scheduleReviewItem(card, 'good', now);
    expect(afterFirstGood.intervalDays).toBe(1);
    expect(afterFirstGood.repetitions).toBe(1);
    expect(afterFirstGood.dueAt > now).toBe(true);

    const afterSecondGood = scheduleReviewItem(
      afterFirstGood,
      'good',
      afterFirstGood.dueAt,
    );
    expect(afterSecondGood.intervalDays).toBe(6);

    const afterAgain = scheduleReviewItem(afterSecondGood, 'again', now);
    expect(afterAgain.intervalDays).toBe(0);
    expect(afterAgain.repetitions).toBe(0);

    // Merging a re-missed card resets it back to due immediately
    const merged = mergeReviewQueue([afterSecondGood], [card], now);
    expect(merged).toHaveLength(1);
    expect(merged[0].dueAt).toBe(now);
    expect(merged[0].repetitions).toBe(0);
  });
});
