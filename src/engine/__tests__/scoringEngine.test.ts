import { describe, expect, it } from 'vitest';
import { case01Bipolar2 } from '../../data/cases/case01_bipolar2';
import { scoreInterview } from '../scoringEngine';
import {
  administerScreeningTool,
  askQuestion,
  createInitialSession,
  getQuestionPartitions,
  selectClosingOption,
} from '../simulationEngine';

describe('scoringEngine', () => {
  it('awards a high score when all critical/high questions and accurate formulation are completed', () => {
    let session = createInitialSession(case01Bipolar2, 'coach');

    // Order targeted scales and ask all non-counterproductive, non-low-yield questions
    session = administerScreeningTool(case01Bipolar2, session, 'MDQ');
    session = administerScreeningTool(case01Bipolar2, session, 'C-SSRS');
    session = selectClosingOption(session, 'close-therapeutic');

    let safetyCounter = 0;
    while (safetyCounter < 40) {
      safetyCounter += 1;
      const { available } = getQuestionPartitions(case01Bipolar2, session);
      const useful = available
        .filter(
          (q) =>
            q.rubricWeight !== 'counterproductive' &&
            q.rubricWeight !== 'low-yield',
        )
        .sort((a, b) => b.rapportDelta - a.rapportDelta);
      if (useful.length === 0) break;
      session = askQuestion(case01Bipolar2, session, useful[0].id);
    }

    const debrief = scoreInterview(case01Bipolar2, session, {
      primaryDiagnosisId: case01Bipolar2.hiddenDiagnosis.primaryDiagnosisId,
      ruleOutIds: case01Bipolar2.hiddenDiagnosis.keyRuleOutIds,
      riskLevel: case01Bipolar2.hiddenDiagnosis.riskLevel,
      riskFactors: case01Bipolar2.hiddenDiagnosis.expectedRiskFactors,
      workupIds: case01Bipolar2.hiddenDiagnosis.recommendedWorkupIds,
    });

    expect(debrief.criticalSafetyOmission).toBe(false);
    expect(debrief.passedOsce).toBe(true);
    expect(debrief.missedSafetyQuestions).toHaveLength(0);
    expect(debrief.totalScore).toBeGreaterThanOrEqual(92);
    expect(debrief.formulationReview.primaryDiagnosisCorrect).toBe(true);
    expect(debrief.formulationReview.contraindicatedWorkupIds).toHaveLength(0);
  });

  it('achieves distinction within a 20-minute OSCE budget when prioritizing critical and high-yield questions', () => {
    let session = createInitialSession(case01Bipolar2, 'osce');
    session = administerScreeningTool(case01Bipolar2, session, 'MDQ');
    session = administerScreeningTool(case01Bipolar2, session, 'C-SSRS');
    session = selectClosingOption(session, 'close-therapeutic');
    const weightOrder = { critical: 0, high: 1, standard: 2, 'low-yield': 3, counterproductive: 4 };

    let turns = 0;
    while (turns < 30) {
      turns += 1;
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
      workupIds: case01Bipolar2.hiddenDiagnosis.recommendedWorkupIds,
    });

    expect(debrief.criticalSafetyOmission).toBe(false);
    expect(debrief.totalScore).toBeGreaterThanOrEqual(85);
  });

  it('flags Critical Safety Omission when critical Safety & Risk questions are skipped', () => {
    let session = createInitialSession(case01Bipolar2, 'coach');
    // Ask HPI and Mood pivot, skip Safety & Risk entirely
    session = askQuestion(case01Bipolar2, session, 'q-hpi-open');
    session = askQuestion(case01Bipolar2, session, 'q-mood-highs-screen');
    session = askQuestion(case01Bipolar2, session, 'q-mood-sleep-need');

    const debrief = scoreInterview(case01Bipolar2, session, {
      primaryDiagnosisId: case01Bipolar2.hiddenDiagnosis.primaryDiagnosisId,
      ruleOutIds: case01Bipolar2.hiddenDiagnosis.keyRuleOutIds,
      riskLevel: case01Bipolar2.hiddenDiagnosis.riskLevel,
      riskFactors: [],
      workupIds: case01Bipolar2.hiddenDiagnosis.recommendedWorkupIds,
    });

    expect(debrief.criticalSafetyOmission).toBe(true);
    expect(debrief.passedOsce).toBe(false);
    expect(debrief.gradeLabel).toContain('Remediation Required');
    expect(debrief.missedSafetyQuestions.length).toBeGreaterThanOrEqual(2);
    const safetyComp = debrief.competencies.find((c) => c.id === 'safety');
    expect(safetyComp?.rawScore).toBe(0);
  });

  it('penalizes contraindicated workup choices and wrong primary diagnosis', () => {
    let session = createInitialSession(case01Bipolar2, 'coach');
    session = askQuestion(case01Bipolar2, session, 'q-hpi-leading-trap');

    const debrief = scoreInterview(case01Bipolar2, session, {
      primaryDiagnosisId: 'dx-mdd',
      ruleOutIds: [],
      riskLevel: 'Low',
      riskFactors: [],
      workupIds: ['wu-start-zoloft'], // Contraindicated SSRI monotherapy in Bipolar II
    });

    expect(debrief.formulationReview.primaryDiagnosisCorrect).toBe(false);
    expect(debrief.formulationReview.contraindicatedWorkupIds).toContain(
      'wu-start-zoloft',
    );
    const accuracyComp = debrief.competencies.find((c) => c.id === 'accuracy');
    expect(accuracyComp?.rawScore).toBeLessThan(20);
  });

  it('penalizes shotgun ordering of extra rule-outs and unindicated workups', () => {
    const session = createInitialSession(case01Bipolar2, 'coach');

    const targeted = scoreInterview(case01Bipolar2, session, {
      primaryDiagnosisId: case01Bipolar2.hiddenDiagnosis.primaryDiagnosisId,
      ruleOutIds: case01Bipolar2.hiddenDiagnosis.keyRuleOutIds,
      riskLevel: case01Bipolar2.hiddenDiagnosis.riskLevel,
      riskFactors: case01Bipolar2.hiddenDiagnosis.expectedRiskFactors,
      workupIds: case01Bipolar2.hiddenDiagnosis.recommendedWorkupIds,
    });

    const shotgun = scoreInterview(case01Bipolar2, session, {
      primaryDiagnosisId: case01Bipolar2.hiddenDiagnosis.primaryDiagnosisId,
      ruleOutIds: case01Bipolar2.possibleDiagnoses
        .map((d) => d.id)
        .filter((id) => id !== case01Bipolar2.hiddenDiagnosis.primaryDiagnosisId),
      riskLevel: case01Bipolar2.hiddenDiagnosis.riskLevel,
      riskFactors: case01Bipolar2.hiddenDiagnosis.expectedRiskFactors,
      workupIds: case01Bipolar2.workupOptions
        .filter((w) => !w.isContraindicated)
        .map((w) => w.id),
    });

    const targetedAcc = targeted.competencies.find((c) => c.id === 'accuracy')!.rawScore;
    const shotgunAcc = shotgun.competencies.find((c) => c.id === 'accuracy')!.rawScore;
    expect(shotgunAcc).toBeLessThan(targetedAcc);
  });
});
