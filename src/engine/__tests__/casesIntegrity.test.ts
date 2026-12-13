import { describe, expect, it } from 'vitest';
import { BUILT_IN_CASES } from '../../data/cases';
import { BUILT_IN_CASE_MANIFEST } from '../../data/cases/manifest';
import {
  getScreeningAvailability,
  SCREENING_TOOL_CATALOG,
} from '../screeningCatalog';
import { proveCaseOsceWinnability } from '../winnabilityProver';

describe('BUILT_IN_CASES integrity, manifest parity, closing rigor & OSCE winnability (60 DSM-5-TR cases)', () => {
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
    'validates case "%s" schema, reachability, screeningTools, bespoke verbatim closingPrompt, and >= 90/100 OSCE winnability',
    (_id, clinicalCase) => {
      const report = proveCaseOsceWinnability(clinicalCase);
      expect(report.errors).toEqual([]);
      expect(report.valid).toBe(true);
      expect(clinicalCase.questions.length).toBeGreaterThanOrEqual(25);
      expect(clinicalCase.questions.length).toBeLessThanOrEqual(35);
      expect(report.reachableCount).toBe(clinicalCase.questions.length);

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

      // Bespoke verbatim spoiler-free closingPrompt parity across all 60 cases
      expect(clinicalCase.closingPrompt).toBeDefined();
      const closing = clinicalCase.closingPrompt!;
      expect(closing.options.length).toBeGreaterThanOrEqual(3);
      expect(closing.options.filter((o) => o.isRecommended)).toHaveLength(1);

      const primaryDx = clinicalCase.possibleDiagnoses.find(
        (d) => d.id === clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
      )!;
      const baseDxName = primaryDx.name.split('(')[0].trim().toLowerCase();
      const dsmCode = primaryDx.dsmCode.trim().toLowerCase();

      expect(closing.contextLabel.toLowerCase()).not.toContain(baseDxName);
      expect(closing.patientPushback.toLowerCase()).not.toContain(baseDxName);

      for (const opt of closing.options) {
        const trimmed = opt.text.trim();
        expect(trimmed.startsWith('"')).toBe(true);
        expect(trimmed.endsWith('"')).toBe(true);
        expect(trimmed.toLowerCase()).not.toContain(baseDxName);
        if (dsmCode.length >= 3) {
          expect(trimmed.toLowerCase()).not.toContain(dsmCode);
        }
      }

      // Automated OSCE winnability proof within timeBudgetMinutes
      expect(report.criticalSafetyOmission).toBe(false);
      expect(report.criticalContraindicationSelected).toBe(false);
      expect(report.passedOsce).toBe(true);
      expect(report.totalScore).toBeGreaterThanOrEqual(90);
    },
  );
});
