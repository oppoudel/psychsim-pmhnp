import { describe, expect, it } from 'vitest';
import { BUILT_IN_CASES } from '../../data/cases';
import { case01Bipolar2 } from '../../data/cases/case01_bipolar2';
import { BUILT_IN_CASE_MANIFEST } from '../../data/cases/manifest';
import {
  buildHashRoute,
  parseHashRoute,
  resolveCaseIdFromToken,
} from '../../hooks/useHashRouter';
import { CaseCompletionRecord, ClinicalCase } from '../../types/clinical';
import { getClosingPromptForCase } from '../closingCommunication';
import {
  deterministicShuffle,
  getBlindCaseSlug,
  pickMysteryCase,
} from '../deterministicOrder';
import {
  createInitialSession,
  selectClosingOption,
} from '../simulationEngine';

describe('deterministicOrder and OSCE exam integrity', () => {
  it('deterministicShuffle is deterministic per seed, preserves elements, and does not mutate input', () => {
    const input = ['a', 'b', 'c', 'd', 'e'] as const;
    const snapshot = [...input];

    const first = deterministicShuffle(input, 'case-01:attempt-1:dx');
    const second = deterministicShuffle(input, 'case-01:attempt-1:dx');
    const otherAttempt = deterministicShuffle(input, 'case-01:attempt-2:dx');

    expect(input).toEqual(snapshot);
    expect(first).toEqual(second);
    expect([...first].sort()).toEqual([...input].sort());
    expect(otherAttempt).not.toEqual(first);
  });

  it('eliminates index-0 primary diagnosis bias across all 60 built-in cases', () => {
    let atIndexZero = 0;
    for (const c of BUILT_IN_CASES) {
      const shuffled = deterministicShuffle(
        c.possibleDiagnoses,
        `${c.id}:attempt-1:dx`,
      );
      if (shuffled[0]?.id === c.hiddenDiagnosis.primaryDiagnosisId) {
        atIndexZero += 1;
      }
    }
    expect(atIndexZero).toBeLessThan(BUILT_IN_CASES.length / 2);
    expect(atIndexZero).toBeGreaterThan(0);
  });

  it('pickMysteryCase prefers uncompleted cases in active difficulty filter and avoids excludeCaseId', () => {
    const complexCases = BUILT_IN_CASE_MANIFEST.filter(
      (c) => c.difficulty === 'Complex',
    );
    const completed: Record<string, CaseCompletionRecord> = {};
    for (const c of complexCases.slice(0, complexCases.length - 1)) {
      completed[c.id] = {
        caseId: c.id,
        bestScore: 90,
        attempts: 1,
        lastCompletedAt: '2026-01-01T00:00:00.000Z',
        lastMode: 'osce',
        passedSafety: true,
        passedOsce: true,
      };
    }
    const onlyRemainingComplex = complexCases[complexCases.length - 1];

    const picked = pickMysteryCase(BUILT_IN_CASE_MANIFEST, completed, {
      difficultyFilter: 'Complex',
      salt: 'test-salt-1',
    });
    expect(picked?.id).toBe(onlyRemainingComplex.id);

    // When all Complex cases are completed, falls back to uncompleted cases from other difficulties
    completed[onlyRemainingComplex.id] = {
      caseId: onlyRemainingComplex.id,
      bestScore: 92,
      attempts: 1,
      lastCompletedAt: '2026-01-01T00:00:00.000Z',
      lastMode: 'osce',
      passedSafety: true,
      passedOsce: true,
    };
    const fallbackUncompleted = pickMysteryCase(
      BUILT_IN_CASE_MANIFEST,
      completed,
      {
        difficultyFilter: 'Complex',
        salt: 'test-salt-2',
      },
    );
    expect(fallbackUncompleted).not.toBeNull();
    expect(completed[fallbackUncompleted!.id]).toBeUndefined();

    // Respects excludeCaseId when alternatives exist
    const pickedExcluding = pickMysteryCase(
      BUILT_IN_CASE_MANIFEST,
      {},
      {
        difficultyFilter: 'Foundational',
        excludeCaseId: BUILT_IN_CASE_MANIFEST[0].id,
        salt: '0',
      },
    );
    expect(pickedExcluding?.id).not.toBe(BUILT_IN_CASE_MANIFEST[0].id);
    expect(pickMysteryCase([], {}, { difficultyFilter: 'All', salt: 'x' })).toBeNull();
  });

  it('locks selectClosingOption once committed', () => {
    const s0 = createInitialSession(case01Bipolar2, 'osce', 'seed-1');
    expect(s0.sessionSeed).toBe('seed-1');

    const s1 = selectClosingOption(s0, 'close-therapeutic');
    expect(s1.selectedClosingOptionId).toBe('close-therapeutic');

    const s2 = selectClosingOption(s1, 'close-dismissive');
    expect(s2.selectedClosingOptionId).toBe('close-therapeutic');
  });

  it('does not leak hidden primary diagnosis in fallback closing prompts', () => {
    const caseWithoutBespokeClosing: ClinicalCase = {
      ...case01Bipolar2,
      closingPrompt: undefined,
    };
    const hiddenName = case01Bipolar2.possibleDiagnoses.find(
      (d) => d.id === case01Bipolar2.hiddenDiagnosis.primaryDiagnosisId,
    )!.name;

    const promptWrongDx = getClosingPromptForCase(
      caseWithoutBespokeClosing,
      'dx-mdd',
    );
    expect(promptWrongDx.patientPushback).not.toContain(hiddenName);
    expect(
      promptWrongDx.options.every((o) => !o.text.includes(hiddenName)),
    ).toBe(true);

    const promptNoDx = getClosingPromptForCase(caseWithoutBespokeClosing);
    expect(promptNoDx.patientPushback).not.toContain(hiddenName);
    expect(promptNoDx.options.every((o) => !o.text.includes(hiddenName))).toBe(
      true,
    );
  });

  it('parses and builds opaque blind hash routes with zero collisions across all 60 cases', () => {
    expect(parseHashRoute('')).toEqual({ view: 'library' });
    expect(parseHashRoute('#/library')).toEqual({ view: 'library' });
    expect(parseHashRoute('#/unknown/path')).toEqual({ view: 'library' });

    const case1Slug = getBlindCaseSlug('case-01-bipolar2');
    expect(case1Slug).toMatch(/^[0-9a-f]{8}$/);
    expect(case1Slug).not.toContain('bipolar');

    expect(parseHashRoute(`#/case/${case1Slug}`)).toEqual({
      view: 'case',
      caseToken: case1Slug,
      phase: undefined,
      mode: undefined,
    });
    expect(
      parseHashRoute(`#/case/${getBlindCaseSlug('case-02-hyperthyroidism')}?mode=osce`),
    ).toEqual({
      view: 'case',
      caseToken: getBlindCaseSlug('case-02-hyperthyroidism'),
      phase: undefined,
      mode: 'osce',
    });
    expect(parseHashRoute(`#/case/${case1Slug}/formulation?mode=coach`)).toEqual({
      view: 'case',
      caseToken: case1Slug,
      phase: 'formulation',
      mode: 'coach',
    });

    const session = createInitialSession(case01Bipolar2, 'osce');
    expect(buildHashRoute('library', session)).toBe('#/library');
    expect(buildHashRoute('workspace', null)).toBe('#/library');
    expect(buildHashRoute('workspace', session)).toBe(
      `#/case/${case1Slug}/interview`,
    );

    const allIds = BUILT_IN_CASES.map((c) => c.id);
    const seenSlugs = new Set<string>();
    for (const c of BUILT_IN_CASES) {
      const url = buildHashRoute('workspace', createInitialSession(c, 'osce'));
      expect(url).toMatch(/^#\/case\/[0-9a-f]{8}\/interview$/);
      expect(url).not.toContain(c.id);

      const parsed = parseHashRoute(url);
      expect(parsed.view).toBe('case');
      if (parsed.view === 'case') {
        seenSlugs.add(parsed.caseToken);
        expect(resolveCaseIdFromToken(parsed.caseToken, allIds)).toBe(c.id);
      }
      // Legacy URL tokens still resolve gracefully
      expect(resolveCaseIdFromToken(c.id, allIds)).toBe(c.id);
    }
    expect(seenSlugs.size).toBe(60);
  });
});
