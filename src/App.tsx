import { useEffect, useMemo, useState } from 'react';
import { CaseInspectorModal } from './components/CaseInspectorModal';
import { CaseLibrary } from './components/CaseLibrary';
import { CircuitSummaryScreen } from './components/CircuitSummaryScreen';
import { ClosingCommunicationScreen } from './components/ClosingCommunicationScreen';
import { DebriefScreen } from './components/DebriefScreen';
import { FormulationScreen } from './components/FormulationScreen';
import { LayoutShell } from './components/LayoutShell';
import { PharmacologyDrillModal } from './components/PharmacologyDrillModal';
import { PortfolioAndBackupModal } from './components/PortfolioAndBackupModal';
import { ReviewDrillModal } from './components/ReviewDrillModal';
import { ScriptConcordanceModal } from './components/ScriptConcordanceModal';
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
    activeCircuit,
    activeView,
    activeSession,
    loadedBuiltInCases,
    isLoadingCase,
    setPreferredMode,
    setRecallMode,
    rateReviewItem,
    enqueueReviewItems,
    dismissReviewItem,
    ensureCaseLoaded,
    startCase,
    startOsceCircuit,
    openCircuitStationDebrief,
    closeCircuitStationDebrief,
    exitCircuit,
    restoreProgressBackup,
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
  const [sctOpen, setSctOpen] = useState(false);
  const [pharmOpen, setPharmOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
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

  const completedCaseIds = useMemo(
    () => new Set(Object.keys(completedCases)),
    [completedCases],
  );

  useHashRouter({
    activeView,
    activeSession,
    preferredMode,
    validCaseIds,
    onStartCase: startCase,
    onStartCircuit: startOsceCircuit,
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

  const showCircuitSummary =
    activeView === 'workspace' &&
    Boolean(activeCircuit?.completed) &&
    activeCircuit?.activeReviewStationIndex === undefined;

  const isReviewingCircuitStation =
    activeView === 'workspace' &&
    Boolean(activeCircuit?.completed) &&
    activeCircuit?.activeReviewStationIndex !== undefined;

  return (
    <>
      <LayoutShell
        activeCase={
          activeView === 'workspace' && !showCircuitSummary
            ? activeCase
            : undefined
        }
        activeMode={
          activeView === 'workspace' && activeSession && !showCircuitSummary
            ? activeSession.mode
            : undefined
        }
        activePhase={
          activeView === 'workspace' && activeSession && !showCircuitSummary
            ? activeSession.phase
            : undefined
        }
        circuitProgress={
          activeView === 'workspace' && activeCircuit
            ? {
                current: activeCircuit.currentStationIndex + 1,
                total: activeCircuit.stationCaseIds.length,
                completed: activeCircuit.completed,
              }
            : undefined
        }
        theme={resolvedTheme}
        onToggleTheme={toggleTheme}
        onExitToLibrary={activeView === 'workspace' ? exitToLibrary : undefined}
      >
        {showCircuitSummary && activeCircuit ? (
          <CircuitSummaryScreen
            circuit={activeCircuit}
            onInspectStationDebrief={(idx) =>
              void openCircuitStationDebrief(idx)
            }
            onExitCircuit={exitCircuit}
          />
        ) : activeView === 'workspace' && activeSession && !activeCase ? (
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
            onStartOsceCircuit={(ids, mode) => void startOsceCircuit(ids, mode)}
            onResumeSession={() => void resumeActiveSession()}
            onDiscardSession={discardActiveSession}
            onOpenInspector={() => setInspectorOpen(true)}
            onOpenReviewDrill={setReviewDrillMode}
            onOpenScriptConcordance={() => setSctOpen(true)}
            onOpenPharmacologyDrill={() => setPharmOpen(true)}
            onOpenPortfolio={() => setPortfolioOpen(true)}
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
            onCompleteDebrief={() => void completeClosingAndScore()}
          />
        ) : activeSession.debrief ? (
          <DebriefScreen
            clinicalCase={activeCase}
            session={activeSession}
            debrief={activeSession.debrief}
            circuitReviewMode={isReviewingCircuitStation}
            onReturnToCircuit={closeCircuitStationDebrief}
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
        completedCaseIds={completedCaseIds}
        onLoadBuiltInCase={ensureCaseLoaded}
        onImportCase={importCustomCase}
        onDeleteCustomCase={deleteCustomCase}
        onLaunchPackCircuit={(ids, mode) => void startOsceCircuit(ids, mode)}
      />

      <ReviewDrillModal
        mode={reviewDrillMode}
        reviewQueue={reviewQueue}
        onRateItem={rateReviewItem}
        onDismissItem={dismissReviewItem}
        onClose={() => setReviewDrillMode(null)}
      />

      <ScriptConcordanceModal
        isOpen={sctOpen}
        caseSummaries={allSummaries}
        customCases={customCases}
        onLoadBuiltInCase={ensureCaseLoaded}
        onClose={() => setSctOpen(false)}
      />

      <PharmacologyDrillModal
        isOpen={pharmOpen}
        caseSummaries={allSummaries}
        customCases={customCases}
        onLoadBuiltInCase={ensureCaseLoaded}
        onEnqueueReviewItems={enqueueReviewItems}
        onClose={() => setPharmOpen(false)}
      />

      <PortfolioAndBackupModal
        isOpen={portfolioOpen}
        onClose={() => setPortfolioOpen(false)}
        caseSummaries={allSummaries}
        completedCases={completedCases}
        attemptHistory={attemptHistory}
        reviewQueue={reviewQueue}
        customCases={customCases}
        onRestoreBackup={restoreProgressBackup}
      />
    </>
  );
}

export default App;
