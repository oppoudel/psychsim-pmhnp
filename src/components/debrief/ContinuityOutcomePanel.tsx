import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  CheckCircle2,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { buildContinuityFollowUp } from '../../engine/continuityEngine';
import {
  ClinicalCase,
  DebriefReport,
  FormulationSubmission,
  InterviewSessionState,
} from '../../types/clinical';

interface ContinuityOutcomePanelProps {
  clinicalCase: ClinicalCase;
  session: InterviewSessionState;
  formulation: FormulationSubmission;
  debrief: DebriefReport;
}

export const ContinuityOutcomePanel: React.FC<ContinuityOutcomePanelProps> = ({
  clinicalCase,
  session,
  formulation,
  debrief,
}) => {
  const scenario = useMemo(
    () =>
      buildContinuityFollowUp(clinicalCase, session, formulation, debrief),
    [clinicalCase, session, formulation, debrief],
  );
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const chosenOption = scenario.options.find((o) => o.id === selectedOptionId);
  const isRescue = scenario.mode === 'rescue';

  return (
    <div className="space-y-5">
      <div
        className={`rounded-lg border-l-4 p-4 space-y-2 ${
          isRescue
            ? 'border-[var(--danger)] bg-[var(--danger-soft)]'
            : 'border-[var(--accent)] bg-[var(--accent-soft)]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-clinical-sm">
          <span
            className={`inline-flex items-center gap-1.5 font-bold ${
              isRescue ? 'text-[var(--danger)]' : 'text-[var(--accent)]'
            }`}
          >
            {isRescue ? (
              <AlertOctagon className="h-4 w-4 shrink-0" />
            ) : (
              <TrendingUp className="h-4 w-4 shrink-0" />
            )}
            {scenario.timeframeLabel}
          </span>
          <span className="font-semibold text-[var(--text-muted)]">
            {isRescue
              ? 'Visit-2 clinical rescue simulation'
              : 'Measurement-based continuity clinic'}
          </span>
        </div>

        <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
          {scenario.headline}
        </h3>
        <p className="text-clinical-body text-[var(--text-primary)] max-w-[68ch]">
          {scenario.vignette}
        </p>

        <div className="pt-1 space-y-1 text-clinical-sm text-[var(--text-secondary)]">
          <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
            <Activity className="h-4 w-4 text-[var(--accent)]" />
            Interval telemetry & Visit-1 baseline context
          </div>
          <ul className="list-disc pl-5 space-y-0.5 tabular-nums-clinical">
            {scenario.followUpVitalsAndLabs.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-clinical-sm font-bold text-[var(--text-primary)]">
          {scenario.decisionPrompt}
        </div>
        <div className="space-y-2.5">
          {scenario.options.map((opt) => {
            const isChosen = selectedOptionId === opt.id;
            const revealOptimal = selectedOptionId !== null && opt.isOptimal;

            return (
              <button
                key={opt.id}
                type="button"
                disabled={selectedOptionId !== null}
                onClick={() => setSelectedOptionId(opt.id)}
                className={`w-full rounded-lg border p-4 text-left text-clinical-body transition-[background-color,border-color] duration-150 ease-clinical ${
                  revealOptimal
                    ? 'border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--text-primary)]'
                    : isChosen
                      ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-70'
                }`}
              >
                {opt.text}
              </button>
            );
          })}
        </div>
      </div>

      {chosenOption && (
        <div
          aria-live="polite"
          className={`rounded-lg border-l-2 p-4 space-y-2 text-clinical-sm ${
            chosenOption.isOptimal
              ? 'border-[var(--ok)] bg-[var(--ok-soft)]'
              : 'border-[var(--danger)] bg-[var(--danger-soft)]'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-[var(--text-primary)]">
            {chosenOption.isOptimal ? (
              <CheckCircle2 className="h-4 w-4 text-[var(--ok)] shrink-0" />
            ) : (
              <ShieldAlert className="h-4 w-4 text-[var(--danger)] shrink-0" />
            )}
            <span>
              {chosenOption.isOptimal
                ? 'Optimal Visit-2 continuity intervention'
                : 'Suboptimal Visit-2 outcome'}
            </span>
          </div>
          <p className="font-semibold text-[var(--text-primary)]">
            Projected trajectory: {chosenOption.outcomeSummary}
          </p>
          <p className="text-[var(--text-secondary)]">
            {chosenOption.clinicalRationale}
          </p>
        </div>
      )}
    </div>
  );
};
