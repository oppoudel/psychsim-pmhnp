import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Printer,
  RotateCcw,
  ShieldAlert,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import {
  buildDifferentialEvidenceMatrix,
  detectCognitiveBiases,
} from '../engine/cognitiveBiasDetector';
import { buildExpertReplay } from '../engine/expertPath';
import {
  buildDraftSoapNote,
  buildScaffoldedOsceSoapTemplate,
  SoapNoteDraft,
} from '../engine/soapNoteBuilder';
import {
  ClinicalCase,
  DebriefReport,
  InterviewSessionState,
} from '../types/clinical';
import {
  CognitiveBiasAuditSection,
  DifferentialEvidenceMatrixTable,
} from './debrief/BiasAndEvidencePanel';
import { ContinuityOutcomePanel } from './debrief/ContinuityOutcomePanel';
import { DocumentationSuitePanel } from './debrief/DocumentationSuitePanel';
import { ExpertReplayPanel } from './debrief/ExpertReplayPanel';

interface DebriefScreenProps {
  clinicalCase: ClinicalCase;
  session: InterviewSessionState;
  debrief: DebriefReport;
  circuitReviewMode?: boolean;
  onRetryCase: () => void;
  onReturnToLibrary: () => void;
  onReturnToCircuit?: () => void;
}

