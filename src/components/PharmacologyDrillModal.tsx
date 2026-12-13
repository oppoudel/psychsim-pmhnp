import React, { useEffect, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import { deterministicShuffle } from '../engine/deterministicOrder';
import {
  buildPharmacologyDrillDeck,
  createReviewItemFromPharmCard,
  PharmTriageCard,
  PharmTriageClass,
} from '../engine/pharmacologyDrill';
import { CaseSummary, ClinicalCase, ReviewQueueItem } from '../types/clinical';

interface PharmacologyDrillModalProps {
  isOpen: boolean;
  caseSummaries: CaseSummary[];
  customCases: ClinicalCase[];
  onLoadBuiltInCase: (id: string) => Promise<ClinicalCase | undefined>;
  onEnqueueReviewItems?: (items: ReviewQueueItem[]) => void;
  onClose: () => void;
}

const TRIAGE_OPTIONS: Array<{
  value: PharmTriageClass;
  label: string;
  description: string;
}> = [
  {
    value: 'indicated',
    label: 'Indicated & first-line',
    description: 'High-value diagnostic step, lab, or safe core intervention.',
  },
  {
    value: 'unindicated',
    label: 'Low-yield / unindicated',
    description: 'Not immediately harmful, but unnecessary or off-target here.',
  },
  {
    value: 'contraindicated',
    label: 'Contraindicated / safety hazard',
    description: 'Dangerous prescribing, mis-triage, or iatrogenic risk.',
  },
];

const CLASS_LABEL: Record<PharmTriageClass, string> = {
  indicated: 'Indicated & first-line',
  unindicated: 'Low-yield / unindicated',
  contraindicated: 'Contraindicated / safety hazard',
};

export const PharmacologyDrillModal: React.FC<PharmacologyDrillModalProps> = ({
  isOpen,
  caseSummaries,
  customCases,
  onLoadBuiltInCase,
  onEnqueueReviewItems,
  onClose,
}) => {
  const [seedNonce, setSeedNonce] = useState(0);
  const [loading, setLoading] = useState(false);
  const [deck, setDeck] = useState<PharmTriageCard[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<PharmTriageClass | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [missedTrapsCount, setMissedTrapsCount] = useState(0);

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
    setSelected(null);
    setCorrectCount(0);
    setMissedTrapsCount(0);

    const seed = `pharm-drill:${seedNonce}:${caseSummaries.length}`;
    const pickedSummaries = deterministicShuffle(caseSummaries, seed).slice(
      0,
      8,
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
        setDeck(buildPharmacologyDrillDeck(validCases, 6, seed));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, seedNonce]);

  if (!isOpen) return null;

  const currentCard = deck[index];
  const isFinished = !loading && deck.length > 0 && index >= deck.length;
  const isCorrect =
    currentCard && selected !== null && selected === currentCard.expectedClass;

  const handleSelect = (choice: PharmTriageClass) => {
    if (!currentCard || selected !== null) return;
    setSelected(choice);
    if (choice === currentCard.expectedClass) {
      setCorrectCount((c) => c + 1);
    } else if (currentCard.expectedClass === 'contraindicated') {
      setMissedTrapsCount((m) => m + 1);
      if (onEnqueueReviewItems) {
        onEnqueueReviewItems([
          createReviewItemFromPharmCard(currentCard, new Date().toISOString()),
        ]);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Psychopharmacology and workup safety triage drill"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1c24]/55 p-4"
    >
      <div className="w-full max-w-2xl rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="h-5 w-5 text-[var(--accent)]" />
            <div>
              <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                Psychopharmacology & workup safety triage
              </h2>
              <p className="text-clinical-sm text-[var(--text-muted)] tabular-nums-clinical">
                {loading
                  ? 'Sampling 6 prescribing & workup safety decisions...'
                  : isFinished
                    ? `Score: ${correctCount} / ${deck.length}`
                    : `Order ${Math.min(index + 1, deck.length)} of ${deck.length} · Correct ${correctCount}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pharmacology triage drill"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {loading ? (
          <div className="p-10 text-center text-clinical-body text-[var(--text-muted)]">
            Loading 6 pharmacology and workup triage orders...
          </div>
        ) : deck.length === 0 ? (
          <div className="p-8 text-center text-clinical-body text-[var(--text-muted)]">
            Unable to generate pharmacology drill cards right now.
          </div>
        ) : isFinished ? (
          <div className="p-8 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--ok)]" />
            <div className="space-y-1">
              <div className="text-3xl font-bold tabular-nums-clinical text-[var(--accent)]">
                {correctCount} / {deck.length}
              </div>
              <h3 className="text-clinical-heading font-bold text-[var(--text-primary)]">
                Safety triage drill complete
              </h3>
              <p className="mx-auto max-w-md text-clinical-sm text-[var(--text-secondary)]">
                {missedTrapsCount > 0
                  ? `${missedTrapsCount} missed contraindicated safety trap(s) were automatically added to your SM-2 review queue.`
                  : 'Strong medication and disposition safety judgment across all sampled clinical scenarios.'}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSeedNonce((n) => n + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-clinical-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                <RotateCcw className="h-4 w-4" />
                New 6-order set
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[var(--accent)] px-5 py-2 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                Return to library
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-5 max-h-[82vh] overflow-y-auto clinical-scroll">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2 text-clinical-sm">
              <div className="font-semibold text-[var(--accent)]">
                {currentCard.patientSummary}
              </div>
              <div className="text-[var(--text-muted)] tabular-nums-clinical">
                {currentCard.vitalsSummary} · {currentCard.keyScreeningSummary}
              </div>
              <p className="text-clinical-body text-[var(--text-primary)]">
                {currentCard.chiefComplaint}
              </p>
              <p className="text-[var(--text-secondary)] font-medium">
                {currentCard.workingContext}
              </p>
            </div>

            <div className="rounded-lg border-l-4 border-[var(--exam)] bg-[var(--exam-soft)] p-4 space-y-1 text-clinical-sm">
              <div className="font-semibold text-[var(--exam)]">
                Proposed order ({currentCard.orderCategory}):
              </div>
              <div className="text-clinical-body font-bold text-[var(--text-primary)]">
                {currentCard.orderLabel}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-clinical-sm font-semibold text-[var(--text-primary)]">
                How should this order be triaged?
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {TRIAGE_OPTIONS.map((opt) => {
                  const chosen = selected === opt.value;
                  const isRightChoice =
                    selected !== null && opt.value === currentCard.expectedClass;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={selected !== null}
                      onClick={() => handleSelect(opt.value)}
                      className={`rounded-lg border p-3 text-left transition-[background-color,border-color] duration-150 ease-clinical ${
                        isRightChoice
                          ? 'border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--text-primary)]'
                          : chosen
                            ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--text-primary)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-65'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-clinical-sm font-bold">
                        {opt.value === 'contraindicated' && (
                          <AlertOctagon className="h-4 w-4 text-[var(--danger)] shrink-0" />
                        )}
                        {opt.label}
                      </div>
                      <p className="mt-1 text-clinical-sm text-[var(--text-muted)]">
                        {opt.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {selected !== null && (
              <div
                className={`rounded-lg border-l-2 p-4 space-y-2 text-clinical-sm ${
                  isCorrect
                    ? 'border-[var(--ok)] bg-[var(--ok-soft)]'
                    : currentCard.expectedClass === 'contraindicated'
                      ? 'border-[var(--danger)] bg-[var(--danger-soft)]'
                      : 'border-[var(--warn)] bg-[var(--warn-soft)]'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-[var(--text-primary)]">
                  {currentCard.expectedClass === 'contraindicated' && !isCorrect && (
                    <ShieldAlert className="h-4 w-4 text-[var(--danger)] shrink-0" />
                  )}
                  <span>
                    {isCorrect
                      ? `Correct triage (${CLASS_LABEL[currentCard.expectedClass]})`
                      : `Expected: ${CLASS_LABEL[currentCard.expectedClass]}`}
                  </span>
                </div>
                <p className="text-[var(--text-secondary)]">
                  {currentCard.rationale}
                </p>
                {!isCorrect && currentCard.expectedClass === 'contraindicated' && (
                  <p className="font-semibold text-[var(--danger)]">
                    Added to your SM-2 Spaced Repetition Safety Queue.
                  </p>
                )}

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIndex((i) => i + 1);
                      setSelected(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-clinical-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                  >
                    {index + 1 >= deck.length ? 'Finish drill' : 'Next order'}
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
