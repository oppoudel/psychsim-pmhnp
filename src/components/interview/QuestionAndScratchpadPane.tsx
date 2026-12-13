import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckSquare,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lock,
  Search,
  Square,
} from 'lucide-react';
import {
  getQuestionPartitions,
  isTimeExpired,
} from '../../engine/simulationEngine';
import {
  ClinicalCase,
  DifferentialStatus,
  InterviewSessionState,
  QUESTION_CATEGORIES,
  QuestionCategory,
  QuestionStyle,
} from '../../types/clinical';

interface QuestionAndScratchpadPaneProps {
  clinicalCase: ClinicalCase;
  session: InterviewSessionState;
  onAskQuestion: (questionId: string) => void;
  onSetDifferentialTag: (diagnosisId: string, status: DifferentialStatus) => void;
  onToggleCriterion: (criterionId: string) => void;
}

const STYLE_TEXT_COLOR: Record<QuestionStyle, string> = {
  'open-ended': 'text-[var(--accent)]',
  empathetic: 'text-[var(--ok)]',
  focused: 'text-[var(--exam)]',
  'closed-ended': 'text-[var(--text-muted)]',
  leading: 'text-[var(--danger)]',
};

const DIFF_STATUSES: Array<{ value: DifferentialStatus; label: string }> = [
  { value: 'Leading', label: 'Leading' },
  { value: 'Active Rule-Out', label: 'Rule-out' },
  { value: 'Ruled Out', label: 'Ruled out' },
];

export const QuestionAndScratchpadPane: React.FC<
  QuestionAndScratchpadPaneProps
