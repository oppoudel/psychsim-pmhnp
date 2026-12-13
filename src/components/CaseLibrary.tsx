import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, FileJson, Search } from 'lucide-react';
import {
  CaseCompletionRecord,
  ClinicalCase,
  Difficulty,
  InterviewMode,
} from '../types/clinical';

interface CaseLibraryProps {
  cases: ClinicalCase[];
  customCaseIds: Set<string>;
  completedCases: Record<string, CaseCompletionRecord>;
  preferredMode: InterviewMode;
  onSelectMode: (mode: InterviewMode) => void;
  onStartCase: (caseId: string, mode: InterviewMode) => void;
  onOpenInspector: () => void;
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

export const CaseLibrary: React.FC<CaseLibraryProps> = ({
  cases,
  customCaseIds,
  completedCases,
  preferredMode,
  onSelectMode,
  onStartCase,
  onOpenInspector,
}) => {
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | Difficulty>(
    'All',
  );
  const [domainFilter, setDomainFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<
    'All' | 'Completed' | 'Unstarted'
  >('All');

  const domains = useMemo(() => {
    const unique = Array.from(new Set(cases.map((c) => c.clinicalDomainTag)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [cases]);

  const filteredCases = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cases.filter((c) => {
      if (difficultyFilter !== 'All' && c.difficulty !== difficultyFilter) {
        return false;
      }
      if (domainFilter !== 'All' && c.clinicalDomainTag !== domainFilter) {
        return false;
      }
      const isCompleted = Boolean(completedCases[c.id]);
      if (statusFilter === 'Completed' && !isCompleted) return false;
      if (statusFilter === 'Unstarted' && isCompleted) return false;

      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.chiefComplaint.toLowerCase().includes(q) ||
        c.clinicalDomainTag.toLowerCase().includes(q) ||
        c.patientProfile.name.toLowerCase().includes(q) ||
        String(c.caseNumber ?? '').includes(q)
      );
    });
  }, [
    cases,
    search,
    difficultyFilter,
    domainFilter,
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

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 space-y-6">
      {/* Direct-to-content Clinical Masthead */}
      <section className="flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2 max-w-[65ch]">
          <h1 className="font-display text-[2rem] sm:text-[2.25rem] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
            Diagnostic interview cases
          </h1>
          <p className="text-clinical-body text-[var(--text-secondary)]">
            Practice follow-up questioning, differential rule-outs, and safety
            risk stratification across structured clinical encounters.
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

        <div className="flex flex-col items-start gap-2.5 lg:items-end shrink-0">
          <div className="flex flex-wrap items-center gap-3">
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

            <button
              type="button"
              onClick={onOpenInspector}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color,border-color,color] duration-150 ease-clinical hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileJson className="h-4 w-4" />
              Inspect or import JSON
            </button>
          </div>

          <p className="text-clinical-sm text-[var(--text-muted)]">
            {preferredMode === 'coach'
              ? 'Coach mode displays question style tags and unlock hints without a timer.'
              : 'OSCE exam mode hides all coaching tags and enforces the simulated time budget.'}
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, patient, or domain"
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
          aria-label="Filter by clinical domain"
          value={domainFilter}
          onChange={(e) => setDomainFilter(e.target.value)}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-medium text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
        >
          <option value="All">All clinical domains</option>
          {domains.map((domain) => (
            <option key={domain} value={domain}>
              {domain}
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
                className="group flex flex-col justify-between bg-[var(--bg-surface)] p-5 transition-[background-color] duration-150 ease-clinical hover:bg-[#fafcfd]"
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

                  <p className="mt-1 text-clinical-sm font-medium text-[var(--accent)]">
                    {c.clinicalDomainTag}
                  </p>

                  <p className="mt-3 text-clinical-sm text-[var(--text-muted)]">
                    {c.patientProfile.name}, {c.patientProfile.age}yo (
                    {c.patientProfile.pronouns})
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
                        ? 'bg-[var(--exam)] hover:bg-[#152a45]'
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
