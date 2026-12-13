import {
  AttemptHistoryRecord,
  CaseCompletionRecord,
  CaseSummary,
  ClinicalCase,
  CognitiveBiasId,
  ReviewQueueItem,
} from '../types/clinical';

export interface DomainMasteryRow {
  domain: string;
  completedCount: number;
  avgBestScore: number;
  oscePassCount: number;
}

export interface AnccPortfolioSummary {
  totalCasesAvailable: number;
  completedCasesCount: number;
  uncompletedMaskedCount: number;
  overallAvgBestScore: number | null;
  totalAttempts: number;
  oscePassRate: number | null;
  safetyPassRate: number | null;
  pharmPassRate: number | null;
  completedDomainBreakdown: DomainMasteryRow[];
  biasFrequency: Array<{ biasId: CognitiveBiasId; label: string; count: number }>;
  recentTrend: Array<{
    completedAt: string;
    caseNumber?: number;
    score: number;
    passedOsce: boolean;
  }>;
}

const BIAS_LABELS: Record<CognitiveBiasId, string> = {
  'anchoring-confirmation': 'Anchoring & confirmation bias',
  'premature-closure': 'Premature diagnostic closure',
  'diagnostic-overshadowing': 'Diagnostic overshadowing',
  'shotgun-workup': 'Undifferentiated ("shotgun") ordering',
};

function normalizeBroadDomain(tag: string): string {
  const t = tag.toLowerCase();
  if (t.includes('bipolar') || t.includes('mood') || t.includes('depress') || t.includes('grief') || t.includes('pmdd')) {
    return 'Mood & Bipolar Spectrum';
  }
  if (t.includes('anxiety') || t.includes('panic') || t.includes('trauma') || t.includes('ptsd') || t.includes('ocd') || t.includes('obsessive') || t.includes('hoarding') || t.includes('bdd') || t.includes('phobia')) {
    return 'Anxiety, OCD & Trauma';
  }
  if (t.includes('psychot') || t.includes('schizo') || t.includes('catatonia')) {
    return 'Psychotic Spectrum';
  }
  if (t.includes('alcohol') || t.includes('opioid') || t.includes('substance') || t.includes('benzo') || t.includes('stimulant') || t.includes('cannabis') || t.includes('tobacco') || t.includes('gambling') || t.includes('withdrawal')) {
    return 'Substance & Addictive Disorders';
  }
  if (t.includes('neurocognitive') || t.includes('delirium') || t.includes('dementia') || t.includes('alzheimer') || t.includes('lewy')) {
    return 'Neurocognitive & Delirium';
  }
  if (t.includes('pediatric') || t.includes('adolescent') || t.includes('adhd') || t.includes('autism') || t.includes('peripartum') || t.includes('postpartum')) {
    return 'Pediatric, Developmental & Peripartum';
  }
  if (t.includes('mimic') || t.includes('thyroid') || t.includes('toxicity') || t.includes('emergency') || t.includes('serotonin') || t.includes('nms') || t.includes('clozapine') || t.includes('b12') || t.includes('osa') || t.includes('somatic') || t.includes('eating') || t.includes('anorexia') || t.includes('bulimia')) {
    return 'Medical Mimics, Somatic, Eating & Emergencies';
  }
  return 'Other Clinical Domains';
}

/**
 * Computes a spoiler-safe ANCC curriculum portfolio grouping ONLY completed
 * cases by domain while keeping uncompleted cases masked.
 */