export const DebriefScreen: React.FC<DebriefScreenProps> = ({
  clinicalCase,
  session,
  debrief,
  circuitReviewMode = false,
  onRetryCase,
  onReturnToLibrary,
  onReturnToCircuit,
}) => {
  const [activeTab, setActiveTab] = useState<
    'pivots' | 'missed' | 'replay' | 'visit2' | 'transcript' | 'soap'
  >('pivots');
  const [expandedMissedIds, setExpandedMissedIds] = useState<Set<string>>(
    new Set(),
  );

  const fallbackFormulation = useMemo(
    () =>
      session.formulation ?? {
        primaryDiagnosisId: '',
        ruleOutIds: [],
        riskLevel: 'Low' as const,
        riskFactors: [],
        workupIds: [],
      },
    [session.formulation],
  );

  const initialSoap = useMemo(
    () =>
      session.mode === 'osce'
        ? buildScaffoldedOsceSoapTemplate(clinicalCase, session)
        : buildDraftSoapNote(clinicalCase, session, fallbackFormulation),
    [clinicalCase, session, fallbackFormulation],
  );
  const [soapDraft, setSoapDraft] = useState<SoapNoteDraft>(initialSoap);

  const expertReplay = useMemo(
    () => buildExpertReplay(clinicalCase, session),
    [clinicalCase, session],
  );

  const evidenceMatrix = useMemo(
    () =>
      buildDifferentialEvidenceMatrix(
        clinicalCase,
        session,
        session.formulation,
      ),
    [clinicalCase, session],
  );

  const cognitiveBiases = useMemo(
    () =>
      detectCognitiveBiases(
        clinicalCase,
        session,
        fallbackFormulation,
        debrief,
      ),
    [clinicalCase, session, fallbackFormulation, debrief],
  );

  const selectedContraindicatedWorkups = useMemo(
    () =>
      clinicalCase.workupOptions.filter((w) =>
        debrief.formulationReview.contraindicatedWorkupIds.includes(w.id),
      ),
    [
      clinicalCase.workupOptions,
      debrief.formulationReview.contraindicatedWorkupIds,
    ],
  );

  const toggleRevealMissed = (id: string) => {
    setExpandedMissedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportJsonReport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      caseId: clinicalCase.id,
      caseTitle: clinicalCase.title,
      patient: clinicalCase.patientProfile.name,
      mode: session.mode,
      debrief,
      soapNote: soapDraft,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${clinicalCase.id}-osce-report.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const scoreColor =
    !debrief.passedOsce
      ? 'text-[var(--danger)]'
      : debrief.totalScore >= 90
        ? 'text-[var(--ok)]'
        : 'text-[var(--accent)]';

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 space-y-6">
      {/* Critical Safety Omission Prominent Banner */}
      {debrief.criticalSafetyOmission && (
        <div className="rounded-xl border-2 border-[var(--danger)] bg-[var(--danger-soft)] p-5">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-6 w-6 text-[var(--danger)] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="text-clinical-heading font-bold text-[var(--danger)]">
                Critical safety omission (OSCE remediation required)
              </h2>
              <p className="text-clinical-body text-[var(--text-primary)] max-w-[65ch]">
                Regardless of raw points earned, essential safety screening
                questions were omitted during this encounter. In PMHNP OSCE
                exams, skipping suicide, violence, or acute medical-emergency
                screening triggers an automatic remediation gate.
              </p>
              <ul className="list-disc pl-5 text-clinical-sm font-medium text-[var(--danger)] space-y-1 pt-1">
                {debrief.missedSafetyQuestions.map((q) => (
                  <li key={q.id}>"{q.promptText}"</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Critical Pharmacotherapy / Management Safety Gate Banner */}
      {debrief.criticalContraindicationSelected && (
        <div className="rounded-xl border-2 border-[var(--danger)] bg-[var(--danger-soft)] p-5">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-6 w-6 text-[var(--danger)] shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h2 className="text-clinical-heading font-bold text-[var(--danger)]">
                Critical pharmacotherapy and management alert (OSCE remediation
                required)
              </h2>
              <p className="text-clinical-body text-[var(--text-primary)] max-w-[65ch]">
                You selected one or more contraindicated medication or clinical
                management orders. In PMHNP OSCE exams, unsafe prescribing or
                contraindicated management triggers automatic remediation
                regardless of points earned elsewhere.
              </p>
              <ul className="space-y-1.5 pt-1 text-clinical-sm text-[var(--text-primary)]">
                {selectedContraindicatedWorkups.map((w) => (
                  <li
                    key={w.id}
                    className="border-l-2 border-[var(--danger)] bg-[var(--bg-surface)] px-3 py-2"
                  >
                    <strong className="font-bold text-[var(--danger)]">
                      {w.label}:
                    </strong>{' '}
                    {w.rationale}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Score Masthead & 5 Competencies */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="grid lg:grid-cols-[330px_1fr] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)]">
          <div className="p-6 flex flex-col justify-between gap-6">
            <div>
              <h1 className="font-display text-[1.75rem] font-bold tracking-[-0.03em] text-[var(--text-primary)]">
                Interview debrief
              </h1>
              <div
                className={`mt-4 text-5xl font-bold tracking-[-0.03em] tabular-nums-clinical ${scoreColor}`}
              >
                {debrief.totalScore}
                <span className="text-xl font-semibold text-[var(--text-muted)]">
                  /100
                </span>
              </div>
              <div className="mt-1.5 text-clinical-heading font-semibold text-[var(--text-primary)]">
                {debrief.gradeLabel}
              </div>
              <p
                className={`mt-1 text-clinical-sm font-semibold ${
                  debrief.passedOsce ? 'text-[var(--ok)]' : 'text-[var(--danger)]'
                }`}
              >
                {debrief.passedOsce
                  ? 'OSCE threshold met (>= 80%, safety cleared, no contraindications)'
                  : 'OSCE threshold not met'}
              </p>
              <p className="mt-2 text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
                {clinicalCase.patientProfile.name} ·{' '}
                {session.mode === 'osce' ? 'OSCE exam mode' : 'Coach mode'} ·{' '}
                {session.transcript.length} questions ({session.timeElapsed} min)
              </p>
            </div>

            <div className="no-print flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('visit2')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--exam-border)] bg-[var(--exam-soft)] px-4 py-2 text-clinical-sm font-semibold text-[var(--exam)] transition-[background-color,border-color] duration-150 ease-clinical hover:border-[var(--exam)]"
              >
                <TrendingUp className="h-4 w-4" />
                Simulate Visit 2 follow-up
              </button>
              {circuitReviewMode && onReturnToCircuit ? (
                <button
                  type="button"
                  onClick={onReturnToCircuit}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)]"
                >
                  Back to circuit scorecard
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onRetryCase}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Retry this case
                </button>
              )}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color] duration-150 ease-clinical hover:bg-[var(--bg-subtle)]"
                >
                  <Printer className="h-4 w-4" />
                  Print PDF
                </button>
                <button
                  type="button"
                  onClick={handleExportJsonReport}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color] duration-150 ease-clinical hover:bg-[var(--bg-subtle)]"
                >
                  <Download className="h-4 w-4" />
                  Export JSON
                </button>
              </div>
              <button
                type="button"
                onClick={onReturnToLibrary}
                className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color] duration-150 ease-clinical hover:bg-[var(--bg-subtle)]"
              >
                Return to case library
              </button>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
              Weighted PMHNP competency breakdown
            </h2>
            <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {debrief.competencies.map((comp) => (
                <div key={comp.id} className="py-3.5 first:pt-3 last:pb-0">
                  <div className="flex items-baseline justify-between gap-3 text-clinical-sm">
                    <span className="font-bold text-[var(--text-primary)]">
                      {comp.label}{' '}
                      <span className="font-normal text-[var(--text-muted)]">
                        ({comp.weightPercent}% weight)
                      </span>
                    </span>
                    <span className="font-bold text-[var(--accent)] tabular-nums-clinical shrink-0">
                      {comp.rawScore}% ({comp.weightedPoints}/
                      {comp.weightPercent} pts)
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className={`h-full rounded-full ${
                        comp.rawScore >= 80
                          ? 'bg-[var(--ok)]'
                          : comp.rawScore >= 60
                            ? 'bg-[var(--accent)]'
                            : 'bg-[var(--danger)]'
                      }`}
                      style={{ width: `${comp.rawScore}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-clinical-sm text-[var(--text-secondary)]">
                    {comp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Diagnostic Formulation & Workup Audit */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
        <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
          Diagnostic formulation and workup audit
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div
            className={`border-l-2 p-4 ${
              debrief.formulationReview.primaryDiagnosisCorrect
                ? 'border-[var(--ok)] bg-[var(--ok-soft)]'
                : 'border-[var(--danger)] bg-[var(--danger-soft)]'
            }`}
          >
            <div className="flex items-center gap-2 text-clinical-sm font-bold text-[var(--text-primary)]">
              {debrief.formulationReview.primaryDiagnosisCorrect ? (
                <CheckCircle2 className="h-4 w-4 text-[var(--ok)]" />
              ) : (
                <XCircle className="h-4 w-4 text-[var(--danger)]" />
              )}
              Primary DSM-5-TR diagnosis
            </div>
            <div className="mt-2 text-clinical-sm space-y-1">
              <div>
                <span className="text-[var(--text-muted)]">
                  Your selection:{' '}
                </span>
                <strong className="text-[var(--text-primary)]">
                  {debrief.formulationReview.selectedPrimaryDiagnosisName}
                </strong>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">Expected: </span>
                <strong className="text-[var(--accent)]">
                  {debrief.formulationReview.expectedPrimaryDiagnosisName}
                </strong>
              </div>
            </div>
          </div>

          <div
            className={`border-l-2 p-4 ${
              debrief.formulationReview.riskLevelExact
                ? 'border-[var(--ok)] bg-[var(--ok-soft)]'
                : 'border-[var(--warn)] bg-[var(--warn-soft)]'
            }`}
          >
            <div className="flex items-center gap-2 text-clinical-sm font-bold text-[var(--text-primary)]">
              {debrief.formulationReview.riskLevelExact ? (
                <CheckCircle2 className="h-4 w-4 text-[var(--ok)]" />
              ) : (
                <ShieldAlert className="h-4 w-4 text-[var(--warn)]" />
              )}
              Safety risk stratification
            </div>
            <div className="mt-2 text-clinical-sm space-y-1">
              <div>
                <span className="text-[var(--text-muted)]">
                  Your risk level:{' '}
                </span>
                <strong className="text-[var(--text-primary)]">
                  {debrief.formulationReview.selectedRiskLevel}
                </strong>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">Expected: </span>
                <strong className="text-[var(--text-primary)]">
                  {debrief.formulationReview.expectedRiskLevel}
                </strong>
              </div>
            </div>
          </div>
        </div>

        {debrief.closingReview && (
          <div
            className={`border-l-2 p-4 text-clinical-sm space-y-1 ${
              debrief.closingReview.matched
                ? 'border-[var(--ok)] bg-[var(--ok-soft)]'
                : 'border-[var(--warn)] bg-[var(--warn-soft)]'
            }`}
          >
            <div className="font-bold text-[var(--text-primary)]">
              Closing informed consent and communication:{' '}
              <span
                className={
                  debrief.closingReview.matched
                    ? 'text-[var(--ok)]'
                    : 'text-[var(--warn)]'
                }
              >
                {debrief.closingReview.matched
                  ? 'Therapeutic and patient-centered'
                  : 'Suboptimal approach'}
              </span>
            </div>
            <p className="text-[var(--text-secondary)]">
              {debrief.closingReview.selectedOption.feedback}
            </p>
            {!debrief.closingReview.matched && (
              <p className="text-[var(--text-primary)] pt-1">
                <strong>Recommended approach:</strong>{' '}
                {debrief.closingReview.recommendedOption.text}
              </p>
            )}
          </div>
        )}

        <div className="space-y-2.5">
          <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
            Workup and management decisions
          </h3>
          <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
            {clinicalCase.workupOptions.map((w) => {
              const selected = session.formulation?.workupIds.includes(w.id);
              let statusText = 'Optional / Not indicated';
              let statusColor = 'text-[var(--text-muted)]';
              let rowTint = 'bg-[var(--bg-surface)]';

              if (w.isContraindicated && selected) {
                statusText = 'Contraindicated (selected)';
                statusColor = 'text-[var(--danger)]';
                rowTint = 'bg-[var(--danger-soft)]';
              } else if (w.isRecommended && selected) {
                statusText = 'Recommended and selected';
                statusColor = 'text-[var(--ok)]';
                rowTint = 'bg-[var(--ok-soft)]';
              } else if (w.isRecommended && !selected) {
                statusText = 'Missed recommended step';
                statusColor = 'text-[var(--warn)]';
                rowTint = 'bg-[var(--warn-soft)]';
              } else if (w.isContraindicated && !selected) {
                statusText = 'Correctly avoided';
                statusColor = 'text-[var(--ok)]';
              }

              return (
                <div key={w.id} className={`p-3.5 text-clinical-sm ${rowTint}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {w.label}
                    </span>
                    <span className={`font-bold shrink-0 ${statusColor}`}>
                      {statusText}
                    </span>
                  </div>
                  <p className="mt-1 text-[var(--text-secondary)]">
                    {w.rationale}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {(clinicalCase.screeningTools?.length ?? 0) > 0 && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
                Validated screening tool findings
              </h3>
              <span className="text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
                Targeted orderable scales administered:{' '}
                {debrief.screeningReview.orderedTargetedCount}/
                {debrief.screeningReview.totalTargetedOrderable}
              </span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
              {clinicalCase.screeningTools!.map((tool) => {
                const statusColor =
                  tool.status === 'positive'
                    ? 'text-[var(--danger)]'
                    : tool.status === 'elevated'
                      ? 'text-[var(--warn)]'
                      : tool.status === 'borderline'
                        ? 'text-[var(--exam)]'
                        : 'text-[var(--ok)]';

                return (
                  <div
                    key={tool.id}
                    className="p-3.5 text-clinical-sm space-y-1.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {tool.abbreviation} ({tool.toolName})
                      </span>
                      <span
                        className={`font-bold tabular-nums-clinical shrink-0 ${statusColor}`}
                      >
                        {tool.score} · {tool.severity}
                      </span>
                    </div>
                    <ul className="list-disc pl-5 text-[var(--text-secondary)] space-y-0.5">
                      {tool.keyFindings.map((f, idx) => (
                        <li key={idx}>{f}</li>
                      ))}
                    </ul>
                    <p className="border-l-2 border-[var(--border-strong)] pl-3 text-[var(--text-muted)]">
                      {tool.clinicalSignificance}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="border-l-2 border-[var(--accent)] bg-[var(--accent-soft)] p-4">
          <div className="text-clinical-sm font-bold text-[var(--accent)]">
            Case teaching synthesis ({clinicalCase.clinicalDomainTag})
          </div>
          <p className="mt-1 text-clinical-body text-[var(--text-primary)] max-w-[65ch]">
            {clinicalCase.hiddenDiagnosis.teachingSummary}
          </p>
        </div>

        <CognitiveBiasAuditSection cognitiveBiases={cognitiveBiases} />
      </section>

      {/* Deep-Dive Audit, Visit-2 Continuity & Documentation Suite */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="no-print flex flex-wrap border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4">
          <button
            type="button"
            onClick={() => setActiveTab('pivots')}
            className={`border-b-2 px-4 py-3 text-clinical-sm font-semibold tabular-nums-clinical transition-[border-color,color] duration-150 ease-clinical ${
              activeTab === 'pivots'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Clinical pivot map (
            {debrief.pivotMap.filter((p) => p.uncovered).length}/
            {debrief.pivotMap.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('missed')}
            className={`border-b-2 px-4 py-3 text-clinical-sm font-semibold tabular-nums-clinical transition-[border-color,color] duration-150 ease-clinical ${
              activeTab === 'missed'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Missed critical questions (
            {debrief.missedCriticalAndHighQuestions.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('replay')}
            className={`border-b-2 px-4 py-3 text-clinical-sm font-semibold tabular-nums-clinical transition-[border-color,color] duration-150 ease-clinical ${
              activeTab === 'replay'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Expert replay ({expertReplay.expertTotalTurns} turns)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('visit2')}
            className={`border-b-2 px-4 py-3 text-clinical-sm font-semibold transition-[border-color,color] duration-150 ease-clinical ${
              activeTab === 'visit2'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Visit 2: Follow-up outcome
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('transcript')}
            className={`border-b-2 px-4 py-3 text-clinical-sm font-semibold tabular-nums-clinical transition-[border-color,color] duration-150 ease-clinical ${
              activeTab === 'transcript'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Annotated transcript ({session.transcript.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('soap')}
            className={`border-b-2 px-4 py-3 text-clinical-sm font-semibold transition-[border-color,color] duration-150 ease-clinical ${
              activeTab === 'soap'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Psychiatric SOAP note
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'pivots' && (
            <div className="space-y-6">
              <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
                {debrief.pivotMap.map((item) => (
                  <div
                    key={item.questionId}
                    className={`p-4 ${
                      item.uncovered
                        ? 'bg-[var(--bg-surface)]'
                        : 'bg-[var(--danger-soft)]/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
                        {item.title}{' '}
                        <span className="font-normal text-[var(--text-muted)]">
                          · {item.category}
                        </span>
                      </h3>
                      <span
                        className={`text-clinical-sm font-bold ${
                          item.uncovered
                            ? 'text-[var(--ok)]'
                            : 'text-[var(--danger)]'
                        }`}
                      >
                        {item.uncovered ? 'Uncovered' : 'Missed'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-clinical-sm text-[var(--text-secondary)] max-w-[65ch]">
                      {item.clinicalRationale}
                    </p>
                    {item.revealedClueLabels.length > 0 && (
                      <p className="mt-1.5 text-clinical-sm text-[var(--text-muted)]">
                        Clues: {item.revealedClueLabels.join(' · ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <DifferentialEvidenceMatrixTable
                evidenceMatrix={evidenceMatrix}
              />
            </div>
          )}

          {activeTab === 'missed' && (
            <div className="space-y-3">
              {debrief.missedCriticalAndHighQuestions.length === 0 ? (
                <div className="rounded-lg border border-[var(--ok-border)] bg-[var(--ok-soft)] p-6 text-center text-clinical-sm font-semibold text-[var(--ok)]">
                  You asked every critical and high-yield question in this case.
                </div>
              ) : (
                <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
                  {debrief.missedCriticalAndHighQuestions.map((q) => {
                    const isOpen = expandedMissedIds.has(q.id);
                    return (
                      <div key={q.id} className="p-4 space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 text-clinical-sm">
                          <span>
                            <span
                              className={`font-bold capitalize ${
                                q.rubricWeight === 'critical'
                                  ? 'text-[var(--danger)]'
                                  : 'text-[var(--warn)]'
                              }`}
                            >
                              {q.rubricWeight}
                            </span>
                            {' · '}
                            <span className="text-[var(--text-muted)]">
                              {q.category}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleRevealMissed(q.id)}
                            className="inline-flex items-center gap-1 text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
                          >
                            {isOpen ? (
                              <>
                                Hide patient disclosure
                                <ChevronUp className="h-4 w-4" />
                              </>
                            ) : (
                              <>
                                See what patient would have revealed
                                <ChevronDown className="h-4 w-4" />
                              </>
                            )}
                          </button>
                        </div>

                        <p className="text-clinical-body font-semibold text-[var(--text-primary)]">
                          "{q.promptText}"
                        </p>
                        <p className="text-clinical-sm text-[var(--text-secondary)] max-w-[65ch]">
                          <strong>Clinical rationale:</strong>{' '}
                          {q.clinicalRationale}
                        </p>

                        {isOpen && (
                          <div className="border-l-2 border-[var(--accent)] bg-[var(--bg-canvas)] p-3 text-clinical-sm space-y-1.5">
                            <div className="font-bold text-[var(--accent)]">
                              Open disclosure response
                            </div>
                            <p className="italic text-[var(--text-primary)]">
                              "{q.responses.open}"
                            </p>
                            {q.revealedClues.length > 0 && (
                              <p className="text-[var(--text-muted)]">
                                Clues:{' '}
                                {q.revealedClues.map((c) => c.label).join(' · ')}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'replay' && (
            <ExpertReplayPanel expertReplay={expertReplay} />
          )}

          {activeTab === 'visit2' && (
            <ContinuityOutcomePanel
              clinicalCase={clinicalCase}
              session={session}
              formulation={fallbackFormulation}
              debrief={debrief}
            />
          )}

          {activeTab === 'transcript' && (
            <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
              {session.transcript.map((entry) => {
                const qObj = clinicalCase.questions.find(
                  (q) => q.id === entry.questionId,
                );
                return (
                  <div key={entry.turnNumber} className="p-4 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-clinical-sm">
                      <span className="font-semibold text-[var(--text-primary)] tabular-nums-clinical">
                        Turn {entry.turnNumber} · {entry.category} ·{' '}
                        <span className="capitalize">{entry.style}</span>
                        {qObj ? ` · ${qObj.rubricWeight}` : ''}
                      </span>
                      <span className="text-[var(--text-muted)] tabular-nums-clinical">
                        Rapport {entry.rapportBefore} to {entry.rapportAfter} (
                        {entry.responseTier})
                      </span>
                    </div>

                    <p className="text-clinical-sm font-semibold text-[var(--text-primary)]">
                      Clinician: "{entry.promptText}"
                    </p>
                    <p className="text-clinical-sm italic text-[var(--text-secondary)]">
                      {clinicalCase.patientProfile.name}: "
                      {entry.patientResponse}"
                    </p>
                    {qObj && (
                      <p className="border-l-2 border-[var(--border-strong)] pl-3 text-clinical-sm text-[var(--text-muted)]">
                        <strong>Teaching note:</strong> {qObj.clinicalRationale}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'soap' && (
            <DocumentationSuitePanel
              clinicalCase={clinicalCase}
              session={session}
              formulation={fallbackFormulation}
              soapDraft={soapDraft}
              onChangeSoapDraft={setSoapDraft}
            />
          )}
        </div>
      </section>
    </div>
  );
};
