import React, { useEffect, useRef, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  TimerOff,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { isTimeExpired } from '../../engine/simulationEngine';
import { usePatientVoice } from '../../hooks/usePatientVoice';
import { ClinicalCase, InterviewSessionState } from '../../types/clinical';

interface TranscriptPaneProps {
  clinicalCase: ClinicalCase;
  session: InterviewSessionState;
  onConcludeInterview: () => void;
}

export const TranscriptPane: React.FC<TranscriptPaneProps> = ({
  clinicalCase,
  session,
  onConcludeInterview,
}) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const timeExpired = isTimeExpired(session);
  const isOsce = session.mode === 'osce';
  const latestTurn = session.transcript[session.transcript.length - 1];
  const {
    supported: voiceSupported,
    voiceEnabled,
    toggleVoice,
  } = usePatientVoice(
    clinicalCase.patientProfile.name,
    latestTurn?.patientResponse,
    session.transcript.length,
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.transcript.length]);

  return (
    <section className="flex min-h-[480px] flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:h-[calc(100vh-140px)] lg:min-h-0 overflow-hidden">
      {/* Transcript Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-3.5">
        <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
          Interview transcript
        </h2>
        <div className="flex items-center gap-3">
          {voiceSupported && (
            <button
              type="button"
              onClick={toggleVoice}
              aria-label={
                voiceEnabled ? 'Mute patient voice' : 'Enable patient voice'
              }
              title={
                voiceEnabled ? 'Mute patient voice' : 'Enable patient voice'
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-clinical-sm font-semibold transition-[background-color,border-color,color] duration-150 ease-clinical ${
                voiceEnabled
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{voiceEnabled ? 'Voice on' : 'Voice off'}</span>
            </button>
          )}
          <span className="text-clinical-sm font-medium text-[var(--text-muted)] tabular-nums-clinical">
            {session.transcript.length} question
            {session.transcript.length === 1 ? '' : 's'} asked
          </span>
        </div>
      </div>

      {/* Scrollable Transcript Feed */}
      <div
        aria-live="polite"
        className="flex-1 overflow-y-auto p-5 space-y-6 clinical-scroll"
      >
        {/* Session Opening Note */}
        <div className="border-b border-[var(--border-subtle)] pb-4">
          <p className="text-clinical-sm font-semibold text-[var(--accent)]">
            Session opening · {clinicalCase.patientProfile.setting}
          </p>
          <p className="mt-1.5 text-clinical-body text-[var(--text-primary)] max-w-[65ch]">
            <strong>{clinicalCase.patientProfile.name}</strong> sits down for
            their evaluation and begins:{' '}
            <span className="italic">{clinicalCase.chiefComplaint}</span>
          </p>
          <p className="mt-1.5 text-clinical-sm text-[var(--text-muted)]">
            Select follow-up questions from the question bank to explore
            symptoms, uncover diagnostic pivots, and evaluate safety.
          </p>
        </div>

        {session.transcript.map((entry) => {
          const unlockedSummary = Object.entries(entry.unlockedCategories)
            .map(([cat, count]) => `${count} in ${cat}`)
            .join(', ');

          return (
            <div key={entry.turnNumber} className="space-y-3">
              {/* Clinician Prompt */}
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-xl rounded-tr-xs bg-[var(--clinician-bubble)] px-4 py-3 text-white">
                  <div className="mb-1 text-clinical-sm text-[var(--clinician-bubble-meta)] tabular-nums-clinical">
                    Clinician · Turn {entry.turnNumber}
                    {!isOsce ? ` · ${entry.category}` : ''}
                    {session.mode === 'coach' ? ` · ${entry.style}` : ''}
                  </div>
                  <p className="text-clinical-body leading-relaxed">
                    {entry.promptText}
                  </p>
                </div>
              </div>

              {/* Patient Response */}
              <div className="flex justify-start">
                <div className="max-w-[92%] space-y-2.5">
                  <div className="rounded-xl rounded-tl-xs border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-[var(--text-primary)]">
                    <div className="mb-1 flex flex-wrap items-baseline justify-between gap-3 text-clinical-sm">
                      <span className="font-semibold text-[var(--text-secondary)]">
                        {clinicalCase.patientProfile.name}
                      </span>
                      <span className="tabular-nums-clinical text-[var(--text-muted)]">
                        {session.mode === 'coach' && (
                          <span
                            className={`font-semibold ${
                              entry.responseTier === 'open'
                                ? 'text-[var(--ok)]'
                                : 'text-[var(--warn)]'
                            }`}
                          >
                            {entry.responseTier === 'open'
                              ? 'Open disclosure'
                              : 'Guarded response'}
                          </span>
                        )}
                        {session.mode === 'coach' &&
                        entry.rapportDeltaApplied !== 0
                          ? ' · '
                          : ''}
                        {entry.rapportDeltaApplied !== 0 && (
                          <span
                            className={`font-semibold ${
                              entry.rapportDeltaApplied > 0
                                ? 'text-[var(--ok)]'
                                : 'text-[var(--danger)]'
                            }`}
                          >
                            Rapport {entry.rapportDeltaApplied > 0 ? '+' : ''}
                            {entry.rapportDeltaApplied}
                          </span>
                        )}
                      </span>
                    </div>
                    <p className="text-clinical-body text-[var(--text-primary)] max-w-[65ch]">
                      "{entry.patientResponse}"
                    </p>
                  </div>

                  {/* Clinical Notes (MSE, Clues, Unlocks) */}
                  {entry.mseUpdate && (
                    <div className="border-l-2 border-[var(--exam)] bg-[var(--exam-soft)] px-3 py-1.5 text-clinical-sm text-[var(--text-primary)]">
                      <strong className="font-semibold text-[var(--exam)]">
                        MSE observation:{' '}
                      </strong>
                      {entry.mseUpdate}
                    </div>
                  )}

                  {entry.revealedClues.length > 0 && (
                    <div className="space-y-1">
                      {entry.revealedClues.map((clue) => (
                        <div
                          key={clue.id}
                          className={`flex items-start gap-2 border-l-2 px-3 py-1.5 text-clinical-sm ${
                            clue.isRedFlag
                              ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)] font-medium'
                              : 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                          }`}
                        >
                          {clue.isRedFlag ? (
                            <AlertOctagon className="h-4 w-4 text-[var(--danger)] shrink-0 mt-0.5" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                          )}
                          <span>{clue.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {entry.unlockedQuestionIds.length > 0 && (
                    <div className="flex items-center gap-2 border-l-2 border-[var(--warn)] bg-[var(--warn-soft)] px-3 py-1.5 text-clinical-sm font-medium text-[var(--warn)]">
                      <KeyRound className="h-4 w-4 shrink-0" />
                      <span>
                        Unlocked {entry.unlockedQuestionIds.length} follow-up
                        question
                        {entry.unlockedQuestionIds.length === 1 ? '' : 's'}
                        {!isOsce ? ` (${unlockedSummary})` : ''}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <div ref={bottomRef} />
      </div>

      {/* Bottom Action Bar */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-3.5">
        {timeExpired && (
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-[var(--danger-border)] bg-[var(--danger-soft)] px-3 py-2 text-clinical-sm font-semibold text-[var(--danger)]">
            <TimerOff className="h-4 w-4 shrink-0" />
            <span>
              OSCE time budget ({session.timeBudget} min) reached. Conclude the
              interview and submit your formulation.
            </span>
          </div>
        )}
        {confirmExitOpen && isOsce && !timeExpired && (
          <div className="mb-3 rounded-lg border border-[var(--exam-border)] bg-[var(--exam-soft)] p-3.5 text-clinical-sm space-y-2.5">
            <p className="font-semibold text-[var(--text-primary)]">
              Step out of the interview room? In OSCE exam mode, you cannot
              return to question the patient after opening the diagnostic
              formulation and workup sheet.
            </p>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                Stay in interview
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmExitOpen(false);
                  onConcludeInterview();
                }}
                className="rounded-lg bg-[var(--exam)] px-3.5 py-1.5 font-semibold text-white hover:bg-[var(--exam-hover)]"
              >
                Confirm and exit room
              </button>
            </div>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
            {session.discoveredClues.length} clue
            {session.discoveredClues.length === 1 ? '' : 's'} gathered ·{' '}
            {session.timeElapsed} min elapsed
          </div>
          <button
            type="button"
            onClick={() => {
              if (isOsce && !timeExpired && !confirmExitOpen) {
                setConfirmExitOpen(true);
                return;
              }
              onConcludeInterview();
            }}
            disabled={session.transcript.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:bg-[var(--border-strong)]"
          >
            Conclude interview and diagnose
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
