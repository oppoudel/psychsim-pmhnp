import {
  CaseCompletionRecord,
  CaseSummary,
  CompetencyId,
  Difficulty,
  OsceCircuitState,
} from '../types/clinical';
import { deterministicShuffle } from './deterministicOrder';

const COMPETENCY_META: Array<{ id: CompetencyId; label: string }> = [
  { id: 'technique', label: 'Interview Technique & Rapport' },
  { id: 'symptoms', label: 'Symptom Exploration' },
  { id: 'differential', label: 'Differential & Rule-Out Rigor' },
  { id: 'safety', label: 'Safety & Risk Assessment' },
  { id: 'accuracy', label: 'Diagnostic Accuracy & Workup' },
];

/**
 * Selects a balanced 3-station or 5-station OSCE circuit across difficulties
 * and distinct care settings, preferring uncompleted cases.
 */
export function buildBalancedCircuitCaseIds(
  summaries: readonly CaseSummary[],
  completedCases: Record<string, CaseCompletionRecord>,
  stationCount: 3 | 5,
  salt: string,
): string[] {
  if (summaries.length === 0) return [];
  const targetDifficulties: Difficulty[] =
    stationCount === 3
      ? ['Foundational', 'Intermediate', 'Complex']
      : ['Foundational', 'Intermediate', 'Intermediate', 'Complex', 'Complex'];

  const pickedIds: string[] = [];
  const usedSettings = new Set<string>();

  for (let idx = 0; idx < targetDifficulties.length; idx += 1) {
    const diff = targetDifficulties[idx];
    const remaining = summaries.filter((c) => !pickedIds.includes(c.id));
    if (remaining.length === 0) break;

    const uncompletedMatchingDiff = remaining.filter(
      (c) => !completedCases[c.id] && c.difficulty === diff,
    );
    const matchingDiff = remaining.filter((c) => c.difficulty === diff);
    const uncompletedAny = remaining.filter((c) => !completedCases[c.id]);

    let pool =
      uncompletedMatchingDiff.length > 0
        ? uncompletedMatchingDiff
        : matchingDiff.length > 0
          ? matchingDiff
          : uncompletedAny.length > 0
            ? uncompletedAny
            : remaining;

    const distinctSettingPool = pool.filter((c) => !usedSettings.has(c.setting));
    if (distinctSettingPool.length > 0) {
      pool = distinctSettingPool;
    }

    const chosen = deterministicShuffle(
      pool,
      `${salt}:station-${idx}:${diff}`,
    )[0];
    if (chosen) {
      pickedIds.push(chosen.id);
      usedSettings.add(chosen.setting);
    }
  }

  return pickedIds;
}

export interface CircuitAggregateSummary {
  stationCount: number;
  passedAllStations: boolean;
  averageScore: number;
  safetyClearedCount: number;
  pharmClearedCount: number;
  competencyAverages: Array<{ id: CompetencyId; label: string; avg: number }>;
}

export function aggregateCircuitSummary(
  circuit: OsceCircuitState,
): CircuitAggregateSummary {
  const stations = circuit.completedStations;
  const stationCount = stations.length;
  if (stationCount === 0) {
    return {
      stationCount: 0,
      passedAllStations: false,
      averageScore: 0,
      safetyClearedCount: 0,
      pharmClearedCount: 0,
      competencyAverages: COMPETENCY_META.map((c) => ({ ...c, avg: 0 })),
    };
  }

  const totalScoreSum = stations.reduce(
    (sum, s) => sum + s.debrief.totalScore,
    0,
  );
  const averageScore = Math.round(totalScoreSum / stationCount);
  const passedAllStations = stations.every((s) => s.debrief.passedOsce);
  const safetyClearedCount = stations.filter(
    (s) => !s.debrief.criticalSafetyOmission,
  ).length;
  const pharmClearedCount = stations.filter(
    (s) => !s.debrief.criticalContraindicationSelected,
  ).length;

  const competencyAverages = COMPETENCY_META.map(({ id, label }) => {
    const sum = stations.reduce((acc, st) => {
      const comp = st.debrief.competencies.find((c) => c.id === id);
      return acc + (comp?.rawScore ?? 0);
    }, 0);
    return {
      id,
      label,
      avg: Math.round(sum / stationCount),
    };
  });

  return {
    stationCount,
    passedAllStations,
    averageScore,
    safetyClearedCount,
    pharmClearedCount,
    competencyAverages,
  };
}