export function buildAnccPortfolio(
  summaries: readonly CaseSummary[],
  completedCases: Record<string, CaseCompletionRecord>,
  attemptHistory: readonly AttemptHistoryRecord[],
): AnccPortfolioSummary {
  const byId = new Map(summaries.map((s) => [s.id, s]));
  const completedRecords = Object.values(completedCases).filter((r) =>
    byId.has(r.caseId),
  );
  const uncompletedMaskedCount = Math.max(
    0,
    summaries.length - completedRecords.length,
  );

  const domainGroups = new Map<
    string,
    { scores: number[]; passedCount: number }
  >();
  for (const rec of completedRecords) {
    const summary = byId.get(rec.caseId);
    if (!summary) continue;
    const broad = normalizeBroadDomain(summary.clinicalDomainTag);
    const group = domainGroups.get(broad) ?? { scores: [], passedCount: 0 };
    group.scores.push(rec.bestScore);
    if (rec.passedOsce ?? (rec.passedSafety && rec.bestScore >= 80)) {
      group.passedCount += 1;
    }
    domainGroups.set(broad, group);
  }

  const completedDomainBreakdown: DomainMasteryRow[] = Array.from(
    domainGroups.entries(),
  )
    .map(([domain, data]) => ({
      domain,
      completedCount: data.scores.length,
      avgBestScore: Math.round(
        data.scores.reduce((a, b) => a + b, 0) / data.scores.length,
      ),
      oscePassCount: data.passedCount,
    }))
    .sort((a, b) => b.completedCount - a.completedCount);

  const overallAvgBestScore =
    completedRecords.length > 0
      ? Math.round(
          completedRecords.reduce((sum, r) => sum + r.bestScore, 0) /
            completedRecords.length,
        )
      : null;

  const totalAttempts = attemptHistory.length;
  const oscePassRate =
    totalAttempts > 0
      ? Math.round(
          (attemptHistory.filter((a) => a.passedOsce).length / totalAttempts) *
            100,
        )
      : null;
  const safetyPassRate =
    totalAttempts > 0
      ? Math.round(
          (attemptHistory.filter((a) => !a.criticalSafetyOmission).length /
            totalAttempts) *
            100,
        )
      : null;
  const pharmPassRate =
    totalAttempts > 0
      ? Math.round(
          (attemptHistory.filter((a) => !a.criticalContraindicationSelected)
            .length /
            totalAttempts) *
            100,
        )
      : null;

  const biasCounts = new Map<CognitiveBiasId, number>();
  for (const att of attemptHistory) {
    for (const biasId of att.detectedBiasIds ?? []) {
      biasCounts.set(biasId, (biasCounts.get(biasId) ?? 0) + 1);
    }
  }
  const biasFrequency = (Object.keys(BIAS_LABELS) as CognitiveBiasId[])
    .map((biasId) => ({
      biasId,
      label: BIAS_LABELS[biasId],
      count: biasCounts.get(biasId) ?? 0,
    }))
    .filter((b) => b.count > 0)
    .sort((a, b) => b.count - a.count);

  const recentTrend = attemptHistory.slice(-10).map((att) => ({
    completedAt: att.completedAt,
    caseNumber: byId.get(att.caseId)?.caseNumber,
    score: att.totalScore,
    passedOsce: att.passedOsce,
  }));

  return {
    totalCasesAvailable: summaries.length,
    completedCasesCount: completedRecords.length,
    uncompletedMaskedCount,
    overallAvgBestScore,
    totalAttempts,
    oscePassRate,
    safetyPassRate,
    pharmPassRate,
    completedDomainBreakdown,
    biasFrequency,
    recentTrend,
  };
}

export interface ProgressBackupPayload {
  schemaVersion: 2;
  exportedAt: string;
  completedCases: Record<string, CaseCompletionRecord>;
  attemptHistory: AttemptHistoryRecord[];
  reviewQueue: ReviewQueueItem[];
  customCases: ClinicalCase[];
}

export function serializeProgressBackup(data: {
  completedCases: Record<string, CaseCompletionRecord>;
  attemptHistory: AttemptHistoryRecord[];
  reviewQueue: ReviewQueueItem[];
  customCases: ClinicalCase[];
}): string {
  const payload: ProgressBackupPayload = {
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    completedCases: data.completedCases,
    attemptHistory: data.attemptHistory,
    reviewQueue: data.reviewQueue,
    customCases: data.customCases,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseProgressBackup(
  rawJson: string,
): { ok: true; data: ProgressBackupPayload } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<ProgressBackupPayload>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Backup file must contain a JSON object.' };
    }
    if (
      !parsed.completedCases ||
      typeof parsed.completedCases !== 'object' ||
      Array.isArray(parsed.completedCases)
    ) {
      return {
        ok: false,
        error: 'Missing or invalid "completedCases" map in backup.',
      };
    }
    if (!Array.isArray(parsed.attemptHistory)) {
      return {
        ok: false,
        error: 'Missing or invalid "attemptHistory" array in backup.',
      };
    }
    if (!Array.isArray(parsed.reviewQueue)) {
      return {
        ok: false,
        error: 'Missing or invalid "reviewQueue" array in backup.',
      };
    }
    if (!Array.isArray(parsed.customCases)) {
      return {
        ok: false,
        error: 'Missing or invalid "customCases" array in backup.',
      };
    }

    return {
      ok: true,
      data: {
        schemaVersion: 2,
        exportedAt:
          typeof parsed.exportedAt === 'string'
            ? parsed.exportedAt
            : new Date().toISOString(),
        completedCases: parsed.completedCases,
        attemptHistory: parsed.attemptHistory,
        reviewQueue: parsed.reviewQueue,
        customCases: parsed.customCases,
      },
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid JSON syntax.',
    };
  }
}
