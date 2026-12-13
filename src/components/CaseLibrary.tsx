import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  FileJson,
  FlaskConical,
  GitBranch,
  Layers,
  Play,
  Search,
  Shuffle,
  Trash2,
} from 'lucide-react';
import { pickMysteryCase } from '../engine/deterministicOrder';
import { buildBalancedCircuitCaseIds } from '../engine/osceCircuit';
import { getDueReviewItems } from '../engine/reviewQueue';
import {
  AttemptHistoryRecord,
  CaseCompletionRecord,
  CaseSummary,
  CompetencyId,
  Difficulty,
  InterviewMode,
  InterviewSessionState,
  ReviewQueueItem,
} from '../types/clinical';

interface CaseLibraryProps {
  cases: CaseSummary[];
  customCaseIds: Set<string>;
  completedCases: Record<string, CaseCompletionRecord>;
  attemptHistory: AttemptHistoryRecord[];
  activeSession: InterviewSessionState | null;
  preferredMode: InterviewMode;
  reviewQueue: ReviewQueueItem[];
  onSelectMode: (mode: InterviewMode) => void;
  onStartCase: (caseId: string, mode: InterviewMode) => void;
  onStartOsceCircuit?: (caseIds: string[], mode: InterviewMode) => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onOpenInspector: () => void;
  onOpenReviewDrill: (mode: 'due' | 'all') => void;
  onOpenScriptConcordance?: () => void;
  onOpenPharmacologyDrill?: () => void;
  onOpenPortfolio?: () => void;
}

const DIFFICULTY_TEXT_COLOR: Record<Difficulty, string> = {
  Foundational: 'text-[var(--ok)]',
  Intermediate: 'text-[var(--warn)]',
  Complex: 'text-[var(--exam)]',
};

const DIFFICULTY_FILTERS: Array<'All' | Difficulty> = [
  'All',
  'Foundational',
  'Intermediate',
  'Complex',
];

const COMPETENCY_LABELS: Array<{ id: CompetencyId; label: string }> = [
  { id: 'technique', label: 'Technique & Rapport' },
  { id: 'symptoms', label: 'Symptom Exploration' },
  { id: 'differential', label: 'Differential Rigor' },
  { id: 'safety', label: 'Safety Assessment' },
  { id: 'accuracy', label: 'Diagnosis & Workup' },
];

