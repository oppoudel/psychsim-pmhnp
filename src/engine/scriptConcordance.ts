import { ClinicalCase, ClinicalClue, QuestionNode } from '../types/clinical';
import { deterministicShuffle } from './deterministicOrder';

export type ScriptConcordanceRating = -2 | -1 | 0 | 1 | 2;

export interface ScriptConcordanceItem {
  id: string;
  caseId: string;
  patientSummary: string;
  chiefComplaint: string;
  hypothesisDiagnosisName: string;
  hypothesisDsmCode: string;
  newFindingPrompt: string;
  newFindingDisclosure: string;
  clueLabel: string;
  expectedRating: ScriptConcordanceRating;
  acceptedRatings: ScriptConcordanceRating[];
  rationale: string;
}

export interface ScriptConcordanceScoreResult {
  points: 0 | 0.5 | 1;
  verdict: 'Exact' | 'Aligned' | 'Divergent';
}

interface CandidateDatum {
  question: QuestionNode;
  clue: ClinicalClue;
  diagnosisId: string;
  expectedRating: ScriptConcordanceRating;
  acceptedRatings: ScriptConcordanceRating[];
}

function extractCandidates(clinicalCase: ClinicalCase): CandidateDatum[] {
  const results: CandidateDatum[] = [];
  const dxIds = new Set(clinicalCase.possibleDiagnoses.map((d) => d.id));

  for (const q of clinicalCase.questions) {
    if (q.rubricWeight === 'counterproductive' || q.rubricWeight === 'low-yield') {
      continue;
    }
    for (const clue of q.revealedClues) {
      for (const supId of clue.supportsDiagnoses) {
        if (!dxIds.has(supId)) continue;
        const strong = Boolean(q.isPivotQuestion || clue.isRedFlag);
        results.push({
          question: q,
          clue,
          diagnosisId: supId,
          expectedRating: strong ? 2 : 1,
          acceptedRatings: strong ? [2, 1] : [1, 2],
        });
      }
      for (const roId of clue.rulesOutDiagnoses) {
        if (!dxIds.has(roId)) continue;
        const strong = Boolean(q.isPivotQuestion || clue.isRedFlag);
        results.push({
          question: q,
          clue,
          diagnosisId: roId,
          expectedRating: strong ? -2 : -1,
          acceptedRatings: strong ? [-2, -1] : [-1, -2],
        });
      }
    }
  }
  return results;
}

/**
 * Builds a deterministic Script Concordance (SCT) ambiguity micro-drill deck
 * from existing case ClinicalClue evidence links without requiring new case data.
 */
export function buildScriptConcordanceDeck(
  cases: readonly ClinicalCase[],
  seed: string,
  count = 5,
): ScriptConcordanceItem[] {
  if (cases.length === 0 || count <= 0) return [];

  const shuffledCases = deterministicShuffle(cases, `${seed}:sct-cases`);
  const deck: ScriptConcordanceItem[] = [];

  for (let i = 0; i < shuffledCases.length && deck.length < count; i += 1) {
    const c = shuffledCases[i];
    const candidates = extractCandidates(c);
    if (candidates.length === 0) continue;

    // Alternate selecting strong supporting (+2/+1) and ruling-out (-2/-1) findings
    const preferRuleOut = deck.length % 2 === 1;
    const preferredPool = candidates.filter((cand) =>
      preferRuleOut ? cand.expectedRating < 0 : cand.expectedRating > 0,
    );
    const pool = preferredPool.length > 0 ? preferredPool : candidates;
    const picked = deterministicShuffle(
      pool,
      `${seed}:sct-item:${c.id}:${deck.length}`,
    )[0];
    if (!picked) continue;

    const dx = c.possibleDiagnoses.find((d) => d.id === picked.diagnosisId);
    if (!dx) continue;

    deck.push({
      id: `sct-${c.id}-${picked.clue.id}-${dx.id}`,
      caseId: c.id,
      patientSummary: `${c.patientProfile.age}yo · ${c.patientProfile.setting}`,
      chiefComplaint: c.chiefComplaint,
      hypothesisDiagnosisName: dx.name,
      hypothesisDsmCode: dx.dsmCode,
      newFindingPrompt: picked.question.promptText,
      newFindingDisclosure: picked.question.responses.open,
      clueLabel: picked.clue.label,
      expectedRating: picked.expectedRating,
      acceptedRatings: picked.acceptedRatings,
      rationale: picked.question.clinicalRationale,
    });
  }

  return deck;
}

export function scoreScriptConcordanceChoice(
  item: ScriptConcordanceItem,
  rating: ScriptConcordanceRating,
): ScriptConcordanceScoreResult {
  if (rating === item.expectedRating) {
    return { points: 1, verdict: 'Exact' };
  }
  if (item.acceptedRatings.includes(rating)) {
    return { points: 0.5, verdict: 'Aligned' };
  }
  return { points: 0, verdict: 'Divergent' };
}
