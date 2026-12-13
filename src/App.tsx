import { useMemo, useState } from 'react';
import { CaseInspectorModal } from './components/CaseInspectorModal';
import { CaseLibrary } from './components/CaseLibrary';
import { DebriefScreen } from './components/DebriefScreen';
import { FormulationScreen } from './components/FormulationScreen';
import { LayoutShell } from './components/LayoutShell';
import { InterviewWorkspace } from './components/interview/InterviewWorkspace';
import { BUILT_IN_CASES } from './data/cases';
import { usePsychSimStore } from './store/usePsychSimStore';

export function App() {
  const {
    completedCases,
    customCases,
    preferredMode,
    activeView,
    activeSession,
    setPreferredMode,
    startCase,
    exitToLibrary,
    askQuestion,
    setDifferentialTag,
    toggleCriterion,
    goToFormulation,
    returnToInterview,
    submitFormulation,
    importCustomCase,
    deleteCustomCase,
  } = usePsychSimStore();

  const [inspectorOpen, setInspectorOpen] = useState(false);

  const allCases = useMemo(
    () => [...BUILT_IN_CASES, ...customCases],
    [customCases],
  );
  const customCaseIds = useMemo(
    () => new Set(customCases.map((c) => c.id)),
    [customCases],
  );

  const activeCase = useMemo(() => {
    if (!activeSession) return undefined;
    return allCases.find((c) => c.id === activeSession.caseId);
  }, [allCases, activeSession]);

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
        onExitToLibrary={activeView === 'workspace' ? exitToLibrary : undefined}
      >
        {activeView === 'library' || !activeSession || !activeCase ? (
          <CaseLibrary
            cases={allCases}
            customCaseIds={customCaseIds}
            completedCases={completedCases}
            preferredMode={preferredMode}
            onSelectMode={setPreferredMode}
            onStartCase={startCase}
            onOpenInspector={() => setInspectorOpen(true)}
          />
        ) : activeSession.phase === 'interview' ? (
          <InterviewWorkspace
            clinicalCase={activeCase}
            session={activeSession}
            onAskQuestion={askQuestion}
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
        ) : activeSession.debrief ? (
          <DebriefScreen
            clinicalCase={activeCase}
            session={activeSession}
            debrief={activeSession.debrief}
            onRetryCase={() => startCase(activeCase.id, activeSession.mode)}
            onReturnToLibrary={exitToLibrary}
          />
        ) : null}
      </LayoutShell>

      <CaseInspectorModal
        isOpen={inspectorOpen}
        onClose={() => setInspectorOpen(false)}
        allCases={allCases}
        customCaseIds={customCaseIds}
        onImportCase={importCustomCase}
        onDeleteCustomCase={deleteCustomCase}
      />
    </>
  );
}

export default App;
