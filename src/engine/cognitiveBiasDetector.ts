import {
  ClinicalCase,
  ClinicalClue,
  CognitiveBiasId,
  DebriefReport,
  FormulationSubmission,
  InterviewSessionState,
} from '../types/clinical';

export interface DetectedCognitiveBias {
  id: CognitiveBiasId;
  title: string;
  explanation: string;
  debiasingStrategy: string;
  evidenceLabels: string[];
}

export interface DifferentialEvidenceRow {
  diagnosisId: string;
  diagnosisName: string;
  dsmCode: string;
  isExpectedPrimary: boolean;
  isStudentSelected: boolean;
  supportingUncovered: string[];
  supportingMissed: string[];
  contradictingUncovered: string[];
  contradictingMissed: string[];
}

/**
 * Aggregates all ClinicalClue diagnostic links across a case into a
 * per-diagnosis matrix showing which supporting and contradicting clues the
 * student uncovered vs. missed.
 */
export function buildDifferentialEvidenceMatrix(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
  formulation?: FormulationSubmission,
): DifferentialEvidenceRow[] {
  const discoveredIds = new Set(session.discoveredClues.map((c) => c.id));

  // Deduplicate clues by ID across the case
  const allCluesById = new Map<string, ClinicalClue>();
  for (const q of clinicalCase.questions) {
    for (const clue of q.revealedClues) {
      if (!allCluesById.has(clue.id)) {
        allCluesById.set(clue.id, clue);
      }
    }
  }
  const allClues = Array.from(allCluesById.values());

  return clinicalCase.possibleDiagnoses.map((dx) => {
    const supportingUncovered: string[] = [];
    const supportingMissed: string[] = [];
    const contradictingUncovered: string[] = [];
    const contradictingMissed: string[] = [];

    for (const clue of allClues) {
      const uncovered = discoveredIds.has(clue.id);
      if (clue.supportsDiagnoses.includes(dx.id)) {
        if (uncovered) supportingUncovered.push(clue.label);
        else supportingMissed.push(clue.label);
      }
      if (clue.rulesOutDiagnoses.includes(dx.id)) {
        if (uncovered) contradictingUncovered.push(clue.label);
        else contradictingMissed.push(clue.label);
      }
    }

    return {
      diagnosisId: dx.id,
      diagnosisName: dx.name,
      dsmCode: dx.dsmCode,
      isExpectedPrimary:
        dx.id === clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
      isStudentSelected: dx.id === formulation?.primaryDiagnosisId,
      supportingUncovered,
      supportingMissed,
      contradictingUncovered,
      contradictingMissed,
    };
  });
}

function isStressorOrSubstanceCategory(category: string): boolean {
  const c = category.toLowerCase();
  return (
    c.includes('adjustment') ||
    c.includes('stressor') ||
    c.includes('substance') ||
    c.includes('anxiety')
  );
}

function isHighAcuityOrPrimaryCategory(category: string): boolean {
  const c = category.toLowerCase();
  return (
    c.includes('bipolar') ||
    c.includes('psychot') ||
    c.includes('schizo') ||
    c.includes('medical') ||
    c.includes('neurocognitive') ||
    c.includes('emergency') ||
    c.includes('depress')
  );
}

/**
 * Deterministically inspects diagnostic accuracy, timing, pivot coverage,
 * clue contradictions, and workup specificity to detect classic reasoning
 * errors (anchoring, premature closure, overshadowing, shotgun ordering).
 */
