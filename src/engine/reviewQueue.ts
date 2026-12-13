import {
  ClinicalCase,
  DebriefReport,
  ReviewQueueItem,
  ReviewRating,
} from '../types/clinical';

const MS_PER_DAY = 86400000;

const RATING_QUALITY: Record<ReviewRating, number> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5,
};

/**
 * Extracts high-yield spaced-repetition review cards from a completed debrief:
 * missed critical questions, wrong primary diagnosis pivots, and selected
 * contraindicated workup traps.
 */
export function extractReviewItemsFromDebrief(
  clinicalCase: ClinicalCase,
  debrief: DebriefReport,
  nowIso: string,
): ReviewQueueItem[] {
  const items: ReviewQueueItem[] = [];
  const patientSummary = `${clinicalCase.patientProfile.age}yo · ${clinicalCase.patientProfile.setting}`;

  // 1. Contraindicated workup / pharmacotherapy traps selected
  for (const wuId of debrief.formulationReview.contraindicatedWorkupIds) {
    const wu = clinicalCase.workupOptions.find((w) => w.id === wuId);
    if (!wu) continue;
    items.push({
      id: `${clinicalCase.id}:contraindicated-trap:${wuId}`,
      caseId: clinicalCase.id,
      caseTitle: clinicalCase.title,
      patientSummary,
      chiefComplaint: clinicalCase.chiefComplaint,
      kind: 'contraindicated-trap',
      promptHeading: 'Why is this order contraindicated or dangerous here?',
      promptCue: `Order selected: ${wu.label}`,
      answerTitle: `Avoid: ${wu.label}`,
      answerDetail: wu.rationale,
      categoryTag: 'Pharmacotherapy Safety',
      easeFactor: 2.5,
      intervalDays: 0,
      repetitions: 0,
      dueAt: nowIso,
    });
  }

  // 2. Wrong primary diagnosis pivot
  if (!debrief.formulationReview.primaryDiagnosisCorrect) {
    items.push({
      id: `${clinicalCase.id}:diagnostic-pivot:primary`,
      caseId: clinicalCase.id,
      caseTitle: clinicalCase.title,
      patientSummary,
      chiefComplaint: clinicalCase.chiefComplaint,
      kind: 'diagnostic-pivot',
      promptHeading: 'What is the primary DSM-5-TR diagnosis and key pivot?',
      promptCue: `You selected ${debrief.formulationReview.selectedPrimaryDiagnosisName}. Re-evaluate the presentation and pivot history.`,
      answerTitle: debrief.formulationReview.expectedPrimaryDiagnosisName,
      answerDetail: clinicalCase.hiddenDiagnosis.teachingSummary,
      categoryTag: 'Diagnostic Pivot',
      easeFactor: 2.5,
      intervalDays: 0,
      repetitions: 0,
      dueAt: nowIso,
    });
  }

  // 3. Up to 4 missed critical questions (prioritizing Safety & Risk and pivots)
  const missedCritical = debrief.missedCriticalAndHighQuestions
    .filter((q) => q.rubricWeight === 'critical')
    .sort((a, b) => {
      const aSafety = a.category === 'Safety & Risk' ? 0 : 1;
      const bSafety = b.category === 'Safety & Risk' ? 0 : 1;
      if (aSafety !== bSafety) return aSafety - bSafety;
      const aPivot = a.isPivotQuestion ? 0 : 1;
      const bPivot = b.isPivotQuestion ? 0 : 1;
      return aPivot - bPivot;
    })
    .slice(0, 4);

  for (const q of missedCritical) {
    items.push({
      id: `${clinicalCase.id}:missed-question:${q.id}`,
      caseId: clinicalCase.id,
      caseTitle: clinicalCase.title,
      patientSummary,
      chiefComplaint: clinicalCase.chiefComplaint,
      kind: 'missed-question',
      promptHeading: 'What must-not-miss follow-up question should you ask?',
      promptCue: `Domain: ${q.category}. Recall the clinical inquiry needed to uncover critical safety or differential evidence.`,
      answerTitle: `"${q.promptText}"`,
      answerDetail: `${q.clinicalRationale} Patient open disclosure: "${q.responses.open}"`,
      categoryTag: q.category,
      easeFactor: 2.5,
      intervalDays: 0,
      repetitions: 0,
      dueAt: nowIso,
    });
  }

  return items;
}

/**
 * Merges incoming debrief review cards into the persisted queue. Existing
 * cards missed again are reset to due immediately while preserving easeFactor.
 */
export function mergeReviewQueue(
  existing: readonly ReviewQueueItem[],
  incoming: readonly ReviewQueueItem[],
  nowIso: string,
): ReviewQueueItem[] {
  const byId = new Map<string, ReviewQueueItem>();
  for (const item of existing) {
    byId.set(item.id, item);
  }

  for (const next of incoming) {
    const prev = byId.get(next.id);
    if (prev) {
      byId.set(next.id, {
        ...next,
        easeFactor: prev.easeFactor,
        intervalDays: 0,
        repetitions: 0,
        dueAt: nowIso,
        lastReviewedAt: prev.lastReviewedAt,
      });
    } else {
      byId.set(next.id, next);
    }
  }

  return Array.from(byId.values());
}

/**
 * Pure SM-2 interval computation used both for scheduling and button previews.
 */
export function computeNextIntervalDays(
  item: ReviewQueueItem,
  rating: ReviewRating,
): { intervalDays: number; easeFactor: number; repetitions: number } {
  if (rating === 'again') {
    return {
      intervalDays: 0,
      repetitions: 0,
      easeFactor: Math.max(1.3, Number((item.easeFactor - 0.2).toFixed(2))),
    };
  }

  const q = RATING_QUALITY[rating];
  const nextEase = Math.max(
    1.3,
    Number(
      (item.easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2),
    ),
  );
  const nextReps = item.repetitions + 1;

  let intervalDays: number;
  if (nextReps === 1) {
    intervalDays = rating === 'easy' ? 4 : 1;
  } else if (nextReps === 2) {
    intervalDays = rating === 'hard' ? 3 : rating === 'easy' ? 8 : 6;
  } else {
    const mult = rating === 'hard' ? 0.8 : rating === 'easy' ? 1.3 : 1;
    intervalDays = Math.max(
      1,
      Math.round(item.intervalDays * nextEase * mult),
    );
  }

  return {
    intervalDays,
    easeFactor: nextEase,
    repetitions: nextReps,
  };
}

export function scheduleReviewItem(
  item: ReviewQueueItem,
  rating: ReviewRating,
  nowIso: string,
): ReviewQueueItem {
  const { intervalDays, easeFactor, repetitions } = computeNextIntervalDays(
    item,
    rating,
  );
  const baseMs = Date.parse(nowIso) || Date.now();
  const dueAt = new Date(baseMs + intervalDays * MS_PER_DAY).toISOString();

  return {
    ...item,
    easeFactor,
    intervalDays,
    repetitions,
    dueAt,
    lastReviewedAt: nowIso,
  };
}

export function getDueReviewItems(
  queue: readonly ReviewQueueItem[],
  nowIso: string,
): ReviewQueueItem[] {
  const priorityScore = (item: ReviewQueueItem): number => {
    if (item.kind === 'contraindicated-trap') return 0;
    if (item.categoryTag === 'Safety & Risk') return 1;
    if (item.kind === 'diagnostic-pivot') return 2;
    return 3;
  };

  return queue
    .filter((item) => item.dueAt <= nowIso)
    .slice()
    .sort(
      (a, b) =>
        priorityScore(a) - priorityScore(b) || a.dueAt.localeCompare(b.dueAt),
    );
}
