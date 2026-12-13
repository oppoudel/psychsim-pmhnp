import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { loadBuiltInCase } from '../data/cases/loader';
import {
  extractReviewItemsFromDebrief,
  mergeReviewQueue,
  scheduleReviewItem,
} from '../engine/reviewQueue';
import { scoreInterview } from '../engine/scoringEngine';
import {
  administerScreeningTool as engineAdministerScreening,
  askQuestion as engineAskQuestion,
  createInitialSession,
  selectClosingOption as engineSelectClosingOption,
  setDifferentialTag as engineSetDifferentialTag,
  toggleCriterion as engineToggleCriterion,
} from '../engine/simulationEngine';
import {
  AttemptHistoryRecord,
  CaseCompletionRecord,
  ClinicalCase,
  CompetencyId,
  DifferentialStatus,
  FormulationSubmission,
  InterviewMode,
  InterviewSessionState,
  ReviewQueueItem,
  ReviewRating,
} from '../types/clinical';

interface PsychSimState {
  completedCases: Record<string, CaseCompletionRecord>;
  attemptHistory: AttemptHistoryRecord[];
  customCases: ClinicalCase[];
  preferredMode: InterviewMode;
  recallMode: boolean;
  reviewQueue: ReviewQueueItem[];
  activeView: 'library' | 'workspace';
  activeSession: InterviewSessionState | null;
  loadedBuiltInCases: Record<string, ClinicalCase>;
  isLoadingCase: boolean;

  setPreferredMode: (mode: InterviewMode) => void;
  setRecallMode: (enabled: boolean) => void;
  rateReviewItem: (itemId: string, rating: ReviewRating) => void;
  dismissReviewItem: (itemId: string) => void;
  ensureCaseLoaded: (caseId: string) => Promise<ClinicalCase | undefined>;
  startCase: (caseId: string, mode?: InterviewMode) => Promise<void>;
  resumeActiveSession: () => Promise<void>;
  discardActiveSession: () => void;
  exitToLibrary: () => void;
  askQuestion: (questionId: string) => void;
  administerScreening: (abbreviation: string) => void;
  setDifferentialTag: (diagnosisId: string, status: DifferentialStatus) => void;
  toggleCriterion: (criterionId: string) => void;
  goToFormulation: () => void;
  returnToInterview: () => void;
  submitFormulation: (submission: FormulationSubmission) => void;
  selectClosingResponse: (optionId: string) => void;
  completeClosingAndScore: () => void;
  importCustomCase: (clinicalCase: ClinicalCase) => void;
  deleteCustomCase: (caseId: string) => void;
  findLoadedCaseById: (caseId: string) => ClinicalCase | undefined;
}

