import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Printer,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import {
  buildDifferentialEvidenceMatrix,
  detectCognitiveBiases,
} from '../engine/cognitiveBiasDetector';
import { buildExpertReplay } from '../engine/expertPath';
import {
  buildDraftSoapNote,
  buildSbarReference,
  buildSbarTemplate,
  buildScaffoldedOsceSoapTemplate,
  buildStanleyBrownReference,
  buildStanleyBrownTemplate,
  evaluateActiveSoapNote,
  evaluateSbarHandoff,
  evaluateSoapCompleteness,
  evaluateStanleyBrownPlan,
  formatSbarMarkdown,
  formatSoapNoteMarkdown,
  formatStanleyBrownMarkdown,
  SbarHandoffDraft,
  shouldShowSbarHandoff,
  shouldShowStanleyBrown,
  SoapNoteDraft,
  StanleyBrownPlanDraft,
} from '../engine/soapNoteBuilder';
import {
  ClinicalCase,
  DebriefReport,
  InterviewSessionState,
} from '../types/clinical';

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
    'pivots' | 'missed' | 'replay' | 'transcript' | 'soap'
  >('pivots');
  const [docSubTab, setDocSubTab] = useState<'soap' | 'stanley' | 'sbar'>(
    'soap',
  );
  const [expandedMissedIds, setExpandedMissedIds] = useState<Set<string>>(
    new Set(),
  );

  const fallbackFormulation = session.formulation ?? {
    primaryDiagnosisId: '',
    ruleOutIds: [],
    riskLevel: 'Low' as const,
    riskFactors: [],
    workupIds: [],
  };

  const referenceSoap = useMemo(
    () => buildDraftSoapNote(clinicalCase, session, fallbackFormulation),
    [clinicalCase, session],
  );
  const initialSoap = useMemo(
    () =>
      session.mode === 'osce'
        ? buildScaffoldedOsceSoapTemplate(clinicalCase, session)
        : referenceSoap,
    [clinicalCase, session, referenceSoap],
  );
  const [soapDraft, setSoapDraft] = useState<SoapNoteDraft>(initialSoap);
  const [showRefSoap, setShowRefSoap] = useState(false);
  const [copiedSoap, setCopiedSoap] = useState(false);

  const showStanley = useMemo(
    () => shouldShowStanleyBrown(clinicalCase, session),
    [clinicalCase, session],
  );
  const showSbar = useMemo(
    () => shouldShowSbarHandoff(clinicalCase),
    [clinicalCase],
  );

  const referenceStanley = useMemo(
    () => buildStanleyBrownReference(clinicalCase, session),
    [clinicalCase, session],
  );
  const [stanleyDraft, setStanleyDraft] = useState<StanleyBrownPlanDraft>(
    () =>
      session.mode === 'osce'
        ? buildStanleyBrownTemplate()
        : referenceStanley,
  );
  const [showRefStanley, setShowRefStanley] = useState(false);

  const referenceSbar = useMemo(
    () => buildSbarReference(clinicalCase, session, fallbackFormulation),
    [clinicalCase, session],
  );
  const [sbarDraft, setSbarDraft] = useState<SbarHandoffDraft>(() =>
    session.mode === 'osce' ? buildSbarTemplate() : referenceSbar,
  );
  const [showRefSbar, setShowRefSbar] = useState(false);

  const soapChecklist = useMemo(
    () =>
      session.mode === 'osce'
        ? evaluateActiveSoapNote(clinicalCase, session, soapDraft)
        : evaluateSoapCompleteness(soapDraft),
    [clinicalCase, session, soapDraft],
  );
  const stanleyChecklist = useMemo(
    () => evaluateStanleyBrownPlan(stanleyDraft),
    [stanleyDraft],
  );
  const sbarChecklist = useMemo(
    () => evaluateSbarHandoff(sbarDraft),
    [sbarDraft],
  );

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
        session.formulation ?? {
          primaryDiagnosisId: '',
          ruleOutIds: [],
          riskLevel: 'Low',
          riskFactors: [],
          workupIds: [],
        },
        debrief,
      ),
    [clinicalCase, session, debrief],
  );

  const selectedContraindicatedWorkups = useMemo(
    () =>
      clinicalCase.workupOptions.filter((w) =>
        debrief.formulationReview.contraindicatedWorkupIds.includes(w.id),
      ),
    [clinicalCase.workupOptions, debrief.formulationReview.contraindicatedWorkupIds],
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

  const activeDocMarkdown = useMemo(() => {
    if (docSubTab === 'stanley') {
      return formatStanleyBrownMarkdown(clinicalCase, stanleyDraft);
    }
    if (docSubTab === 'sbar') {
      return formatSbarMarkdown(clinicalCase, sbarDraft);
    }
    return formatSoapNoteMarkdown(clinicalCase, soapDraft);
  }, [docSubTab, clinicalCase, soapDraft, stanleyDraft, sbarDraft]);

  const handleCopySoap = async () => {
    await navigator.clipboard.writeText(activeDocMarkdown);
    setCopiedSoap(true);
    setTimeout(() => setCopiedSoap(false), 1800);
  };

  const handleDownloadSoap = () => {
    const suffix =
      docSubTab === 'stanley'
        ? 'safety-plan'
        : docSubTab === 'sbar'
          ? 'sbar-handoff'
          : 'soap-note';
    const blob = new Blob([activeDocMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${clinicalCase.id}-${suffix}.md`;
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
                <span className="text-[var(--text-muted)]">Your selection: </span>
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
                <span className="text-[var(--text-muted)]">Your risk level: </span>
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
                  <div key={tool.id} className="p-3.5 text-clinical-sm space-y-1.5">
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

        {/* Deterministic Cognitive Reasoning & Bias Audit */}
        <div className="border-t border-[var(--border-subtle)] pt-5 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
              Cognitive reasoning and bias audit
            </h3>
            <span
              className={`text-clinical-sm font-semibold ${
                cognitiveBiases.length === 0
                  ? 'text-[var(--ok)]'
                  : 'text-[var(--warn)]'
              }`}
            >
              {cognitiveBiases.length === 0
                ? 'No cognitive bias patterns triggered'
                : `${cognitiveBiases.length} reasoning pattern${cognitiveBiases.length === 1 ? '' : 's'} flagged`}
            </span>
          </div>

          {cognitiveBiases.length === 0 ? (
            <p className="text-clinical-sm text-[var(--text-secondary)]">
              Your diagnostic hypotheses, pivot coverage, and workup specificity
              remained aligned with the clinical evidence gathered.
            </p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {cognitiveBiases.map((bias) => (
                <div
                  key={bias.id}
                  className="rounded-lg border border-[var(--warn-border)] bg-[var(--warn-soft)] p-4 space-y-2"
                >
                  <div className="text-clinical-sm font-bold text-[var(--warn)]">
                    {bias.title}
                  </div>
                  <p className="text-clinical-sm text-[var(--text-primary)]">
                    {bias.explanation}
                  </p>
                  {bias.evidenceLabels.length > 0 && (
                    <ul className="list-disc pl-4 space-y-0.5 text-clinical-sm text-[var(--text-secondary)]">
                      {bias.evidenceLabels.map((lbl, idx) => (
                        <li key={idx}>{lbl}</li>
                      ))}
                    </ul>
                  )}
                  <p className="border-l-2 border-[var(--warn)] pl-2.5 text-clinical-sm text-[var(--text-secondary)]">
                    <strong>Debiasing strategy:</strong>{' '}
                    {bias.debiasingStrategy}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Deep-Dive Audit & SOAP Note Panels */}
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
            Clinical pivot map ({debrief.pivotMap.filter((p) => p.uncovered).length}/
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

              {/* Differential Evidence Matrix */}
              <div className="space-y-2.5">
                <div>
                  <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
                    Differential evidence matrix
                  </h3>
                  <p className="text-clinical-sm text-[var(--text-muted)]">
                    How clinical clues you uncovered or missed support or rule
                    out each DSM-5-TR differential candidate.
                  </p>
                </div>
                <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
                  <table className="w-full text-left text-clinical-sm">
                    <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">
                          Candidate diagnosis
                        </th>
                        <th className="px-4 py-2.5 font-semibold">
                          Supporting clues
                        </th>
                        <th className="px-4 py-2.5 font-semibold">
                          Contradicting (rule-out) clues
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {evidenceMatrix.map((row) => (
                        <tr
                          key={row.diagnosisId}
                          className={
                            row.isExpectedPrimary
                              ? 'bg-[var(--ok-soft)]/35'
                              : row.isStudentSelected
                                ? 'bg-[var(--danger-soft)]/35'
                                : ''
                          }
                        >
                          <td className="px-4 py-3 align-top">
                            <div className="font-bold text-[var(--text-primary)]">
                              {row.diagnosisName}
                            </div>
                            <div className="text-[var(--text-muted)]">
                              {row.dsmCode}
                              {row.isExpectedPrimary ? ' · Expected' : ''}
                              {row.isStudentSelected ? ' · Selected' : ''}
                            </div>
                          </td>
                          <td className="px-4 py-3 align-top space-y-1">
                            {row.supportingUncovered.map((lbl, idx) => (
                              <div key={`su-${idx}`} className="text-[var(--ok)]">
                                + {lbl} (uncovered)
                              </div>
                            ))}
                            {row.supportingMissed.map((lbl, idx) => (
                              <div
                                key={`sm-${idx}`}
                                className="text-[var(--text-muted)]"
                              >
                                + {lbl} (missed)
                              </div>
                            ))}
                            {row.supportingUncovered.length === 0 &&
                              row.supportingMissed.length === 0 && (
                                <span className="text-[var(--text-muted)]">
                                  None specific
                                </span>
                              )}
                          </td>
                          <td className="px-4 py-3 align-top space-y-1">
                            {row.contradictingUncovered.map((lbl, idx) => (
                              <div
                                key={`cu-${idx}`}
                                className="text-[var(--danger)]"
                              >
                                - {lbl} (uncovered)
                              </div>
                            ))}
                            {row.contradictingMissed.map((lbl, idx) => (
                              <div
                                key={`cm-${idx}`}
                                className="text-[var(--text-muted)]"
                              >
                                - {lbl} (missed)
                              </div>
                            ))}
                            {row.contradictingUncovered.length === 0 &&
                              row.contradictingMissed.length === 0 && (
                                <span className="text-[var(--text-muted)]">
                                  None specific
                                </span>
                              )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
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
            <div className="space-y-6">
              {/* Summary Strip */}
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

              {/* Divergence Highlights */}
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

              {/* Domain Time Allocation */}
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

              {/* Step-by-Step Reference Sequence */}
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
                      {clinicalCase.patientProfile.name}: "{entry.patientResponse}"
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
            <div className="space-y-5">
              {/* Sub-tabs for SOAP Note, Stanley-Brown Safety Plan, and SBAR Handoff */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
                <div
                  role="group"
                  aria-label="Documentation templates"
                  className="inline-flex flex-wrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setDocSubTab('soap')}
                    className={`rounded-md px-3 py-1.5 text-clinical-sm font-semibold transition-[background-color,color] duration-150 ease-clinical ${
                      docSubTab === 'soap'
                        ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    SOAP note
                  </button>
                  {showStanley && (
                    <button
                      type="button"
                      onClick={() => setDocSubTab('stanley')}
                      className={`rounded-md px-3 py-1.5 text-clinical-sm font-semibold transition-[background-color,color] duration-150 ease-clinical ${
                        docSubTab === 'stanley'
                          ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      Stanley-Brown safety plan
                    </button>
                  )}
                  {showSbar && (
                    <button
                      type="button"
                      onClick={() => setDocSubTab('sbar')}
                      className={`rounded-md px-3 py-1.5 text-clinical-sm font-semibold transition-[background-color,color] duration-150 ease-clinical ${
                        docSubTab === 'sbar'
                          ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      SBAR handoff
                    </button>
                  )}
                </div>

                <div className="no-print flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopySoap}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                  >
                    {copiedSoap ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--ok)]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Markdown
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSoap}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                  >
                    <Download className="h-4 w-4" />
                    Download .md
                  </button>
                </div>
              </div>

              {docSubTab === 'soap' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                        {session.mode === 'osce'
                          ? 'Active OSCE SOAP documentation'
                          : 'Psychiatric evaluation SOAP note'}
                      </h3>
                      <p className="text-clinical-sm text-[var(--text-muted)]">
                        {session.mode === 'osce'
                          ? 'OSCE mode starts from a scaffolded blank chart so you actively synthesize clinical findings.'
                          : 'Review and refine the generated documentation before copying or downloading.'}
                      </p>
                    </div>
                    {session.mode === 'osce' && (
                      <div className="no-print flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowRefSoap((v) => !v)}
                          className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                        >
                          {showRefSoap
                            ? 'Hide reference SOAP'
                            : 'Compare with reference SOAP'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSoapDraft(referenceSoap)}
                          className="text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
                        >
                          Load reference draft
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Completeness Checklist */}
                  <div className="grid gap-2 sm:grid-cols-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                    {soapChecklist.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-2 text-clinical-sm"
                      >
                        {item.passed ? (
                          <CheckCircle2 className="h-4 w-4 text-[var(--ok)] shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-4 w-4 text-[var(--warn)] shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            item.passed
                              ? 'text-[var(--text-primary)]'
                              : 'text-[var(--warn)]'
                          }
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {showRefSoap && (
                    <div className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] p-4 space-y-2 text-clinical-sm">
                      <div className="font-bold text-[var(--accent)]">
                        Reference SOAP comparison
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-[var(--text-primary)]">
                        {formatSoapNoteMarkdown(clinicalCase, referenceSoap)}
                      </pre>
                    </div>
                  )}

                  <div className="grid gap-4">
                    {(
                      [
                        ['subjective', 'S: Subjective (CC, HPI, History)'],
                        ['objective', 'O: Objective (Vitals, MSE, Screening Scores)'],
                        ['assessment', 'A: Assessment (DSM-5-TR, Rule-Outs, Risk)'],
                        ['plan', 'P: Plan (Workup, Safety, Follow-Up)'],
                      ] as const
                    ).map(([field, label]) => (
                      <div key={field} className="space-y-1.5">
                        <label
                          htmlFor={`soap-${field}`}
                          className="block text-clinical-sm font-bold text-[var(--text-primary)]"
                        >
                          {label}
                        </label>
                        <textarea
                          id={`soap-${field}`}
                          rows={field === 'objective' ? 7 : 5}
                          value={soapDraft[field]}
                          onChange={(e) =>
                            setSoapDraft((prev) => ({
                              ...prev,
                              [field]: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 text-clinical-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {docSubTab === 'stanley' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                        Stanley-Brown 6-step safety plan
                      </h3>
                      <p className="text-clinical-sm text-[var(--text-muted)]">
                        Document collaborative crisis warning signs, coping,
                        supports, 988 resources, and lethal means restriction.
                      </p>
                    </div>
                    <div className="no-print flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowRefStanley((v) => !v)}
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                      >
                        {showRefStanley
                          ? 'Hide reference plan'
                          : 'Compare with reference plan'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setStanleyDraft(referenceStanley)}
                        className="text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
                      >
                        Load reference draft
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                    {stanleyChecklist.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-2 text-clinical-sm"
                      >
                        {item.passed ? (
                          <CheckCircle2 className="h-4 w-4 text-[var(--ok)] shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-4 w-4 text-[var(--warn)] shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            item.passed
                              ? 'text-[var(--text-primary)]'
                              : 'text-[var(--warn)]'
                          }
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {showRefStanley && (
                    <div className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] p-4 space-y-2 text-clinical-sm">
                      <div className="font-bold text-[var(--accent)]">
                        Reference Stanley-Brown safety plan
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-[var(--text-primary)]">
                        {formatStanleyBrownMarkdown(
                          clinicalCase,
                          referenceStanley,
                        )}
                      </pre>
                    </div>
                  )}

                  <div className="grid gap-3">
                    {(
                      [
                        ['warningSigns', '1. Personal crisis warning signs'],
                        ['internalCoping', '2. Internal coping strategies'],
                        [
                          'socialDistractions',
                          '3. People and social settings for distraction',
                        ],
                        [
                          'supportContacts',
                          '4. Trusted family or friends to contact for help',
                        ],
                        [
                          'professionalContacts',
                          '5. Professionals, emergency resources, and 988 Lifeline',
                        ],
                        [
                          'lethalMeansSafety',
                          '6. Making the environment safe (lethal means restriction)',
                        ],
                      ] as const
                    ).map(([field, label]) => (
                      <div key={field} className="space-y-1">
                        <label
                          htmlFor={`sb-${field}`}
                          className="block text-clinical-sm font-bold text-[var(--text-primary)]"
                        >
                          {label}
                        </label>
                        <textarea
                          id={`sb-${field}`}
                          rows={2}
                          value={stanleyDraft[field]}
                          onChange={(e) =>
                            setStanleyDraft((prev) => ({
                              ...prev,
                              [field]: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2.5 text-clinical-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {docSubTab === 'sbar' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                        Acute psychiatric and medical SBAR handoff
                      </h3>
                      <p className="text-clinical-sm text-[var(--text-muted)]">
                        Practice concise Situation, Background, Assessment, and
                        Recommendation handoff for acute stabilization teams.
                      </p>
                    </div>
                    <div className="no-print flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowRefSbar((v) => !v)}
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                      >
                        {showRefSbar
                          ? 'Hide reference SBAR'
                          : 'Compare with reference SBAR'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSbarDraft(referenceSbar)}
                        className="text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
                      >
                        Load reference draft
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                    {sbarChecklist.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-2 text-clinical-sm"
                      >
                        {item.passed ? (
                          <CheckCircle2 className="h-4 w-4 text-[var(--ok)] shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-4 w-4 text-[var(--warn)] shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            item.passed
                              ? 'text-[var(--text-primary)]'
                              : 'text-[var(--warn)]'
                          }
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {showRefSbar && (
                    <div className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] p-4 space-y-2 text-clinical-sm">
                      <div className="font-bold text-[var(--accent)]">
                        Reference SBAR handoff
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-[var(--text-primary)]">
                        {formatSbarMarkdown(clinicalCase, referenceSbar)}
                      </pre>
                    </div>
                  )}

                  <div className="grid gap-3">
                    {(
                      [
                        ['situation', 'S: Situation'],
                        ['background', 'B: Background (vitals & key history)'],
                        ['assessment', 'A: Assessment (diagnosis & risk)'],
                        [
                          'recommendation',
                          'R: Recommendation (immediate orders & disposition)',
                        ],
                      ] as const
                    ).map(([field, label]) => (
                      <div key={field} className="space-y-1">
                        <label
                          htmlFor={`sbar-${field}`}
                          className="block text-clinical-sm font-bold text-[var(--text-primary)]"
                        >
                          {label}
                        </label>
                        <textarea
                          id={`sbar-${field}`}
                          rows={3}
                          value={sbarDraft[field]}
                          onChange={(e) =>
                            setSbarDraft((prev) => ({
                              ...prev,
                              [field]: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2.5 text-clinical-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
