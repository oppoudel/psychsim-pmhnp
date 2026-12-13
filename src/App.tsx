import { useEffect, useMemo, useState } from 'react';
import { CaseInspectorModal } from './components/CaseInspectorModal';
import { CaseLibrary } from './components/CaseLibrary';
import { ClosingCommunicationScreen } from './components/ClosingCommunicationScreen';
import { DebriefScreen } from './components/DebriefScreen';
import { FormulationScreen } from './components/FormulationScreen';
import { LayoutShell } from './components/LayoutShell';
import { ReviewDrillModal } from './components/ReviewDrillModal';
import { InterviewWorkspace } from './components/interview/InterviewWorkspace';
import { BUILT_IN_CASE_MANIFEST } from './data/cases/manifest';
import { useHashRouter } from './hooks/useHashRouter';
import { useTheme } from './hooks/useTheme';
import { usePsychSimStore } from './store/usePsychSimStore';
import { CaseSummary } from './types/clinical';

export function App() {
  const {
    completedCases,
    attemptHistory,
    customCases,
    preferredMode,
    recallMode,
    reviewQueue,
    activeView,
    activeSession,
    loadedBuiltInCases,
    isLoadingCase,
    setPreferredMode,
    setRecallMode,
    rateReviewItem,
    dismissReviewItem,
    ensureCaseLoaded,
    startCase,
    resumeActiveSession,
    discardActiveSession,
    exitToLibrary,
    askQuestion,
    administerScreening,
    setDifferentialTag,
    toggleCriterion,
    goToFormulation,
    returnToInterview,
    submitFormulation,
    selectClosingResponse,
    completeClosingAndScore,
    importCustomCase,
    deleteCustomCase,
  } = usePsychSimStore();

  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [reviewDrillMode, setReviewDrillMode] = useState<'due' | 'all' | null>(
    null,
  );
  const { resolvedTheme, toggleTheme } = useTheme();

  // Hydrate persisted activeSession case chunk after a page reload
  useEffect(() => {
    if (activeView === 'workspace' && activeSession) {
      void ensureCaseLoaded(activeSession.caseId);
    }
  }, [activeView, activeSession, ensureCaseLoaded]);

  const customSummaries: CaseSummary[] = useMemo(
    () =>
      customCases.map((c) => ({
        id: c.id,
        caseNumber: c.caseNumber,
        title: c.title,
        difficulty: c.difficulty,
        estimatedMinutes: c.estimatedMinutes,
        timeBudgetMinutes: c.timeBudgetMinutes,
        clinicalDomainTag: c.clinicalDomainTag,
        chiefComplaint: c.chiefComplaint,
        patientName: c.patientProfile.name,
        patientAge: c.patientProfile.age,
        patientPronouns: c.patientProfile.pronouns,
        setting: c.patientProfile.setting,
        riskLevel: c.hiddenDiagnosis.riskLevel,
      })),
    [customCases],
  );

  const allSummaries = useMemo(
    () => [...BUILT_IN_CASE_MANIFEST, ...customSummaries],
    [customSummaries],
  );

  const customCaseIds = useMemo(
    () => new Set(customCases.map((c) => c.id)),
    [customCases],
  );

  const validCaseIds = useMemo(
    () => new Set(allSummaries.map((c) => c.id)),
    [allSummaries],
  );

  useHashRouter({
    activeView,
    activeSession,
    preferredMode,
    validCaseIds,
    onStartCase: startCase,
    onResumeSession: resumeActiveSession,
    onExitToLibrary: exitToLibrary,
    onReturnToInterview: returnToInterview,
  });

  const activeCase = useMemo(() => {
    if (!activeSession) return undefined;
    return (
      customCases.find((c) => c.id === activeSession.caseId) ??
      loadedBuiltInCases[activeSession.caseId]
    );
  }, [customCases, loadedBuiltInCases, activeSession]);

  return (
    <>
      <LayoutShell
        activeCase={activeView === 'workspace' ? activeCase : undefined}
        activeMode={
          activeView === 'workspace' && activeSession
            ? activeSession.mode
            : undefined
        }
        activePhase={
          activeView === 'workspace' && activeSession
            ? activeSession.phase
            : undefined
        }
        theme={resolvedTheme}
        onToggleTheme={toggleTheme}
        onExitToLibrary={activeView === 'workspace' ? exitToLibrary : undefined}
      >
        {activeView === 'workspace' && activeSession && !activeCase ? (
          <div className="flex flex-1 items-center justify-center p-12 text-clinical-body text-[var(--text-muted)]">
            {isLoadingCase
              ? 'Loading clinical case scenario...'
              : 'Unable to load clinical case.'}
          </div>
        ) : activeView === 'library' || !activeSession || !activeCase ? (
          <CaseLibrary
            cases={allSummaries}
            customCaseIds={customCaseIds}
            completedCases={completedCases}
            attemptHistory={attemptHistory}
            activeSession={activeSession}
            preferredMode={preferredMode}
            reviewQueue={reviewQueue}
            onSelectMode={setPreferredMode}
            onStartCase={(id, mode) => void startCase(id, mode)}
            onResumeSession={() => void resumeActiveSession()}
            onDiscardSession={discardActiveSession}
            onOpenInspector={() => setInspectorOpen(true)}
            onOpenReviewDrill={setReviewDrillMode}
          />
        ) : activeSession.phase === 'interview' ? (
          <InterviewWorkspace
            clinicalCase={activeCase}
            session={activeSession}
            recallMode={recallMode}
            onToggleRecallMode={setRecallMode}
            onAskQuestion={askQuestion}
            onAdministerScreening={administerScreening}
            onSetDifferentialTag={setDifferentialTag}
            onToggleCriterion={toggleCriterion}
            onConcludeInterview={goToFormulation}
          />
        ) : activeSession.phase === 'formulation' ? (
          <FormulationScreen
            clinicalCase={activeCase}
            session={activeSession}
            onReturnToInterview={returnToInterview}
            onSubmitFormulation={submitFormulation}
          />
        ) : activeSession.phase === 'closing' ? (
          <ClosingCommunicationScreen
            clinicalCase={activeCase}
            session={activeSession}
            onSelectOption={selectClosingResponse}
            onCompleteDebrief={completeClosingAndScore}
          />
        ) : activeSession.debrief ? (
          <DebriefScreen
            clinicalCase={activeCase}
            session={activeSession}
            debrief={activeSession.debrief}
            onRetryCase={() => void startCase(activeCase.id, activeSession.mode)}
            onReturnToLibrary={exitToLibrary}
          />
        ) : null}
      </LayoutShell>

      <CaseInspectorModal
        isOpen={inspectorOpen}
        onClose={() => setInspectorOpen(false)}
        caseSummaries={allSummaries}
        customCases={customCases}
        onLoadBuiltInCase={ensureCaseLoaded}
        onImportCase={importCustomCase}
        onDeleteCustomCase={deleteCustomCase}
      />

      <ReviewDrillModal
        mode={reviewDrillMode}
        reviewQueue={reviewQueue}
        onRateItem={rateReviewItem}
        onDismissItem={dismissReviewItem}
        onClose={() => setReviewDrillMode(null)}
      />
    </>
  );
}

export default App;
