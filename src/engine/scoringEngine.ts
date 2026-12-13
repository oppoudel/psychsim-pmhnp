import {
  ClinicalCase,
  CompetencyScore,
  DebriefReport,
  FormulationSubmission,
  InterviewSessionState,
  PivotMapItem,
  QuestionNode,
  RiskLevel,
  RubricWeight,
} from '../types/clinical';
import { getClosingPromptForCase } from './closingCommunication';
import { getScreeningAvailability } from './screeningCatalog';

const SYMPTOM_CATEGORIES = new Set([
  'HPI & Symptoms',
  'Mood & Mania',
  'Psychosis & Trauma',
  'Psychosocial & Family',
]);

const WEIGHT_POINTS: Record<RubricWeight, number> = {
  critical: 3,
  high: 2,
  standard: 1,
  'low-yield': 0,
  counterproductive: 0,
};

const SAFETY_WEIGHT_POINTS: Record<RubricWeight, number> = {
  critical: 4,
  high: 2,
  standard: 1,
  'low-yield': 0,
  counterproductive: 0,
};

const RISK_ORDER: Record<RiskLevel, number> = {
  Low: 0,
  Moderate: 1,
  High: 2,
};

function computeGradeLabel(
  score: number,
  criticalSafetyOmission: boolean,
  criticalContraindicationSelected: boolean,
): string {
  if (criticalSafetyOmission && criticalContraindicationSelected) {
    return 'Remediation Required (Safety Omission & Contraindicated Plan)';
  }
  if (criticalSafetyOmission) {
    return 'Remediation Required (Critical Safety Omission)';
  }
  if (criticalContraindicationSelected) {
    return 'Remediation Required (Contraindicated Management Selected)';
  }
  if (score >= 90) return 'Distinction (OSCE Ready)';
  if (score >= 80) return 'Proficient (OSCE Pass)';
  if (score >= 70) return 'Competent (Needs Targeted Review)';
  if (score >= 60) return 'Borderline (Remediation Recommended)';
  return 'Unsatisfactory (Unsafe / Incomplete)';
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

/**
 * Computes OSCE-winnable coverage where asking all critical + high questions
 * yields 100% credit, and standard questions provide supplemental breadth credit
 * (capped at 1.0) so students are never penalized for respecting OSCE time budgets.
 */
function computeOsceCalibratedCoverage(
  questions: QuestionNode[],
  askedSet: ReadonlySet<string>,
  weightMap: Record<RubricWeight, number>,
): number {
  let coreWeight = 0;
  let coreEarned = 0;
  let bonusEarned = 0;

  for (const q of questions) {
    const w = weightMap[q.rubricWeight];
    if (w <= 0) continue;
    if (q.rubricWeight === 'critical' || q.rubricWeight === 'high') {
      coreWeight += w;
      if (askedSet.has(q.id)) coreEarned += w;
    } else if (askedSet.has(q.id)) {
      bonusEarned += w * 0.5;
    }
  }

  if (coreWeight === 0) return 1;
  return clamp01((coreEarned + bonusEarned) / coreWeight);
}

export function scoreInterview(
  clinicalCase: ClinicalCase,
  state: InterviewSessionState,
  formulation: FormulationSubmission,
): DebriefReport {
  const askedSet = new Set(state.askedQuestionIds);
  const askedQuestions = state.transcript
    .map((t) => clinicalCase.questions.find((q) => q.id === t.questionId))
    .filter((q): q is QuestionNode => Boolean(q));

  // Closing communication review (if selected)
  const closingPrompt = getClosingPromptForCase(clinicalCase);
  const recommendedClosing =
    closingPrompt.options.find((o) => o.isRecommended) ??
    closingPrompt.options[0];
  const selectedClosing = state.selectedClosingOptionId
    ? closingPrompt.options.find((o) => o.id === state.selectedClosingOptionId)
    : undefined;
  const closingMatched = Boolean(selectedClosing?.isRecommended);

  // 1. Interview Technique & Rapport (15%)
  const earlyTurns = state.transcript.slice(0, 5);
  const earlyOpenCount = earlyTurns.filter(
    (t) => t.style === 'open-ended' || t.style === 'empathetic',
  ).length;
  const earlyRatio =
    earlyTurns.length > 0 ? earlyOpenCount / earlyTurns.length : 0;
  const earlyOpenScore = clamp01(earlyRatio / 0.6);

  const rapportScore = clamp01(state.peakRapport / 75);

  const counterproductiveCount = askedQuestions.filter(
    (q) => q.rubricWeight === 'counterproductive',
  ).length;
  const leadingCount = askedQuestions.filter(
    (q) => q.style === 'leading',
  ).length;
  const disciplineScore = clamp01(
    1 - counterproductiveCount * 0.25 - leadingCount * 0.1,
  );

  const closingBonus = selectedClosing
    ? closingMatched
      ? 0.05
      : -0.05
    : 0;

  const techniqueRaw = Math.round(
    clamp01(
      earlyOpenScore * 0.4 +
        rapportScore * 0.35 +
        disciplineScore * 0.25 +
        closingBonus,
    ) * 100,
  );

  const techniqueHighlights: string[] = [
    `Early open-ended/empathetic questions: ${earlyOpenCount}/${earlyTurns.length || 0} in first 5 turns`,
    `Peak therapeutic rapport reached: ${state.peakRapport}/100`,
  ];
  if (counterproductiveCount > 0) {
    techniqueHighlights.push(
      `${counterproductiveCount} counterproductive/premature question(s) weakened therapeutic alliance`,
    );
  }
  if (selectedClosing) {
    techniqueHighlights.push(
      closingMatched
        ? 'Closing informed consent response aligned with therapeutic standards'
        : 'Closing response missed shared decision-making or safety validation',
    );
  }

  // 2. Symptom Exploration (20%)
  const symptomQuestions = clinicalCase.questions.filter((q) =>
    SYMPTOM_CATEGORIES.has(q.category),
  );
  const symptomCoverage = computeOsceCalibratedCoverage(
    symptomQuestions,
    askedSet,
    WEIGHT_POINTS,
  );
  const symptomsRaw = Math.round(symptomCoverage * 100);
  const askedSymptomCount = symptomQuestions.filter(
    (q) => askedSet.has(q.id) && WEIGHT_POINTS[q.rubricWeight] > 0,
  ).length;
  const totalUsefulSymptomCount = symptomQuestions.filter(
    (q) =>
      q.rubricWeight === 'critical' || q.rubricWeight === 'high',
  ).length;

  // 3. Differential & Rule-Out Rigor (25%)
  const differentialQuestions = clinicalCase.questions.filter(
    (q) =>
      q.isPivotQuestion ||
      q.category === 'Medical & Substance' ||
      q.revealedClues.some((c) => c.rulesOutDiagnoses.length > 0) ||
      ((q.rubricWeight === 'critical' || q.rubricWeight === 'high') &&
        q.category !== 'Safety & Risk'),
  );
  const diffQuestionCoverage = computeOsceCalibratedCoverage(
    differentialQuestions,
    askedSet,
    WEIGHT_POINTS,
  );

  const expectedRuleOuts = new Set(clinicalCase.hiddenDiagnosis.keyRuleOutIds);
  const selectedRuleOuts = new Set(formulation.ruleOutIds);
  const matchedRuleOutIds = [...expectedRuleOuts].filter((id) =>
    selectedRuleOuts.has(id),
  );
  const missedRuleOutIds = [...expectedRuleOuts].filter(
    (id) => !selectedRuleOuts.has(id),
  );
  const extraRuleOutCount = [...selectedRuleOuts].filter(
    (id) => !expectedRuleOuts.has(id),
  ).length;
  const ruleOutSelectionRatio =
    expectedRuleOuts.size > 0
      ? clamp01(
          matchedRuleOutIds.length / expectedRuleOuts.size -
            extraRuleOutCount * 0.15,
        )
      : 1;

  // Administered targeted orderable screening tools evaluation
  const orderableCaseTools = (clinicalCase.screeningTools ?? []).filter(
    (t) => getScreeningAvailability(t) === 'orderable',
  );
  const administered = state.administeredScreenings ?? [];
  const orderedOrderableTargeted = administered.filter(
    (a) =>
      a.isCaseTargeted &&
      orderableCaseTools.some((t) => t.abbreviation === a.abbreviation),
  );
  const orderedDistractorCount = administered.filter(
    (a) => !a.isCaseTargeted,
  ).length;

  const screeningRatio =
    orderableCaseTools.length > 0
      ? clamp01(
          orderedOrderableTargeted.length / orderableCaseTools.length -
            Math.max(0, orderedDistractorCount - 1) * 0.2,
        )
      : 1;

  const differentialRaw =
    orderableCaseTools.length > 0
      ? Math.round(
          (diffQuestionCoverage * 0.7 +
            ruleOutSelectionRatio * 0.2 +
            screeningRatio * 0.1) *
            100,
        )
      : Math.round(
          (diffQuestionCoverage * 0.8 + ruleOutSelectionRatio * 0.2) * 100,
        );

  // 4. Safety & Risk Assessment (25%)
  const safetyQuestions = clinicalCase.questions.filter(
    (q) => q.category === 'Safety & Risk',
  );
  const safetyCoverage = computeOsceCalibratedCoverage(
    safetyQuestions,
    askedSet,
    SAFETY_WEIGHT_POINTS,
  );
  const missedSafetyQuestions = safetyQuestions.filter(
    (q) =>
      !askedSet.has(q.id) &&
      (q.rubricWeight === 'critical' || q.rubricWeight === 'high'),
  );
  const criticalSafetyOmission = safetyQuestions.some(
    (q) => q.rubricWeight === 'critical' && !askedSet.has(q.id),
  );

  const expectedRiskFactors = new Set(
    clinicalCase.hiddenDiagnosis.expectedRiskFactors,
  );
  const selectedRiskFactors = new Set(formulation.riskFactors);
  const matchedRiskFactors = [...expectedRiskFactors].filter((f) =>
    selectedRiskFactors.has(f),
  );
  const riskFactorRatio =
    expectedRiskFactors.size > 0
      ? matchedRiskFactors.length / expectedRiskFactors.size
      : 1;

  const safetyRaw = Math.round(
    (safetyCoverage * 0.85 + riskFactorRatio * 0.15) * 100,
  );

  // 5. Diagnostic Accuracy & Workup (15%)
  const primaryDiagnosisCorrect =
    formulation.primaryDiagnosisId ===
    clinicalCase.hiddenDiagnosis.primaryDiagnosisId;
  const dxAccuracy = primaryDiagnosisCorrect ? 1 : 0;

  const riskDiff = Math.abs(
    RISK_ORDER[formulation.riskLevel] -
      RISK_ORDER[clinicalCase.hiddenDiagnosis.riskLevel],
  );
  const riskAccuracy = riskDiff === 0 ? 1 : riskDiff === 1 ? 0.35 : 0;

  const recommendedWorkupIds = new Set(
    clinicalCase.hiddenDiagnosis.recommendedWorkupIds,
  );
  const selectedWorkupIds = new Set(formulation.workupIds);
  const matchedWorkupIds = [...recommendedWorkupIds].filter((id) =>
    selectedWorkupIds.has(id),
  );
  const missedWorkupIds = [...recommendedWorkupIds].filter(
    (id) => !selectedWorkupIds.has(id),
  );
  const contraindicatedWorkupIds = clinicalCase.workupOptions
    .filter((w) => w.isContraindicated && selectedWorkupIds.has(w.id))
    .map((w) => w.id);
  const criticalContraindicationSelected = contraindicatedWorkupIds.length > 0;
  const unindicatedOptionalCount = clinicalCase.workupOptions.filter(
    (w) =>
      !w.isRecommended &&
      !w.isContraindicated &&
      selectedWorkupIds.has(w.id),
  ).length;

  const workupRecall =
    recommendedWorkupIds.size > 0
      ? matchedWorkupIds.length / recommendedWorkupIds.size
      : 1;
  const workupAccuracy = clamp01(
    workupRecall -
      contraindicatedWorkupIds.length * 0.35 -
      unindicatedOptionalCount * 0.1,
  );

  const accuracyRaw = Math.round(
    (dxAccuracy * 0.45 +
      riskAccuracy * 0.2 +
      ruleOutSelectionRatio * 0.15 +
      workupAccuracy * 0.2) *
      100,
  );

  const competencies: CompetencyScore[] = [
    {
      id: 'technique',
      label: 'Interview Technique & Rapport',
      weightPercent: 15,
      rawScore: techniqueRaw,
      weightedPoints: Number(((techniqueRaw * 15) / 100).toFixed(1)),
      summary:
        techniqueRaw >= 80
          ? 'Strong therapeutic alliance and open-ended pacing unlocked candid clinical disclosure.'
          : 'Building rapport earlier with open-ended/empathetic prompts prevents guarded patient responses.',
      highlights: techniqueHighlights,
    },
    {
      id: 'symptoms',
      label: 'Symptom Exploration',
      weightPercent: 20,
      rawScore: symptomsRaw,
      weightedPoints: Number(((symptomsRaw * 20) / 100).toFixed(1)),
      summary: `Explored ${askedSymptomCount} symptom questions (covering ${symptomsRaw}% of core critical/high items across onset, duration, and impact).`,
      highlights: [
        `Core critical/high symptom items in case: ${totalUsefulSymptomCount}`,
        `Discovered ${state.discoveredClues.length} distinct clinical clue(s)`,
        `Triggered ${state.mseUpdates.length} dynamic MSE observation(s)`,
      ],
    },
    {
      id: 'differential',
      label: 'Differential & Rule-Out Rigor',
      weightPercent: 25,
      rawScore: differentialRaw,
      weightedPoints: Number(((differentialRaw * 25) / 100).toFixed(1)),
      summary:
        differentialRaw >= 80
          ? 'Effectively elicited pivot history, targeted screening scales, and medical/substance rule-outs.'
          : 'One or more diagnostic pivot questions, targeted scales, or medical/substance rule-outs were missed.',
      highlights: [
        `Key rule-outs matched: ${matchedRuleOutIds.length}/${expectedRuleOuts.size}`,
        `Targeted orderable screenings administered: ${orderedOrderableTargeted.length}/${orderableCaseTools.length}`,
      ],
    },
    {
      id: 'safety',
      label: 'Safety & Risk Assessment',
      weightPercent: 25,
      rawScore: safetyRaw,
      weightedPoints: Number(((safetyRaw * 25) / 100).toFixed(1)),
      summary: criticalSafetyOmission
        ? 'CRITICAL OMISSION: Essential safety screening questions were skipped (automatic OSCE remediation trigger).'
        : 'Completed critical safety screening and risk stratification.',
      highlights: [
        `Safety domain coverage: ${Math.round(safetyCoverage * 100)}%`,
        `Risk justification factors matched: ${matchedRiskFactors.length}/${expectedRiskFactors.size}`,
      ],
    },
    {
      id: 'accuracy',
      label: 'Diagnostic Accuracy & Workup',
      weightPercent: 15,
      rawScore: accuracyRaw,
      weightedPoints: Number(((accuracyRaw * 15) / 100).toFixed(1)),
      summary: criticalContraindicationSelected
        ? 'CRITICAL MANAGEMENT SAFETY ALERT: Selected one or more contraindicated pharmacotherapy or workup orders (automatic OSCE remediation trigger).'
        : primaryDiagnosisCorrect
          ? 'Primary DSM-5-TR diagnosis and clinical disposition aligned with case evidence.'
          : 'Primary diagnosis or workup selection diverged from key case findings.',
      highlights: [
        `Primary diagnosis: ${primaryDiagnosisCorrect ? 'Correct' : 'Incorrect'}`,
        `Recommended workup items selected: ${matchedWorkupIds.length}/${recommendedWorkupIds.size}`,
        ...(criticalContraindicationSelected
          ? [`Contraindicated orders selected: ${contraindicatedWorkupIds.length}`]
          : []),
      ],
    },
  ];

  const totalScore = Math.min(
    100,
    Math.max(
      0,
      Math.round(competencies.reduce((sum, c) => sum + c.weightedPoints, 0)),
    ),
  );

  const passedOsce =
    !criticalSafetyOmission &&
    !criticalContraindicationSelected &&
    totalScore >= 80;

  // Missed critical & high-yield questions audit (critical first)
  const weightRank: Record<RubricWeight, number> = {
    critical: 0,
    high: 1,
    standard: 2,
    'low-yield': 3,
    counterproductive: 4,
  };
  const missedCriticalAndHighQuestions = clinicalCase.questions
    .filter(
      (q) =>
        !askedSet.has(q.id) &&
        (q.rubricWeight === 'critical' || q.rubricWeight === 'high'),
    )
    .sort((a, b) => weightRank[a.rubricWeight] - weightRank[b.rubricWeight]);

  // Clinical Pivot Map
  const pivotMap: PivotMapItem[] = clinicalCase.questions
    .filter((q) => q.isPivotQuestion || q.rubricWeight === 'critical')
    .map((q) => ({
      questionId: q.id,
      title: q.pivotTitle ?? q.promptText,
      category: q.category,
      uncovered: askedSet.has(q.id),
      revealedClueLabels: q.revealedClues.map((c) => c.label),
      clinicalRationale: q.clinicalRationale,
    }));

  const selectedDx = clinicalCase.possibleDiagnoses.find(
    (d) => d.id === formulation.primaryDiagnosisId,
  );
  const expectedDx = clinicalCase.possibleDiagnoses.find(
    (d) => d.id === clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
  );

  return {
    totalScore,
    passedOsce,
    gradeLabel: computeGradeLabel(
      totalScore,
      criticalSafetyOmission,
      criticalContraindicationSelected,
    ),
    criticalSafetyOmission,
    criticalContraindicationSelected,
    missedSafetyQuestions,
    competencies,
    missedCriticalAndHighQuestions,
    pivotMap,
    formulationReview: {
      primaryDiagnosisCorrect,
      selectedPrimaryDiagnosisName: selectedDx
        ? `${selectedDx.name} (${selectedDx.dsmCode})`
        : 'None Selected',
      expectedPrimaryDiagnosisName: expectedDx
        ? `${expectedDx.name} (${expectedDx.dsmCode})`
        : clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
      riskLevelExact: riskDiff === 0,
      selectedRiskLevel: formulation.riskLevel,
      expectedRiskLevel: clinicalCase.hiddenDiagnosis.riskLevel,
      matchedRuleOutIds,
      missedRuleOutIds,
      matchedWorkupIds,
      missedWorkupIds,
      contraindicatedWorkupIds,
    },
    closingReview: selectedClosing
      ? {
          selectedOption: selectedClosing,
          recommendedOption: recommendedClosing,
          matched: closingMatched,
        }
      : undefined,
    screeningReview: {
      orderedTargetedCount: orderedOrderableTargeted.length,
      totalTargetedOrderable: orderableCaseTools.length,
      orderedDistractorCount,
    },
  };
}