> = ({
  clinicalCase,
  session,
  onAskQuestion,
  onSetDifferentialTag,
  onToggleCriterion,
}) => {
  const [activeTab, setActiveTab] = useState<'questions' | 'scratchpad'>(
    'questions',
  );
  const [categoryFilter, setCategoryFilter] = useState<'All' | QuestionCategory>(
    'All',
  );
  const [search, setSearch] = useState('');
  const [askedExpanded, setAskedExpanded] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if (inField) return;
      if (e.key === '/') {
        e.preventDefault();
        setActiveTab('questions');
        setTimeout(() => searchInputRef.current?.focus(), 0);
      } else if (e.key === '1') {
        setActiveTab('questions');
      } else if (e.key === '2') {
        setActiveTab('scratchpad');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const partitions = useMemo(
    () => getQuestionPartitions(clinicalCase, session),
    [clinicalCase, session],
  );
  const timeExpired = isTimeExpired(session);
  const discoveredClueIdSet = useMemo(
    () => new Set(session.discoveredClues.map((c) => c.id)),
    [session.discoveredClues],
  );

  const filterMatch = (prompt: string, cat: QuestionCategory) => {
    if (categoryFilter !== 'All' && cat !== categoryFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return prompt.toLowerCase().includes(q) || cat.toLowerCase().includes(q);
  };

  const filteredAvailable = partitions.available.filter((q) =>
    filterMatch(q.promptText, q.category),
  );
  const filteredLocked = partitions.locked.filter((item) =>
    filterMatch(item.question.promptText, item.question.category),
  );
  const filteredAsked = partitions.asked.filter((q) =>
    filterMatch(q.promptText, q.category),
  );

  const criteriaGroups = useMemo(() => {
    const groups: Record<string, typeof clinicalCase.criteriaChecklist> = {};
    for (const item of clinicalCase.criteriaChecklist) {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    }
    return Object.entries(groups);
  }, [clinicalCase.criteriaChecklist]);

  return (
    <aside className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:h-[calc(100vh-140px)] overflow-hidden">
      {/* Connected Underline Tabs */}
      <div className="grid grid-cols-2 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <button
          type="button"
          onClick={() => setActiveTab('questions')}
          className={`border-b-2 py-3 text-clinical-sm font-semibold tabular-nums-clinical transition-[border-color,background-color,color] duration-150 ease-clinical ${
            activeTab === 'questions'
              ? 'border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
          }`}
        >
          Follow-up questions ({partitions.available.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('scratchpad')}
          className={`border-b-2 py-3 text-clinical-sm font-semibold transition-[border-color,background-color,color] duration-150 ease-clinical ${
            activeTab === 'scratchpad'
              ? 'border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
          }`}
        >
          Differential scratchpad
        </button>
      </div>

      {activeTab === 'questions' ? (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Filter Controls */}
          <div className="border-b border-[var(--border-subtle)] p-3.5 space-y-2.5 bg-[var(--bg-surface)]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search follow-up questions (press /)"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] py-2 pl-9 pr-3 text-clinical-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter questions by clinical domain"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as 'All' | QuestionCategory)
              }
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-clinical-sm font-medium text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="All">
                All clinical domains ({partitions.available.length} available)
              </option>
              {QUESTION_CATEGORIES.map((cat) => {
                const count = partitions.available.filter(
                  (q) => q.category === cat,
                ).length;
                return (
                  <option key={cat} value={cat}>
                    {cat} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          {/* Question Bank List */}
          <div className="flex-1 overflow-y-auto clinical-scroll divide-y divide-[var(--border-subtle)]">
            {filteredAvailable.length === 0 ? (
              <p className="p-6 text-center text-clinical-sm text-[var(--text-muted)]">
                No available questions match the current filter.
              </p>
            ) : (
              filteredAvailable.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  disabled={timeExpired}
                  onClick={() => onAskQuestion(q.id)}
                  className="w-full px-4 py-3.5 text-left transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-soft)]/50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <div className="flex items-baseline justify-between gap-2 text-clinical-sm mb-1">
                    <span className="font-semibold text-[var(--accent)]">
                      {q.category}
                    </span>
                    <span className="text-[var(--text-muted)] tabular-nums-clinical shrink-0">
                      {session.mode === 'coach' && (
                        <>
                          <span
                            className={`font-semibold capitalize ${STYLE_TEXT_COLOR[q.style]}`}
                          >
                            {q.style}
                          </span>
                          {' · '}
                        </>
                      )}
                      {q.turnCost} min
                    </span>
                  </div>
                  <p className="text-clinical-body font-medium text-[var(--text-primary)] leading-snug">
                    "{q.promptText}"
                  </p>
                </button>
              ))
            )}

            {/* Locked Follow-Ups */}
            {filteredLocked.length > 0 && (
              <div className="bg-[var(--bg-canvas)] p-4 space-y-2.5">
                <div className="flex items-center gap-1.5 text-clinical-sm font-bold text-[var(--text-secondary)]">
                  <Lock className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  Locked follow-ups ({filteredLocked.length})
                </div>

                {session.mode === 'coach' ? (
                  <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                    {filteredLocked.map(
                      ({ question, missingRapport, missingQuestionIds }) => (
                        <div
                          key={question.id}
                          className="p-3 text-clinical-sm text-[var(--text-muted)]"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-semibold text-[var(--text-secondary)]">
                              {question.category}
                            </span>
                            {missingRapport > 0 && (
                              <span className="font-semibold text-[var(--warn)] tabular-nums-clinical">
                                Needs +{missingRapport} rapport
                              </span>
                            )}
                          </div>
                          <p className="mt-1 flex items-start gap-1.5">
                            <HelpCircle className="h-4 w-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
                            <span>
                              {question.unlockConditions?.hint ??
                                `Explore ${missingQuestionIds.length} prerequisite topic(s) to unlock.`}
                            </span>
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                ) : (
                  <p className="text-clinical-sm text-[var(--text-muted)]">
                    {filteredLocked.length} deeper follow-up question
                    {filteredLocked.length === 1 ? '' : 's'} will unlock as you
                    build rapport and explore core history. Hints are hidden in
                    OSCE exam mode.
                  </p>
                )}
              </div>
            )}

            {/* Asked Questions Accordion */}
            {filteredAsked.length > 0 && (
              <div className="p-4">
                <button
                  type="button"
                  onClick={() => setAskedExpanded((v) => !v)}
                  className="flex w-full items-center justify-between rounded-lg bg-[var(--bg-subtle)] px-3.5 py-2.5 text-clinical-sm font-semibold text-[var(--text-secondary)] transition-[background-color] duration-150 ease-clinical hover:bg-[#e1e7ec]"
                >
                  <span>Asked questions ({filteredAsked.length})</span>
                  {askedExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
                {askedExpanded && (
                  <div className="mt-2 divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
                    {filteredAsked.map((q) => (
                      <div
                        key={q.id}
                        className="px-3 py-2 text-clinical-sm text-[var(--text-muted)] line-through"
                      >
                        {q.promptText}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Tab 2: Differential Scratchpad */
        <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-subtle)] clinical-scroll">
          <div className="p-4 space-y-3">
            <div>
              <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
                Working DSM-5-TR differential
              </h3>
              <p className="text-clinical-sm text-[var(--text-muted)]">
                Tag candidate diagnoses as evidence accumulates.
              </p>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
              {clinicalCase.possibleDiagnoses.map((dx) => {
                const current = session.differentialTags[dx.id] ?? 'unreviewed';
                return (
                  <div key={dx.id} className="p-3 space-y-2.5">
                    <div>
                      <div className="text-clinical-sm font-bold text-[var(--text-primary)]">
                        {dx.name}
                      </div>
                      <div className="text-clinical-sm text-[var(--text-muted)]">
                        {dx.dsmCode} · {dx.category}
                      </div>
                    </div>

                    {/* Connected 3-Way Segmented Toggle */}
                    <div
                      role="group"
                      aria-label={`Differential status for ${dx.name}`}
                      className="grid grid-cols-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5"
                    >
                      {DIFF_STATUSES.map(({ value, label }) => {
                        const active = current === value;
                        const activeClass =
                          value === 'Leading'
                            ? 'bg-[var(--accent)] text-white'
                            : value === 'Active Rule-Out'
                              ? 'bg-[var(--warn)] text-white'
                              : 'bg-[var(--text-primary)] text-white';

                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() =>
                              onSetDifferentialTag(
                                dx.id,
                                active ? 'unreviewed' : value,
                              )
                            }
                            className={`rounded-md py-1.5 text-clinical-sm font-semibold transition-[background-color,color] duration-150 ease-clinical ${
                              active
                                ? activeClass
                                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div>
              <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
                Clinical criteria checklist
              </h3>
              <p className="text-clinical-sm text-[var(--text-muted)]">
                Track diagnostic and safety criteria as you verify them.
              </p>
            </div>

            <div className="space-y-4">
              {criteriaGroups.map(([group, items]) => (
                <div key={group} className="space-y-1.5">
                  <div className="text-clinical-sm font-bold text-[var(--accent)]">
                    {group}
                  </div>
                  <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
                    {items.map((item) => {
                      const checked = session.checkedCriteriaIds.includes(
                        item.id,
                      );
                      const hasLinkedClue =
                        item.linkedClueIds?.some((id) =>
                          discoveredClueIdSet.has(id),
                        ) ?? false;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onToggleCriterion(item.id)}
                          className={`flex w-full items-start gap-2.5 px-3 py-2.5 text-left text-clinical-sm transition-[background-color] duration-150 ease-clinical ${
                            checked
                              ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]'
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                          ) : (
                            <Square className="h-4 w-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
                          )}
                          <span className="flex-1">
                            {item.label}
                            {hasLinkedClue && session.mode === 'coach' && (
                              <span className="ml-2 font-semibold text-[var(--ok)]">
                                (Evidence noted)
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
