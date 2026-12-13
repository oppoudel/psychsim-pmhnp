import { describe, expect, it } from 'vitest';
import { BUILT_IN_CASES } from '../../data/cases';
import { case01Bipolar2 } from '../../data/cases/case01_bipolar2';
import { case02Hyperthyroidism } from '../../data/cases/case02_hyperthyroidism';
import { case24Delirium } from '../../data/cases/case24_delirium';
import { BUILT_IN_CASE_MANIFEST } from '../../data/cases/manifest';
import {
  buildCircuitShareHash,
  parseHashRoute,
  resolveCaseIdFromToken,
} from '../../hooks/useHashRouter';
import {
  buildDifferentialEvidenceMatrix,
  detectCognitiveBiases,
} from '../cognitiveBiasDetector';
import { getBlindCaseSlug } from '../deterministicOrder';
import {
  aggregateCircuitSummary,
  buildBalancedCircuitCaseIds,
} from '../osceCircuit';
import {
  buildAnccPortfolio,
  parseProgressBackup,
  serializeProgressBackup,
} from '../portfolioAnalytics';
import { scoreInterview } from '../scoringEngine';
import {
  buildScriptConcordanceDeck,
  scoreScriptConcordanceChoice,
} from '../scriptConcordance';
import {
  administerScreeningTool,
  askQuestion,
  createInitialSession,
  selectClosingOption,
} from '../simulationEngine';
import {
  buildSbarReference,
  buildSbarTemplate,
  buildScaffoldedOsceSoapTemplate,
  buildStanleyBrownReference,
  buildStanleyBrownTemplate,
  evaluateActiveSoapNote,
  evaluateSbarHandoff,
  evaluateStanleyBrownPlan,
  shouldShowSbarHandoff,
  shouldShowStanleyBrown,
} from '../soapNoteBuilder';

