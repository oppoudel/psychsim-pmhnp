import { QuestionNode } from '../types/clinical';
import {
  getSynonymGroupIds,
  normalizeRawWords,
  STOP_WORDS,
  tokenizeClinicalText,
} from './clinicalLexicon';

export interface QuestionMatch {
  question: QuestionNode;
  score: number;
  matchedTerms: string[];
}

export interface RecallMatchResult {
  matches: QuestionMatch[];
  lockedTopicDetected: boolean;
}

interface QuestionFeatureSet {
  question: QuestionNode;
  lowerPrompt: string;
  rawWords: string[];
  stems: string[];
  stemSet: Set<string>;
  synonymGroups: Set<number>;
}

function buildFeatureSet(question: QuestionNode): QuestionFeatureSet {
  // Uses ONLY promptText so hidden clues or pivot titles are never leaked.
  const lowerPrompt = question.promptText.toLowerCase();
  const rawWords = normalizeRawWords(question.promptText);
  const stems = tokenizeClinicalText(question.promptText);
  const stemSet = new Set(stems);
  const synonymGroups = new Set<number>();
  for (const s of stems) {
    for (const gid of getSynonymGroupIds(s)) {
      synonymGroups.add(gid);
    }
  }
  return {
    question,
    lowerPrompt,
    rawWords,
    stems,
    stemSet,
    synonymGroups,
  };
}

function scoreFeatureSet(
  features: QuestionFeatureSet,
  queryRawTokens: string[],
  queryStems: string[],
  normalizedQuery: string,
  idfByStem: Map<string, number>,
): { score: number; matchedTerms: string[] } {
  let totalWeight = 0;
  let earnedWeight = 0;
  const matchedTerms: string[] = [];

  for (let i = 0; i < queryStems.length; i += 1) {
    const qStem = queryStems[i];
    const qRaw = queryRawTokens[i] ?? qStem;
    const idf = idfByStem.get(qStem) ?? 1.0;
    totalWeight += idf;

    if (features.stemSet.has(qStem)) {
      earnedWeight += idf * 1.0;
      matchedTerms.push(qRaw);
      continue;
    }

    if (
      qRaw.length >= 3 &&
      features.rawWords.some(
        (w) => w.startsWith(qRaw) || (w.length >= 4 && qRaw.startsWith(w)),
      )
    ) {
      earnedWeight += idf * 0.7;
      matchedTerms.push(qRaw);
      continue;
    }

    const qGroups = getSynonymGroupIds(qStem);
    if (qGroups.some((gid) => features.synonymGroups.has(gid))) {
      earnedWeight += idf * 0.65;
      matchedTerms.push(qRaw);
    }
  }

  if (totalWeight <= 0) {
    return { score: 0, matchedTerms: [] };
  }

  let normalizedScore = earnedWeight / totalWeight;
  if (
    normalizedQuery.length >= 4 &&
    features.lowerPrompt.includes(normalizedQuery)
  ) {
    normalizedScore += 0.25;
  }

  return {
    score: Number(normalizedScore.toFixed(3)),
    matchedTerms: Array.from(new Set(matchedTerms)),
  };
}

/**
 * Deterministically matches a student's free-text clinical query against
 * currently unlocked QuestionNodes, surfacing the top matches without ever
 * leaking locked questions or hidden clinical clues.
 */
export function matchRecallQuestions(
  query: string,
  available: readonly QuestionNode[],
  locked: readonly QuestionNode[] = [],
  limit = 3,
): RecallMatchResult {
  const normalizedQuery = query.trim().toLowerCase();
  if (normalizedQuery.length < 2) {
    return { matches: [], lockedTopicDetected: false };
  }

  const rawWords = normalizeRawWords(normalizedQuery);
  const filteredRaw = rawWords.filter((w) => !STOP_WORDS.has(w));
  const chosenRaw = filteredRaw.length > 0 ? filteredRaw : rawWords;
  const queryStems: string[] = [];
  const queryRawTokens: string[] = [];
  const seenStems = new Set<string>();
  for (const w of chosenRaw) {
    const s = tokenizeClinicalText(w)[0];
    if (s && !seenStems.has(s)) {
      seenStems.add(s);
      queryStems.push(s);
      queryRawTokens.push(w);
    }
  }

  if (queryStems.length === 0) {
    return { matches: [], lockedTopicDetected: false };
  }

  const availableFeatures = available.map(buildFeatureSet);
  const lockedFeatures = locked.map(buildFeatureSet);
  const allFeatures = [...availableFeatures, ...lockedFeatures];
  const totalDocs = allFeatures.length || 1;

  const idfByStem = new Map<string, number>();
  for (const qStem of queryStems) {
    let df = 0;
    for (const f of allFeatures) {
      if (f.stemSet.has(qStem)) df += 1;
    }
    idfByStem.set(qStem, 1 + Math.log((totalDocs + 1) / (df + 1)));
  }

  const scoredAvailable: QuestionMatch[] = [];
  for (const feat of availableFeatures) {
    const { score, matchedTerms } = scoreFeatureSet(
      feat,
      queryRawTokens,
      queryStems,
      normalizedQuery,
      idfByStem,
    );
    if (score >= 0.25) {
      scoredAvailable.push({
        question: feat.question,
        score,
        matchedTerms,
      });
    }
  }

  scoredAvailable.sort(
    (a, b) =>
      b.score - a.score || a.question.id.localeCompare(b.question.id),
  );
  const matches = scoredAvailable.slice(0, limit);

  let bestLockedScore = 0;
  for (const feat of lockedFeatures) {
    const { score } = scoreFeatureSet(
      feat,
      queryRawTokens,
      queryStems,
      normalizedQuery,
      idfByStem,
    );
    if (score > bestLockedScore) {
      bestLockedScore = score;
    }
  }

  const lockedTopicDetected =
    (matches.length === 0 || matches[0].score < 0.4) && bestLockedScore >= 0.5;

  return { matches, lockedTopicDetected };
}
