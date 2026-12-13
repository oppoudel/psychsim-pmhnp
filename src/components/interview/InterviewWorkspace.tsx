import React, { useState } from 'react';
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

  return (
    <div className="mx-auto w-full max-w-[1520px] flex-1 px-3 py-4 sm:px-6">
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
