export type Difficulty = 'Foundational' | 'Intermediate' | 'Complex';

export type QuestionCategory =
  | 'HPI & Symptoms'
  | 'Mood & Mania'
  | 'Safety & Risk'
  | 'Psychosis & Trauma'
  | 'Medical & Substance'
  | 'Psychosocial & Family';

export const QUESTION_CATEGORIES: QuestionCategory[] = [
  'HPI & Symptoms',
  'Mood & Mania',
  'Safety & Risk',
  'Psychosis & Trauma',
  'Medical & Substance',
  'Psychosocial & Family',
];

export type QuestionStyle =
  | 'open-ended'
  | 'focused'
  | 'closed-ended'
  | 'leading'
  | 'empathetic';

export type RubricWeight =
  | 'critical'
  | 'high'
  | 'standard'
  | 'low-yield'
  | 'counterproductive';

export type RiskLevel = 'Low' | 'Moderate' | 'High';

export type SafetyFactorKey =
  | 'ideation'
  | 'intent'
  | 'plan'
  | 'means'
  | 'protective_factors';

export const SAFETY_FACTOR_LABELS: Record<SafetyFactorKey, string> = {
  ideation: 'Suicidal / Violent Ideation',
  intent: 'Active Intent to Act',
  plan: 'Specific Plan or Preparation',
  means: 'Access to Lethal Means',
  protective_factors: 'Protective Factors & Reasons for Living',
};

export type InterviewMode = 'coach' | 'osce';

export type RapportTier = 'Guarded' | 'Neutral' | 'Engaged' | 'Trusting';

export type DifferentialStatus =
  | 'unreviewed'
  | 'Leading'
  | 'Active Rule-Out'
  | 'Ruled Out';

export type WorkupCategory =
  | 'Labs & Medical'
  | 'Safety & Disposition'
  | 'Pharmacotherapy & Planning'
  | 'Collateral & Assessment';

export interface ClinicalClue {
  id: string;
  label: string;
  domain: QuestionCategory;
  supportsDiagnoses: string[];
  rulesOutDiagnoses: string[];
  isRedFlag: boolean;
}

export interface UnlockConditions {
  requiredQuestionIds?: string[];
  minRapport?: number;
  hint?: string;
}

export interface QuestionResponses {
  guarded: string;
  open: string;
}

export interface QuestionNode {
  id: string;
  category: QuestionCategory;
  promptText: string;
  style: QuestionStyle;
  turnCost: number;
  rapportDelta: number;
  unlockConditions?: UnlockConditions;
  responses: QuestionResponses;
  revealedClues: ClinicalClue[];
  mseUpdate?: string;
  rubricWeight: RubricWeight;
  clinicalRationale: string;
  isPivotQuestion?: boolean;
  pivotTitle?: string;
}

export interface PatientVitals {
  bp: string;
  hr: string;
  rr: string;
  temp: string;
  spo2: string;
  weight?: string;
  bmi?: string;
}

export interface InitialMSE {
  appearance: string;
  behavior: string;
  speech: string;
  mood: string;
  affect: string;
  thoughtProcess: string;
  thoughtContent: string;
  perceptions: string;
  cognition: string;
  insightJudgment: string;
}

export interface PatientProfile {
  name: string;
  age: number;
  pronouns: string;
  occupation: string;
  setting: string;
  vitals: PatientVitals;
  initialMSE: InitialMSE;
}

export interface DiagnosticCriterion {
  id: string;
  group: string;
  label: string;
  linkedClueIds?: string[];
}

export interface DiagnosisOption {
  id: string;
  name: string;
  dsmCode: string;
  category: string;
}

export interface WorkupOption {
  id: string;
  label: string;
  category: WorkupCategory;
  isRecommended: boolean;
  isContraindicated?: boolean;
  rationale: string;
}

export type ScreeningStatus =
  | 'positive'
  | 'elevated'
  | 'borderline'
  | 'negative';

export type ScreeningAvailability = 'intake' | 'orderable';

export interface ScreeningToolFinding {
  id: string;
  toolName: string;
  abbreviation: string;
  score: string;
  severity: string;
  status: ScreeningStatus;
  keyFindings: string[];
  clinicalSignificance: string;
  availability?: ScreeningAvailability;
  turnCost?: number;
}

export interface AdministeredScreeningRecord {
  id: string;
  abbreviation: string;
  toolName: string;
  score: string;
  severity: string;
  status: ScreeningStatus;
  keyFindings: string[];
  clinicalSignificance: string;
  isCaseTargeted: boolean;
  turnAdministered: number;
}

export type ClosingStyle =
  | 'therapeutic'
  | 'jargon'
  | 'dismissive'
  | 'acquiescent';

export interface ClosingOption {
  id: string;
  text: string;
  style: ClosingStyle;
  isRecommended: boolean;
  patientReaction: string;
  feedback: string;
}

export interface ClosingCommunicationPrompt {
  contextLabel: string;
  patientPushback: string;
  options: ClosingOption[];
}

export interface HiddenDiagnosis {
  primaryDiagnosisId: string;
  keyRuleOutIds: string[];
  riskLevel: RiskLevel;
  expectedRiskFactors: SafetyFactorKey[];
  recommendedWorkupIds: string[];
  teachingSummary: string;
}

export interface ClinicalCase {
  id: string;
  caseNumber?: number;
  title: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  timeBudgetMinutes: number;
  clinicalDomainTag: string;
  chiefComplaint: string;
  patientProfile: PatientProfile;
  screeningTools?: ScreeningToolFinding[];
  closingPrompt?: ClosingCommunicationPrompt;
  hiddenDiagnosis: HiddenDiagnosis;
  questions: QuestionNode[];
  criteriaChecklist: DiagnosticCriterion[];
  possibleDiagnoses: DiagnosisOption[];
  workupOptions: WorkupOption[];
}

