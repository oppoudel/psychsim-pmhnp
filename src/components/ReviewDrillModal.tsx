import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, Trash2, X } from 'lucide-react';
import {
  computeNextIntervalDays,
  getDueReviewItems,
} from '../engine/reviewQueue';
import {
  ReviewCardKind,
  ReviewQueueItem,
  ReviewRating,
} from '../types/clinical';

interface ReviewDrillModalProps {
  mode: 'due' | 'all' | null;
  reviewQueue: ReviewQueueItem[];
  onRateItem: (itemId: string, rating: ReviewRating) => void;
  onDismissItem: (itemId: string) => void;
  onClose: () => void;
}

const KIND_META: Record<
  ReviewCardKind,
  { label: string; colorClass: string }
> = {
  'contraindicated-trap': {
    label: 'Pharmacotherapy safety trap',
    colorClass: 'text-[var(--danger)]',
  },
  'diagnostic-pivot': {
    label: 'Diagnostic pivot',
    colorClass: 'text-[var(--warn)]',
  },
  'missed-question': {
    label: 'Missed critical inquiry',
    colorClass: 'text-[var(--accent)]',
  },
};

function formatIntervalPreview(days: number): string {
  if (days <= 0) return 'Today';
  if (days === 1) return '1 day';
  return `${days} days`;
}

export const ReviewDrillModal: React.FC<ReviewDrillModalProps> = ({
  mode,
  reviewQueue,
  onRateItem,
  onDismissItem,
  onClose,
}) => {
  const [deckIds, setDeckIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  useEffect(() => {
    if (!mode) return;
    const nowIso = new Date().toISOString();
    const initialList =
      mode === 'due' ? getDueReviewItems(reviewQueue, nowIso) : reviewQueue;
    setDeckIds(initialList.map((item) => item.id));
    setCurrentIndex(0);
    setRevealed(false);
  }, [mode]);

  const queueById = useMemo(
    () => new Map(reviewQueue.map((item) => [item.id, item])),
    [reviewQueue],
  );

  const activeDeck = useMemo(
    () =>
      deckIds
        .map((id) => queueById.get(id))
        .filter((item): item is ReviewQueueItem => Boolean(item)),
    [deckIds, queueById],
  );

  if (!mode) return null;

  const currentItem = activeDeck[currentIndex];
  const isComplete = activeDeck.length === 0 || currentIndex >= activeDeck.length;

  const handleRate = (rating: ReviewRating) => {
    if (!currentItem) return;
    onRateItem(currentItem.id, rating);
    setRevealed(false);
    if (rating === 'again' && currentIndex < activeDeck.length - 1) {
      // Re-queue "Again" at the end of this drill session so learner reinforces it
      setDeckIds((prev) => [
        ...prev.slice(0, currentIndex),
        ...prev.slice(currentIndex + 1),
        currentItem.id,
      ]);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleDismiss = () => {
    if (!currentItem) return;
    onDismissItem(currentItem.id);
    setRevealed(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Spaced-repetition pivot and safety drill"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1c24]/55 p-4"
    >
      <div className="w-full max-w-2xl rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-4">
          <div>
            <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
              Spaced-repetition pivot and safety drill
            </h2>
            <p className="text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
              {isComplete
                ? 'Review session complete'
                : `Card ${Math.min(currentIndex + 1, activeDeck.length)} of ${activeDeck.length}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close review drill"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {isComplete ? (
          <div className="p-8 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--ok)]" />
            <div className="space-y-1">
              <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                All cards in this drill reviewed
              </h3>
              <p className="mx-auto max-w-[52ch] text-clinical-body text-[var(--text-secondary)]">
                Your intervals have been scheduled locally using SM-2 spacing.
                Return to the Case Library or drill your full saved deck
                anytime.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-5 py-2.5 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              Return to case library
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            <div className="p-5 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-clinical-sm">
                <span
                  className={`font-bold ${KIND_META[currentItem.kind].colorClass}`}
                >
                  {KIND_META[currentItem.kind].label} · {currentItem.categoryTag}
                </span>
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="inline-flex items-center gap-1 text-clinical-sm font-medium text-[var(--text-muted)] hover:text-[var(--danger)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove card
                </button>
              </div>

              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <div className="text-clinical-sm font-semibold text-[var(--text-secondary)]">
                  {currentItem.patientSummary}
                </div>
                <p className="text-clinical-body italic text-[var(--text-primary)]">
                  {currentItem.chiefComplaint}
                </p>
              </div>

              <div className="space-y-1 pt-1">
                <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                  {currentItem.promptHeading}
                </h3>
                <p className="text-clinical-sm text-[var(--text-secondary)]">
                  {currentItem.promptCue}
                </p>
              </div>
            </div>

            {!revealed ? (
              <div className="bg-[var(--bg-canvas)] px-5 py-5 flex items-center justify-between gap-3">
                <span className="text-clinical-sm text-[var(--text-muted)]">
                  Formulate your clinical response before checking the key.
                </span>
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)] shrink-0"
                >
                  <Eye className="h-4 w-4" />
                  Reveal clinical answer
                </button>
              </div>
            ) : (
              <div className="p-5 space-y-5 bg-[var(--bg-canvas)]">
                <div className="border-l-2 border-[var(--accent)] bg-[var(--bg-surface)] p-4 space-y-1.5">
                  <div className="text-clinical-body font-bold text-[var(--text-primary)]">
                    {currentItem.answerTitle}
                  </div>
                  <p className="text-clinical-sm text-[var(--text-secondary)] max-w-[65ch]">
                    {currentItem.answerDetail}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-clinical-sm text-[var(--text-muted)]">
                    <span>Rate recall confidence to schedule next review</span>
                    <button
                      type="button"
                      onClick={() => setRevealed(false)}
                      className="inline-flex items-center gap-1 font-medium hover:text-[var(--text-primary)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Hide answer
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(
                      [
                        {
                          rating: 'again',
                          label: 'Again',
                          style:
                            'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)] hover:opacity-90',
                        },
                        {
                          rating: 'hard',
                          label: 'Hard',
                          style:
                            'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--warn)] hover:bg-[var(--bg-subtle)]',
                        },
                        {
                          rating: 'good',
                          label: 'Good',
                          style:
                            'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] hover:opacity-90',
                        },
                        {
                          rating: 'easy',
                          label: 'Easy',
                          style:
                            'border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ok)] hover:opacity-90',
                        },
                      ] as const
                    ).map(({ rating, label, style }) => {
                      const next = computeNextIntervalDays(currentItem, rating);
                      return (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => handleRate(rating)}
                          className={`rounded-lg border px-3 py-2.5 text-center transition-[background-color] duration-150 ease-clinical ${style}`}
                        >
                          <div className="text-clinical-sm font-bold">
                            {label}
                          </div>
                          <div className="text-clinical-sm opacity-85 tabular-nums-clinical">
                            {formatIntervalPreview(next.intervalDays)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
