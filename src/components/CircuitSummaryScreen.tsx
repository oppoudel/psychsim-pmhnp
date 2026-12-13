import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { aggregateCircuitSummary } from '../engine/osceCircuit';
import { buildCircuitShareHash } from '../hooks/useHashRouter';
import { OsceCircuitState } from '../types/clinical';

interface CircuitSummaryScreenProps {
  circuit: OsceCircuitState;
  onInspectStationDebrief: (stationIndex: number) => void;
  onExitCircuit: () => void;
}

export const CircuitSummaryScreen: React.FC<CircuitSummaryScreenProps> = ({
  circuit,
  onInspectStationDebrief,
  onExitCircuit,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const summary = useMemo(() => aggregateCircuitSummary(circuit), [circuit]);

  const handleCopyCircuitUrl = async () => {
    const shareHash = buildCircuitShareHash(circuit.stationCaseIds, circuit.mode);
    const fullUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}${shareHash}`
        : shareHash;
    await navigator.clipboard.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 space-y-6">
      {/* Circuit Overview Masthead */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="grid lg:grid-cols-[340px_1fr] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)]">
          <div className="p-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-clinical-sm font-semibold text-[var(--exam)]">
                {summary.stationCount}-station OSCE circuit complete
              </p>
              <h1 className="mt-1 font-display text-[1.75rem] font-bold tracking-[-0.03em] text-[var(--text-primary)]">
                Circuit scorecard
              </h1>

              <div
                className={`mt-4 text-5xl font-bold tracking-[-0.03em] tabular-nums-clinical ${
                  summary.passedAllStations
                    ? 'text-[var(--ok)]'
                    : 'text-[var(--danger)]'
                }`}
              >
                {summary.averageScore}
                <span className="text-xl font-semibold text-[var(--text-muted)]">
                  /100 avg
                </span>
              </div>

              <div
                className={`mt-2 flex items-center gap-2 text-clinical-sm font-bold ${
                  summary.passedAllStations
                    ? 'text-[var(--ok)]'
                    : 'text-[var(--danger)]'
                }`}
              >
                {summary.passedAllStations ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>All {summary.stationCount} OSCE stations passed</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    <span>One or more stations require remediation</span>
                  </>
                )}
              </div>

              <p className="mt-2 text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
                Safety cleared: {summary.safetyClearedCount}/
                {summary.stationCount} · Pharmacotherapy cleared:{' '}
                {summary.pharmClearedCount}/{summary.stationCount}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleCopyCircuitUrl}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--ok)]" />
                    Blind circuit URL copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy blind circuit URL
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onExitCircuit}
                className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2.5 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                Return to case library
              </button>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
              Aggregate 5-competency OSCE profile
            </h2>
            <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {summary.competencyAverages.map((comp) => (
                <div key={comp.id} className="py-3 first:pt-2.5 last:pb-0">
                  <div className="flex items-baseline justify-between gap-2 text-clinical-sm">
                    <span className="font-bold text-[var(--text-primary)]">
                      {comp.label}
                    </span>
                    <span className="font-bold text-[var(--accent)] tabular-nums-clinical">
                      {comp.avg}% avg
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className={`h-full rounded-full ${
                        comp.avg >= 80
                          ? 'bg-[var(--ok)]'
                          : comp.avg >= 60
                            ? 'bg-[var(--accent)]'
                            : 'bg-[var(--danger)]'
                      }`}
                      style={{ width: `${comp.avg}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Station-by-Station Breakdown */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="border-b border-[var(--border-subtle)] px-6 py-4">
          <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
            Station-by-station breakdown
          </h2>
          <p className="text-clinical-sm text-[var(--text-muted)]">
            Open any station below to inspect its full diagnostic debrief,
            evidence matrix, expert replay, and documentation tools.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {circuit.completedStations.map((st, idx) => (
            <div
              key={`${st.caseId}-${idx}`}
              className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
            >
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-clinical-sm">
                  <span className="font-bold text-[var(--exam)] tabular-nums-clinical">
                    Station {idx + 1}
                  </span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {st.patientName}
                  </span>
                  <span className="text-[var(--text-muted)] tabular-nums-clinical">
                    ({st.timeElapsed}/{st.timeBudget} min)
                  </span>
                </div>

                <div className="text-clinical-sm text-[var(--text-secondary)]">
                  Expected:{' '}
                  <strong className="font-semibold text-[var(--text-primary)]">
                    {st.debrief.formulationReview.expectedPrimaryDiagnosisName}
                  </strong>
                  {!st.debrief.formulationReview.primaryDiagnosisCorrect && (
                    <span className="text-[var(--danger)]">
                      {' '}
                      (Selected:{' '}
                      {
                        st.debrief.formulationReview
                          .selectedPrimaryDiagnosisName
                      }
                      )
                    </span>
                  )}
                </div>

                {(st.debrief.criticalSafetyOmission ||
                  st.debrief.criticalContraindicationSelected) && (
                  <p className="text-clinical-sm font-semibold text-[var(--danger)]">
                    {st.debrief.gradeLabel}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <div
                    className={`flex items-center justify-end gap-1.5 text-clinical-heading font-bold tabular-nums-clinical ${
                      st.debrief.passedOsce
                        ? 'text-[var(--ok)]'
                        : 'text-[var(--danger)]'
                    }`}
                  >
                    {st.debrief.passedOsce ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                    <span>{st.debrief.totalScore}%</span>
                  </div>
                  <div className="text-clinical-sm text-[var(--text-muted)]">
                    {st.debrief.passedOsce ? 'Passed' : 'Remediation'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectStationDebrief(idx)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Review full debrief
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
