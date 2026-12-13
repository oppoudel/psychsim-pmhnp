import { describe, expect, it } from 'vitest';
import { BUILT_IN_CASES } from '../../data/cases';
import { validateClinicalCase } from '../caseValidator';

describe('BUILT_IN_CASES integrity & reachability (30 DSM-5-TR cases)', () => {
  it('contains all 30 unique clinical cases balanced across Foundational, Intermediate, and Complex', () => {
    expect(BUILT_IN_CASES).toHaveLength(30);

    const ids = new Set(BUILT_IN_CASES.map((c) => c.id));
    expect(ids.size).toBe(30);

    const foundational = BUILT_IN_CASES.filter(
      (c) => c.difficulty === 'Foundational',
    );
    const intermediate = BUILT_IN_CASES.filter(
      (c) => c.difficulty === 'Intermediate',
    );
    const complex = BUILT_IN_CASES.filter((c) => c.difficulty === 'Complex');

    expect(foundational).toHaveLength(10);
    expect(intermediate).toHaveLength(10);
    expect(complex).toHaveLength(10);
  });

  it.each(BUILT_IN_CASES.map((c) => [c.id, c]))(
    'validates case "%s" schema, 25-35 questions, 100% reachability, and distinct dialogue',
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
      for (const tool of clinicalCase.screeningTools!) {
        expect(tool.toolName.trim().length).toBeGreaterThan(0);
        expect(tool.abbreviation.trim().length).toBeGreaterThan(0);
        expect(tool.score.trim().length).toBeGreaterThan(0);
        expect(tool.severity.trim().length).toBeGreaterThan(0);
        expect(tool.keyFindings.length).toBeGreaterThanOrEqual(1);
        expect(tool.clinicalSignificance.trim().length).toBeGreaterThan(0);
      }

      for (const q of clinicalCase.questions) {
        expect(q.responses.guarded.trim().length).toBeGreaterThan(0);
        expect(q.responses.open.trim().length).toBeGreaterThan(0);
        expect(q.responses.guarded.trim()).not.toBe(q.responses.open.trim());
      }
    },
  );
});
