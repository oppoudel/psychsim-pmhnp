import {
  AdministeredScreeningRecord,
  ClinicalCase,
  ClinicalClue,
  DifferentialStatus,
  InterviewMode,
  InterviewSessionState,
  MseUpdateEntry,
  QuestionNode,
  RapportTier,
  TranscriptEntry,
} from '../types/clinical';
import {
  getScreeningAvailability,
  SCREENING_TOOL_CATALOG,
} from './screeningCatalog';

export const INITIAL_RAPPORT = 45;
export const OPEN_RAPPORT_THRESHOLD = 55;
export const RAPPORT_MIN = 0;
export const RAPPORT_MAX = 100;

export function clampRapport(value: number): number {
  return Math.max(RAPPORT_MIN, Math.min(RAPPORT_MAX, Math.round(value)));
}

export function getRapportTier(rapport: number): RapportTier {
  if (rapport < 35) return 'Guarded';
  if (rapport < 55) return 'Neutral';
  if (rapport < 80) return 'Engaged';
  return 'Trusting';
}

export function createInitialSession(
  clinicalCase: ClinicalCase,
  mode: InterviewMode,
  sessionSeed?: string,
): InterviewSessionState {
  const differentialTags: Record<string, DifferentialStatus> = {};
  for (const dx of clinicalCase.possibleDiagnoses) {
    differentialTags[dx.id] = 'unreviewed';
  }

  const intakeScreenings: AdministeredScreeningRecord[] = (
    clinicalCase.screeningTools ?? []
  )
    .filter((tool) => getScreeningAvailability(tool) === 'intake')
    .map((tool) => ({
      id: tool.id,
      abbreviation: tool.abbreviation,
      toolName: tool.toolName,
      score: tool.score,
      severity: tool.severity,
      status: tool.status,
      keyFindings: tool.keyFindings,
      clinicalSignificance: tool.clinicalSignificance,
      isCaseTargeted: true,
      turnAdministered: 0,
    }));

  return {
    caseId: clinicalCase.id,
    mode,
    sessionSeed: sessionSeed ?? `${clinicalCase.id}:attempt-1`,
    rapport: INITIAL_RAPPORT,
    peakRapport: INITIAL_RAPPORT,
    timeElapsed: 0,
    timeBudget: clinicalCase.timeBudgetMinutes,
    askedQuestionIds: [],
    transcript: [],
    discoveredClues: [],
    mseUpdates: [],
    administeredScreenings: intakeScreenings,
    differentialTags,
    checkedCriteriaIds: [],
    phase: 'interview',
  };
}

export interface UnlockEvaluation {
  unlocked: boolean;
  missingQuestionIds: string[];
  missingRapport: number;
}

export function evaluateUnlockStatus(
  question: QuestionNode,
  askedSet: ReadonlySet<string>,
  rapport: number,
): UnlockEvaluation {
  const cond = question.unlockConditions;
  if (!cond) {
    return { unlocked: true, missingQuestionIds: [], missingRapport: 0 };
  }

  const missingQuestionIds = (cond.requiredQuestionIds ?? []).filter(
    (id) => !askedSet.has(id),
  );
  const minRapport = cond.minRapport ?? 0;
  const missingRapport = rapport < minRapport ? minRapport - rapport : 0;

  return {
    unlocked: missingQuestionIds.length === 0 && missingRapport === 0,
    missingQuestionIds,
    missingRapport,
  };
}

export interface LockedQuestionInfo {
  question: QuestionNode;
  missingQuestionIds: string[];
  missingRapport: number;
}

export interface QuestionPartitions {
  available: QuestionNode[];
  locked: LockedQuestionInfo[];
  asked: QuestionNode[];
}

export function getQuestionPartitions(
  clinicalCase: ClinicalCase,
  state: InterviewSessionState,
): QuestionPartitions {
  const askedSet = new Set(state.askedQuestionIds);
  const available: QuestionNode[] = [];
  const locked: LockedQuestionInfo[] = [];
  const asked: QuestionNode[] = [];

  for (const q of clinicalCase.questions) {
    if (askedSet.has(q.id)) {
      asked.push(q);
      continue;
    }
    const status = evaluateUnlockStatus(q, askedSet, state.rapport);
    if (status.unlocked) {
      available.push(q);
    } else {
      locked.push({
        question: q,
        missingQuestionIds: status.missingQuestionIds,
        missingRapport: status.missingRapport,
      });
    }
  }

  return { available, locked, asked };
}