describe('Next-Wave Engines (Bias Detector, SCT, Circuit, Active Docs, Portfolio)', () => {
  it('builds a Differential Evidence Matrix and detects all 4 cognitive bias patterns', () => {
    // 1. Anchoring + Premature Closure + Diagnostic Overshadowing + Shotgun Ordering on Case 1
    let session = createInitialSession(case01Bipolar2, 'osce');
    // Only ask q-hpi-open and q-mood-highs-screen + q-mood-sleep-need (reveals clue-hypo-sleep-need which rulesOut dx-mdd!)
    session = askQuestion(case01Bipolar2, session, 'q-hpi-open');
    session = askQuestion(case01Bipolar2, session, 'q-mood-highs-screen');
    session = askQuestion(case01Bipolar2, session, 'q-mood-sleep-need');
    // Order 2 distractor scales
    session = administerScreeningTool(case01Bipolar2, session, 'PANSS');
    session = administerScreeningTool(case01Bipolar2, session, 'MoCA');

    const formulation = {
      primaryDiagnosisId: 'dx-gad',
      ruleOutIds: [],
      riskLevel: 'Low' as const,
      riskFactors: [],
      workupIds: [],
    };
    const debrief = scoreInterview(case01Bipolar2, session, formulation);

    const matrix = buildDifferentialEvidenceMatrix(
      case01Bipolar2,
      session,
      formulation,
    );
    const bipolarRow = matrix.find((r) => r.diagnosisId === 'dx-bipolar2');
    expect(bipolarRow?.isExpectedPrimary).toBe(true);
    expect(bipolarRow?.supportingUncovered.length).toBeGreaterThan(0);

    // Check anchoring bias explicitly when selecting dx-mdd despite ruling-out clue
    const anchoringFormulation = {
      primaryDiagnosisId: 'dx-mdd',
      ruleOutIds: [],
      riskLevel: 'Low' as const,
      riskFactors: [],
      workupIds: [],
    };
    const anchoringDebrief = scoreInterview(
      case01Bipolar2,
      session,
      anchoringFormulation,
    );
    const anchoringBiases = detectCognitiveBiases(
      case01Bipolar2,
      session,
      anchoringFormulation,
      anchoringDebrief,
    );
    const idsAnchor = anchoringBiases.map((b) => b.id);
    expect(idsAnchor).toContain('anchoring-confirmation');
    expect(idsAnchor).toContain('shotgun-workup');

    // Premature closure: conclude after only 1 opening question (0 pivots, low time)
    const rushedSession = askQuestion(
      case01Bipolar2,
      createInitialSession(case01Bipolar2, 'osce'),
      'q-hpi-open',
    );
    const rushedDebrief = scoreInterview(
      case01Bipolar2,
      rushedSession,
      anchoringFormulation,
    );
    const rushedBiases = detectCognitiveBiases(
      case01Bipolar2,
      rushedSession,
      anchoringFormulation,
      rushedDebrief,
    );
    expect(rushedBiases.map((b) => b.id)).toContain('premature-closure');

    // Check overshadowing bias when selecting Adjustment Disorder on Case 1
    const overshadowBiases = detectCognitiveBiases(
      case01Bipolar2,
      session,
      formulation,
      debrief,
    );
    expect(overshadowBiases.map((b) => b.id)).toContain(
      'diagnostic-overshadowing',
    );
  });

  it('builds Script Concordance decks from existing cases and scores exact/aligned/divergent choices', () => {
    const deck = buildScriptConcordanceDeck(
      [case01Bipolar2, case02Hyperthyroidism, case24Delirium],
      'test-sct-seed',
      3,
    );
    expect(deck.length).toBeGreaterThanOrEqual(2);
    const item = deck[0];
    expect(scoreScriptConcordanceChoice(item, item.expectedRating).points).toBe(
      1,
    );
    const aligned = item.acceptedRatings.find(
      (r) => r !== item.expectedRating,
    );
    if (aligned !== undefined) {
      expect(scoreScriptConcordanceChoice(item, aligned).points).toBe(0.5);
    }
    const opposite = item.expectedRating > 0 ? -2 : 2;
    expect(scoreScriptConcordanceChoice(item, opposite)).toEqual({
      points: 0,
      verdict: 'Divergent',
    });
  });

  it('builds balanced OSCE circuits, aggregates station scores, and parses blind circuit URLs', () => {
    const ids3 = buildBalancedCircuitCaseIds(
      BUILT_IN_CASE_MANIFEST,
      {},
      3,
      'circuit-seed-1',
    );
    expect(ids3).toHaveLength(3);
    expect(new Set(ids3).size).toBe(3);

    const shareHash = buildCircuitShareHash(ids3, 'osce');
    expect(shareHash).toMatch(
      /^#\/circuit\/[0-9a-f]{8}-[0-9a-f]{8}-[0-9a-f]{8}\?mode=osce$/,
    );
    expect(shareHash).not.toContain('bipolar');

    const parsed = parseHashRoute(shareHash);
    expect(parsed.view).toBe('circuit');
    if (parsed.view === 'circuit') {
      const resolved = parsed.caseTokens.map((tok) =>
        resolveCaseIdFromToken(
          tok,
          BUILT_IN_CASE_MANIFEST.map((c) => c.id),
        ),
      );
      expect(resolved).toEqual(ids3);
      expect(parsed.caseTokens).toEqual(ids3.map((id) => getBlindCaseSlug(id)));
    }

    const s0 = createInitialSession(case01Bipolar2, 'osce');
    const d0 = scoreInterview(case01Bipolar2, s0, {
      primaryDiagnosisId: 'dx-bipolar2',
      ruleOutIds: [],
      riskLevel: 'Moderate',
      riskFactors: [],
      workupIds: [],
    });
    const agg = aggregateCircuitSummary({
      id: 'c1',
      mode: 'osce',
      stationCaseIds: [case01Bipolar2.id],
      currentStationIndex: 0,
      completedStations: [
        {
          caseId: case01Bipolar2.id,
          patientName: case01Bipolar2.patientProfile.name,
          timeElapsed: 10,
          timeBudget: 20,
          formulation: {
            primaryDiagnosisId: 'dx-bipolar2',
            ruleOutIds: [],
            riskLevel: 'Moderate',
            riskFactors: [],
            workupIds: [],
          },
          sessionSnapshot: s0,
          debrief: d0,
        },
      ],
      completed: true,
    });
    expect(agg.stationCount).toBe(1);
    expect(agg.averageScore).toBe(d0.totalScore);
    expect(agg.competencyAverages).toHaveLength(5);
  });

  it('evaluates Active OSCE SOAP, 6-Step Stanley-Brown Safety Plan, and Acute SBAR Handoff', () => {
    let session = createInitialSession(case24Delirium, 'osce');
    session = askQuestion(
      case24Delirium,
      session,
      case24Delirium.questions[0].id,
    );
    session = selectClosingOption(session, 'close-therapeutic');

    const blankSoap = buildScaffoldedOsceSoapTemplate(case24Delirium, session);
    const blankChecks = evaluateActiveSoapNote(
      case24Delirium,
      session,
      blankSoap,
    );
    expect(blankChecks.some((c) => !c.passed)).toBe(true);

    expect(shouldShowStanleyBrown(case01Bipolar2, session)).toBe(true);
    expect(shouldShowSbarHandoff(case24Delirium)).toBe(true);
    expect(shouldShowSbarHandoff(case01Bipolar2)).toBe(false);

    const blankSb = buildStanleyBrownTemplate();
    expect(evaluateStanleyBrownPlan(blankSb).every((c) => !c.passed)).toBe(
      true,
    );
    const refSb = buildStanleyBrownReference(case01Bipolar2, session);
    expect(evaluateStanleyBrownPlan(refSb).every((c) => c.passed)).toBe(true);

    const blankSbar = buildSbarTemplate();
    expect(evaluateSbarHandoff(blankSbar).every((c) => !c.passed)).toBe(true);
    const refSbar = buildSbarReference(case24Delirium, session, {
      primaryDiagnosisId: case24Delirium.hiddenDiagnosis.primaryDiagnosisId,
      ruleOutIds: [],
      riskLevel: case24Delirium.hiddenDiagnosis.riskLevel,
      riskFactors: [],
      workupIds: case24Delirium.hiddenDiagnosis.recommendedWorkupIds,
    });
    expect(evaluateSbarHandoff(refSbar).every((c) => c.passed)).toBe(true);
  });

  it('builds spoiler-safe ANCC portfolio and round-trips progress backup JSON safely', () => {
    const completed = {
      [case01Bipolar2.id]: {
        caseId: case01Bipolar2.id,
        bestScore: 91,
        attempts: 1,
        lastCompletedAt: '2026-12-13T10:00:00.000Z',
        lastMode: 'osce' as const,
        passedSafety: true,
        passedPharmacotherapy: true,
        passedOsce: true,
      },
    };
    const attempts = [
      {
        caseId: case01Bipolar2.id,
        completedAt: '2026-12-13T10:00:00.000Z',
        mode: 'osce' as const,
        totalScore: 91,
        passedOsce: true,
        criticalSafetyOmission: false,
        criticalContraindicationSelected: false,
        detectedBiasIds: ['shotgun-workup' as const],
        competencyScores: {
          technique: 90,
          symptoms: 90,
          differential: 92,
          safety: 95,
          accuracy: 88,
        },
      },
    ];

    const portfolio = buildAnccPortfolio(
      BUILT_IN_CASE_MANIFEST,
      completed,
      attempts,
    );
    expect(portfolio.completedCasesCount).toBe(1);
    expect(portfolio.uncompletedMaskedCount).toBe(BUILT_IN_CASES.length - 1);
    expect(portfolio.completedDomainBreakdown).toHaveLength(1);
    expect(portfolio.completedDomainBreakdown[0].domain).toBe(
      'Mood & Bipolar Spectrum',
    );
    expect(portfolio.biasFrequency[0].biasId).toBe('shotgun-workup');

    const json = serializeProgressBackup({
      completedCases: completed,
      attemptHistory: attempts,
      reviewQueue: [],
      customCases: [],
    });
    const restored = parseProgressBackup(json);
    expect(restored.ok).toBe(true);
    if (restored.ok) {
      expect(restored.data.completedCases[case01Bipolar2.id].bestScore).toBe(
        91,
      );
    }

    expect(parseProgressBackup('{"broken":true}').ok).toBe(false);
    expect(parseProgressBackup('{invalid').ok).toBe(false);
  });
});
