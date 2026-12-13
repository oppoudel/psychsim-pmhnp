import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  createCaseTemplate,
  validateClinicalCase,
} from '../engine/caseValidator';
import {
  ClinicalCase,
  Difficulty,
  QUESTION_CATEGORIES,
  QuestionCategory,
  QuestionNode,
  QuestionStyle,
  RiskLevel,
  RubricWeight,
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

export const CaseBuilderTab: React.FC<CaseBuilderTabProps> = ({
  onSaveCase,
}) => {
  const [draft, setDraft] = useState<ClinicalCase>(() => {
    const base = createCaseTemplate();
    return {
      ...base,
      id: `custom-${Date.now().toString().slice(-6)}`,
      title: '"New custom psychiatric interview case"',
    };
  });
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const validation = useMemo(() => validateClinicalCase(draft), [draft]);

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
      {/* Live Validation Banner */}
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
              ? `Valid case (${validation.reachableCount}/${validation.totalQuestions} questions reachable)`
              : `${validation.errors.length} validation issue(s)`}
          </span>
        </div>

        <div className="flex items-center gap-2">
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
            className="w-full rounded-lg border border-[var(--border-strong)] px-3 py-2 text-clinical-sm"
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
            className="w-full rounded-lg border border-[var(--border-strong)] px-3 py-2 text-clinical-sm"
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
            className="w-full rounded-lg border border-[var(--border-strong)] px-3 py-2 text-clinical-sm"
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
            className="w-full rounded-lg border border-[var(--border-strong)] px-3 py-2 text-clinical-sm"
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
            className="w-full rounded-lg border border-[var(--border-strong)] px-3 py-2 text-clinical-sm"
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
                className="rounded border border-[var(--border-strong)] px-2.5 py-1.5 text-clinical-sm"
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
                className="rounded border border-[var(--border-strong)] px-2.5 py-1.5 text-clinical-sm"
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
          {draft.questions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-clinical-sm font-bold text-[var(--text-primary)]">
                  Question {idx + 1} ({q.id})
                </span>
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

              <div className="grid gap-2 sm:grid-cols-4">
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
