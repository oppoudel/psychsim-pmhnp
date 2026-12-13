import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Play,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  createCaseTemplate,
  validateClinicalCase,
} from '../engine/caseValidator';
import { SCREENING_TOOL_CATALOG } from '../engine/screeningCatalog';
import {
  proveCaseOsceWinnability,
  WinnabilityReport,
} from '../engine/winnabilityProver';
import {
  ClinicalCase,
  ClosingStyle,
  Difficulty,
  QUESTION_CATEGORIES,
  QuestionCategory,
  QuestionNode,
  QuestionStyle,
  RiskLevel,
  RubricWeight,
  ScreeningAvailability,
  ScreeningStatus,
  WorkupCategory,
} from '../types/clinical';

interface CaseBuilderTabProps {
  onSaveCase: (clinicalCase: ClinicalCase) => void;
}

const STYLES: QuestionStyle[] = [
  'open-ended',
  'empathetic',
  'focused',
  'closed-ended',
  'leading',
];
const WEIGHTS: RubricWeight[] = [
  'critical',
  'high',
  'standard',
  'low-yield',
  'counterproductive',
];
const WORKUP_CATS: WorkupCategory[] = [
  'Labs & Medical',
  'Safety & Disposition',
  'Pharmacotherapy & Planning',
  'Collateral & Assessment',
];
const CLOSING_STYLES: ClosingStyle[] = [
  'therapeutic',
  'jargon',
  'dismissive',
  'acquiescent',
];

