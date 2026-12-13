import {
  ClinicalCase,
  InterviewSessionState,
  QUESTION_CATEGORIES,
  QuestionCategory,
  QuestionStyle,
  RubricWeight,
} from '../types/clinical';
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

export interface ExpertReplayStep {
  turnNumber: number;
  questionId: string;
  promptText: string;
  category: QuestionCategory;
  style: QuestionStyle;
  rubricWeight: RubricWeight;
  turnCost: number;
  isPivot: boolean;
  studentAsked: boolean;
  studentTurnNumber?: number;
  clinicalRationale: string;
}

export interface DomainTimeComparison {
  category: QuestionCategory;
  studentTurns: number;
  studentMinutes: number;
  expertTurns: number;
  expertMinutes: number;
}

export interface ExpertReplayReport {
  expertSteps: ExpertReplayStep[];
  expertScreeningsOrdered: string[];
  expertTotalTime: number;
  expertTotalTurns: number;
  expertScore: number;
  studentTotalTime: number;
  studentTotalTurns: number;
  domainComparison: DomainTimeComparison[];
  divergenceHighlights: string[];
}

const WEIGHT_ORDER: Record<RubricWeight, number> = {
  critical: 0,
  high: 1,
  standard: 2,
  'low-yield': 3,
  counterproductive: 4,
};

/**
 * Deterministically computes the reference OSCE path for a clinical case
 * within its timeBudgetMinutes and contrasts it with the learner's transcript.
 */
