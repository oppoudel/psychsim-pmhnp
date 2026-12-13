import { describe, expect, it } from 'vitest';
import { BUILT_IN_CASES } from '../../data/cases';
import { case01Bipolar2 } from '../../data/cases/case01_bipolar2';
import { case51NmsEmergency } from '../../data/cases/case51_nms_emergency';
import { UNIVERSAL_DSM_CATALOG } from '../../data/cases/dsmCatalog';
import {
  parseAssignmentPack,
  serializeAssignmentPack,
} from '../assignmentPack';
import { getClosingPromptForCase } from '../closingCommunication';
import { buildContinuityFollowUp } from '../continuityEngine';
import {
  buildPharmacologyDrillDeck,
  createReviewItemFromPharmCard,
} from '../pharmacologyDrill';
import {
  buildPreceptorPitchReference,
  buildPreceptorPitchTemplate,
  evaluatePreceptorPitch,
  formatPreceptorPitchMarkdown,
} from '../preceptorPitch';
import { scoreInterview } from '../scoringEngine';
import {
  askQuestion,
  createInitialSession,
  selectClosingOption,
} from '../simulationEngine';
import { proveCaseOsceWinnability } from '../winnabilityProver';

describe('Horizon 1-3 engines (DSM Catalog, Continuity Visit-2, Pharm Drill, Prover, Packs & Preceptor Pitch)', () => {
  it('UNIVERSAL_DSM_CATALOG covers primary diagnoses across all 60 cases cleanly', () => {
    expect(UNIVERSAL_DSM_CATALOG.length).toBeGreaterThanOrEqual(150);
    const catalogCodes = new Set(
      UNIVERSAL_DSM_CATALOG.map((d) => `${d.dsmCode}|${d.name.toLowerCase()}`),
    );
    for (const c of BUILT_IN_CASES) {
      for (const dx of c.possibleDiagnoses) {
        const key = `${dx.dsmCode.trim()}|${dx.name.trim().toLowerCase()}`;
        expect(catalogCodes.has(key)).toBe(true);
      }
    }
  });

  it('builds both Rescue and Titration Visit-2 continuity scenarios deterministically', () => {
    let s1 = createInitialSession(case01Bipolar2, 'osce', 'seed-v2-rescue');
    s1 = askQuestion(case01Bipolar2, s1, 'q-hpi-open');
    const recClosing = getClosingPromptForCase(case01Bipolar2).options.find(
      (o) => o.isRecommended,
    )!;
    s1 = selectClosingOption(s1, recClosing.id);

    const badFormulation = {
      primaryDiagnosisId: 'dx-mdd',
      ruleOutIds: [],
      riskLevel: 'Low' as const,
      riskFactors: [],
      workupIds: ['wu-start-zoloft'],
    };
    const badDebrief = scoreInterview(case01Bipolar2, s1, badFormulation);
    const rescue = buildContinuityFollowUp(
      case01Bipolar2,
      s1,
      badFormulation,
      badDebrief,
    );
    expect(rescue.mode).toBe('rescue');
    expect(rescue.options.filter((o) => o.isOptimal)).toHaveLength(1);
    expect(rescue.vignette).toContain('Sertraline');

    // Safe Visit-1 formulation yields titration continuity
    const goodFormulation = {
      primaryDiagnosisId: case01Bipolar2.hiddenDiagnosis.primaryDiagnosisId,
      ruleOutIds: case01Bipolar2.hiddenDiagnosis.keyRuleOutIds,
      riskLevel: case01Bipolar2.hiddenDiagnosis.riskLevel,
      riskFactors: case01Bipolar2.hiddenDiagnosis.expectedRiskFactors,
      workupIds: case01Bipolar2.hiddenDiagnosis.recommendedWorkupIds,
    };
    let s2 = createInitialSession(case01Bipolar2, 'osce', 'seed-v2-safe');
    for (const q of case01Bipolar2.questions.filter(
      (q) => q.rubricWeight === 'critical',
    )) {
      if (!q.unlockConditions) {
        s2 = askQuestion(case01Bipolar2, s2, q.id);
      }
    }
    s2 = selectClosingOption(s2, recClosing.id);
    const safeDebrief = scoreInterview(case01Bipolar2, s2, goodFormulation);
    // Force full safety clear if any locked critical safety was skipped in synthetic test
    const safeClearDebrief = {
      ...safeDebrief,
      criticalSafetyOmission: false,
      criticalContraindicationSelected: false,
    };
    const titration = buildContinuityFollowUp(
      case01Bipolar2,
      s2,
      goodFormulation,
      safeClearDebrief,
    );
    expect(titration.mode).toBe('titration');
    expect(titration.options.filter((o) => o.isOptimal)).toHaveLength(1);
  });

  it('builds balanced Pharmacology Triage decks and converts missed hazards into SM-2 cards', () => {
    const deck = buildPharmacologyDrillDeck(
      BUILT_IN_CASES.slice(0, 12),
      6,
      'test-pharm-seed',
    );
    expect(deck).toHaveLength(6);
    expect(
      deck.some((c) => c.expectedClass === 'contraindicated'),
    ).toBe(true);
    expect(deck.some((c) => c.expectedClass === 'indicated')).toBe(true);

    const contraCard = deck.find((c) => c.expectedClass === 'contraindicated')!;
    const reviewItem = createReviewItemFromPharmCard(
      contraCard,
      '2026-12-13T12:00:00.000Z',
    );
    expect(reviewItem.kind).toBe('contraindicated-trap');
    expect(reviewItem.answerDetail).toBe(contraCard.rationale);
  });

  it('proves runtime OSCE winnability and round-trips Assignment Packs safely', () => {
    const proof51 = proveCaseOsceWinnability(case51NmsEmergency);
    expect(proof51.passedOsce).toBe(true);
    expect(proof51.totalScore).toBeGreaterThanOrEqual(90);

    const packed = serializeAssignmentPack(
      'Emergency OSCE Pack',
      [case01Bipolar2, case51NmsEmergency],
      'osce',
    );
    const parsed = parseAssignmentPack(packed);
    expect(parsed.valid).toBe(true);
    expect(parsed.payload?.cases).toHaveLength(2);
    expect(parsed.payload?.packTitle).toBe('Emergency OSCE Pack');

    const badJson = parseAssignmentPack('{broken');
    expect(badJson.valid).toBe(false);
  });

  it('evaluates 60-Second Preceptor Oral Pitches accurately', () => {
    let session = createInitialSession(case01Bipolar2, 'osce');
    session = askQuestion(case01Bipolar2, session, 'q-hpi-open');
    const blank = buildPreceptorPitchTemplate();
    expect(
      evaluatePreceptorPitch(case01Bipolar2, session, blank).every(
        (c) => !c.passed,
      ),
    ).toBe(true);

    const ref = buildPreceptorPitchReference(case01Bipolar2, session, {
      primaryDiagnosisId: 'dx-bipolar2',
      ruleOutIds: ['dx-mdd'],
      riskLevel: 'Moderate',
      riskFactors: ['ideation'],
      workupIds: ['wu-mood-stabilizer'],
    });
    const checks = evaluatePreceptorPitch(case01Bipolar2, session, ref);
    expect(checks.every((c) => c.passed)).toBe(true);
    expect(formatPreceptorPitchMarkdown(case01Bipolar2, ref)).toContain(
      '60-Second Preceptor Oral Case Presentation',
    );
  });
});
