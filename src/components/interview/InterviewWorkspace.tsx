import React, { useEffect, useState } from 'react';
import { Keyboard } from 'lucide-react';
import {
  ClinicalCase,
  DifferentialStatus,
  InterviewSessionState,
} from '../../types/clinical';
import { PatientChartPane } from './PatientChartPane';
import { QuestionAndScratchpadPane } from './QuestionAndScratchpadPane';
import { TranscriptPane } from './TranscriptPane';

interface InterviewWorkspaceProps {
  clinicalCase: ClinicalCase;
  session: InterviewSessionState;
  recallMode: boolean;
  onToggleRecallMode: (enabled: boolean) => void;
  onAskQuestion: (questionId: string) => void;
  onAdministerScreening: (abbreviation: string) => void;
  onSetDifferentialTag: (diagnosisId: string, status: DifferentialStatus) => void;
  onToggleCriterion: (criterionId: string) => void;
  onConcludeInterview: () => void;
}

export const InterviewWorkspace: React.FC<InterviewWorkspaceProps> = ({
  clinicalCase,
  session,
  recallMode,
  onToggleRecallMode,
  onAskQuestion,
  onAdministerScreening,
  onSetDifferentialTag,
  onToggleCriterion,
  onConcludeInterview,
}) => {
  const [mobilePane, setMobilePane] = useState<
    'chart' | 'transcript' | 'questions'
  >('transcript');
  const [showShortcuts, setShowShortcuts] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if (inField) return;
      if (e.key === '?') {
        e.preventDefault();
        setShowShortcuts((v) => !v);
      } else if (e.key === 'Escape' && showShortcuts) {
        setShowShortcuts(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showShortcuts]);

  return (
    <div className="mx-auto w-full max-w-[1520px] flex-1 px-3 py-4 sm:px-6">
      <div className="mb-2 flex items-center justify-end relative">
        <button
          type="button"
          onClick={() => setShowShortcuts((v) => !v)}
          className="inline-flex items-center gap-1.5 text-clinical-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          <Keyboard className="h-3.5 w-3.5" />
          Shortcuts (?)
        </button>
        {showShortcuts && (
          <div className="absolute right-0 top-7 z-20 w-72 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 shadow-lg text-clinical-sm space-y-1.5">
            <div className="font-bold text-[var(--text-primary)]">
              Interview keyboard shortcuts
            </div>
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>Focus question search / recall</span>
              <kbd className="font-mono font-bold text-[var(--text-primary)]">/</kbd>
            </div>
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>Follow-up questions tab</span>
              <kbd className="font-mono font-bold text-[var(--text-primary)]">1</kbd>
            </div>
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>Differential scratchpad tab</span>
              <kbd className="font-mono font-bold text-[var(--text-primary)]">2</kbd>
            </div>
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>Toggle shortcuts legend</span>
              <kbd className="font-mono font-bold text-[var(--text-primary)]">?</kbd>
            </div>
          </div>
        )}
      </div>
      {/* Connected Mobile / Tablet Segmented Pane Switcher */}
      <div
        role="group"
        aria-label="Interview workspace panels"
        className="mb-3 grid grid-cols-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5 lg:hidden"
      >
        <button
          type="button"
          onClick={() => setMobilePane('chart')}
          className={`rounded-md py-2 text-clinical-sm font-semibold transition-[background-color,color] duration-150 ease-clinical ${
            mobilePane === 'chart'
              ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          Chart & MSE
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('transcript')}
          className={`rounded-md py-2 text-clinical-sm font-semibold tabular-nums-clinical transition-[background-color,color] duration-150 ease-clinical ${
            mobilePane === 'transcript'
              ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          Transcript ({session.transcript.length})
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('questions')}
          className={`rounded-md py-2 text-clinical-sm font-semibold transition-[background-color,color] duration-150 ease-clinical ${
            mobilePane === 'questions'
              ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          Questions
        </button>
      </div>

      {/* 3-Pane Desktop Grid */}
      <div className="grid gap-4 lg:grid-cols-[330px_minmax(0,1fr)_400px]">
        <div className={mobilePane === 'chart' ? 'block' : 'hidden lg:block'}>
          <PatientChartPane
            clinicalCase={clinicalCase}
            session={session}
            onAdministerScreening={onAdministerScreening}
          />
        </div>

        <div
          className={mobilePane === 'transcript' ? 'block' : 'hidden lg:block'}
        >
          <TranscriptPane
            clinicalCase={clinicalCase}
            session={session}
            onConcludeInterview={onConcludeInterview}
          />
        </div>

        <div
          className={mobilePane === 'questions' ? 'block' : 'hidden lg:block'}
        >
          <QuestionAndScratchpadPane
            clinicalCase={clinicalCase}
            session={session}
            recallMode={recallMode}
            onToggleRecallMode={onToggleRecallMode}
            onAskQuestion={onAskQuestion}
            onSetDifferentialTag={onSetDifferentialTag}
            onToggleCriterion={onToggleCriterion}
          />
        </div>
      </div>
    </div>
  );
};