export function buildExpertReplay(
  clinicalCase: ClinicalCase,
  studentSession: InterviewSessionState,
): ExpertReplayReport {
  let sim = createInitialSession(clinicalCase, 'osce', studentSession.sessionSeed);

  const expertScreeningsOrdered: string[] = [];
  const orderableTools = (clinicalCase.screeningTools ?? []).filter(
    (t) => getScreeningAvailability(t) === 'orderable',
  );
  for (const tool of orderableTools) {
    const cost = tool.turnCost ?? 1;
    if (sim.timeElapsed + cost <= sim.timeBudget) {
      sim = administerScreeningTool(clinicalCase, sim, tool.abbreviation);
      expertScreeningsOrdered.push(tool.abbreviation);
    }
  }

  for (let i = 0; i < 35; i += 1) {
    const { available } = getQuestionPartitions(clinicalCase, sim);
    const candidates = available.filter(
      (q) =>
        q.rubricWeight !== 'counterproductive' &&
        q.rubricWeight !== 'low-yield' &&
        sim.timeElapsed + q.turnCost <= sim.timeBudget,
    );
    if (candidates.length === 0) break;

    candidates.sort((a, b) => {
      const aEarlyBonus =
        sim.transcript.length < 5 &&
        (a.style === 'open-ended' || a.style === 'empathetic') &&
        (a.rubricWeight === 'critical' || a.rubricWeight === 'high')
          ? -1
          : 0;
      const bEarlyBonus =
        sim.transcript.length < 5 &&
        (b.style === 'open-ended' || b.style === 'empathetic') &&
        (b.rubricWeight === 'critical' || b.rubricWeight === 'high')
          ? -1
          : 0;
      if (aEarlyBonus !== bEarlyBonus) return aEarlyBonus - bEarlyBonus;
      const wDiff = WEIGHT_ORDER[a.rubricWeight] - WEIGHT_ORDER[b.rubricWeight];
      if (wDiff !== 0) return wDiff;
      return b.rapportDelta - a.rapportDelta;
    });

    sim = askQuestion(clinicalCase, sim, candidates[0].id);
  }

  const closing = getClosingPromptForCase(
    clinicalCase,
    clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
  );
  const recommendedClosing =
    closing.options.find((o) => o.isRecommended) ?? closing.options[0];
  if (recommendedClosing) {
    sim = selectClosingOption(sim, recommendedClosing.id);
  }

  const expertDebrief = scoreInterview(clinicalCase, sim, {
    primaryDiagnosisId: clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
    ruleOutIds: clinicalCase.hiddenDiagnosis.keyRuleOutIds,
    riskLevel: clinicalCase.hiddenDiagnosis.riskLevel,
    riskFactors: clinicalCase.hiddenDiagnosis.expectedRiskFactors,
    workupIds: clinicalCase.hiddenDiagnosis.recommendedWorkupIds,
  });

  const studentTurnByQId = new Map<string, number>();
  for (const t of studentSession.transcript) {
    studentTurnByQId.set(t.questionId, t.turnNumber);
  }

  const questionById = new Map(clinicalCase.questions.map((q) => [q.id, q]));

  const expertSteps: ExpertReplayStep[] = sim.transcript.map((t) => {
    const q = questionById.get(t.questionId);
    const studentTurnNumber = studentTurnByQId.get(t.questionId);
    return {
      turnNumber: t.turnNumber,
      questionId: t.questionId,
      promptText: t.promptText,
      category: t.category,
      style: t.style,
      rubricWeight: q?.rubricWeight ?? 'standard',
      turnCost: t.turnCost,
      isPivot: Boolean(q?.isPivotQuestion),
      studentAsked: studentTurnNumber !== undefined,
      studentTurnNumber,
      clinicalRationale: q?.clinicalRationale ?? '',
    };
  });

  const domainComparison: DomainTimeComparison[] = QUESTION_CATEGORIES.map(
    (category) => {
      const studentInCat = studentSession.transcript.filter(
        (t) => t.category === category,
      );
      const expertInCat = sim.transcript.filter((t) => t.category === category);
      return {
        category,
        studentTurns: studentInCat.length,
        studentMinutes: studentInCat.reduce((sum, t) => sum + t.turnCost, 0),
        expertTurns: expertInCat.length,
        expertMinutes: expertInCat.reduce((sum, t) => sum + t.turnCost, 0),
      };
    },
  ).filter((d) => d.studentTurns > 0 || d.expertTurns > 0);

  const divergenceHighlights: string[] = [];

  const firstExpertPivot = expertSteps.find((s) => s.isPivot);
  const firstStudentPivot = studentSession.transcript.find(
    (t) => questionById.get(t.questionId)?.isPivotQuestion,
  );
  if (firstExpertPivot) {
    if (!firstStudentPivot) {
      divergenceHighlights.push(
        `You did not uncover any diagnostic pivot question (the reference interview reached its first pivot by Turn ${firstExpertPivot.turnNumber}).`,
      );
    } else if (firstStudentPivot.turnNumber > firstExpertPivot.turnNumber + 3) {
      divergenceHighlights.push(
        `First diagnostic pivot arrived on Turn ${firstStudentPivot.turnNumber} (reference reached a pivot by Turn ${firstExpertPivot.turnNumber}).`,
      );
    } else {
      divergenceHighlights.push(
        `Good pacing: you uncovered your first diagnostic pivot by Turn ${firstStudentPivot.turnNumber}.`,
      );
    }
  }

  const lowYieldMinutes = studentSession.transcript
    .filter((t) => {
      const w = questionById.get(t.questionId)?.rubricWeight;
      return w === 'low-yield' || w === 'counterproductive';
    })
    .reduce((sum, t) => sum + t.turnCost, 0);
  if (lowYieldMinutes > 0) {
    divergenceHighlights.push(
      `Spent ${lowYieldMinutes} min on low-yield or counterproductive questions (reference path spent 0 min).`,
    );
  }

  const studentAdministeredSet = new Set(
    (studentSession.administeredScreenings ?? []).map((s) => s.abbreviation),
  );
  const missedOrderableScales = expertScreeningsOrdered.filter(
    (abbr) => !studentAdministeredSet.has(abbr),
  );
  if (missedOrderableScales.length > 0) {
    divergenceHighlights.push(
      `Reference encounter ordered targeted scale(s): ${missedOrderableScales.join(', ')}.`,
    );
  }

  const studentEarlyOpen = studentSession.transcript
    .slice(0, 5)
    .filter((t) => t.style === 'open-ended' || t.style === 'empathetic').length;
  const expertEarlyOpen = sim.transcript
    .slice(0, 5)
    .filter((t) => t.style === 'open-ended' || t.style === 'empathetic').length;
  if (studentEarlyOpen < expertEarlyOpen) {
    divergenceHighlights.push(
      `Early rapport pacing: ${studentEarlyOpen}/5 open-ended or empathetic turns in your opening 5 questions vs. ${expertEarlyOpen}/5 on the reference path.`,
    );
  }

  return {
    expertSteps,
    expertScreeningsOrdered,
    expertTotalTime: sim.timeElapsed,
    expertTotalTurns: sim.transcript.length,
    expertScore: expertDebrief.totalScore,
    studentTotalTime: studentSession.timeElapsed,
    studentTotalTurns: studentSession.transcript.length,
    domainComparison,
    divergenceHighlights: divergenceHighlights.slice(0, 4),
  };
}
