import React from 'react';
import { ExpertReplayReport } from '../../engine/expertPath';

interface ExpertReplayPanelProps {
  expertReplay: ExpertReplayReport;
}

export const ExpertReplayPanel: React.FC<ExpertReplayPanelProps> = ({
  expertReplay,
}) => {
  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
          <div className="text-clinical-sm text-[var(--text-muted)]">
            Your encounter
          </div>
          <div className="mt-1 text-clinical-heading font-bold tabular-nums-clinical text-[var(--text-primary)]">
            {expertReplay.studentTotalTurns} turns ·{' '}
            {expertReplay.studentTotalTime} min
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
          <div className="text-clinical-sm text-[var(--text-muted)]">
            Reference OSCE path
          </div>
          <div className="mt-1 text-clinical-heading font-bold tabular-nums-clinical text-[var(--accent)]">
            {expertReplay.expertTotalTurns} turns ·{' '}
            {expertReplay.expertTotalTime} min
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
          <div className="text-clinical-sm text-[var(--text-muted)]">
            Reference score
          </div>
          <div className="mt-1 text-clinical-heading font-bold tabular-nums-clinical text-[var(--ok)]">
            {expertReplay.expertScore}/100
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
          <div className="text-clinical-sm text-[var(--text-muted)]">
            Targeted scales ordered
          </div>
          <div className="mt-1 text-clinical-sm font-bold text-[var(--text-primary)]">
            {expertReplay.expertScreeningsOrdered.length > 0
              ? expertReplay.expertScreeningsOrdered.join(', ')
              : 'Intake scales only'}
          </div>
        </div>
      </div>

      {expertReplay.divergenceHighlights.length > 0 && (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2">
          <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
            Pacing and strategy comparison
          </h3>
          <ul className="list-disc pl-5 space-y-1 text-clinical-sm text-[var(--text-secondary)]">
            {expertReplay.divergenceHighlights.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-2.5">
        <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
          Time and turns by clinical domain
        </h3>
        <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
          <table className="w-full text-left text-clinical-sm">
            <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Domain</th>
                <th className="px-4 py-2.5 font-semibold tabular-nums-clinical">
                  Your path
                </th>
                <th className="px-4 py-2.5 font-semibold tabular-nums-clinical">
                  Reference OSCE path
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {expertReplay.domainComparison.map((row) => (
                <tr key={row.category}>
                  <td className="px-4 py-2.5 font-semibold text-[var(--text-primary)]">
                    {row.category}
                  </td>
                  <td className="px-4 py-2.5 text-[var(--text-secondary)] tabular-nums-clinical">
                    {row.studentTurns} turns ({row.studentMinutes} min)
                  </td>
                  <td className="px-4 py-2.5 text-[var(--accent)] font-medium tabular-nums-clinical">
                    {row.expertTurns} turns ({row.expertMinutes} min)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-2.5">
        <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
          Step-by-step reference interview sequence
        </h3>
        <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
          {expertReplay.expertSteps.map((step) => (
            <div
              key={step.questionId}
              className={`p-4 space-y-1.5 ${
                step.studentAsked
                  ? 'bg-[var(--bg-surface)]'
                  : 'bg-[var(--danger-soft)]/45'
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-clinical-sm">
                <span className="font-semibold text-[var(--text-secondary)] tabular-nums-clinical">
                  Ref Turn {step.turnNumber} · {step.category} ·{' '}
                  <span className="capitalize">{step.style}</span> ·{' '}
                  <span className="capitalize">{step.rubricWeight}</span>
                  {step.isPivot ? ' · Diagnostic pivot' : ''}
                </span>
                <span
                  className={`font-bold tabular-nums-clinical ${
                    step.studentAsked
                      ? 'text-[var(--ok)]'
                      : 'text-[var(--danger)]'
                  }`}
                >
                  {step.studentAsked
                    ? `You asked on Turn ${step.studentTurnNumber}`
                    : 'Skipped in your interview'}
                </span>
              </div>
              <p className="text-clinical-body font-medium text-[var(--text-primary)]">
                "{step.promptText}"
              </p>
              <p className="text-clinical-sm text-[var(--text-secondary)] max-w-[65ch]">
                {step.clinicalRationale}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
