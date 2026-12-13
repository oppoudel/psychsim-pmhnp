import React, { useMemo, useState } from 'react';
import { Check, CheckCircle2, Copy, Download, XCircle } from 'lucide-react';
import {
  buildPreceptorPitchReference,
  buildPreceptorPitchTemplate,
  evaluatePreceptorPitch,
  formatPreceptorPitchMarkdown,
  PreceptorPitchDraft,
} from '../../engine/preceptorPitch';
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
} from '../../engine/soapNoteBuilder';
import {
  ClinicalCase,
  FormulationSubmission,
  InterviewSessionState,
} from '../../types/clinical';

interface DocumentationSuitePanelProps {
  clinicalCase: ClinicalCase;
  session: InterviewSessionState;
  formulation: FormulationSubmission;
  soapDraft: SoapNoteDraft;
  onChangeSoapDraft: React.Dispatch<React.SetStateAction<SoapNoteDraft>>;
}

export const DocumentationSuitePanel: React.FC<DocumentationSuitePanelProps> = ({
  clinicalCase,
  session,
  formulation,
  soapDraft,
  onChangeSoapDraft,
}) => {
  const [docSubTab, setDocSubTab] = useState<
    'soap' | 'preceptor' | 'stanley' | 'sbar'
  >('soap');
  const [showRefSoap, setShowRefSoap] = useState(false);
  const [copiedDoc, setCopiedDoc] = useState(false);

  const referenceSoap = useMemo(
    () => buildDraftSoapNote(clinicalCase, session, formulation),
    [clinicalCase, session, formulation],
  );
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
    () => buildSbarReference(clinicalCase, session, formulation),
    [clinicalCase, session, formulation],
  );
  const [sbarDraft, setSbarDraft] = useState<SbarHandoffDraft>(() =>
    session.mode === 'osce' ? buildSbarTemplate() : referenceSbar,
  );
  const [showRefSbar, setShowRefSbar] = useState(false);

  const referencePitch = useMemo(
    () => buildPreceptorPitchReference(clinicalCase, session, formulation),
    [clinicalCase, session, formulation],
  );
  const [pitchDraft, setPitchDraft] = useState<PreceptorPitchDraft>(() =>
    session.mode === 'osce' ? buildPreceptorPitchTemplate() : referencePitch,
  );
  const [showRefPitch, setShowRefPitch] = useState(false);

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
  const sbarChecklist = useMemo(() => evaluateSbarHandoff(sbarDraft), [sbarDraft]);
  const pitchChecklist = useMemo(
    () => evaluatePreceptorPitch(clinicalCase, session, pitchDraft),
    [clinicalCase, session, pitchDraft],
  );

  const activeDocMarkdown = useMemo(() => {
    if (docSubTab === 'stanley') {
      return formatStanleyBrownMarkdown(clinicalCase, stanleyDraft);
    }
    if (docSubTab === 'sbar') {
      return formatSbarMarkdown(clinicalCase, sbarDraft);
    }
    if (docSubTab === 'preceptor') {
      return formatPreceptorPitchMarkdown(clinicalCase, pitchDraft);
    }
    return formatSoapNoteMarkdown(clinicalCase, soapDraft);
  }, [docSubTab, clinicalCase, soapDraft, stanleyDraft, sbarDraft, pitchDraft]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeDocMarkdown);
    setCopiedDoc(true);
    setTimeout(() => setCopiedDoc(false), 1800);
  };

  const handleDownload = () => {
    const suffix =
      docSubTab === 'stanley'
        ? 'safety-plan'
        : docSubTab === 'sbar'
          ? 'sbar-handoff'
          : docSubTab === 'preceptor'
            ? 'preceptor-pitch'
            : 'soap-note';
    const blob = new Blob([activeDocMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${clinicalCase.id}-${suffix}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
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
          <button
            type="button"
            onClick={() => setDocSubTab('preceptor')}
            className={`rounded-md px-3 py-1.5 text-clinical-sm font-semibold transition-[background-color,color] duration-150 ease-clinical ${
              docSubTab === 'preceptor'
                ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            60-sec preceptor pitch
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
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
          >
            {copiedDoc ? (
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
            onClick={handleDownload}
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
                  onClick={() => onChangeSoapDraft(referenceSoap)}
                  className="text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  Load reference draft
                </button>
              </div>
            )}
          </div>

          <ChecklistGrid items={soapChecklist} />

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
                    onChangeSoapDraft((prev) => ({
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

      {docSubTab === 'preceptor' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                60-second preceptor oral case presentation
              </h3>
              <p className="text-clinical-sm text-[var(--text-muted)]">
                Synthesize the encounter for a supervising preceptor across 5
                high-yield oral boards beats.
              </p>
            </div>
            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowRefPitch((v) => !v)}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                {showRefPitch
                  ? 'Hide reference pitch'
                  : 'Compare with reference pitch'}
              </button>
              <button
                type="button"
                onClick={() => setPitchDraft(referencePitch)}
                className="text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
              >
                Load reference draft
              </button>
            </div>
          </div>

          <ChecklistGrid items={pitchChecklist} />

          {showRefPitch && (
            <div className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] p-4 space-y-2 text-clinical-sm">
              <div className="font-bold text-[var(--accent)]">
                Reference 60-second preceptor pitch
              </div>
              <pre className="whitespace-pre-wrap font-sans text-[var(--text-primary)]">
                {formatPreceptorPitchMarkdown(clinicalCase, referencePitch)}
              </pre>
            </div>
          )}

          <div className="grid gap-3">
            {(
              [
                ['oneLiner', '1. One-liner (ID, demographics, setting, chief complaint)'],
                ['pertinentEvidence', '2. Pertinent positives, negatives & uncovered red flags'],
                ['vitalsAndMse', '3. Objective vitals & dynamic Mental Status Exam'],
                ['differentialAndRisk', '4. Ranked differential, key rule-outs & safety risk level'],
                ['immediatePlan', '5. Immediate diagnostic workup, safety & disposition plan'],
              ] as const
            ).map(([field, label]) => (
              <div key={field} className="space-y-1">
                <label
                  htmlFor={`pitch-${field}`}
                  className="block text-clinical-sm font-bold text-[var(--text-primary)]"
                >
                  {label}
                </label>
                <textarea
                  id={`pitch-${field}`}
                  rows={2}
                  value={pitchDraft[field]}
                  onChange={(e) =>
                    setPitchDraft((prev) => ({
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

      {docSubTab === 'stanley' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                Stanley-Brown 6-step safety plan
              </h3>
              <p className="text-clinical-sm text-[var(--text-muted)]">
                Document collaborative crisis warning signs, coping, supports,
                988 resources, and lethal means restriction.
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

          <ChecklistGrid items={stanleyChecklist} />

          {showRefStanley && (
            <div className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] p-4 space-y-2 text-clinical-sm">
              <div className="font-bold text-[var(--accent)]">
                Reference Stanley-Brown safety plan
              </div>
              <pre className="whitespace-pre-wrap font-sans text-[var(--text-primary)]">
                {formatStanleyBrownMarkdown(clinicalCase, referenceStanley)}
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

          <ChecklistGrid items={sbarChecklist} />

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
  );
};

function ChecklistGrid({
  items,
}: {
  items: Array<{ id: string; label: string; passed: boolean }>;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      {items.map((item) => (
        <div key={item.id} className="flex items-start gap-2 text-clinical-sm">
          {item.passed ? (
            <CheckCircle2 className="h-4 w-4 text-[var(--ok)] shrink-0 mt-0.5" />
          ) : (
            <XCircle className="h-4 w-4 text-[var(--warn)] shrink-0 mt-0.5" />
          )}
          <span
            className={
              item.passed ? 'text-[var(--text-primary)]' : 'text-[var(--warn)]'
            }
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export { buildScaffoldedOsceSoapTemplate };