export const usePsychSimStore = create<PsychSimState>()(
  persist(
    (set, get) => ({
      completedCases: {},
      attemptHistory: [],
      customCases: [],
      preferredMode: 'coach',
      recallMode: false,
      reviewQueue: [],
      activeView: 'library',
      activeSession: null,
      loadedBuiltInCases: {},
      isLoadingCase: false,

      setPreferredMode: (mode) => set({ preferredMode: mode }),

      setRecallMode: (enabled) => set({ recallMode: enabled }),

      rateReviewItem: (itemId, rating) => {
        const now = new Date().toISOString();
        set((state) => ({
          reviewQueue: state.reviewQueue.map((item) =>
            item.id === itemId ? scheduleReviewItem(item, rating, now) : item,
          ),
        }));
      },

      dismissReviewItem: (itemId) => {
        set((state) => ({
          reviewQueue: state.reviewQueue.filter((item) => item.id !== itemId),
        }));
      },

      findLoadedCaseById: (caseId) => {
        const { customCases, loadedBuiltInCases } = get();
        return (
          customCases.find((c) => c.id === caseId) ?? loadedBuiltInCases[caseId]
        );
      },

      ensureCaseLoaded: async (caseId) => {
        const existing = get().findLoadedCaseById(caseId);
        if (existing) return existing;

        set({ isLoadingCase: true });
        try {
          const loaded = await loadBuiltInCase(caseId);
          if (loaded) {
            set((state) => ({
              loadedBuiltInCases: {
                ...state.loadedBuiltInCases,
                [caseId]: loaded,
              },
            }));
          }
          return loaded;
        } finally {
          set({ isLoadingCase: false });
        }
      },

      startCase: async (caseId, mode) => {
        const clinicalCase = await get().ensureCaseLoaded(caseId);
        if (!clinicalCase) return;
        const selectedMode = mode ?? get().preferredMode;
        const attemptNumber = (get().completedCases[caseId]?.attempts ?? 0) + 1;
        const sessionSeed = `${caseId}:attempt-${attemptNumber}`;
        const session = createInitialSession(
          clinicalCase,
          selectedMode,
          sessionSeed,
        );
        set({
          activeView: 'workspace',
          activeSession: session,
          preferredMode: selectedMode,
        });
      },

      resumeActiveSession: async () => {
        const { activeSession } = get();
        if (!activeSession) return;
        await get().ensureCaseLoaded(activeSession.caseId);
        set({ activeView: 'workspace' });
      },

      discardActiveSession: () => {
        set({ activeSession: null, activeView: 'library' });
      },

      exitToLibrary: () => {
        set({ activeView: 'library' });
      },

      askQuestion: (questionId) => {
        const { activeSession } = get();
        if (!activeSession) return;
        const clinicalCase = get().findLoadedCaseById(activeSession.caseId);
        if (!clinicalCase) return;

        const nextSession = engineAskQuestion(
          clinicalCase,
          activeSession,
          questionId,
        );
        set({ activeSession: nextSession });
      },

      administerScreening: (abbreviation) => {
        const { activeSession } = get();
        if (!activeSession) return;
        const clinicalCase = get().findLoadedCaseById(activeSession.caseId);
        if (!clinicalCase) return;

        const nextSession = engineAdministerScreening(
          clinicalCase,
          activeSession,
          abbreviation,
        );
        set({ activeSession: nextSession });
      },

      setDifferentialTag: (diagnosisId, status) => {
        const { activeSession } = get();
        if (!activeSession) return;
        set({
          activeSession: engineSetDifferentialTag(
            activeSession,
            diagnosisId,
            status,
          ),
        });
      },

      toggleCriterion: (criterionId) => {
        const { activeSession } = get();
        if (!activeSession) return;
        set({
          activeSession: engineToggleCriterion(activeSession, criterionId),
        });
      },

      goToFormulation: () => {
        const { activeSession } = get();
        if (!activeSession) return;
        set({
          activeSession: {
            ...activeSession,
            phase: 'formulation',
          },
        });
      },

      returnToInterview: () => {
        const { activeSession } = get();
        if (!activeSession) return;
        if (
          activeSession.mode === 'osce' &&
          activeSession.timeElapsed >= activeSession.timeBudget
        ) {
          return;
        }
        set({
          activeSession: {
            ...activeSession,
            phase: 'interview',
          },
        });
      },

      submitFormulation: (submission) => {
        const { activeSession } = get();
        if (!activeSession) return;
        set({
          activeSession: {
            ...activeSession,
            formulation: submission,
            phase: 'closing',
            selectedClosingOptionId: undefined,
          },
        });
      },

      selectClosingResponse: (optionId) => {
        const { activeSession } = get();
        if (!activeSession) return;
        set({
          activeSession: engineSelectClosingOption(activeSession, optionId),
        });
      },

      completeClosingAndScore: () => {
        const { activeSession, completedCases, attemptHistory, reviewQueue } =
          get();
        if (!activeSession || !activeSession.formulation) return;
        const clinicalCase = get().findLoadedCaseById(activeSession.caseId);
        if (!clinicalCase) return;

        const debrief = scoreInterview(
          clinicalCase,
          activeSession,
          activeSession.formulation,
        );
        const now = new Date().toISOString();
        const prev = completedCases[clinicalCase.id];
        const nextRecord: CaseCompletionRecord = {
          caseId: clinicalCase.id,
          bestScore: prev
            ? Math.max(prev.bestScore, debrief.totalScore)
            : debrief.totalScore,
          attempts: (prev?.attempts ?? 0) + 1,
          lastCompletedAt: now,
          lastMode: activeSession.mode,
          passedSafety: !debrief.criticalSafetyOmission,
          passedPharmacotherapy: !debrief.criticalContraindicationSelected,
          passedOsce: debrief.passedOsce,
        };

        const competencyScores = debrief.competencies.reduce(
          (acc, c) => {
            acc[c.id] = c.rawScore;
            return acc;
          },
          {} as Record<CompetencyId, number>,
        );

        const nextAttempt: AttemptHistoryRecord = {
          caseId: clinicalCase.id,
          completedAt: now,
          mode: activeSession.mode,
          totalScore: debrief.totalScore,
          passedOsce: debrief.passedOsce,
          criticalSafetyOmission: debrief.criticalSafetyOmission,
          criticalContraindicationSelected:
            debrief.criticalContraindicationSelected,
          competencyScores,
        };

        const extractedCards = extractReviewItemsFromDebrief(
          clinicalCase,
          debrief,
          now,
        );
        const nextReviewQueue = mergeReviewQueue(
          reviewQueue,
          extractedCards,
          now,
        );

        set({
          activeSession: {
            ...activeSession,
            phase: 'debrief',
            debrief,
          },
          completedCases: {
            ...completedCases,
            [clinicalCase.id]: nextRecord,
          },
          attemptHistory: [...attemptHistory, nextAttempt],
          reviewQueue: nextReviewQueue,
        });
      },

      importCustomCase: (clinicalCase) => {
        const { customCases } = get();
        const filtered = customCases.filter((c) => c.id !== clinicalCase.id);
        set({
          customCases: [...filtered, clinicalCase],
        });
      },

      deleteCustomCase: (caseId) => {
        const { customCases } = get();
        set({
          customCases: customCases.filter((c) => c.id !== caseId),
        });
      },
    }),
    {
      name: 'psychsim-storage-v2',
      partialize: (state) => ({
        completedCases: state.completedCases,
        attemptHistory: state.attemptHistory,
        customCases: state.customCases,
        preferredMode: state.preferredMode,
        recallMode: state.recallMode,
        reviewQueue: state.reviewQueue,
        activeSession: state.activeSession,
      }),
    },
  ),
);
