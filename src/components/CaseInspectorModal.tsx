import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  parseAssignmentPack,
  serializeAssignmentPack,
} from '../engine/assignmentPack';
import {
  createCaseTemplate,
  validateClinicalCase,
} from '../engine/caseValidator';
import { CaseSummary, ClinicalCase, InterviewMode } from '../types/clinical';
import { CaseBuilderTab } from './CaseBuilderTab';

interface CaseInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseSummaries: CaseSummary[];
  customCases: ClinicalCase[];
  completedCaseIds?: ReadonlySet<string>;
  onLoadBuiltInCase: (id: string) => Promise<ClinicalCase | undefined>;
  onImportCase: (c: ClinicalCase) => void;
  onDeleteCustomCase: (id: string) => void;
  onLaunchPackCircuit?: (caseIds: string[], mode: InterviewMode) => void;
}

export const CaseInspectorModal: React.FC<CaseInspectorModalProps> = ({
  isOpen,
  onClose,
  caseSummaries,
  customCases,
  completedCaseIds,
  onLoadBuiltInCase,
  onImportCase,
  onDeleteCustomCase,
  onLaunchPackCircuit,
}) => {
  const [tab, setTab] = useState<'inspect' | 'import' | 'builder'>('inspect');
  const [selectedId, setSelectedId] = useState<string>('template');
  const [inspectedCase, setInspectedCase] = useState<ClinicalCase | null>(null);
  const [loadingCase, setLoadingCase] = useState(false);
  const [copied, setCopied] = useState(false);
  const [spoilerRevealed, setSpoilerRevealed] = useState(false);

  const [importText, setImportText] = useState('');
  const [importSuccess, setImportSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setSpoilerRevealed(false);
    let active = true;
    if (!isOpen || selectedId === 'template') {
      setInspectedCase(null);
      return;
    }
    const custom = customCases.find((c) => c.id === selectedId);
    if (custom) {
      setInspectedCase(custom);
      return;
    }
    setLoadingCase(true);
    onLoadBuiltInCase(selectedId)
      .then((loaded) => {
        if (active) setInspectedCase(loaded ?? null);
      })
      .finally(() => {
        if (active) setLoadingCase(false);
      });
    return () => {
      active = false;
    };
  }, [isOpen, selectedId, customCases, onLoadBuiltInCase]);

  const inspectedJson = useMemo(() => {
    if (selectedId === 'template') {
      return JSON.stringify(createCaseTemplate(), null, 2);
    }
    if (!inspectedCase) return '';
    return JSON.stringify(inspectedCase, null, 2);
  }, [selectedId, inspectedCase]);

  const parsedImport = useMemo(() => {
    if (!importText.trim()) return null;
    try {
      const obj = JSON.parse(importText);
      if (obj && typeof obj === 'object' && Array.isArray(obj.cases)) {
        const packCheck = parseAssignmentPack(importText);
        return {
          isPack: true as const,
          parseError: null,
          obj: packCheck.payload ?? null,
          validation: null,
          packCheck,
        };
      }
      const validation = validateClinicalCase(obj);
      return {
        isPack: false as const,
        parseError: null,
        obj,
        validation,
        packCheck: null,
      };
    } catch (err) {
      return {
        isPack: false as const,
        parseError: err instanceof Error ? err.message : 'Invalid JSON syntax',
        obj: null,
        validation: null,
        packCheck: null,
      };
    }
  }, [importText]);

  const isCustomSelected = customCases.some((c) => c.id === selectedId);
  const isSpoilerGated =
    selectedId !== 'template' &&
    !isCustomSelected &&
    Boolean(completedCaseIds) &&
    !completedCaseIds?.has(selectedId) &&
    !spoilerRevealed;

  if (!isOpen) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inspectedJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([inspectedJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImportText(reader.result);
        setImportSuccess(null);
      }
    };
    reader.readAsText(file);
  };

  const handleImportSubmit = (launchCircuit = false) => {
    if (parsedImport?.isPack && parsedImport.packCheck?.valid && parsedImport.packCheck.payload) {
      const pack = parsedImport.packCheck.payload;
      pack.cases.forEach((c) => onImportCase(c));
      setImportSuccess(
        `Imported assignment pack "${pack.packTitle}" (${pack.cases.length} case(s)).`,
      );
      setImportText('');
      if (launchCircuit && onLaunchPackCircuit) {
        onClose();
        onLaunchPackCircuit(
          pack.cases.map((c) => c.id),
          pack.mode,
        );
      }
      return;
    }
    if (!parsedImport?.obj || !parsedImport.validation?.valid) return;
    const imported = parsedImport.obj as ClinicalCase;
    onImportCase(imported);
    setImportSuccess(
      `Imported "${imported.title}" (${imported.questions.length} questions) into local storage.`,
    );
    setImportText('');
  };

  const handleExportCustomPack = () => {
    if (customCases.length === 0) return;
    const json = serializeAssignmentPack(
      'Custom PsychSim OSCE Pack',
      customCases.slice(0, 5),
      'osce',
    );
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'custom-cases.psychsim-pack.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Case inspector, JSON import, and visual builder"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1e26]/50 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
          <div>
            <h2 className="font-display text-clinical-heading font-bold text-[var(--text-primary)]">
              Case schema inspector, JSON import, and visual builder
            </h2>
            <p className="mt-0.5 text-clinical-sm text-[var(--text-muted)]">
              Inspect built-in DSM-5-TR case JSON, author new cases visually, or
              validate and import JSON locally.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-[var(--text-muted)] transition-[background-color,color] duration-150 ease-clinical hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Underline Tabs */}
        <div className="flex flex-wrap border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6">
          <button
            type="button"
            onClick={() => setTab('inspect')}
            className={`border-b-2 px-4 py-2.5 text-clinical-sm font-semibold transition-[border-color,color] duration-150 ease-clinical ${
              tab === 'inspect'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Inspect and export JSON
          </button>
          <button
            type="button"
            onClick={() => setTab('import')}
            className={`border-b-2 px-4 py-2.5 text-clinical-sm font-semibold transition-[border-color,color] duration-150 ease-clinical ${
              tab === 'import'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Import JSON ({customCases.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('builder')}
            className={`border-b-2 px-4 py-2.5 text-clinical-sm font-semibold transition-[border-color,color] duration-150 ease-clinical ${
              tab === 'builder'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Visual case builder
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 clinical-scroll">
          {tab === 'inspect' ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <select
                  aria-label="Select case to inspect"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="flex-1 min-w-[240px] rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="template">
                    Starter blank case template (ClinicalCase schema)
                  </option>
                  {caseSummaries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.caseNumber ? `Case ${c.caseNumber}: ` : ''}
                      {c.title}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={loadingCase || !inspectedJson || isSpoilerGated}
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color] duration-150 ease-clinical hover:bg-[var(--bg-subtle)] disabled:opacity-50"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--ok)]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy JSON
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={loadingCase || !inspectedJson || isSpoilerGated}
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)] disabled:opacity-50"
                  >
                    <Download className="h-4 w-4" />
                    Export .json
                  </button>
                </div>
              </div>

              {isSpoilerGated ? (
                <div className="rounded-xl border border-[var(--warn-border)] bg-[var(--warn-soft)] p-6 space-y-3">
                  <h3 className="text-clinical-heading font-bold text-[var(--warn)]">
                    Spoiler protection for uncompleted case
                  </h3>
                  <p className="text-clinical-sm text-[var(--text-primary)] max-w-[65ch]">
                    Inspecting this case JSON exposes its hidden DSM-5-TR
                    diagnosis, critical pivot questions, and scoring rubric
                    before you have interviewed the patient.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSpoilerRevealed(true)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    Reveal hidden diagnostic schema
                  </button>
                </div>
              ) : (
                <pre className="max-h-[460px] overflow-auto rounded-lg border border-[var(--border-subtle)] bg-[#0f1e26] p-4 text-clinical-sm leading-relaxed text-[#e6edf2] clinical-scroll">
                  {loadingCase ? 'Loading case JSON...' : inspectedJson}
                </pre>
              )}
            </>
          ) : tab === 'import' ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color] duration-150 ease-clinical hover:bg-[var(--bg-subtle)]">
                  <Upload className="h-4 w-4 text-[var(--accent)]" />
                  Upload .json file
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setImportText(JSON.stringify(createCaseTemplate(), null, 2))
                  }
                  className="text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  Load starter template into editor
                </button>
              </div>

              <textarea
                value={importText}
                onChange={(e) => {
                  setImportText(e.target.value);
                  setImportSuccess(null);
                }}
                rows={11}
                placeholder="Paste a valid ClinicalCase JSON payload here"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 font-mono text-clinical-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
              />

              {importSuccess && (
                <div className="flex items-center gap-2 rounded-lg border border-[var(--ok-border)] bg-[var(--ok-soft)] p-3 text-clinical-sm font-medium text-[var(--ok)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {importSuccess}
                </div>
              )}

              {parsedImport && (
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2">
                  {parsedImport.parseError ? (
                    <div className="flex items-start gap-2 text-clinical-sm text-[var(--danger)]">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <div>
                        <strong>JSON syntax error:</strong>{' '}
                        {parsedImport.parseError}
                      </div>
                    </div>
                  ) : parsedImport.isPack && parsedImport.packCheck ? (
                    <div className="space-y-2 text-clinical-sm">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-bold ${
                            parsedImport.packCheck.valid
                              ? 'text-[var(--ok)]'
                              : 'text-[var(--danger)]'
                          }`}
                        >
                          {parsedImport.packCheck.valid
                            ? `Valid assignment pack (${parsedImport.packCheck.payload?.cases.length} cases)`
                            : 'Assignment pack errors'}
                        </span>
                      </div>
                      {parsedImport.packCheck.errors.length > 0 && (
                        <ul className="list-disc pl-5 text-[var(--danger)] space-y-1">
                          {parsedImport.packCheck.errors.map((err, i) => (
                            <li key={i}>{err}</li>
                          ))}
                        </ul>
                      )}
                      {parsedImport.packCheck.valid && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleImportSubmit(false)}
                            className="rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-white hover:bg-[var(--accent-hover)]"
                          >
                            Import assignment pack
                          </button>
                          {onLaunchPackCircuit && (
                            <button
                              type="button"
                              onClick={() => handleImportSubmit(true)}
                              className="rounded-lg bg-[var(--exam)] px-4 py-2 font-semibold text-white hover:bg-[var(--exam-hover)]"
                            >
                              Import & launch OSCE circuit
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ) : parsedImport.validation ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1.5 text-clinical-sm font-bold ${
                            parsedImport.validation.valid
                              ? 'text-[var(--ok)]'
                              : 'text-[var(--danger)]'
                          }`}
                        >
                          {parsedImport.validation.valid ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <AlertCircle className="h-4 w-4" />
                          )}
                          {parsedImport.validation.valid
                            ? 'Schema and reachability valid'
                            : 'Validation errors found'}
                        </span>
                        <span className="text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
                          Reachable nodes: {parsedImport.validation.reachableCount}
                          /{parsedImport.validation.totalQuestions}
                        </span>
                      </div>

                      {parsedImport.validation.errors.length > 0 && (
                        <ul className="list-disc pl-5 text-clinical-sm text-[var(--danger)] space-y-1">
                          {parsedImport.validation.errors.map((err, i) => (
                            <li key={i}>{err}</li>
                          ))}
                        </ul>
                      )}

                      {parsedImport.validation.warnings.length > 0 && (
                        <ul className="list-disc pl-5 text-clinical-sm text-[var(--warn)] space-y-1">
                          {parsedImport.validation.warnings.map((w, i) => (
                            <li key={i}>{w}</li>
                          ))}
                        </ul>
                      )}

                      {parsedImport.validation.valid && (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => handleImportSubmit(false)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)]"
                          >
                            Save case to library
                          </button>
                        </div>
                      )}
                    </>
                  ) : null}
                </div>
              )}

              {customCases.length > 0 && (
                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-clinical-sm font-bold text-[var(--text-secondary)]">
                      Saved custom cases
                    </h3>
                    <button
                      type="button"
                      onClick={handleExportCustomPack}
                      className="inline-flex items-center gap-1 text-clinical-sm font-semibold text-[var(--accent)] hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Export custom pack (.psychsim-pack.json)
                    </button>
                  </div>
                  <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                    {customCases.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between px-3.5 py-2.5 text-clinical-sm"
                      >
                        <div>
                          <span className="font-semibold text-[var(--text-primary)]">
                            {c.title}
                          </span>{' '}
                          <span className="text-[var(--text-muted)]">
                            ({c.id})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteCustomCase(c.id)}
                          className="inline-flex items-center gap-1 font-semibold text-[var(--danger)] hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <CaseBuilderTab onSaveCase={onImportCase} />
          )}
        </div>
      </div>
    </div>
  );
};