export function isTimeExpired(state: InterviewSessionState): boolean {
  return state.mode === 'osce' && state.timeElapsed >= state.timeBudget;
}

export function computeEffectiveRapportDelta(
  question: QuestionNode,
  state: InterviewSessionState,
): number {
  let delta = question.rapportDelta;

  // Penalize abrupt/leading interviewing early or when rapport is still low
  const isPrematureClosed =
    question.style === 'closed-ended' &&
    state.askedQuestionIds.length < 3 &&
    question.rapportDelta <= 0;

  if (
    state.rapport < INITIAL_RAPPORT &&
    (question.style === 'leading' || isPrematureClosed)
  ) {
    delta -= 5;
  }

  return delta;
}

export function askQuestion(
  clinicalCase: ClinicalCase,
  state: InterviewSessionState,
  questionId: string,
): InterviewSessionState {
  if (state.phase !== 'interview') {
    throw new Error('Cannot ask questions outside the interview phase.');
  }
  if (isTimeExpired(state)) {
    throw new Error('OSCE time budget has expired. Proceed to diagnostic formulation.');
  }

  const question = clinicalCase.questions.find((q) => q.id === questionId);
  if (!question) {
    throw new Error(`Question "${questionId}" not found in case "${clinicalCase.id}".`);
  }

  const askedSetBefore = new Set(state.askedQuestionIds);
  if (askedSetBefore.has(questionId)) {
    throw new Error(`Question "${questionId}" has already been asked.`);
  }

  const unlockCheck = evaluateUnlockStatus(question, askedSetBefore, state.rapport);
  if (!unlockCheck.unlocked) {
    throw new Error(`Question "${questionId}" is currently locked.`);
  }

  // Track which remaining questions were locked prior to this turn
  const lockedBeforeIds = new Set<string>();
  for (const candidate of clinicalCase.questions) {
    if (candidate.id === questionId || askedSetBefore.has(candidate.id)) continue;
    const status = evaluateUnlockStatus(candidate, askedSetBefore, state.rapport);
    if (!status.unlocked) {
      lockedBeforeIds.add(candidate.id);
    }
  }

  const rapportBefore = state.rapport;
  const effectiveDelta = computeEffectiveRapportDelta(question, state);
  const rapportAfter = clampRapport(rapportBefore + effectiveDelta);
  const peakRapport = Math.max(state.peakRapport, rapportAfter);
  const responseTier: 'guarded' | 'open' =
    rapportAfter >= OPEN_RAPPORT_THRESHOLD ? 'open' : 'guarded';
  const patientResponse = question.responses[responseTier];

  const askedQuestionIds = [...state.askedQuestionIds, questionId];
  const askedSetAfter = new Set(askedQuestionIds);

  // Determine which previously locked questions are now unlocked
  const unlockedQuestionIds: string[] = [];
  const unlockedCategories: Record<string, number> = {};
  for (const candidate of clinicalCase.questions) {
    if (!lockedBeforeIds.has(candidate.id) || askedSetAfter.has(candidate.id)) {
      continue;
    }
    const statusAfter = evaluateUnlockStatus(candidate, askedSetAfter, rapportAfter);
    if (statusAfter.unlocked) {
      unlockedQuestionIds.push(candidate.id);
      unlockedCategories[candidate.category] =
        (unlockedCategories[candidate.category] ?? 0) + 1;
    }
  }

  const turnNumber = state.transcript.length + 1;

  // Deduplicate discovered clues while preserving discovery order
  const existingClueIds = new Set(state.discoveredClues.map((c) => c.id));
  const newlyDiscoveredClues: ClinicalClue[] = [];
  for (const clue of question.revealedClues) {
    if (!existingClueIds.has(clue.id)) {
      existingClueIds.add(clue.id);
      newlyDiscoveredClues.push(clue);
    }
  }

  const mseUpdates: MseUpdateEntry[] = question.mseUpdate
    ? [
        ...state.mseUpdates,
        {
          turnNumber,
          questionId,
          observation: question.mseUpdate,
        },
      ]
    : state.mseUpdates;

  const entry: TranscriptEntry = {
    turnNumber,
    questionId,
    category: question.category,
    promptText: question.promptText,
    style: question.style,
    turnCost: question.turnCost,
    rapportBefore,
    rapportAfter,
    rapportDeltaApplied: rapportAfter - rapportBefore,
    responseTier,
    patientResponse,
    revealedClues: question.revealedClues,
    mseUpdate: question.mseUpdate,
    unlockedQuestionIds,
    unlockedCategories,
  };

  return {
    ...state,
    rapport: rapportAfter,
    peakRapport,
    timeElapsed: state.timeElapsed + question.turnCost,
    askedQuestionIds,
    transcript: [...state.transcript, entry],
    discoveredClues: [...state.discoveredClues, ...newlyDiscoveredClues],
    mseUpdates,
  };
}

