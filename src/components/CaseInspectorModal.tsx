import React, { useMemo, useState } from 'react';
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
  createCaseTemplate,
  validateClinicalCase,
} from '../engine/caseValidator';
import { ClinicalCase } from '../types/clinical';

interface CaseInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  allCases: ClinicalCase[];
  customCaseIds: Set<string>;
  onImportCase: (c: ClinicalCase) => void;
  onDeleteCustomCase: (id: string) => void;
}

export const CaseInspectorModal: React.FC<CaseInspectorModalProps> = ({
  isOpen,
  onClose,
  allCases,
  customCaseIds,
  onImportCase,
  onDeleteCustomCase,
}) => {
  const [tab, setTab] = useState<'inspect' | 'import'>('inspect');
  const [selectedId, setSelectedId] = useState<string>('template');
  const [copied, setCopied] = useState(false);

  const [importText, setImportText] = useState('');
  const [importSuccess, setImportSuccess] = useState<string | null>(null);

  const inspectedJson = useMemo(() => {
    if (selectedId === 'template') {
      return JSON.stringify(createCaseTemplate(), null, 2);
    }
    const found = allCases.find((c) => c.id === selectedId);
    return found ? JSON.stringify(found, null, 2) : '';
  }, [selectedId, allCases]);

  const parsedImport = useMemo(() => {
    if (!importText.trim()) return null;
    try {
      const obj = JSON.parse(importText);
      const validation = validateClinicalCase(obj);
      return { parseError: null, obj, validation };
    } catch (err) {
      return {
        parseError: err instanceof Error ? err.message : 'Invalid JSON syntax',
        obj: null,
        validation: null,
      };
    }
  }, [importText]);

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

  const handleImportSubmit = () => {
    if (!parsedImport?.obj || !parsedImport.validation?.valid) return;
    const imported = parsedImport.obj as ClinicalCase;
    onImportCase(imported);
    setImportSuccess(
      `Imported "${imported.title}" (${imported.questions.length} questions) into local storage.`,
    );
    setImportText('');
  };

  const customList = allCases.filter((c) => customCaseIds.has(c.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1e26]/50 p-4 backdrop-blur-xs">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
          <div>
            <h2 className="font-display text-clinical-heading font-bold text-[var(--text-primary)]">
              Case schema inspector and JSON import
            </h2>
            <p className="mt-0.5 text-clinical-sm text-[var(--text-muted)]">
              Inspect built-in DSM-5-TR case JSON, export a starter template, or
              validate and import custom cases locally.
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
        <div className="flex border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6">
          <button
            type="button"
            onClick={() => setTab('inspect')}
            className={`border-b-2 px-4 py-2.5 text-clinical-sm font-semibold transition-[border-color,color] duration-150 ease-clinical ${
              tab === 'inspect'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Inspect and export schema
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
            Import custom JSON case ({customList.length})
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
                  {allCases.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.caseNumber ? `Case ${c.caseNumber}: ` : ''}
                      {c.title} ({c.questions.length} questions)
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color] duration-150 ease-clinical hover:bg-[var(--bg-subtle)]"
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
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)]"
                  >
                    <Download className="h-4 w-4" />
                    Export .json
                  </button>
                </div>
              </div>

              <pre className="max-h-[460px] overflow-auto rounded-lg border border-[var(--border-subtle)] bg-[#0f1e26] p-4 text-clinical-sm leading-relaxed text-[#e6edf2] clinical-scroll">
                {inspectedJson}
              </pre>
            </>
          ) : (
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
                            onClick={handleImportSubmit}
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

              {customList.length > 0 && (
                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                  <h3 className="text-clinical-sm font-bold text-[var(--text-secondary)]">
                    Saved custom cases
                  </h3>
                  <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                    {customList.map((c) => (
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
          )}
        </div>
      </div>
    </div>
  );
};