export interface CaseSummary {
  id: string;
  caseNumber?: number;
  title: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  timeBudgetMinutes: number;
  clinicalDomainTag: string;
  chiefComplaint: string;
  patientName: string;
  patientAge: number;
  patientPronouns: string;
  setting: string;
  riskLevel: RiskLevel;
}

export interface TranscriptEntry {
  turnNumber: number;
  questionId: string;
  category: QuestionCategory;
  promptText: string;
  style: QuestionStyle;
  turnCost: number;
  rapportBefore: number;
  rapportAfter: number;
  rapportDeltaApplied: number;
  responseTier: 'guarded' | 'open';
  patientResponse: string;
  revealedClues: ClinicalClue[];
  mseUpdate?: string;
  unlockedQuestionIds: string[];
  unlockedCategories: Record<string, number>;
}

export interface MseUpdateEntry {
  turnNumber: number;
  questionId: string;
  observation: string;
}

export interface FormulationSubmission {
  primaryDiagnosisId: string;
  ruleOutIds: string[];
  riskLevel: RiskLevel;
  riskFactors: SafetyFactorKey[];
  workupIds: string[];
}

export interface InterviewSessionState {
  caseId: string;
  mode: InterviewMode;
  sessionSeed?: string;
  rapport: number;
  peakRapport: number;
  timeElapsed: number;
  timeBudget: number;
  askedQuestionIds: string[];
  transcript: TranscriptEntry[];
  discoveredClues: ClinicalClue[];
  mseUpdates: MseUpdateEntry[];
  administeredScreenings: AdministeredScreeningRecord[];
  differentialTags: Record<string, DifferentialStatus>;
  checkedCriteriaIds: string[];
  phase: 'interview' | 'formulation' | 'closing' | 'debrief';
  formulation?: FormulationSubmission;
  selectedClosingOptionId?: string;
  debrief?: DebriefReport;
}

export type CompetencyId =
  | 'technique'
  | 'symptoms'
  | 'differential'
  | 'safety'
  | 'accuracy';

export interface CompetencyScore {
  id: CompetencyId;
  label: string;
  weightPercent: number;
  rawScore: number;
  weightedPoints: number;
  summary: string;
  highlights: string[];
}

export interface PivotMapItem {
  questionId: string;
  title: string;
  category: QuestionCategory;
  uncovered: boolean;
  revealedClueLabels: string[];
  clinicalRationale: string;
}

export interface FormulationReview {
  primaryDiagnosisCorrect: boolean;
  selectedPrimaryDiagnosisName: string;
  expectedPrimaryDiagnosisName: string;
  riskLevelExact: boolean;
  selectedRiskLevel: RiskLevel;
  expectedRiskLevel: RiskLevel;
  matchedRuleOutIds: string[];
  missedRuleOutIds: string[];
  matchedWorkupIds: string[];
  missedWorkupIds: string[];
  contraindicatedWorkupIds: string[];
}

export interface DebriefReport {
  totalScore: number;
  passedOsce: boolean;
  gradeLabel: string;
  criticalSafetyOmission: boolean;
  criticalContraindicationSelected: boolean;
  missedSafetyQuestions: QuestionNode[];
  competencies: CompetencyScore[];
  missedCriticalAndHighQuestions: QuestionNode[];
  pivotMap: PivotMapItem[];
  formulationReview: FormulationReview;
  closingReview?: {
    selectedOption: ClosingOption;
    recommendedOption: ClosingOption;
    matched: boolean;
  };
  screeningReview: {
    orderedTargetedCount: number;
    totalTargetedOrderable: number;
    orderedDistractorCount: number;
  };
}

export interface CaseCompletionRecord {
  caseId: string;
  bestScore: number;
  attempts: number;
  lastCompletedAt: string;
  lastMode: InterviewMode;
  passedSafety: boolean;
  passedPharmacotherapy?: boolean;
  passedOsce?: boolean;
}

export type CognitiveBiasId =
  | 'anchoring-confirmation'
  | 'premature-closure'
  | 'diagnostic-overshadowing'
  | 'shotgun-workup';

export interface AttemptHistoryRecord {
  caseId: string;
  completedAt: string;
  mode: InterviewMode;
  totalScore: number;
  passedOsce: boolean;
  criticalSafetyOmission: boolean;
  criticalContraindicationSelected?: boolean;
  detectedBiasIds?: CognitiveBiasId[];
  competencyScores: Record<CompetencyId, number>;
}

export interface CircuitStationResult {
  caseId: string;
  patientName: string;
  timeElapsed: number;
  timeBudget: number;
  formulation: FormulationSubmission;
  sessionSnapshot: InterviewSessionState;
  debrief: DebriefReport;
}

export interface OsceCircuitState {
  id: string;
  mode: InterviewMode;
  stationCaseIds: string[];
  currentStationIndex: number;
  completedStations: CircuitStationResult[];
  completed: boolean;
  activeReviewStationIndex?: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  reachableCount: number;
  totalQuestions: number;
}

export type ReviewCardKind =
  | 'missed-question'
  | 'diagnostic-pivot'
  | 'contraindicated-trap';

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export interface ReviewQueueItem {
  id: string;
  caseId: string;
  caseTitle: string;
  patientSummary: string;
  chiefComplaint: string;
  kind: ReviewCardKind;
  promptHeading: string;
  promptCue: string;
  answerTitle: string;
  answerDetail: string;
  categoryTag: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  dueAt: string;
  lastReviewedAt?: string;
}