export const CaseBuilderTab: React.FC<CaseBuilderTabProps> = ({
  onSaveCase,
}) => {
  const [draft, setDraft] = useState<ClinicalCase>(() => {
    const base = createCaseTemplate();
    return {
      ...base,
      id: `custom-${Date.now().toString().slice(-6)}`,
      title: '"New custom psychiatric interview case"',
      closingPrompt: base.closingPrompt ?? {
        contextLabel: 'Diagnostic workup and treatment safety alignment',
        patientPushback:
          '"Wait, why are we waiting on labs instead of just starting medication right away today?"',
        options: [
          {
            id: 'close-custom-1',
            text: '"I completely understand wanting relief today, and we are not trying to delay your care. Because your symptoms could have a medical trigger that changes which treatment is safe, checking these baseline labs first protects you from side effects while we build a clear plan together."',
            style: 'therapeutic',
            isRecommended: true,
            patientReaction:
              '"Okay, checking to make sure the medicine is actually safe for me makes a lot more sense."',
            feedback:
              'Transparent shared decision-making around medical rule-outs and treatment safety.',
          },
          {
            id: 'close-custom-2',
            text: '"Standard clinical protocols and guideline algorithms require metabolic and endocrine exclusions before we can prescribe any psychiatric agent here."',
            style: 'jargon',
            isRecommended: false,
            patientReaction: '"Uh... okay, I guess you are the doctor."',
            feedback:
              'Unexplained jargon reduces patient engagement and informed consent.',
          },
          {
            id: 'close-custom-3',
            text: '"If you prefer skipping the labs and just trying a quick prescription today, I can send one over now and we can check labs later if anything happens."',
            style: 'acquiescent',
            isRecommended: false,
            patientReaction: '"Great, thank you for making that quick."',
            feedback:
              'Yielding to unsafe shortcuts compromises diagnostic safety.',
          },
        ],
      },
    };
  });
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [proofReport, setProofReport] = useState<WinnabilityReport | null>(
    null,
  );
  const [expandedQIds, setExpandedQIds] = useState<Set<string>>(new Set());

  const validation = useMemo(() => validateClinicalCase(draft), [draft]);

  const toggleExpandQ = (id: string) => {
    setExpandedQIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const updateQuestion = (index: number, patch: Partial<QuestionNode>) => {
    setDraft((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) =>
        i === index ? { ...q, ...patch } : q,
      ),
    }));
  };

  const addQuestion = () => {
    const nextIdx = draft.questions.length + 1;
    const newQ: QuestionNode = {
      id: `q-custom-${nextIdx}`,
      category: 'HPI & Symptoms',
      promptText: 'Tell me more about when these symptoms first started.',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'It started a few weeks ago and has been hard to manage.',
        open: 'It started about a month ago after things got stressful, and I have not slept well since.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale: 'Establishes timeline and contextual triggers.',
    };
    setDraft((prev) => ({ ...prev, questions: [...prev.questions, newQ] }));
  };

  const removeQuestion = (index: number) => {
    const removedId = draft.questions[index]?.id;
    setDraft((prev) => ({
      ...prev,
      questions: prev.questions
        .filter((_, i) => i !== index)
        .map((q) => ({
          ...q,
          unlockConditions: q.unlockConditions
            ? {
                ...q.unlockConditions,
                requiredQuestionIds:
                  q.unlockConditions.requiredQuestionIds?.filter(
                    (id) => id !== removedId,
                  ),
              }
            : undefined,
        })),
    }));
  };

  const addClueToQuestion = (qIndex: number) => {
    const q = draft.questions[qIndex];
    if (!q) return;
    const clueId = `clue-${q.id}-${q.revealedClues.length + 1}`;
    updateQuestion(qIndex, {
      revealedClues: [
        ...q.revealedClues,
        {
          id: clueId,
          label: 'New clinical finding',
          domain: q.category,
          supportsDiagnoses: [draft.hiddenDiagnosis.primaryDiagnosisId],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
    });
  };

  const addDiagnosis = () => {
    const id = `dx-custom-${draft.possibleDiagnoses.length + 1}`;
    setDraft((prev) => ({
      ...prev,
      possibleDiagnoses: [
        ...prev.possibleDiagnoses,
        {
          id,
          name: 'Additional Rule-Out Diagnosis',
          dsmCode: 'F99',
          category: 'Differential',
        },
      ],
    }));
  };

  const addWorkupOption = () => {
    const id = `wu-custom-${draft.workupOptions.length + 1}`;
    setDraft((prev) => ({
      ...prev,
      workupOptions: [
        ...prev.workupOptions,
        {
          id,
          label: 'New workup or management step',
          category: 'Labs & Medical',
          isRecommended: false,
          isContraindicated: false,
          rationale: 'Explain why this order is indicated or contraindicated.',
        },
      ],
    }));
  };

  const syncWorkupPatch = (
    idx: number,
    patch: Partial<ClinicalCase['workupOptions'][number]>,
  ) => {
    setDraft((prev) => {
      const nextWorkups = prev.workupOptions.map((w, i) =>
        i === idx ? { ...w, ...patch } : w,
      );
      return {
        ...prev,
        workupOptions: nextWorkups,
        hiddenDiagnosis: {
          ...prev.hiddenDiagnosis,
          recommendedWorkupIds: nextWorkups
            .filter((w) => w.isRecommended)
            .map((w) => w.id),
        },
      };
    });
  };

  const addScreeningTool = () => {
    const existingAbbr = new Set(
      (draft.screeningTools ?? []).map((s) => s.abbreviation),
    );
    const catalogPick =
      SCREENING_TOOL_CATALOG.find((c) => !existingAbbr.has(c.abbreviation)) ??
      SCREENING_TOOL_CATALOG[0];
    setDraft((prev) => ({
      ...prev,
      screeningTools: [
        ...(prev.screeningTools ?? []),
        {
          id: `scr-custom-${(prev.screeningTools?.length ?? 0) + 1}`,
          abbreviation: catalogPick.abbreviation,
          toolName: catalogPick.toolName,
          score: catalogPick.defaultScore,
          severity: catalogPick.defaultSeverity,
          status: 'positive',
          availability: 'orderable',
          keyFindings: [catalogPick.defaultFinding],
          clinicalSignificance: catalogPick.defaultSignificance,
        },
      ],
    }));
  };

  const handleRunProof = () => {
    setProofReport(proveCaseOsceWinnability(draft));
  };

  const handleSave = () => {
    if (!validation.valid) return;
    onSaveCase(draft);
    setSavedNotice(
      `Saved "${draft.title}" (${draft.questions.length} questions) to your local library.`,
    );
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${draft.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Live Validation & Winnability Prover Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
        <div className="flex items-center gap-2 text-clinical-sm">
          {validation.valid ? (
            <CheckCircle2 className="h-4 w-4 text-[var(--ok)] shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 text-[var(--danger)] shrink-0" />
          )}
          <span
            className={`font-semibold ${
              validation.valid ? 'text-[var(--ok)]' : 'text-[var(--danger)]'
            }`}
          >
            {validation.valid
              ? `Schema valid (${validation.reachableCount}/${validation.totalQuestions} questions reachable)`
              : `${validation.errors.length} validation issue(s)`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRunProof}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--exam-border)] bg-[var(--exam-soft)] px-3 py-1.5 text-clinical-sm font-semibold text-[var(--exam)] hover:border-[var(--exam)]"
          >
            <Play className="h-3.5 w-3.5" />
            Run OSCE winnability proof
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-clinical-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>
          <button
            type="button"
            disabled={!validation.valid}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:bg-[var(--border-strong)]"
          >
            Save to library
          </button>
        </div>
      </div>

      {proofReport && (
        <div
          className={`rounded-lg border p-3.5 text-clinical-sm space-y-1 ${
            proofReport.passedOsce && proofReport.totalScore >= 90
              ? 'border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ok)]'
              : 'border-[var(--warn-border)] bg-[var(--warn-soft)] text-[var(--warn)]'
          }`}
        >
          <div className="font-bold tabular-nums-clinical">
            OSCE Winnability Proof: {proofReport.totalScore}/100 (
            {proofReport.passedOsce ? 'OSCE Pass' : 'Needs Calibration'}) ·{' '}
            {proofReport.turnsUsed} turns · {proofReport.timeUsed}/
            {proofReport.timeBudget} min · Reachable{' '}
            {proofReport.reachableCount}/{proofReport.totalQuestions}
          </div>
          {proofReport.warnings.length > 0 && (
            <div className="text-[var(--text-secondary)]">
              Notes: {proofReport.warnings.join(' | ')}
            </div>
          )}
        </div>
      )}

      {savedNotice && (
        <div className="rounded-lg border border-[var(--ok-border)] bg-[var(--ok-soft)] p-3 text-clinical-sm font-medium text-[var(--ok)]">
          {savedNotice}
        </div>
      )}

      {validation.errors.length > 0 && (
        <ul className="list-disc pl-5 text-clinical-sm text-[var(--danger)] space-y-1">
          {validation.errors.map((err, i) => (
            <li key={i}>{err}</li>
          ))}
        </ul>
      )}

      {/* Metadata & Patient Profile */}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-clinical-sm">
          <span className="font-semibold text-[var(--text-primary)]">
            Case ID
          </span>
          <input
            type="text"
            value={draft.id}
            onChange={(e) => setDraft({ ...draft, id: e.target.value })}
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm text-[var(--text-primary)]"
          />
        </label>
        <label className="space-y-1 text-clinical-sm">
          <span className="font-semibold text-[var(--text-primary)]">
            Case title
          </span>
          <input
            type="text"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm text-[var(--text-primary)]"
          />
        </label>
        <label className="space-y-1 text-clinical-sm">
          <span className="font-semibold text-[var(--text-primary)]">
            Difficulty
          </span>
          <select
            value={draft.difficulty}
            onChange={(e) =>
              setDraft({ ...draft, difficulty: e.target.value as Difficulty })
            }
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-3 py-2 text-clinical-sm"
          >
            <option value="Foundational">Foundational</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Complex">Complex</option>
          </select>
        </label>
        <label className="space-y-1 text-clinical-sm">
          <span className="font-semibold text-[var(--text-primary)]">
            OSCE time budget (min)
          </span>
          <input
            type="number"
            min={10}
            max={45}
            value={draft.timeBudgetMinutes}
            onChange={(e) =>
              setDraft({
                ...draft,
                timeBudgetMinutes: Number(e.target.value) || 20,
              })
            }
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm text-[var(--text-primary)]"
          />
        </label>
        <label className="space-y-1 text-clinical-sm sm:col-span-2">
          <span className="font-semibold text-[var(--text-primary)]">
            Chief complaint
          </span>
          <input
            type="text"
            value={draft.chiefComplaint}
            onChange={(e) =>
              setDraft({ ...draft, chiefComplaint: e.target.value })
            }
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm text-[var(--text-primary)]"
          />
        </label>
        <label className="space-y-1 text-clinical-sm">
          <span className="font-semibold text-[var(--text-primary)]">
            Patient name
          </span>
          <input
            type="text"
            value={draft.patientProfile.name}
            onChange={(e) =>
              setDraft({
                ...draft,
                patientProfile: {
                  ...draft.patientProfile,
                  name: e.target.value,
                },
              })
            }
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm text-[var(--text-primary)]"
          />
        </label>
        <label className="space-y-1 text-clinical-sm">
          <span className="font-semibold text-[var(--text-primary)]">
            Expected risk level
          </span>
          <select
            value={draft.hiddenDiagnosis.riskLevel}
            onChange={(e) =>
              setDraft({
                ...draft,
                hiddenDiagnosis: {
                  ...draft.hiddenDiagnosis,
                  riskLevel: e.target.value as RiskLevel,
                },
              })
            }
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-3 py-2 text-clinical-sm"
          >
            <option value="Low">Low</option>
            <option value="Moderate">Moderate</option>
            <option value="High">High</option>
          </select>
        </label>
      </div>

      {/* Diagnoses */}
      <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
            Candidate diagnoses ({draft.possibleDiagnoses.length})
          </h3>
          <button
            type="button"
            onClick={addDiagnosis}
            className="inline-flex items-center gap-1 text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add diagnosis
          </button>
        </div>

        <div className="space-y-2">
          {draft.possibleDiagnoses.map((dx, idx) => (
            <div
              key={dx.id}
              className="grid gap-2 sm:grid-cols-[1fr_110px_auto] items-center rounded-lg border border-[var(--border-subtle)] p-2.5"
            >
              <input
                type="text"
                value={dx.name}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    possibleDiagnoses: prev.possibleDiagnoses.map((d, i) =>
                      i === idx ? { ...d, name: e.target.value } : d,
                    ),
                  }))
                }
                className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-clinical-sm text-[var(--text-primary)]"
              />
              <input
                type="text"
                value={dx.dsmCode}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    possibleDiagnoses: prev.possibleDiagnoses.map((d, i) =>
                      i === idx ? { ...d, dsmCode: e.target.value } : d,
                    ),
                  }))
                }
                className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-clinical-sm text-[var(--text-primary)]"
              />
              <label className="inline-flex items-center gap-1.5 text-clinical-sm font-medium">
                <input
                  type="radio"
                  name="builderPrimaryDx"
                  checked={draft.hiddenDiagnosis.primaryDiagnosisId === dx.id}
                  onChange={() =>
                    setDraft((prev) => ({
                      ...prev,
                      hiddenDiagnosis: {
                        ...prev.hiddenDiagnosis,
                        primaryDiagnosisId: dx.id,
                      },
                    }))
                  }
                />
                Primary
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Screening Tools */}
      <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
            Screening tools ({draft.screeningTools?.length ?? 0})
          </h3>
          <button
            type="button"
            onClick={addScreeningTool}
            className="inline-flex items-center gap-1 text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add scale
          </button>
        </div>

        <div className="space-y-2">
          {(draft.screeningTools ?? []).map((tool, idx) => (
            <div
              key={tool.id}
              className="grid gap-2 sm:grid-cols-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-clinical-sm"
            >
              <select
                value={tool.abbreviation}
                onChange={(e) => {
                  const found = SCREENING_TOOL_CATALOG.find(
                    (c) => c.abbreviation === e.target.value,
                  );
                  setDraft((prev) => ({
                    ...prev,
                    screeningTools: (prev.screeningTools ?? []).map((s, i) =>
                      i === idx
                        ? {
                            ...s,
                            abbreviation: e.target.value,
                            toolName: found?.toolName ?? s.toolName,
                          }
                        : s,
                    ),
                  }));
                }}
                className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
              >
                {SCREENING_TOOL_CATALOG.map((c) => (
                  <option key={c.abbreviation} value={c.abbreviation}>
                    {c.abbreviation}
                  </option>
                ))}
              </select>
              <select
                value={tool.availability ?? 'orderable'}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    screeningTools: (prev.screeningTools ?? []).map((s, i) =>
                      i === idx
                        ? {
                            ...s,
                            availability: e.target
                              .value as ScreeningAvailability,
                          }
                        : s,
                    ),
                  }))
                }
                className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
              >
                <option value="intake">intake</option>
                <option value="orderable">orderable</option>
              </select>
              <input
                type="text"
                value={tool.score}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    screeningTools: (prev.screeningTools ?? []).map((s, i) =>
                      i === idx ? { ...s, score: e.target.value } : s,
                    ),
                  }))
                }
                placeholder="Score (e.g. 16 / 21)"
                className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
              />
              <select
                value={tool.status}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    screeningTools: (prev.screeningTools ?? []).map((s, i) =>
                      i === idx
                        ? { ...s, status: e.target.value as ScreeningStatus }
                        : s,
                    ),
                  }))
                }
                className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
              >
                <option value="positive">positive</option>
                <option value="elevated">elevated</option>
                <option value="borderline">borderline</option>
                <option value="negative">negative</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Workup & Safety Traps */}
      <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
            Workup & pharmacotherapy options ({draft.workupOptions.length})
          </h3>
          <button
            type="button"
            onClick={addWorkupOption}
            className="inline-flex items-center gap-1 text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add order
          </button>
        </div>

        <div className="space-y-2">
          {draft.workupOptions.map((w, idx) => (
            <div
              key={w.id}
              className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-clinical-sm"
            >
              <div className="grid gap-2 sm:grid-cols-[1fr_200px_auto_auto] items-center">
                <input
                  type="text"
                  value={w.label}
                  onChange={(e) =>
                    syncWorkupPatch(idx, { label: e.target.value })
                  }
                  className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
                />
                <select
                  value={w.category}
                  onChange={(e) =>
                    syncWorkupPatch(idx, {
                      category: e.target.value as WorkupCategory,
                    })
                  }
                  className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
                >
                  {WORKUP_CATS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <label className="inline-flex items-center gap-1 font-medium text-[var(--ok)]">
                  <input
                    type="checkbox"
                    checked={w.isRecommended}
                    onChange={(e) =>
                      syncWorkupPatch(idx, {
                        isRecommended: e.target.checked,
                        isContraindicated: e.target.checked
                          ? false
                          : w.isContraindicated,
                      })
                    }
                  />
                  Recommended
                </label>
                <label className="inline-flex items-center gap-1 font-medium text-[var(--danger)]">
                  <input
                    type="checkbox"
                    checked={Boolean(w.isContraindicated)}
                    onChange={(e) =>
                      syncWorkupPatch(idx, {
                        isContraindicated: e.target.checked,
                        isRecommended: e.target.checked
                          ? false
                          : w.isRecommended,
                      })
                    }
                  />
                  Contraindicated
                </label>
              </div>
              <input
                type="text"
                value={w.rationale}
                onChange={(e) =>
                  syncWorkupPatch(idx, { rationale: e.target.value })
                }
                placeholder="Workup rationale"
                className="w-full rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Question Nodes */}
      <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
            Interview question nodes ({draft.questions.length})
          </h3>
          <button
            type="button"
            onClick={addQuestion}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-clinical-sm font-semibold text-[var(--accent)] hover:bg-[var(--bg-subtle)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add question node
          </button>
        </div>

        <div className="space-y-3">
          {draft.questions.map((q, idx) => {
            const isAdvancedOpen = expandedQIds.has(q.id);
            const otherQuestions = draft.questions.filter(
              (other) => other.id !== q.id,
            );

            return (
              <div
                key={q.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-clinical-sm font-bold text-[var(--text-primary)]">
                    Question {idx + 1} ({q.id})
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleExpandQ(q.id)}
                      className="text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
                    >
                      {isAdvancedOpen
                        ? 'Hide unlock, clues & MSE'
                        : 'Edit unlock, clues & MSE'}
                    </button>
                    {draft.questions.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeQuestion(idx)}
                        className="inline-flex items-center gap-1 text-clinical-sm font-semibold text-[var(--danger)] hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid gap-2 sm:grid-cols-5">
                  <select
                    value={q.category}
                    onChange={(e) =>
                      updateQuestion(idx, {
                        category: e.target.value as QuestionCategory,
                      })
                    }
                    className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-clinical-sm"
                  >
                    {QUESTION_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <select
                    value={q.style}
                    onChange={(e) =>
                      updateQuestion(idx, {
                        style: e.target.value as QuestionStyle,
                      })
                    }
                    className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-clinical-sm"
                  >
                    {STYLES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <select
                    value={q.rubricWeight}
                    onChange={(e) =>
                      updateQuestion(idx, {
                        rubricWeight: e.target.value as RubricWeight,
                      })
                    }
                    className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-clinical-sm"
                  >
                    {WEIGHTS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={q.rapportDelta}
                    onChange={(e) =>
                      updateQuestion(idx, {
                        rapportDelta: Number(e.target.value) || 0,
                      })
                    }
                    aria-label="Rapport delta"
                    className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-clinical-sm"
                  />
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={q.turnCost}
                    onChange={(e) =>
                      updateQuestion(idx, {
                        turnCost: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                    aria-label="Turn cost minutes"
                    className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-clinical-sm"
                  />
                </div>

                <input
                  type="text"
                  value={q.promptText}
                  onChange={(e) =>
                    updateQuestion(idx, { promptText: e.target.value })
                  }
                  placeholder="Clinician prompt"
                  className="w-full rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-clinical-sm"
                />

                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={q.responses.guarded}
                    onChange={(e) =>
                      updateQuestion(idx, {
                        responses: { ...q.responses, guarded: e.target.value },
                      })
                    }
                    placeholder="Guarded patient response"
                    className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-clinical-sm"
                  />
                  <input
                    type="text"
                    value={q.responses.open}
                    onChange={(e) =>
                      updateQuestion(idx, {
                        responses: { ...q.responses, open: e.target.value },
                      })
                    }
                    placeholder="Open disclosure response"
                    className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-clinical-sm"
                  />
                </div>

                {isAdvancedOpen && (
                  <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-2.5 text-clinical-sm">
                    <div className="flex flex-wrap items-center gap-4">
                      <label className="inline-flex items-center gap-1.5 font-medium">
                        <input
                          type="checkbox"
                          checked={Boolean(q.isPivotQuestion)}
                          onChange={(e) =>
                            updateQuestion(idx, {
                              isPivotQuestion: e.target.checked,
                            })
                          }
                        />
                        Diagnostic pivot question
                      </label>
                      <input
                        type="text"
                        value={q.pivotTitle ?? ''}
                        onChange={(e) =>
                          updateQuestion(idx, { pivotTitle: e.target.value })
                        }
                        placeholder="Non-spoiler pivot title"
                        className="flex-1 min-w-[200px] rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-primary)]"
                      />
                    </div>

                    <input
                      type="text"
                      value={q.clinicalRationale}
                      onChange={(e) =>
                        updateQuestion(idx, {
                          clinicalRationale: e.target.value,
                        })
                      }
                      placeholder="Clinical rationale (debrief)"
                      className="w-full rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
                    />

                    <input
                      type="text"
                      value={q.mseUpdate ?? ''}
                      onChange={(e) =>
                        updateQuestion(idx, {
                          mseUpdate: e.target.value || undefined,
                        })
                      }
                      placeholder="Optional dynamic MSE observation"
                      className="w-full rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
                    />

                    <div className="grid gap-2 sm:grid-cols-2">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={q.unlockConditions?.minRapport ?? 0}
                        onChange={(e) =>
                          updateQuestion(idx, {
                            unlockConditions: {
                              ...q.unlockConditions,
                              minRapport: Number(e.target.value) || undefined,
                            },
                          })
                        }
                        placeholder="Min rapport unlock (0 = immediate)"
                        className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
                      />
                      <input
                        type="text"
                        value={q.unlockConditions?.hint ?? ''}
                        onChange={(e) =>
                          updateQuestion(idx, {
                            unlockConditions: {
                              ...q.unlockConditions,
                              hint: e.target.value || undefined,
                            },
                          })
                        }
                        placeholder="Coach mode unlock hint"
                        className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
                      />
                    </div>

                    {otherQuestions.length > 0 && (
                      <div className="space-y-1">
                        <span className="font-semibold text-[var(--text-muted)]">
                          Prerequisite questions:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {otherQuestions.map((other) => {
                            const checked =
                              q.unlockConditions?.requiredQuestionIds?.includes(
                                other.id,
                              ) ?? false;
                            return (
                              <label
                                key={other.id}
                                className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(e) => {
                                    const current =
                                      q.unlockConditions?.requiredQuestionIds ??
                                      [];
                                    const nextIds = e.target.checked
                                      ? [...current, other.id]
                                      : current.filter((x) => x !== other.id);
                                    updateQuestion(idx, {
                                      unlockConditions: {
                                        ...q.unlockConditions,
                                        requiredQuestionIds:
                                          nextIds.length > 0
                                            ? nextIds
                                            : undefined,
                                      },
                                    });
                                  }}
                                />
                                <span>{other.id}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[var(--text-muted)]">
                          Revealed clues ({q.revealedClues.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => addClueToQuestion(idx)}
                          className="text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
                        >
                          + Add clue
                        </button>
                      </div>
                      {q.revealedClues.map((clue, cIdx) => (
                        <div
                          key={clue.id}
                          className="flex flex-wrap items-center gap-2 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2"
                        >
                          <input
                            type="text"
                            value={clue.label}
                            onChange={(e) => {
                              const next = q.revealedClues.map((c, ci) =>
                                ci === cIdx
                                  ? { ...c, label: e.target.value }
                                  : c,
                              );
                              updateQuestion(idx, { revealedClues: next });
                            }}
                            className="flex-1 min-w-[180px] rounded border border-[var(--border-strong)] px-2 py-1 text-[var(--text-primary)]"
                          />
                          <label className="inline-flex items-center gap-1 text-[var(--danger)] font-medium">
                            <input
                              type="checkbox"
                              checked={clue.isRedFlag}
                              onChange={(e) => {
                                const next = q.revealedClues.map((c, ci) =>
                                  ci === cIdx
                                    ? { ...c, isRedFlag: e.target.checked }
                                    : c,
                                );
                                updateQuestion(idx, { revealedClues: next });
                              }}
                            />
                            Red flag
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Closing Communication Prompt */}
      {draft.closingPrompt && (
        <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-clinical-sm">
          <h3 className="font-bold text-[var(--text-primary)]">
            Closing communication scenario
          </h3>
          <input
            type="text"
            value={draft.closingPrompt.contextLabel}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                closingPrompt: prev.closingPrompt
                  ? { ...prev.closingPrompt, contextLabel: e.target.value }
                  : undefined,
              }))
            }
            placeholder="Non-spoiler closing context label"
            className="w-full rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
          />
          <input
            type="text"
            value={draft.closingPrompt.patientPushback}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                closingPrompt: prev.closingPrompt
                  ? { ...prev.closingPrompt, patientPushback: e.target.value }
                  : undefined,
              }))
            }
            placeholder="Patient pushback quote"
            className="w-full rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)]"
          />
          {draft.closingPrompt.options.map((opt, idx) => (
            <div
              key={opt.id}
              className="space-y-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <select
                  value={opt.style}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      closingPrompt: prev.closingPrompt
                        ? {
                            ...prev.closingPrompt,
                            options: prev.closingPrompt.options.map((o, i) =>
                              i === idx
                                ? {
                                    ...o,
                                    style: e.target.value as ClosingStyle,
                                    isRecommended:
                                      e.target.value === 'therapeutic',
                                  }
                                : o,
                            ),
                          }
                        : undefined,
                    }))
                  }
                  className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-1 text-[var(--text-primary)]"
                >
                  {CLOSING_STYLES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <span className="font-semibold text-[var(--text-muted)]">
                  {opt.isRecommended ? 'Recommended choice' : 'Distractor'}
                </span>
              </div>
              <input
                type="text"
                value={opt.text}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    closingPrompt: prev.closingPrompt
                      ? {
                          ...prev.closingPrompt,
                          options: prev.closingPrompt.options.map((o, i) =>
                            i === idx ? { ...o, text: e.target.value } : o,
                          ),
                        }
                      : undefined,
                  }))
                }
                placeholder='Verbatim spoken clinician reply wrapped in "..."'
                className="w-full rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-primary)]"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
