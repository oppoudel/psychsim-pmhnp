import { ClinicalCase, DebriefReport } from '../types/clinical';
import { validateClinicalCase } from './caseValidator';
import { getClosingPromptForCase } from './closingCommunication';
import { scoreInterview } from './scoringEngine';
import { getScreeningAvailability } from './screeningCatalog';
import {
  administerScreeningTool,
  askQuestion,
  createInitialSession,
  getQuestionPartitions,
  selectClosingOption,
} from './simulationEngine';

export interface WinnabilityReport {
  valid: boolean;
  errors: string[];
  warnings: string[];
  reachableCount: number;
  totalQuestions: number;
  passedOsce: boolean;
  totalScore: number;
  criticalSafetyOmission: boolean;
  criticalContraindicationSelected: boolean;
  turnsUsed: number;
  timeUsed: number;
  timeBudget: number;
  debrief: DebriefReport | null;
}

const WEIGHT_ORDER = {
  critical: 0,
  high: 1,
  standard: 2,
  'low-yield': 3,
  counterproductive: 4,
};

/**
 * Deterministic in-browser OSCE winnability solver used both by Vitest
 * dataset integrity suites and Faculty Case Studio live validation.
 */
export function proveCaseOsceWinnability(
  clinicalCase: ClinicalCase,
): WinnabilityReport {
  const validation = validateClinicalCase(clinicalCase);
  if (!validation.valid) {
    return {
      valid: false,
      errors: validation.errors,
      warnings: validation.warnings,
      reachableCount: validation.reachableCount,
      totalQuestions: validation.totalQuestions,
      passedOsce: false,
      totalScore: 0,
      criticalSafetyOmission: true,
      criticalContraindicationSelected: false,
      turnsUsed: 0,
      timeUsed: 0,
      timeBudget: clinicalCase.timeBudgetMinutes,
      debrief: null,
    };
  }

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

  for (let i = 0; i < clinicalCase.questions.length; i += 1) {
    const { available } = getQuestionPartitions(clinicalCase, session);
    const candidates = available.filter(
      (q) =>
        q.rubricWeight !== 'counterproductive' &&
        q.rubricWeight !== 'low-yield' &&
        session.timeElapsed + q.turnCost <= session.timeBudget,
    );
    if (candidates.length === 0) break;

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
        WEIGHT_ORDER[a.rubricWeight] - WEIGHT_ORDER[b.rubricWeight] ||
        b.rapportDelta - a.rapportDelta
      );
    });

    session = askQuestion(clinicalCase, session, candidates[0].id);
  }

  const closingPrompt = getClosingPromptForCase(clinicalCase);
  const recommendedClosing =
    closingPrompt.options.find((o) => o.isRecommended) ??
    closingPrompt.options[0];
  session = selectClosingOption(session, recommendedClosing.id);

  const debrief = scoreInterview(clinicalCase, session, {
    primaryDiagnosisId: clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
    ruleOutIds: clinicalCase.hiddenDiagnosis.keyRuleOutIds,
    riskLevel: clinicalCase.hiddenDiagnosis.riskLevel,
    riskFactors: clinicalCase.hiddenDiagnosis.expectedRiskFactors,
    workupIds: clinicalCase.hiddenDiagnosis.recommendedWorkupIds,
  });

  return {
    valid: validation.valid,
    errors: validation.errors,
    warnings: validation.warnings,
    reachableCount: validation.reachableCount,
    totalQuestions: validation.totalQuestions,
    passedOsce: debrief.passedOsce,
    totalScore: debrief.totalScore,
    criticalSafetyOmission: debrief.criticalSafetyOmission,
    criticalContraindicationSelected: debrief.criticalContraindicationSelected,
    turnsUsed: session.transcript.length,
    timeUsed: session.timeElapsed,
    timeBudget: session.timeBudget,
    debrief,
  };
}