export const CaseLibrary: React.FC<CaseLibraryProps> = ({
  cases,
  customCaseIds,
  completedCases,
  attemptHistory,
  activeSession,
  preferredMode,
  reviewQueue,
  onSelectMode,
  onStartCase,
  onStartOsceCircuit,
  onResumeSession,
  onDiscardSession,
  onOpenInspector,
  onOpenReviewDrill,
  onOpenScriptConcordance,
  onOpenPharmacologyDrill,
  onOpenPortfolio,
}) => {
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | Difficulty>(
    'All',
  );
  const [settingFilter, setSettingFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<
    'All' | 'Completed' | 'Unstarted'
  >('All');
  const [mysteryNonce, setMysteryNonce] = useState(0);

  const getCareSettingBucket = (setting: string): string => {
    const s = setting.toLowerCase();
    if (s.includes('emergency') || s.includes('urgent') || s.includes('walk-in')) {
      return 'Urgent & emergency';
    }
    if (s.includes('inpatient') || s.includes('consult') || s.includes('bedside')) {
      return 'Inpatient & consult';
    }
    if (s.includes('pediatric') || s.includes('adolescent') || s.includes('perinatal') || s.includes('child')) {
      return 'Pediatric & perinatal';
    }
    if (s.includes('primary care')) {
      return 'Primary care';
    }
    return 'Outpatient clinic';
  };

  const settings = useMemo(() => {
    const unique = Array.from(
      new Set(cases.map((c) => getCareSettingBucket(c.setting))),
    );
    return unique.sort((a, b) => a.localeCompare(b));
  }, [cases]);

  const filteredCases = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cases.filter((c) => {
      if (difficultyFilter !== 'All' && c.difficulty !== difficultyFilter) {
        return false;
      }
      if (
        settingFilter !== 'All' &&
        getCareSettingBucket(c.setting) !== settingFilter
      ) {
        return false;
      }
      const isCompleted = Boolean(completedCases[c.id]);
      if (statusFilter === 'Completed' && !isCompleted) return false;
      if (statusFilter === 'Unstarted' && isCompleted) return false;

      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.chiefComplaint.toLowerCase().includes(q) ||
        c.setting.toLowerCase().includes(q) ||
        c.patientName.toLowerCase().includes(q) ||
        String(c.caseNumber ?? '').includes(q)
      );
    });
  }, [
    cases,
    search,
    difficultyFilter,
    settingFilter,
    statusFilter,
    completedCases,
  ]);

  const completedCount = Object.keys(completedCases).filter((id) =>
    cases.some((c) => c.id === id),
  ).length;

  const avgBestScore = useMemo(() => {
    const records = Object.values(completedCases);
    if (records.length === 0) return null;
    const sum = records.reduce((acc, r) => acc + r.bestScore, 0);
    return Math.round(sum / records.length);
  }, [completedCases]);

  const competencyAverages = useMemo(() => {
    if (attemptHistory.length === 0) return null;
    const totals: Record<CompetencyId, number> = {
      technique: 0,
      symptoms: 0,
      differential: 0,
      safety: 0,
      accuracy: 0,
    };
    for (const attempt of attemptHistory) {
      for (const { id } of COMPETENCY_LABELS) {
        totals[id] += attempt.competencyScores[id] ?? 0;
      }
    }
    const avgs = COMPETENCY_LABELS.map((c) => ({
      id: c.id,
      label: c.label,
      avg: Math.round(totals[c.id] / attemptHistory.length),
    }));
    const weakest = [...avgs].sort((a, b) => a.avg - b.avg)[0];
    return { avgs, weakest };
  }, [attemptHistory]);

  const recommendedCase = useMemo(() => {
    if (!competencyAverages) return null;
    const failedSafety = Object.values(completedCases).find(
      (r) => !r.passedSafety,
    );
    if (failedSafety) {
      return cases.find((c) => c.id === failedSafety.caseId) ?? null;
    }
    const unstarted = cases.filter((c) => !completedCases[c.id]);
    if (unstarted.length === 0) return cases[0] ?? null;
    if (competencyAverages.weakest.id === 'safety') {
      return (
        unstarted.find((c) => c.riskLevel === 'High') ??
        unstarted.find((c) => c.riskLevel === 'Moderate') ??
        unstarted[0]
      );
    }
    return unstarted[0];
  }, [competencyAverages, completedCases, cases]);

  const activeCaseSummary = useMemo(() => {
    if (!activeSession || activeSession.phase === 'debrief') return null;
    return cases.find((c) => c.id === activeSession.caseId) ?? null;
  }, [activeSession, cases]);

  const dueReviewCount = useMemo(
    () => getDueReviewItems(reviewQueue, new Date().toISOString()).length,
    [reviewQueue],
  );

  const handleStartMystery = () => {
    const picked = pickMysteryCase(cases, completedCases, {
      difficultyFilter,
      excludeCaseId: activeSession?.caseId,
      salt: `${completedCount}:${attemptHistory.length}:${mysteryNonce}:${difficultyFilter}`,
    });
    if (!picked) return;
    setMysteryNonce((n) => n + 1);
    onStartCase(picked.id, preferredMode);
  };

  const handleStartCircuit = () => {
    if (!onStartOsceCircuit || cases.length === 0) return;
    const ids = buildBalancedCircuitCaseIds(
      cases,
      completedCases,
      3,
      `circuit:${completedCount}:${attemptHistory.length}:${mysteryNonce}`,
    );
    if (ids.length === 0) return;
    setMysteryNonce((n) => n + 1);
    onStartOsceCircuit(ids, 'osce');
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 space-y-6">
      {/* Direct-to-content Clinical Masthead */}
      <section className="space-y-5 border-b border-[var(--border-subtle)] pb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1 max-w-[65ch] space-y-2">
            <h1 className="font-display text-[2rem] sm:text-[2.25rem] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
              Diagnostic interview cases
            </h1>
            <p className="text-clinical-body text-[var(--text-secondary)]">
              Practice follow-up questioning, screening selection, differential
              rule-outs, and safety risk stratification across {cases.length}{' '}
              clinical scenarios.
            </p>
            <p className="text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical pt-0.5">
              {completedCount} of {cases.length} completed
              {' · '}
              Average best score:{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                {avgBestScore !== null ? `${avgBestScore}%` : 'No attempts yet'}
              </strong>
              {customCaseIds.size > 0
                ? ` · ${customCaseIds.size} custom imported`
                : ''}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end lg:text-right shrink-0">
            {/* Connected Segmented Mode Control */}
            <div
              role="group"
              aria-label="Interview simulation mode"
              className="inline-flex rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5"
            >
              <button
                type="button"
                onClick={() => onSelectMode('coach')}
                className={`rounded-md px-3.5 py-1.5 text-clinical-sm font-semibold transition-[background-color,color] duration-150 ease-clinical ${
                  preferredMode === 'coach'
                    ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                Coach mode
              </button>
              <button
                type="button"
                onClick={() => onSelectMode('osce')}
                className={`rounded-md px-3.5 py-1.5 text-clinical-sm font-semibold transition-[background-color,color] duration-150 ease-clinical ${
                  preferredMode === 'osce'
                    ? 'bg-[var(--bg-surface)] text-[var(--exam)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                OSCE exam mode
              </button>
            </div>

            <p className="max-w-[38ch] text-clinical-sm text-[var(--text-muted)]">
              {preferredMode === 'coach'
                ? 'Coach mode displays question style tags, unlock hints, and screening interpretations.'
                : 'OSCE exam mode hides coaching hints, enforces time budgets, and withholds orderable scales until ordered.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleStartMystery}
              disabled={cases.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:bg-[var(--border-strong)]"
            >
              <Shuffle className="h-4 w-4" />
              {preferredMode === 'osce' ? 'Mystery OSCE' : 'Mystery case'}
            </button>

            {onStartOsceCircuit && (
              <button
                type="button"
                onClick={handleStartCircuit}
                disabled={cases.length < 3}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--exam)] px-3.5 py-2 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--exam-hover)] disabled:cursor-not-allowed disabled:bg-[var(--border-strong)]"
              >
                <Layers className="h-4 w-4" />
                3-Station OSCE circuit
              </button>
            )}

            {onOpenScriptConcordance && (
              <button
                type="button"
                onClick={onOpenScriptConcordance}
                disabled={cases.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color,border-color,color] duration-150 ease-clinical hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <GitBranch className="h-4 w-4" />
                Script concordance drill
              </button>
            )}

            {onOpenPharmacologyDrill && (
              <button
                type="button"
                onClick={onOpenPharmacologyDrill}
                disabled={cases.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color,border-color,color] duration-150 ease-clinical hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FlaskConical className="h-4 w-4" />
                Pharm safety drill
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenPortfolio && (
              <button
                type="button"
                onClick={onOpenPortfolio}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color,border-color,color] duration-150 ease-clinical hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Award className="h-4 w-4" />
                Portfolio & backup
              </button>
            )}

            <button
              type="button"
              onClick={onOpenInspector}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color,border-color,color] duration-150 ease-clinical hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileJson className="h-4 w-4" />
              Inspect, import, or build case
            </button>
          </div>
        </div>
      </section>

      {/* Auto-Saved Session Resume Bar */}
      {activeCaseSummary && activeSession && (
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] px-5 py-3.5">
          <div className="text-clinical-sm">
            <span className="font-bold text-[var(--accent)]">
              In-progress encounter saved:
            </span>{' '}
            <span className="font-semibold text-[var(--text-primary)]">
              {activeCaseSummary.caseNumber
                ? `Case ${activeCaseSummary.caseNumber}: `
                : ''}
              {activeCaseSummary.title}
            </span>{' '}
            <span className="text-[var(--text-secondary)] tabular-nums-clinical">
              ({activeSession.transcript.length} questions ·{' '}
              {activeSession.timeElapsed} min elapsed)
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onDiscardSession}
              className="inline-flex items-center gap-1 text-clinical-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--danger)]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Discard
            </button>
            <button
              type="button"
              onClick={onResumeSession}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <Play className="h-3.5 w-3.5" />
              Resume interview
            </button>
          </div>
        </section>
      )}

      {/* Longitudinal Competency Analytics & Remediation Strip */}
      {competencyAverages && (
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 flex-1 min-w-0">
            {competencyAverages.avgs.map((c) => (
              <div key={c.id}>
                <div className="text-clinical-sm text-[var(--text-muted)]">
                  {c.label}
                </div>
                <div
                  className={`text-clinical-heading font-bold tabular-nums-clinical ${
                    c.avg >= 80
                      ? 'text-[var(--ok)]'
                      : c.avg >= 65
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--danger)]'
                  }`}
                >
                  {c.avg}%
                </div>
              </div>
            ))}
          </div>

          {recommendedCase && (
            <div className="flex flex-wrap items-center gap-3 border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] pt-3 lg:pt-0 lg:pl-5 shrink-0">
              <div className="text-clinical-sm">
                <div className="text-[var(--text-muted)]">
                  Focus area: {competencyAverages.weakest.label}
                </div>
                <div className="font-semibold text-[var(--text-primary)]">
                  Recommended: Case {recommendedCase.caseNumber ?? ''} (
                  {recommendedCase.difficulty})
                </div>
              </div>
              <button
                type="button"
                onClick={() => onStartCase(recommendedCase.id, preferredMode)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Practice next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* Spaced-Repetition Pivot & Safety Drill Strip */}
      {reviewQueue.length > 0 && (
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
          <div className="flex items-start gap-3">
            <Layers className="mt-0.5 h-5 w-5 text-[var(--accent)] shrink-0" />
            <div className="text-clinical-sm">
              <div className="font-bold text-[var(--text-primary)]">
                Spaced-repetition pivot and safety queue
              </div>
              <div className="text-[var(--text-secondary)] tabular-nums-clinical">
                <strong
                  className={
                    dueReviewCount > 0
                      ? 'text-[var(--warn)]'
                      : 'text-[var(--ok)]'
                  }
                >
                  {dueReviewCount} card{dueReviewCount === 1 ? '' : 's'} due
                  today
                </strong>
                {' · '}
                {reviewQueue.length} total saved from missed critical inquiries,
                diagnoses, and safety traps
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {dueReviewCount > 0 && (
              <button
                type="button"
                onClick={() => onOpenReviewDrill('due')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                Review due cards ({dueReviewCount})
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenReviewDrill('all')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Practice full deck ({reviewQueue.length})
            </button>
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <section className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, patient, or chief complaint"
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-clinical-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-[border-color] duration-150 ease-clinical focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        {/* Connected Difficulty Segmented Filter */}
        <div
          role="group"
          aria-label="Filter by difficulty"
          className="inline-flex rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5 overflow-x-auto max-w-full"
        >
          {DIFFICULTY_FILTERS.map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => setDifficultyFilter(diff)}
              className={`rounded-md px-3 py-1.5 text-clinical-sm font-semibold whitespace-nowrap transition-[background-color,color] duration-150 ease-clinical ${
                difficultyFilter === diff
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter by care setting"
          value={settingFilter}
          onChange={(e) => setSettingFilter(e.target.value)}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-medium text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
        >
          <option value="All">All care settings</option>
          {settings.map((setting) => (
            <option key={setting} value={setting}>
              {setting}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by completion status"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as 'All' | 'Completed' | 'Unstarted')
          }
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-medium text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
        >
          <option value="All">All statuses</option>
          <option value="Unstarted">Not started</option>
          <option value="Completed">Completed</option>
        </select>
      </section>

      {/* Architectural Case Grid */}
      {filteredCases.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-12 text-center">
          <BookOpen className="mx-auto h-7 w-7 text-[var(--text-muted)]" />
          <h2 className="mt-3 text-clinical-heading font-semibold text-[var(--text-primary)]">
            No matching clinical cases
          </h2>
          <p className="mt-1 text-clinical-body text-[var(--text-muted)]">
            Adjust your search query or filters to view available scenarios.
          </p>
        </div>
      ) : (
        <div className="grid gap-px overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--border-subtle)] md:grid-cols-2 xl:grid-cols-3">
          {filteredCases.map((c) => {
            const record = completedCases[c.id];
            const isCustom = customCaseIds.has(c.id);

            return (
              <article
                key={c.id}
                className="group flex flex-col justify-between bg-[var(--bg-surface)] p-5 transition-[background-color] duration-150 ease-clinical hover:bg-[var(--bg-hover)]"
              >
                <div>
                  {/* Plain typographic metadata line */}
                  <div className="flex items-baseline justify-between gap-3 text-clinical-sm">
                    <span className="text-[var(--text-muted)] tabular-nums-clinical">
                      {c.caseNumber ? `Case ${c.caseNumber}` : 'Custom'}
                      {' · '}
                      <span
                        className={`font-semibold ${DIFFICULTY_TEXT_COLOR[c.difficulty]}`}
                      >
                        {c.difficulty}
                      </span>
                      {isCustom ? ' · Imported' : ''}
                    </span>

                    {record && (
                      <span
                        className={`font-semibold tabular-nums-clinical shrink-0 ${
                          !record.passedSafety
                            ? 'text-[var(--danger)]'
                            : 'text-[var(--ok)]'
                        }`}
                      >
                        {record.bestScore}%
                        {!record.passedSafety ? ' (Safety alert)' : ''}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2.5 text-clinical-heading font-semibold tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-[color] duration-150 ease-clinical">
                    {c.title}
                  </h2>

                  <p className="mt-2.5 text-clinical-sm text-[var(--text-muted)]">
                    {c.patientName}, {c.patientAge}yo ({c.patientPronouns})
                  </p>
                  <p className="mt-1 text-clinical-body italic text-[var(--text-secondary)] line-clamp-2">
                    {c.chiefComplaint}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
                  <span className="text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
                    {preferredMode === 'osce'
                      ? `${c.timeBudgetMinutes} min budget`
                      : `Approx. ${c.estimatedMinutes} min`}
                  </span>

                  <button
                    type="button"
                    onClick={() => onStartCase(c.id, preferredMode)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical ${
                      preferredMode === 'osce'
                        ? 'bg-[var(--exam)] hover:bg-[var(--exam-hover)]'
                        : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)]'
                    }`}
                  >
                    {record ? 'Retry case' : 'Start interview'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
