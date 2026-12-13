import {
  ClinicalCase,
  ReviewQueueItem,
  WorkupCategory,
} from '../types/clinical';
import { deterministicShuffle } from './deterministicOrder';

export type PharmTriageClass = 'indicated' | 'unindicated' | 'contraindicated';

export interface PharmTriageCard {
  id: string;
  caseId: string;
  caseTitle: string;
  patientSummary: string;
  vitalsSummary: string;
  chiefComplaint: string;
  workingContext: string;
  keyScreeningSummary: string;
  orderId: string;
  orderLabel: string;
  orderCategory: WorkupCategory;
  expectedClass: PharmTriageClass;
  rationale: string;
}

export function classifyWorkupOption(
  isRecommended: boolean,
  isContraindicated?: boolean,
): PharmTriageClass {
  if (isContraindicated) return 'contraindicated';
  if (isRecommended) return 'indicated';
  return 'unindicated';
}

/**
 * Builds a deterministic 6-card Psychopharmacology & Workup Safety Triage deck
 * from the 387+ WorkupOptions across loaded clinical cases, balancing safety hazards,
 * first-line indicated steps, and low-yield distractors.
 */
export function buildPharmacologyDrillDeck(
  cases: readonly ClinicalCase[],
  count = 6,
  seedKey = 'pharm-drill-1',
): PharmTriageCard[] {
  const pool: PharmTriageCard[] = [];

  for (const c of cases) {
    const primaryDx = c.possibleDiagnoses.find(
      (d) => d.id === c.hiddenDiagnosis.primaryDiagnosisId,
    );
    const leadScr = c.screeningTools?.[0];
    const patientSummary = `${c.patientProfile.name}, ${c.patientProfile.age}yo (${c.patientProfile.pronouns}) · ${c.patientProfile.setting}`;
    const vitalsSummary = `BP ${c.patientProfile.vitals.bp} · HR ${c.patientProfile.vitals.hr} · Temp ${c.patientProfile.vitals.temp}`;
    const keyScreeningSummary = leadScr
      ? `${leadScr.abbreviation}: ${leadScr.score} (${leadScr.severity})`
      : `Risk stratification context: ${c.hiddenDiagnosis.riskLevel}`;
    const workingContext = primaryDx
      ? `Evaluation focus: ${primaryDx.name}`
      : c.clinicalDomainTag;

    for (const w of c.workupOptions) {
      pool.push({
        id: `${c.id}:pharm:${w.id}`,
        caseId: c.id,
        caseTitle: c.title,
        patientSummary,
        vitalsSummary,
        chiefComplaint: c.chiefComplaint,
        workingContext,
        keyScreeningSummary,
        orderId: w.id,
        orderLabel: w.label,
        orderCategory: w.category,
        expectedClass: classifyWorkupOption(w.isRecommended, w.isContraindicated),
        rationale: w.rationale,
      });
    }
  }

  const contra = deterministicShuffle(
    pool.filter((p) => p.expectedClass === 'contraindicated'),
    `${seedKey}:contra`,
  );
  const indicated = deterministicShuffle(
    pool.filter((p) => p.expectedClass === 'indicated'),
    `${seedKey}:ind`,
  );
  const unindicated = deterministicShuffle(
    pool.filter((p) => p.expectedClass === 'unindicated'),
    `${seedKey}:unind`,
  );

  // Pick one per case where possible so 6 vignettes feel distinct
  const picked: PharmTriageCard[] = [];
  const usedCases = new Set<string>();
  const tryAdd = (list: PharmTriageCard[], targetCount: number) => {
    for (const item of list) {
      if (picked.length >= count || targetCount <= 0) break;
      if (usedCases.has(item.caseId)) continue;
      picked.push(item);
      usedCases.add(item.caseId);
      targetCount -= 1;
    }
  };

  tryAdd(contra, 2);
  tryAdd(indicated, 2);
  tryAdd(unindicated, 2);

  if (picked.length < count) {
    const rest = deterministicShuffle(pool, `${seedKey}:rest`);
    for (const item of rest) {
      if (picked.length >= count) break;
      if (!picked.some((p) => p.id === item.id)) {
        picked.push(item);
      }
    }
  }

  return deterministicShuffle(picked, `${seedKey}:order`);
}

export function createReviewItemFromPharmCard(
  card: PharmTriageCard,
  nowIso: string,
): ReviewQueueItem {
  return {
    id: `${card.caseId}:contraindicated-trap:${card.orderId}`,
    caseId: card.caseId,
    caseTitle: card.caseTitle,
    patientSummary: card.patientSummary,
    chiefComplaint: card.chiefComplaint,
    kind: 'contraindicated-trap',
    promptHeading: 'Why is this order contraindicated or unsafe in this scenario?',
    promptCue: `${card.workingContext} · Proposed order: ${card.orderLabel}`,
    answerTitle: `Contraindicated hazard: ${card.orderLabel}`,
    answerDetail: card.rationale,
    categoryTag: 'Pharmacotherapy Safety',
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    dueAt: nowIso,
  };
}
