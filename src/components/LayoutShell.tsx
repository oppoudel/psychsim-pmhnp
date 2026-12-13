import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { ClinicalCase, InterviewMode } from '../types/clinical';

interface LayoutShellProps {
  children: React.ReactNode;
  activeCase?: ClinicalCase;
  activeMode?: InterviewMode;
  activePhase?: 'interview' | 'formulation' | 'debrief';
  onExitToLibrary?: () => void;
}

export const LayoutShell: React.FC<LayoutShellProps> = ({
  children,
  activeCase,
  activeMode,
  activePhase,
  onExitToLibrary,
}) => {
  const handleBackClick = () => {
    if (!onExitToLibrary) return;
    if (activePhase === 'interview' || activePhase === 'formulation') {
      const confirmed = window.confirm(
        'Return to the case library? Your current in-progress interview session will not be saved.',
      );
      if (!confirmed) return;
    }
    onExitToLibrary();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <header className="sticky top-0 z-30 h-14 border-b border-[var(--border-subtle)] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-full max-w-[1520px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4.5 w-4.5"
                aria-hidden="true"
              >
                <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
              </svg>
            </div>
            <span className="font-display text-[1.25rem] font-bold tracking-[-0.03em] text-[var(--text-primary)] shrink-0">
              PsychSim
            </span>

            {activeCase && (
              <div className="hidden sm:flex items-center gap-2 min-w-0 border-l border-[var(--border-subtle)] pl-3 text-clinical-sm text-[var(--text-muted)]">
                <span className="truncate font-medium text-[var(--text-secondary)]">
                  {activeCase.caseNumber
                    ? `Case ${activeCase.caseNumber}: `
                    : ''}
                  {activeCase.patientProfile.name}
                </span>
              </div>
            )}
          </div>

          <nav className="flex items-center gap-5 shrink-0">
            {activeMode && (
              <span
                className={`text-clinical-sm font-semibold ${
                  activeMode === 'osce'
                    ? 'text-[var(--exam)]'
                    : 'text-[var(--accent)]'
                }`}
              >
                {activeMode === 'osce' ? 'OSCE exam mode' : 'Coach mode'}
              </span>
            )}
            {onExitToLibrary && (
              <button
                type="button"
                onClick={handleBackClick}
                className="inline-flex items-center gap-1.5 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[color] duration-150 ease-clinical hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-4 w-4" />
                Case library
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col">{children}</main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-clinical-sm text-[var(--text-muted)] sm:px-6">
        <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[var(--accent)] shrink-0" />
            <span>
              Educational OSCE simulation only: all patient cases are fictional,
              contain no real patient data or PHI, and run offline without
              external AI APIs.
            </span>
          </div>
          <span className="text-[var(--text-muted)]">
            DSM-5-TR diagnostic and safety screening curriculum
          </span>
        </div>
      </footer>
    </div>
  );
};