export function detectCognitiveBiases(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
  formulation: FormulationSubmission,
  debrief: DebriefReport,
): DetectedCognitiveBias[] {
  const detected: DetectedCognitiveBias[] = [];
  const askedSet = new Set(session.askedQuestionIds);
  const selectedDx = clinicalCase.possibleDiagnoses.find(
    (d) => d.id === formulation.primaryDiagnosisId,
  );
  const expectedDx = clinicalCase.possibleDiagnoses.find(
    (d) => d.id === clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
  );
  const primaryCorrect = debrief.formulationReview.primaryDiagnosisCorrect;

  // 1. Anchoring / Confirmation Bias
  if (!primaryCorrect && formulation.primaryDiagnosisId) {
    const contradictingClues = session.discoveredClues.filter((c) =>
      c.rulesOutDiagnoses.includes(formulation.primaryDiagnosisId),
    );
    if (contradictingClues.length > 0) {
      detected.push({
        id: 'anchoring-confirmation',
        title: 'Anchoring and confirmation bias',
        explanation: `You selected ${selectedDx?.name ?? 'an incorrect diagnosis'} despite uncovering ${contradictingClues.length} clue(s) during your interview that explicitly argue against it.`,
        debiasingStrategy:
          'Before finalizing a diagnosis, run a deliberate falsification check: list every finding you gathered that contradicts your leading hypothesis.',
        evidenceLabels: contradictingClues.map((c) => c.label),
      });
    }
  }

  // 2. Premature Closure
  const pivotQuestions = clinicalCase.questions.filter((q) => q.isPivotQuestion);
  const uncoveredPivots = pivotQuestions.filter((q) => askedSet.has(q.id));
  const pivotRatio =
    pivotQuestions.length > 0
      ? uncoveredPivots.length / pivotQuestions.length
      : 1;

  if (
    !primaryCorrect &&
    session.timeElapsed < clinicalCase.timeBudgetMinutes * 0.55 &&
    pivotRatio < 0.5
  ) {
    detected.push({
      id: 'premature-closure',
      title: 'Premature diagnostic closure',
      explanation: `You concluded after ${session.timeElapsed}/${clinicalCase.timeBudgetMinutes} min while uncovering only ${uncoveredPivots.length} of ${pivotQuestions.length} diagnostic pivot questions.`,
      debiasingStrategy:
        'Use remaining OSCE budget to rule out bipolar spectrum, medical mimics, substance comorbidities, and chronicity before closing.',
      evidenceLabels: pivotQuestions
        .filter((q) => !askedSet.has(q.id))
        .slice(0, 3)
        .map((q) => `Missed pivot: "${q.pivotTitle ?? q.promptText}"`),
    });
  }

  // 3. Diagnostic / Affective Overshadowing
  if (
    !primaryCorrect &&
    selectedDx &&
    expectedDx &&
    isStressorOrSubstanceCategory(selectedDx.category) &&
    isHighAcuityOrPrimaryCategory(expectedDx.category)
  ) {
    const redFlagsForExpected = clinicalCase.questions
      .flatMap((q) => q.revealedClues)
      .filter(
        (c) =>
          c.isRedFlag &&
          c.supportsDiagnoses.includes(
            clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
          ),
      );
    if (redFlagsForExpected.length > 0) {
      detected.push({
        id: 'diagnostic-overshadowing',
        title: 'Diagnostic overshadowing',
        explanation: `Presenting anxiety, substance use, or situational stress masked ${expectedDx.name} (${expectedDx.dsmCode}).`,
        debiasingStrategy:
          'Treat stress or substance exposure as a starting hypothesis, never an endpoint—screen systematically for primary mania, psychosis, or medical red flags.',
        evidenceLabels: redFlagsForExpected.slice(0, 3).map((c) => c.label),
      });
    }
  }

  // 4. Undifferentiated Shotgun Ordering
  const selectedWorkupSet = new Set(formulation.workupIds);
  const unindicatedWorkups = clinicalCase.workupOptions.filter(
    (w) =>
      !w.isRecommended &&
      !w.isContraindicated &&
      selectedWorkupSet.has(w.id),
  );
  if (
    debrief.screeningReview.orderedDistractorCount >= 2 ||
    unindicatedWorkups.length >= 2
  ) {
    const evidence: string[] = [];
    if (debrief.screeningReview.orderedDistractorCount >= 2) {
      evidence.push(
        `Ordered ${debrief.screeningReview.orderedDistractorCount} untargeted distractor screening scales`,
      );
    }
    for (const w of unindicatedWorkups.slice(0, 3)) {
      evidence.push(`Unindicated order: ${w.label}`);
    }
    detected.push({
      id: 'shotgun-workup',
      title: 'Undifferentiated ("shotgun") testing and orders',
      explanation:
        'Ordering multiple untargeted scales or unindicated labs consumes OSCE time and introduces diagnostic noise.',
      debiasingStrategy:
        'Tie each screening instrument and workup order explicitly to a prioritized differential hypothesis.',
      evidenceLabels: evidence,
    });
  }

  return detected;
}
