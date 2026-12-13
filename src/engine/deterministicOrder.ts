import {
  CaseCompletionRecord,
  CaseSummary,
  Difficulty,
} from '../types/clinical';

/**
 * Computes an unsigned 32-bit FNV-1a hash for deterministic seeding.
 */
export function hashStringToUint32(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Generates an opaque 8-character hex slug from a caseId so URLs never expose
 * the diagnosis name or built-in case number.
 */
export function getBlindCaseSlug(caseId: string): string {
  return hashStringToUint32(`psychsim-slug:${caseId}`)
    .toString(16)
    .padStart(8, '0');
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Returns a new array shuffled deterministically via Fisher-Yates using the
 * supplied seed key. Does not mutate the input array.
 */
export function deterministicShuffle<T>(
  items: readonly T[],
  seedKey: string,
): T[] {
  const result = items.slice();
  if (result.length <= 1) return result;

  const nextRandom = createMulberry32(hashStringToUint32(seedKey));
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRandom() * (i + 1));
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}

export interface MysteryCaseOptions {
  difficultyFilter: 'All' | Difficulty;
  excludeCaseId?: string;
  salt: string;
}

/**
 * Selects a blinded mystery encounter deterministically, preferring uncompleted
 * cases matching the active difficulty filter.
 */
export function pickMysteryCase(
  cases: readonly CaseSummary[],
  completedCases: Record<string, CaseCompletionRecord>,
  options: MysteryCaseOptions,
): CaseSummary | null {
  if (cases.length === 0) return null;

  const matchesDifficulty = (c: CaseSummary) =>
    options.difficultyFilter === 'All' ||
    c.difficulty === options.difficultyFilter;

  const isUncompleted = (c: CaseSummary) => !completedCases[c.id];

  const candidatePools: CaseSummary[][] = [
    cases.filter((c) => isUncompleted(c) && matchesDifficulty(c)),
    cases.filter((c) => isUncompleted(c)),
    cases.filter((c) => matchesDifficulty(c)),
    cases.slice(),
  ];

  let pool = candidatePools.find((p) => p.length > 0) ?? cases.slice();
  if (options.excludeCaseId && pool.length > 1) {
    const filtered = pool.filter((c) => c.id !== options.excludeCaseId);
    if (filtered.length > 0) {
      pool = filtered;
    }
  }

  const index = hashStringToUint32(options.salt) % pool.length;
  return pool[index] ?? null;
}
