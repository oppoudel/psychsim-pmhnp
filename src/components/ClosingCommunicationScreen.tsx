import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { getClosingPromptForCase } from '../engine/closingCommunication';
import { deterministicShuffle } from '../engine/deterministicOrder';
import { ClinicalCase, InterviewSessionState } from '../types/clinical';

interface ClosingCommunicationScreenProps {
  clinicalCase: ClinicalCase;
  session: InterviewSessionState;
  onSelectOption: (optionId: string) => void;
  onCompleteDebrief: () => void;
}

export const ClosingCommunicationScreen: React.FC<
  ClosingCommunicationScreenProps
> = ({ clinicalCase, session, onSelectOption, onCompleteDebrief }) => {
  const prompt = useMemo(
    () =>
      getClosingPromptForCase(
        clinicalCase,
        session.formulation?.primaryDiagnosisId,
      ),
    [clinicalCase, session.formulation?.primaryDiagnosisId],
  );

  const seedBase = session.sessionSeed ?? clinicalCase.id;
  const shuffledOptions = useMemo(
    () => deterministicShuffle(prompt.options, `${seedBase}:closing`),
    [prompt.options, seedBase],
  );

  const [draftOptionId, setDraftOptionId] = useState<string | undefined>(
    session.selectedClosingOptionId,
  );

  useEffect(() => {
    setDraftOptionId(session.selectedClosingOptionId);
  }, [session.selectedClosingOptionId]);

  const isCommitted = Boolean(session.selectedClosingOptionId);
  const activeOptionId = session.selectedClosingOptionId ?? draftOptionId;
  const committedOption = isCommitted
    ? prompt.options.find((o) => o.id === session.selectedClosingOptionId)
    : undefined;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 space-y-6">
      <div className="border-b border-[var(--border-subtle)] pb-5">
        <h1 className="font-display text-[1.875rem] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--text-primary)]">
          Closing informed consent and patient education
        </h1>
        <p className="mt-1 text-clinical-body text-[var(--text-secondary)]">
          {clinicalCase.patientProfile.name} ({clinicalCase.patientProfile.age}
          yo) · {prompt.contextLabel}
        </p>
      </div>

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)]">
        {/* Patient Pushback */}
        <section className="p-6 space-y-2.5">
          <div className="text-clinical-sm font-semibold text-[var(--accent)]">
            {clinicalCase.patientProfile.name} responds to your plan
          </div>
          <blockquote className="border-l-2 border-[var(--accent)] pl-4 text-clinical-body italic text-[var(--text-primary)] max-w-[65ch]">
            {prompt.patientPushback}
          </blockquote>
        </section>

        {/* Clinician Response Options */}
        <section className="p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
              Select your closing response
            </h2>
            {isCommitted && (
              <span className="inline-flex items-center gap-1.5 text-clinical-sm font-semibold text-[var(--text-muted)]">
                <Lock className="h-3.5 w-3.5" />
                Response locked in
              </span>
            )}
          </div>
          <div className="space-y-2.5">
            {shuffledOptions.map((opt) => {
              const isSelected = activeOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isCommitted}
                  onClick={() => {
                    if (!isCommitted) {
                      setDraftOptionId(opt.id);
                    }
                  }}
                  className={`w-full rounded-lg border p-4 text-left transition-[background-color,border-color,opacity] duration-150 ease-clinical ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : isCommitted
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-surface)] opacity-60 cursor-not-allowed'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-canvas)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-1 h-4 w-4 shrink-0 rounded-full border-2 flex items-center justify-center ${
                        isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent)]'
                          : 'border-[var(--border-strong)]'
                      }`}
                    >
                      {isSelected && (
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-clinical-body text-[var(--text-primary)]">
                        {opt.text}
                      </p>
                      {session.mode === 'coach' && (
                        <p className="text-clinical-sm font-semibold capitalize text-[var(--text-muted)]">
                          Communication approach: {opt.style}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Immediate Patient Reaction once delivered and locked */}
        {committedOption && (
          <section
            aria-live="polite"
            className="bg-[var(--bg-canvas)] p-6 space-y-2"
          >
            <div className="text-clinical-sm font-bold text-[var(--text-primary)]">
              Patient reaction
            </div>
            <p className="text-clinical-body italic text-[var(--text-secondary)] max-w-[65ch]">
              {committedOption.patientReaction}
            </p>
          </section>
        )}

        {/* Deliver or Submit to Debrief */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="flex items-center gap-2 text-clinical-sm text-[var(--text-muted)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0" />
            <span>
              {isCommitted
                ? 'Closing response delivered. Proceed to review your full OSCE debrief and SOAP note.'
                : 'Select your response and deliver it to hear how the patient reacts. Your choice locks in once delivered.'}
            </span>
          </div>
          {!isCommitted ? (
            <button
              type="button"
              disabled={!draftOptionId}
              onClick={() => {
                if (draftOptionId) {
                  onSelectOption(draftOptionId);
                }
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:bg-[var(--border-strong)]"
            >
              Deliver closing response
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onCompleteDebrief}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)]"
            >
              Proceed to OSCE debrief
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
