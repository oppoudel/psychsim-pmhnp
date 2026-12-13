import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  RotateCcw,
  X,
} from 'lucide-react';
import { deterministicShuffle } from '../engine/deterministicOrder';
import {
  buildScriptConcordanceDeck,
  scoreScriptConcordanceChoice,
  ScriptConcordanceItem,
  ScriptConcordanceRating,
} from '../engine/scriptConcordance';
import { CaseSummary, ClinicalCase } from '../types/clinical';

interface ScriptConcordanceModalProps {
  isOpen: boolean;
  caseSummaries: CaseSummary[];
  customCases: ClinicalCase[];
  onLoadBuiltInCase: (id: string) => Promise<ClinicalCase | undefined>;
  onClose: () => void;
}

const SCT_OPTIONS: Array<{
  value: ScriptConcordanceRating;
  short: string;
  label: string;
}> = [
  { value: -2, short: '-2', label: 'Strongly rules out' },
  { value: -1, short: '-1', label: 'Less likely' },
  { value: 0, short: '0', label: 'No effect' },
  { value: 1, short: '+1', label: 'More likely' },
  { value: 2, short: '+2', label: 'Strongly supports' },
];

export const ScriptConcordanceModal: React.FC<ScriptConcordanceModalProps> = ({
  isOpen,
  caseSummaries,
  customCases,
  onLoadBuiltInCase,
  onClose,
}) => {
  const [seedNonce, setSeedNonce] = useState(0);
  const [loading, setLoading] = useState(false);
  const [deck, setDeck] = useState<ScriptConcordanceItem[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedRating, setSelectedRating] =
    useState<ScriptConcordanceRating | null>(null);
  const [totalPoints, setTotalPoints] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || caseSummaries.length === 0) return;
    let active = true;
    setLoading(true);
    setIndex(0);
    setSelectedRating(null);
    setTotalPoints(0);

    const seed = `sct-session:${seedNonce}:${caseSummaries.length}`;
    const pickedSummaries = deterministicShuffle(caseSummaries, seed).slice(
      0,
      7,
    );

    Promise.all(
      pickedSummaries.map(async (s) => {
        const custom = customCases.find((c) => c.id === s.id);
        if (custom) return custom;
        return onLoadBuiltInCase(s.id);
      }),
    )
      .then((loaded) => {
        if (!active) return;
        const validCases = loaded.filter((c): c is ClinicalCase => Boolean(c));
        setDeck(buildScriptConcordanceDeck(validCases, seed, 5));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, seedNonce]);

  if (!isOpen) return null;

  const currentItem = deck[index];
  const isFinished = !loading && deck.length > 0 && index >= deck.length;
  const currentScore =
    currentItem && selectedRating !== null
      ? scoreScriptConcordanceChoice(currentItem, selectedRating)
      : null;

  const handleSelectRating = (rating: ScriptConcordanceRating) => {
    if (!currentItem || selectedRating !== null) return;
    const res = scoreScriptConcordanceChoice(currentItem, rating);
    setSelectedRating(rating);
    setTotalPoints((prev) => prev + res.points);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Script concordance clinical reasoning drill"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1c24]/55 p-4"
    >
      <div className="w-full max-w-2xl rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <GitBranch className="h-5 w-5 text-[var(--accent)]" />
            <div>
              <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                Script concordance micro-drill
              </h2>
              <p className="text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
                {loading
                  ? 'Building 5 clinical ambiguity items...'
                  : isFinished
                    ? `Final score: ${totalPoints} / ${deck.length}`
                    : `Item ${Math.min(index + 1, deck.length)} of ${deck.length} · Score ${totalPoints}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close script concordance drill"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {loading ? (
          <div className="p-10 text-center text-clinical-body text-[var(--text-muted)]">
            Loading 5 diagnostic ambiguity vignettes...
          </div>
        ) : deck.length === 0 ? (
          <div className="p-8 text-center text-clinical-body text-[var(--text-muted)]">
            Unable to generate script concordance items right now.
          </div>
        ) : isFinished ? (
          <div className="p-8 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--ok)]" />
            <div className="space-y-1">
              <div className="text-3xl font-bold tabular-nums-clinical text-[var(--accent)]">
                {totalPoints} / {deck.length}
              </div>
              <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                Script concordance set complete
              </h3>
              <p className="mx-auto max-w-[52ch] text-clinical-body text-[var(--text-secondary)]">
                Exact concordance awards 1.0 pt; same-direction alignment awards
                0.5 pt. Practice another 5-item set to sharpen hypothesis
                updating.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSeedNonce((n) => n + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                <RotateCcw className="h-4 w-4" />
                New 5-item set
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                Return to case library
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            <div className="p-5 space-y-3.5">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <div className="text-clinical-sm font-semibold text-[var(--text-muted)]">
                  {currentItem.patientSummary}
                </div>
                <p className="text-clinical-body italic text-[var(--text-primary)]">
                  {currentItem.chiefComplaint}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-clinical-sm">
                  <span className="font-semibold text-[var(--text-muted)]">
                    If you were considering:{' '}
                  </span>
                  <strong className="font-bold text-[var(--accent)]">
                    {currentItem.hypothesisDiagnosisName} (
                    {currentItem.hypothesisDsmCode})
                  </strong>
                </div>

                <div className="border-l-2 border-[var(--exam)] bg-[var(--exam-soft)] p-3.5 space-y-1 text-clinical-sm">
                  <div className="font-bold text-[var(--exam)]">
                    And on follow-up ("{currentItem.newFindingPrompt}"), the
                    patient reveals:
                  </div>
                  <p className="italic text-[var(--text-primary)]">
                    "{currentItem.newFindingDisclosure}"
                  </p>
                </div>

                <p className="text-clinical-sm font-bold text-[var(--text-primary)] pt-1">
                  How does this new information affect the likelihood of{' '}
                  {currentItem.hypothesisDiagnosisName}?
                </p>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {SCT_OPTIONS.map((opt) => {
                  const isChosen = selectedRating === opt.value;
                  const isExpected =
                    selectedRating !== null &&
                    opt.value === currentItem.expectedRating;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={selectedRating !== null}
                      onClick={() => handleSelectRating(opt.value)}
                      className={`rounded-lg border p-2.5 text-center transition-[background-color,border-color] duration-150 ease-clinical ${
                        isExpected
                          ? 'border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ok)]'
                          : isChosen
                            ? 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                      } disabled:cursor-default`}
                    >
                      <div className="text-clinical-heading font-bold tabular-nums-clinical">
                        {opt.short}
                      </div>
                      <div className="text-clinical-sm leading-tight mt-0.5">
                        {opt.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedRating !== null && currentScore && (
              <div className="bg-[var(--bg-canvas)] p-5 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-clinical-sm">
                  <span
                    className={`font-bold ${
                      currentScore.points === 1
                        ? 'text-[var(--ok)]'
                        : currentScore.points === 0.5
                          ? 'text-[var(--warn)]'
                          : 'text-[var(--danger)]'
                    }`}
                  >
                    {currentScore.verdict} (+{currentScore.points} pt) · Key
                    finding: {currentItem.clueLabel}
                  </span>
                  <span className="font-semibold text-[var(--text-muted)] tabular-nums-clinical">
                    Expected: {currentItem.expectedRating > 0 ? `+${currentItem.expectedRating}` : currentItem.expectedRating}
                  </span>
                </div>
                <p className="text-clinical-sm text-[var(--text-secondary)] max-w-[65ch]">
                  {currentItem.rationale}
                </p>
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIndex((i) => i + 1);
                      setSelectedRating(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                  >
                    {index + 1 >= deck.length
                      ? 'Finish set'
                      : 'Next vignette'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
