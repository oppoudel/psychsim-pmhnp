import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BUILT_IN_CASES } from '../data/cases';
import { scoreInterview } from '../engine/scoringEngine';
import {
  askQuestion as engineAskQuestion,
  createInitialSession,
  setDifferentialTag as engineSetDifferentialTag,
  toggleCriterion as engineToggleCriterion,
} from '../engine/simulationEngine';
import {
  CaseCompletionRecord,
  ClinicalCase,
  DifferentialStatus,
  FormulationSubmission,
  InterviewMode,
  InterviewSessionState,
} from '../types/clinical';

interface PsychSimState {
  completedCases: Record<string, CaseCompletionRecord>;
  customCases: ClinicalCase[];
  preferredMode: InterviewMode;
  activeView: 'library' | 'workspace';
  activeSession: InterviewSessionState | null;

  setPreferredMode: (mode: InterviewMode) => void;
  startCase: (caseId: string, mode?: InterviewMode) => void;
  exitToLibrary: () => void;
  askQuestion: (questionId: string) => void;
  setDifferentialTag: (diagnosisId: string, status: DifferentialStatus) => void;
  toggleCriterion: (criterionId: string) => void;
  goToFormulation: () => void;
  returnToInterview: () => void;
  submitFormulation: (submission: FormulationSubmission) => void;
  importCustomCase: (clinicalCase: ClinicalCase) => void;
  deleteCustomCase: (caseId: string) => void;
  getAllCases: () => ClinicalCase[];
  findCaseById: (caseId: string) => ClinicalCase | undefined;
}

export const usePsychSimStore = create<PsychSimState>()(
  persist(
    (set, get) => ({
      completedCases: {},
      customCases: [],
      preferredMode: 'coach',
      activeView: 'library',
      activeSession: null,

      setPreferredMode: (mode) => set({ preferredMode: mode }),

      getAllCases: () => {
        const { customCases } = get();
        return [...BUILT_IN_CASES, ...customCases];
      },

      findCaseById: (caseId) => {
        return get()
          .getAllCases()
          .find((c) => c.id === caseId);
      },

      startCase: (caseId, mode) => {
        const clinicalCase = get().findCaseById(caseId);
        if (!clinicalCase) return;
        const selectedMode = mode ?? get().preferredMode;
        const session = createInitialSession(clinicalCase, selectedMode);
        set({
          activeView: 'workspace',
          activeSession: session,
          preferredMode: selectedMode,
        });
      },

      exitToLibrary: () => {
        set({
          activeView: 'library',
          activeSession: null,
        });
      },

      askQuestion: (questionId) => {
        const { activeSession } = get();
        if (!activeSession) return;
        const clinicalCase = get().findCaseById(activeSession.caseId);
        if (!clinicalCase) return;

        const nextSession = engineAskQuestion(
          clinicalCase,
          activeSession,
          questionId,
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
        const { activeSession, completedCases } = get();
        if (!activeSession) return;
        const clinicalCase = get().findCaseById(activeSession.caseId);
        if (!clinicalCase) return;

        const debrief = scoreInterview(clinicalCase, activeSession, submission);
        const prev = completedCases[clinicalCase.id];
        const nextRecord: CaseCompletionRecord = {
          caseId: clinicalCase.id,
          bestScore: prev ? Math.max(prev.bestScore, debrief.totalScore) : debrief.totalScore,
          attempts: (prev?.attempts ?? 0) + 1,
          lastCompletedAt: new Date().toISOString(),
          lastMode: activeSession.mode,
          passedSafety: !debrief.criticalSafetyOmission,
        };

        set({
          activeSession: {
            ...activeSession,
            phase: 'debrief',
            formulation: submission,
            debrief,
          },
          completedCases: {
            ...completedCases,
            [clinicalCase.id]: nextRecord,
          },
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
      name: 'psychsim-storage-v1',
      partialize: (state) => ({
        completedCases: state.completedCases,
        customCases: state.customCases,
        preferredMode: state.preferredMode,
      }),
    },
  ),
);
