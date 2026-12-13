import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Lock,
  Upload,
  X,
} from 'lucide-react';
import {
  buildAnccPortfolio,
  parseProgressBackup,
  ProgressBackupPayload,
  serializeProgressBackup,
} from '../engine/portfolioAnalytics';
import {
  AttemptHistoryRecord,
  CaseCompletionRecord,
  CaseSummary,
  ClinicalCase,
  ReviewQueueItem,
} from '../types/clinical';

interface PortfolioAndBackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseSummaries: CaseSummary[];
  completedCases: Record<string, CaseCompletionRecord>;
  attemptHistory: AttemptHistoryRecord[];
  reviewQueue: ReviewQueueItem[];
  customCases: ClinicalCase[];
  onRestoreBackup: (payload: ProgressBackupPayload) => void;
}

export const PortfolioAndBackupModal: React.FC<
  PortfolioAndBackupModalProps
> = ({
  isOpen,
  onClose,
  caseSummaries,
  completedCases,
  attemptHistory,
  reviewQueue,
  customCases,
  onRestoreBackup,
}) => {
  const [restoreText, setRestoreText] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const portfolio = useMemo(
    () => buildAnccPortfolio(caseSummaries, completedCases, attemptHistory),
    [caseSummaries, completedCases, attemptHistory],
  );

  if (!isOpen) return null;

  const handleExportBackup = () => {
    const json = serializeProgressBackup({
      completedCases,
      attemptHistory,
      reviewQueue,
      customCases,
    });
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `psychsim-progress-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRestoreText(reader.result);
        setStatusMessage(null);
      }
    };
    reader.readAsText(file);
  };

  const handleRestore = () => {
    const parsed = parseProgressBackup(restoreText);
    if (!parsed.ok) {
      setStatusMessage({ type: 'err', text: parsed.error });
      return;
    }
    onRestoreBackup(parsed.data);
    setRestoreText('');
    setStatusMessage({
      type: 'ok',
      text: `Restored ${Object.keys(parsed.data.completedCases).length} completed case records and ${parsed.data.reviewQueue.length} spaced-repetition cards.`,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ANCC competency portfolio and progress backup"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1c24]/55 p-4"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-4">
          <div>
            <h2 className="font-display text-clinical-heading font-bold text-[var(--text-primary)]">
              ANCC portfolio and progress backup
            </h2>
            <p className="mt-0.5 text-clinical-sm text-[var(--text-muted)]">
              Tracks domain mastery across completed encounters (uncompleted
              cases remain masked) and lets you export or restore your local
              study data.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close portfolio modal"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 clinical-scroll">
          {/* Summary Stats */}
          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <div className="text-clinical-sm text-[var(--text-muted)]">
                Cases mastered
              </div>
              <div className="mt-1 text-clinical-heading font-bold tabular-nums-clinical text-[var(--text-primary)]">
                {portfolio.completedCasesCount} / {portfolio.totalCasesAvailable}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <div className="text-clinical-sm text-[var(--text-muted)]">
                Avg best score
              </div>
              <div className="mt-1 text-clinical-heading font-bold tabular-nums-clinical text-[var(--accent)]">
                {portfolio.overallAvgBestScore !== null
                  ? `${portfolio.overallAvgBestScore}%`
                  : 'N/A'}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <div className="text-clinical-sm text-[var(--text-muted)]">
                OSCE pass rate
              </div>
              <div className="mt-1 text-clinical-heading font-bold tabular-nums-clinical text-[var(--ok)]">
                {portfolio.oscePassRate !== null
                  ? `${portfolio.oscePassRate}% (${portfolio.totalAttempts})`
                  : 'No attempts'}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <div className="text-clinical-sm text-[var(--text-muted)]">
                Safety / Pharm clear
              </div>
              <div className="mt-1 text-clinical-heading font-bold tabular-nums-clinical text-[var(--text-primary)]">
                {portfolio.safetyPassRate !== null
                  ? `${portfolio.safetyPassRate}% / ${portfolio.pharmPassRate}%`
                  : 'N/A'}
              </div>
            </div>
          </div>

          {/* Domain Breakdown (Completed Cases Only) */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
                Completed clinical domain portfolio
              </h3>
              <span className="inline-flex items-center gap-1.5 text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
                <Lock className="h-3.5 w-3.5" />
                {portfolio.uncompletedMaskedCount} uncompleted case
                {portfolio.uncompletedMaskedCount === 1 ? '' : 's'} locked
                until completed
              </span>
            </div>

            {portfolio.completedDomainBreakdown.length === 0 ? (
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-clinical-sm text-[var(--text-muted)]">
                Complete at least one clinical interview to unlock your ANCC
                domain mastery breakdown without spoiling unseen cases.
              </div>
            ) : (
              <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
                {portfolio.completedDomainBreakdown.map((row) => (
                  <div
                    key={row.domain}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-clinical-sm"
                  >
                    <div>
                      <div className="font-bold text-[var(--text-primary)]">
                        {row.domain}
                      </div>
                      <div className="text-[var(--text-muted)] tabular-nums-clinical">
                        {row.completedCount} completed · {row.oscePassCount}{' '}
                        OSCE passed
                      </div>
                    </div>
                    <div className="font-bold text-[var(--accent)] tabular-nums-clinical">
                      {row.avgBestScore}% avg
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recurring Cognitive Biases */}
          {portfolio.biasFrequency.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
                Recurring reasoning traps flagged across attempts
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {portfolio.biasFrequency.map((b) => (
                  <div
                    key={b.biasId}
                    className="flex items-center justify-between rounded-lg border border-[var(--warn-border)] bg-[var(--warn-soft)] px-3.5 py-2.5 text-clinical-sm"
                  >
                    <span className="font-semibold text-[var(--warn)]">
                      {b.label}
                    </span>
                    <span className="font-bold tabular-nums-clinical text-[var(--text-primary)]">
                      {b.count}x
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Portable Backup & Restore */}
          <div className="border-t border-[var(--border-subtle)] pt-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
                  Portable learner progress backup (.json)
                </h3>
                <p className="text-clinical-sm text-[var(--text-muted)]">
                  Includes completed scores, attempt history, SM-2 review deck,
                  and custom cases.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportBackup}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                <Download className="h-4 w-4" />
                Export progress backup
              </button>
            </div>

            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-clinical-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
                  <Upload className="h-4 w-4 text-[var(--accent)]" />
                  Load backup .json file
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  disabled={!restoreText.trim()}
                  onClick={handleRestore}
                  className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-50"
                >
                  Restore backup into local storage
                </button>
              </div>

              <textarea
                rows={4}
                value={restoreText}
                onChange={(e) => setRestoreText(e.target.value)}
                placeholder="Or paste exported PsychSim progress backup JSON here..."
                aria-label="Progress backup JSON"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 text-clinical-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />

              {statusMessage && (
                <div
                  className={`flex items-start gap-2 text-clinical-sm font-medium ${
                    statusMessage.type === 'ok'
                      ? 'text-[var(--ok)]'
                      : 'text-[var(--danger)]'
                  }`}
                >
                  {statusMessage.type === 'ok' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
