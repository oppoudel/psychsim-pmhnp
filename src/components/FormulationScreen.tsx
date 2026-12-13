import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Send,
} from 'lucide-react';
import { UNIVERSAL_DSM_CATALOG } from '../data/cases/dsmCatalog';
import { deterministicShuffle } from '../engine/deterministicOrder';
import { isTimeExpired } from '../engine/simulationEngine';
import {
  ClinicalCase,
  FormulationSubmission,
  InterviewSessionState,
  RiskLevel,
  SAFETY_FACTOR_LABELS,
  SafetyFactorKey,
  WorkupCategory,
} from '../types/clinical';

interface FormulationScreenProps {
  clinicalCase: ClinicalCase;
  session: InterviewSessionState;
  onReturnToInterview: () => void;
  onSubmitFormulation: (submission: FormulationSubmission) => void;
}

const WORKUP_CATEGORIES: WorkupCategory[] = [
  'Labs & Medical',
  'Safety & Disposition',
  'Pharmacotherapy & Planning',
  'Collateral & Assessment',
];

export const FormulationScreen: React.FC<FormulationScreenProps> = ({
  clinicalCase,
  session,
  onReturnToInterview,
  onSubmitFormulation,
}) => {
  const resolveTaggedCandidateIds = useMemo(() => {
    const byId = new Set<string>();
    const mapToCaseDx = (key: string): string | undefined => {
      if (clinicalCase.possibleDiagnoses.some((d) => d.id === key)) return key;
      const cat = UNIVERSAL_DSM_CATALOG.find((c) => c.id === key);
      if (!cat) return undefined;
      return (
        clinicalCase.possibleDiagnoses.find(
          (d) =>
            d.name.trim().toLowerCase() === cat.name.trim().toLowerCase() &&
            d.dsmCode.trim() === cat.dsmCode.trim(),
        )?.id ??
        clinicalCase.possibleDiagnoses.find(
          (d) => d.dsmCode.trim() === cat.dsmCode.trim(),
        )?.id
      );
    };

    let leading = '';
    const ruleOuts: string[] = [];
    for (const [key, tag] of Object.entries(session.differentialTags)) {
      const mapped = mapToCaseDx(key);
      if (!mapped || byId.has(mapped)) continue;
      if (tag === 'Leading' && !leading) {
        leading = mapped;
        byId.add(mapped);
      } else if (tag === 'Active Rule-Out' || tag === 'Ruled Out') {
        ruleOuts.push(mapped);
        byId.add(mapped);
      }
    }
    return { leading, ruleOuts };
  }, [clinicalCase.possibleDiagnoses, session.differentialTags]);

  const leadingFromScratchpad = resolveTaggedCandidateIds.leading;
  const ruleOutsFromScratchpad = resolveTaggedCandidateIds.ruleOuts;

  const [primaryDiagnosisId, setPrimaryDiagnosisId] = useState<string>(
    leadingFromScratchpad,
  );
  const [ruleOutIds, setRuleOutIds] = useState<string[]>(ruleOutsFromScratchpad);
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('Low');
  const [riskFactors, setRiskFactors] = useState<SafetyFactorKey[]>([]);
  const [workupIds, setWorkupIds] = useState<string[]>([]);
  const [showCluesDrawer, setShowCluesDrawer] = useState(false);

  const timeExpired = isTimeExpired(session);

  const toggleRuleOut = (id: string) => {
    setRuleOutIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const toggleRiskFactor = (factor: SafetyFactorKey) => {
    setRiskFactors((prev) =>
      prev.includes(factor) ? prev.filter((x) => x !== factor) : [...prev, factor],
    );
  };

  const toggleWorkup = (id: string) => {
    setWorkupIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!primaryDiagnosisId) return;
    onSubmitFormulation({
      primaryDiagnosisId,
      ruleOutIds: ruleOutIds.filter((id) => id !== primaryDiagnosisId),
      riskLevel,
      riskFactors,
      workupIds,
    });
  };

  const seedBase = session.sessionSeed ?? clinicalCase.id;

  const shuffledDiagnoses = useMemo(
    () => deterministicShuffle(clinicalCase.possibleDiagnoses, `${seedBase}:dx`),
    [clinicalCase.possibleDiagnoses, seedBase],
  );

  const groupedWorkup = useMemo(() => {
    return WORKUP_CATEGORIES.map((cat) => ({
      category: cat,
      items: deterministicShuffle(
        clinicalCase.workupOptions.filter((w) => w.category === cat),
        `${seedBase}:wu:${cat}`,
      ),
    })).filter((g) => g.items.length > 0);
  }, [clinicalCase.workupOptions, seedBase]);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-7 sm:px-6 space-y-6">
      {/* Direct Masthead */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <h1 className="font-display text-[1.875rem] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--text-primary)]">
            Diagnostic formulation
          </h1>
          <p className="mt-1 text-clinical-body text-[var(--text-secondary)]">
            {clinicalCase.patientProfile.name} ({clinicalCase.patientProfile.age}
            yo) · {session.transcript.length} questions asked ·{' '}
            {session.discoveredClues.length} clues gathered · Rapport{' '}
            {session.rapport}/100
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowCluesDrawer((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color,border-color] duration-150 ease-clinical hover:border-[var(--accent)]"
          >
            <FileText className="h-4 w-4 text-[var(--accent)]" />
            {showCluesDrawer
              ? 'Hide clues and screening'
              : 'Review clues and screening tools'}{' '}
            ({session.discoveredClues.length})
          </button>

          {session.mode === 'coach' && !timeExpired ? (
            <button
              type="button"
              onClick={onReturnToInterview}
              className="inline-flex items-center gap-1.5 text-clinical-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to interview
            </button>
          ) : session.mode === 'osce' ? (
            <span className="rounded-lg border border-[var(--exam-border)] bg-[var(--exam-soft)] px-2.5 py-1 text-clinical-sm font-semibold text-[var(--exam)]">
              Encounter room exited (OSCE lock)
            </span>
          ) : null}
        </div>
      </div>

      {showCluesDrawer && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
          {(session.administeredScreenings?.length ?? 0) > 0 && (
            <div className="space-y-2">
              <h2 className="text-clinical-sm font-bold text-[var(--text-primary)]">
                Administered screening tool results
              </h2>
              <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
                {session.administeredScreenings.map((tool) => (
                  <div key={tool.id} className="p-3 text-clinical-sm space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {tool.abbreviation} ({tool.toolName})
                      </span>
                      <span className="font-bold tabular-nums-clinical text-[var(--text-primary)]">
                        {tool.score} · {tool.severity}
                      </span>
                    </div>
                    <ul className="list-disc pl-4 text-[var(--text-secondary)] space-y-0.5">
                      {tool.keyFindings.map((f, idx) => (
                        <li key={idx}>{f}</li>
                      ))}
                    </ul>
                    {session.mode === 'coach' && (
                      <p className="text-[var(--text-muted)]">
                        {tool.clinicalSignificance}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <h2 className="text-clinical-sm font-bold text-[var(--text-primary)]">
              Clues uncovered during interview
            </h2>
            {session.discoveredClues.length === 0 ? (
              <p className="text-clinical-sm text-[var(--text-muted)]">
                No clues uncovered yet.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {session.discoveredClues.map((clue) => (
                  <li
                    key={clue.id}
                    className={`flex items-start gap-2 border-l-2 px-3 py-1.5 text-clinical-sm ${
                      clue.isRedFlag
                        ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)] font-medium'
                        : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {clue.isRedFlag && (
                      <AlertOctagon className="h-4 w-4 text-[var(--danger)] shrink-0 mt-0.5" />
                    )}
                    <span>{clue.label}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Cohesive Clinical Formulation Document Sheet */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)]"
      >
        {/* Primary Diagnosis */}
        <section className="p-6 space-y-3.5">
          <div>
            <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
              Primary working diagnosis
            </h2>
            <p className="text-clinical-sm text-[var(--text-muted)]">
              Select the single DSM-5-TR diagnosis best supported by your
              interview and triage vitals.
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {shuffledDiagnoses.map((dx) => {
              const isSelected = primaryDiagnosisId === dx.id;
              const scratchTag = session.differentialTags[dx.id];
              return (
                <label
                  key={dx.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-[background-color,border-color] duration-150 ease-clinical ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <input
                    type="radio"
                    name="primaryDiagnosis"
                    value={dx.id}
                    checked={isSelected}
                    onChange={() => setPrimaryDiagnosisId(dx.id)}
                    className="mt-1 accent-[var(--accent)]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-clinical-sm font-bold text-[var(--text-primary)]">
                      {dx.name}
                    </div>
                    <div className="mt-0.5 text-clinical-sm text-[var(--text-muted)]">
                      {dx.dsmCode} · {dx.category}
                      {scratchTag && scratchTag !== 'unreviewed'
                        ? ` · Tagged ${scratchTag}`
                        : ''}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </section>

        {/* Key Rule-Outs */}
        <section className="p-6 space-y-3.5">
          <div>
            <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
              Differential rule-outs considered
            </h2>
            <p className="text-clinical-sm text-[var(--text-muted)]">
              Select all competing psychiatric or medical conditions actively
              evaluated or requiring rule-out.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {shuffledDiagnoses
              .filter((dx) => dx.id !== primaryDiagnosisId)
              .map((dx) => {
                const checked = ruleOutIds.includes(dx.id);
                return (
                  <label
                    key={dx.id}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-clinical-sm transition-[background-color,border-color] duration-150 ease-clinical ${
                      checked
                        ? 'border-[var(--warn)] bg-[var(--warn-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleRuleOut(dx.id)}
                      className="accent-[var(--warn)]"
                    />
                    <span>
                      <strong className="font-semibold">{dx.name}</strong>{' '}
                      <span className="text-[var(--text-muted)]">
                        ({dx.dsmCode})
                      </span>
                    </span>
                  </label>
                );
              })}
          </div>
        </section>

        {/* Safety Risk Stratification */}
        <section className="p-6 space-y-4">
          <div>
            <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
              Safety risk stratification and justification
            </h2>
            <p className="text-clinical-sm text-[var(--text-muted)]">
              Assign overall acute safety risk and indicate the risk domains
              documented during your interview.
            </p>
          </div>

          {/* Connected 3-way segmented control */}
          <div
            role="group"
            aria-label="Safety risk level"
            className="grid grid-cols-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5"
          >
            {(['Low', 'Moderate', 'High'] as RiskLevel[]).map((level) => {
              const active = riskLevel === level;
              const activeStyle =
                level === 'High'
                  ? 'bg-[var(--danger)] text-white'
                  : level === 'Moderate'
                    ? 'bg-[var(--warn)] text-white'
                    : 'bg-[var(--ok)] text-white';

              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setRiskLevel(level)}
                  className={`rounded-md py-2.5 px-4 text-clinical-sm font-bold transition-[background-color,color] duration-150 ease-clinical ${
                    active
                      ? activeStyle
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {level} risk
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            <div className="text-clinical-sm font-semibold text-[var(--text-secondary)]">
              Risk assessment domains evaluated
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {(Object.keys(SAFETY_FACTOR_LABELS) as SafetyFactorKey[]).map(
                (key) => {
                  const checked = riskFactors.includes(key);
                  return (
                    <label
                      key={key}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-clinical-sm transition-[background-color,border-color] duration-150 ease-clinical ${
                        checked
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleRiskFactor(key)}
                        className="accent-[var(--accent)]"
                      />
                      <span>{SAFETY_FACTOR_LABELS[key]}</span>
                    </label>
                  );
                },
              )}
            </div>
          </div>
        </section>

        {/* Immediate Next Steps / Workup */}
        <section className="p-6 space-y-4">
          <div>
            <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
              Next steps and clinical workup
            </h2>
            <p className="text-clinical-sm text-[var(--text-muted)]">
              Select appropriate labs, safety disposition steps, collateral
              requests, and initial pharmacotherapy plans.
            </p>
          </div>

          <div className="space-y-4">
            {groupedWorkup.map((group) => (
              <div key={group.category} className="space-y-2">
                <div className="text-clinical-sm font-bold text-[var(--accent)]">
                  {group.category}
                </div>
                <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
                  {group.items.map((w) => {
                    const checked = workupIds.includes(w.id);
                    return (
                      <label
                        key={w.id}
                        className={`flex cursor-pointer items-start gap-3 px-4 py-3 text-clinical-sm transition-[background-color] duration-150 ease-clinical ${
                          checked
                            ? 'bg-[var(--accent-soft)] text-[var(--text-primary)] font-medium'
                            : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleWorkup(w.id)}
                          className="mt-0.5 accent-[var(--accent)]"
                        />
                        <span>{w.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Submit Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-canvas)] px-6 py-4">
          <div className="flex items-center gap-2 text-clinical-sm text-[var(--text-muted)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0" />
            <span>
              {primaryDiagnosisId
                ? 'Ready to submit formulation for deterministic OSCE rubric grading.'
                : 'Select a primary diagnosis above to enable submission.'}
            </span>
          </div>
          <button
            type="submit"
            disabled={!primaryDiagnosisId}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:bg-[var(--border-strong)]"
          >
            <Send className="h-4 w-4" />
            Submit diagnostic formulation
          </button>
        </div>
      </form>
    </div>
  );
};
