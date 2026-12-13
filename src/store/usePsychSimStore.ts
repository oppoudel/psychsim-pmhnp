import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { loadBuiltInCase } from '../data/cases/loader';
import { detectCognitiveBiases } from '../engine/cognitiveBiasDetector';
import { ProgressBackupPayload } from '../engine/portfolioAnalytics';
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
  OsceCircuitState,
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
  activeCircuit: OsceCircuitState | null;
  activeView: 'library' | 'workspace';
  activeSession: InterviewSessionState | null;
  loadedBuiltInCases: Record<string, ClinicalCase>;
  isLoadingCase: boolean;

  setPreferredMode: (mode: InterviewMode) => void;
  setRecallMode: (enabled: boolean) => void;
  rateReviewItem: (itemId: string, rating: ReviewRating) => void;
  enqueueReviewItems: (items: ReviewQueueItem[]) => void;
  dismissReviewItem: (itemId: string) => void;
  ensureCaseLoaded: (caseId: string) => Promise<ClinicalCase | undefined>;
  startCase: (caseId: string, mode?: InterviewMode) => Promise<void>;
  startOsceCircuit: (caseIds: string[], mode?: InterviewMode) => Promise<void>;
  openCircuitStationDebrief: (stationIndex: number) => Promise<void>;
  closeCircuitStationDebrief: () => void;
  exitCircuit: () => void;
  restoreProgressBackup: (payload: ProgressBackupPayload) => void;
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
      activeCircuit: null,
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

      enqueueReviewItems: (items) => {
        if (items.length === 0) return;
        const now = new Date().toISOString();
        set((state) => ({
          reviewQueue: mergeReviewQueue(state.reviewQueue, items, now),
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
          activeCircuit: null,
          activeView: 'workspace',
          activeSession: session,
          preferredMode: selectedMode,
        });
      },

      startOsceCircuit: async (caseIds, mode = 'osce') => {
        if (caseIds.length === 0) return;
        const firstId = caseIds[0];
        const firstCase = await get().ensureCaseLoaded(firstId);
        if (!firstCase) return;
        const attemptNumber =
          (get().completedCases[firstId]?.attempts ?? 0) + 1;
        const sessionSeed = `${firstId}:circuit-${attemptNumber}`;
        const session = createInitialSession(firstCase, mode, sessionSeed);
        const circuit: OsceCircuitState = {
          id: `circuit-${Date.now()}`,
          mode,
          stationCaseIds: caseIds,
          currentStationIndex: 0,
          completedStations: [],
          completed: false,
        };
        set({
          activeCircuit: circuit,
          activeView: 'workspace',
          activeSession: session,
          preferredMode: mode,
        });
      },

      openCircuitStationDebrief: async (stationIndex) => {
        const { activeCircuit } = get();
        if (!activeCircuit) return;
        const station = activeCircuit.completedStations[stationIndex];
        if (!station) return;
        await get().ensureCaseLoaded(station.caseId);
        set({
          activeCircuit: {
            ...activeCircuit,
            activeReviewStationIndex: stationIndex,
          },
          activeView: 'workspace',
          activeSession: station.sessionSnapshot,
        });
      },

      closeCircuitStationDebrief: () => {
        const { activeCircuit } = get();
        if (!activeCircuit) return;
        set({
          activeCircuit: {
            ...activeCircuit,
            activeReviewStationIndex: undefined,
          },
          activeView: 'workspace',
        });
      },

      exitCircuit: () => {
        set({
          activeCircuit: null,
          activeSession: null,
          activeView: 'library',
        });
      },

      restoreProgressBackup: (payload) => {
        set({
          completedCases: payload.completedCases,
          attemptHistory: payload.attemptHistory,
          reviewQueue: payload.reviewQueue,
          customCases: payload.customCases,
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
        if (activeSession.mode === 'osce') {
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

      completeClosingAndScore: async () => {
        const {
          activeSession,
          completedCases,
          attemptHistory,
          reviewQueue,
          activeCircuit,
        } = get();
        if (!activeSession || !activeSession.formulation) return;
        const clinicalCase = get().findLoadedCaseById(activeSession.caseId);
        if (!clinicalCase) return;

        const debrief = scoreInterview(
          clinicalCase,
          activeSession,
          activeSession.formulation,
        );
        const detectedBiasIds = detectCognitiveBiases(
          clinicalCase,
          activeSession,
          activeSession.formulation,
          debrief,
        ).map((b) => b.id);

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
          detectedBiasIds,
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

        const debriefSession: InterviewSessionState = {
          ...activeSession,
          phase: 'debrief',
          debrief,
        };

        if (activeCircuit && !activeCircuit.completed) {
          const stationResult = {
            caseId: clinicalCase.id,
            patientName: clinicalCase.patientProfile.name,
            timeElapsed: activeSession.timeElapsed,
            timeBudget: activeSession.timeBudget,
            formulation: activeSession.formulation,
            sessionSnapshot: debriefSession,
            debrief,
          };
          const nextCompletedStations = [
            ...activeCircuit.completedStations,
            stationResult,
          ];
          const nextStationIdx = activeCircuit.currentStationIndex + 1;

          if (nextStationIdx < activeCircuit.stationCaseIds.length) {
            const nextCaseId = activeCircuit.stationCaseIds[nextStationIdx];
            const nextCase = await get().ensureCaseLoaded(nextCaseId);
            if (nextCase) {
              const attemptNumber =
                (completedCases[nextCaseId]?.attempts ?? 0) + 1;
              const nextSession = createInitialSession(
                nextCase,
                activeCircuit.mode,
                `${nextCaseId}:circuit-${attemptNumber}`,
              );
              set({
                activeCircuit: {
                  ...activeCircuit,
                  currentStationIndex: nextStationIdx,
                  completedStations: nextCompletedStations,
                },
                activeSession: nextSession,
                completedCases: {
                  ...completedCases,
                  [clinicalCase.id]: nextRecord,
                },
                attemptHistory: [...attemptHistory, nextAttempt],
                reviewQueue: nextReviewQueue,
              });
              return;
            }
          }

          set({
            activeCircuit: {
              ...activeCircuit,
              completedStations: nextCompletedStations,
              completed: true,
              activeReviewStationIndex: undefined,
            },
            activeSession: debriefSession,
            completedCases: {
              ...completedCases,
              [clinicalCase.id]: nextRecord,
            },
            attemptHistory: [...attemptHistory, nextAttempt],
            reviewQueue: nextReviewQueue,
          });
          return;
        }

        set({
          activeSession: debriefSession,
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
        activeCircuit: state.activeCircuit,
        activeSession: state.activeSession,
      }),
    },
  ),
);
