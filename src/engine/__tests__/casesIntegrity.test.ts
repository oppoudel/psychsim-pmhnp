import { describe, expect, it } from 'vitest';
import { BUILT_IN_CASES } from '../../data/cases';
import { BUILT_IN_CASE_MANIFEST } from '../../data/cases/manifest';
import { validateClinicalCase } from '../caseValidator';
import { getClosingPromptForCase } from '../closingCommunication';
import { scoreInterview } from '../scoringEngine';
import {
  getScreeningAvailability,
  SCREENING_TOOL_CATALOG,
} from '../screeningCatalog';
import {
  administerScreeningTool,
  askQuestion,
  createInitialSession,
  getQuestionPartitions,
  selectClosingOption,
} from '../simulationEngine';

describe('BUILT_IN_CASES integrity, manifest parity & OSCE winnability (60 DSM-5-TR cases)', () => {
  it('contains all 60 unique clinical cases balanced across Foundational, Intermediate, and Complex', () => {
    expect(BUILT_IN_CASES).toHaveLength(60);
    expect(BUILT_IN_CASE_MANIFEST).toHaveLength(60);

    const ids = new Set(BUILT_IN_CASES.map((c) => c.id));
    expect(ids.size).toBe(60);

    const manifestIds = BUILT_IN_CASE_MANIFEST.map((m) => m.id);
    expect(manifestIds).toEqual(BUILT_IN_CASES.map((c) => c.id));

    const foundational = BUILT_IN_CASES.filter(
      (c) => c.difficulty === 'Foundational',
    );
    const intermediate = BUILT_IN_CASES.filter(
      (c) => c.difficulty === 'Intermediate',
    );
    const complex = BUILT_IN_CASES.filter((c) => c.difficulty === 'Complex');

    expect(foundational).toHaveLength(20);
    expect(intermediate).toHaveLength(20);
    expect(complex).toHaveLength(20);
  });

  it.each(BUILT_IN_CASES.map((c) => [c.id, c]))(
    'validates case "%s" schema, reachability, screeningTools, and >= 90/100 OSCE winnability',
    (_id, clinicalCase) => {
      const result = validateClinicalCase(clinicalCase);
      expect(result.errors).toEqual([]);
      expect(result.valid).toBe(true);
      expect(clinicalCase.questions.length).toBeGreaterThanOrEqual(25);
      expect(clinicalCase.questions.length).toBeLessThanOrEqual(35);
      expect(result.reachableCount).toBe(clinicalCase.questions.length);

      const pivots = clinicalCase.questions.filter((q) => q.isPivotQuestion);
      expect(pivots.length).toBeGreaterThanOrEqual(3);

      expect(clinicalCase.screeningTools).toBeDefined();
      expect(clinicalCase.screeningTools!.length).toBeGreaterThanOrEqual(2);
      expect(clinicalCase.screeningTools!.length).toBeLessThanOrEqual(4);
      const scrIds = new Set(clinicalCase.screeningTools!.map((s) => s.id));
      expect(scrIds.size).toBe(clinicalCase.screeningTools!.length);
      const catalogAbbrs = new Set(
        SCREENING_TOOL_CATALOG.map((c) => c.abbreviation),
      );
      for (const tool of clinicalCase.screeningTools!) {
        expect(tool.toolName.trim().length).toBeGreaterThan(0);
        expect(tool.abbreviation.trim().length).toBeGreaterThan(0);
        expect(tool.score.trim().length).toBeGreaterThan(0);
        expect(tool.severity.trim().length).toBeGreaterThan(0);
        expect(tool.keyFindings.length).toBeGreaterThanOrEqual(1);
        expect(tool.clinicalSignificance.trim().length).toBeGreaterThan(0);
        if (getScreeningAvailability(tool) === 'orderable') {
          expect(catalogAbbrs.has(tool.abbreviation)).toBe(true);
        }
      }

      for (const q of clinicalCase.questions) {
        expect(q.responses.guarded.trim().length).toBeGreaterThan(0);
        expect(q.responses.open.trim().length).toBeGreaterThan(0);
        expect(q.responses.guarded.trim()).not.toBe(q.responses.open.trim());
      }

      // Automated OSCE winnability proof within timeBudgetMinutes
      let session = createInitialSession(clinicalCase, 'osce');
      const orderableTools = (clinicalCase.screeningTools ?? []).filter(
        (t) => getScreeningAvailability(t) === 'orderable',
      );
      for (const tool of orderableTools) {
        const cost = tool.turnCost ?? 1;
        if (session.timeElapsed + cost <= session.timeBudget) {
          session = administerScreeningTool(
            clinicalCase,
            session,
            tool.abbreviation,
          );
        }
      }

      const weightOrder = {
        critical: 0,
        high: 1,
        standard: 2,
        'low-yield': 3,
        counterproductive: 4,
      };

      for (let i = 0; i < 35; i += 1) {
        const { available } = getQuestionPartitions(clinicalCase, session);
        const candidates = available.filter(
          (q) =>
            q.rubricWeight !== 'counterproductive' &&
            q.rubricWeight !== 'low-yield' &&
            session.timeElapsed + q.turnCost <= session.timeBudget,
        );
        if (candidates.length === 0) break;

        // Open-ended / empathetic first in early 5 turns if critical/high
        candidates.sort((a, b) => {
          const aEarlyBonus =
            session.transcript.length < 5 &&
            (a.style === 'open-ended' || a.style === 'empathetic') &&
            (a.rubricWeight === 'critical' || a.rubricWeight === 'high')
              ? -1
              : 0;
          const bEarlyBonus =
            session.transcript.length < 5 &&
            (b.style === 'open-ended' || b.style === 'empathetic') &&
            (b.rubricWeight === 'critical' || b.rubricWeight === 'high')
              ? -1
              : 0;
          if (aEarlyBonus !== bEarlyBonus) return aEarlyBonus - bEarlyBonus;
          return (
            weightOrder[a.rubricWeight] - weightOrder[b.rubricWeight] ||
            b.rapportDelta - a.rapportDelta
          );
        });

        session = askQuestion(clinicalCase, session, candidates[0].id);
      }

      const closingPrompt = getClosingPromptForCase(clinicalCase);
      const recommendedClosing = closingPrompt.options.find(
        (o) => o.isRecommended,
      )!;
      session = selectClosingOption(session, recommendedClosing.id);

      const debrief = scoreInterview(clinicalCase, session, {
        primaryDiagnosisId: clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
        ruleOutIds: clinicalCase.hiddenDiagnosis.keyRuleOutIds,
        riskLevel: clinicalCase.hiddenDiagnosis.riskLevel,
        riskFactors: clinicalCase.hiddenDiagnosis.expectedRiskFactors,
        workupIds: clinicalCase.hiddenDiagnosis.recommendedWorkupIds,
      });

      expect(debrief.criticalSafetyOmission).toBe(false);
      expect(debrief.passedOsce).toBe(true);
      expect(debrief.totalScore).toBeGreaterThanOrEqual(90);
    },
  );
});