export function setDifferentialTag(
  state: InterviewSessionState,
  diagnosisId: string,
  status: DifferentialStatus,
): InterviewSessionState {
  return {
    ...state,
    differentialTags: {
      ...state.differentialTags,
      [diagnosisId]: status,
    },
  };
}

export function toggleCriterion(
  state: InterviewSessionState,
  criterionId: string,
): InterviewSessionState {
  const exists = state.checkedCriteriaIds.includes(criterionId);
  return {
    ...state,
    checkedCriteriaIds: exists
      ? state.checkedCriteriaIds.filter((id) => id !== criterionId)
      : [...state.checkedCriteriaIds, criterionId],
  };
}

export function administerScreeningTool(
  clinicalCase: ClinicalCase,
  state: InterviewSessionState,
  abbreviation: string,
): InterviewSessionState {
  if (state.phase !== 'interview') {
    throw new Error('Cannot administer screening tools outside the interview phase.');
  }
  if (isTimeExpired(state)) {
    throw new Error('OSCE time budget has expired. Proceed to diagnostic formulation.');
  }
  const existing = (state.administeredScreenings ?? []).some(
    (s) => s.abbreviation.toLowerCase() === abbreviation.toLowerCase(),
  );
  if (existing) {
    throw new Error(`Screening tool "${abbreviation}" has already been administered.`);
  }

  const caseTool = (clinicalCase.screeningTools ?? []).find(
    (t) => t.abbreviation.toLowerCase() === abbreviation.toLowerCase(),
  );
  const turnAdministered = state.transcript.length;

  let record: AdministeredScreeningRecord;
  let turnCost = 1;

  if (caseTool) {
    turnCost = caseTool.turnCost ?? 1;
    record = {
      id: caseTool.id,
      abbreviation: caseTool.abbreviation,
      toolName: caseTool.toolName,
      score: caseTool.score,
      severity: caseTool.severity,
      status: caseTool.status,
      keyFindings: caseTool.keyFindings,
      clinicalSignificance: caseTool.clinicalSignificance,
      isCaseTargeted: true,
      turnAdministered,
    };
  } else {
    const catalogEntry = SCREENING_TOOL_CATALOG.find(
      (c) => c.abbreviation.toLowerCase() === abbreviation.toLowerCase(),
    );
    if (!catalogEntry) {
      throw new Error(`Unknown screening tool "${abbreviation}".`);
    }
    record = {
      id: `scr-cat-${catalogEntry.abbreviation.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
      abbreviation: catalogEntry.abbreviation,
      toolName: catalogEntry.toolName,
      score: catalogEntry.defaultScore,
      severity: catalogEntry.defaultSeverity,
      status: 'negative',
      keyFindings: [catalogEntry.defaultFinding],
      clinicalSignificance: catalogEntry.defaultSignificance,
      isCaseTargeted: false,
      turnAdministered,
    };
  }

  return {
    ...state,
    timeElapsed: state.timeElapsed + turnCost,
    administeredScreenings: [...(state.administeredScreenings ?? []), record],
  };
}

export function selectClosingOption(
  state: InterviewSessionState,
  optionId: string,
): InterviewSessionState {
  if (state.selectedClosingOptionId) {
    return state;
  }
  return {
    ...state,
    selectedClosingOptionId: optionId,
  };
}
