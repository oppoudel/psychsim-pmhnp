import {
  ClinicalCase,
  DebriefReport,
  FormulationSubmission,
  InterviewSessionState,
} from '../types/clinical';
import { deterministicShuffle } from './deterministicOrder';

export interface ContinuityOption {
  id: string;
  text: string;
  isOptimal: boolean;
  outcomeSummary: string;
  clinicalRationale: string;
}

export interface ContinuityScenario {
  mode: 'rescue' | 'titration';
  timeframeLabel: string;
  headline: string;
  vignette: string;
  followUpVitalsAndLabs: string[];
  decisionPrompt: string;
  options: ContinuityOption[];
}

function getPrimaryDiagnosisName(clinicalCase: ClinicalCase): string {
  return (
    clinicalCase.possibleDiagnoses.find(
      (d) => d.id === clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
    )?.name ?? clinicalCase.hiddenDiagnosis.primaryDiagnosisId
  );
}

/**
 * Deterministically builds a Visit-2 continuity outcome and clinical follow-up
 * decision directly from Visit-1 formulation, contraindication traps, safety
 * omissions, and recommended workup items.
 */
export function buildContinuityFollowUp(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
  formulation: FormulationSubmission,
  debrief: DebriefReport,
): ContinuityScenario {
  const seed = `${session.sessionSeed ?? clinicalCase.id}:visit2`;
  const patient = clinicalCase.patientProfile;
  const expectedDxName = getPrimaryDiagnosisName(clinicalCase);
  const selectedDxName = debrief.formulationReview.selectedPrimaryDiagnosisName;

  const contraindicatedSelected = clinicalCase.workupOptions.filter((w) =>
    debrief.formulationReview.contraindicatedWorkupIds.includes(w.id),
  );
  const firstContra = contraindicatedSelected[0];

  const isEmergencyOrHigh = clinicalCase.hiddenDiagnosis.riskLevel === 'High';
  const missedHighSafety =
    debrief.criticalSafetyOmission ||
    (isEmergencyOrHigh && !debrief.formulationReview.riskLevelExact);

  // Branch 1: Iatrogenic / Safety-Failure Trajectory (Rescue Mode)
  if (firstContra || missedHighSafety) {
    const isContraBranch = Boolean(firstContra);
    const timeframeLabel = isEmergencyOrHigh
      ? '48-Hour Urgent Escalation'
      : 'Day 10 Urgent Callback';

    const headline = isContraBranch
      ? `Adverse escalation following contraindicated order: ${firstContra!.label}`
      : 'Unaddressed acute risk escalates before routine follow-up';

    const vignette = isContraBranch
      ? `${patient.name} (${patient.age}yo) contacts the clinic early after Visit 1 (${selectedDxName}). Because "${firstContra!.label}" was initiated instead of the primary evidence-based plan, the underlying ${expectedDxName} decompensated: ${firstContra!.rationale}`
      : `${patient.name} (${patient.age}yo) presents through triage earlier than scheduled because critical Visit-1 safety stratification or high-acuity red flags for ${expectedDxName} were incomplete or underestimated (${formulation.riskLevel} vs. expected ${clinicalCase.hiddenDiagnosis.riskLevel}).`;

    const followUpVitalsAndLabs = [
      `Visit-1 baseline vitals: BP ${patient.vitals.bp}, HR ${patient.vitals.hr}, Temp ${patient.vitals.temp}`,
      ...(clinicalCase.screeningTools?.[0]
        ? [
            `Baseline ${clinicalCase.screeningTools[0].abbreviation}: ${clinicalCase.screeningTools[0].score} (${clinicalCase.screeningTools[0].severity})`,
          ]
        : []),
      isContraBranch
        ? `Triggering Visit-1 order: ${firstContra!.label}`
        : `Safety gap: ${debrief.missedSafetyQuestions[0]?.pivotTitle ?? 'Critical Safety & Risk screening omitted'}`,
    ];

    const recommendedSteps = clinicalCase.workupOptions
      .filter((w) => w.isRecommended)
      .slice(0, 2)
      .map((w) => w.label);
    const planLabel =
      recommendedSteps.length > 0
        ? recommendedSteps.join('; and ')
        : 'acute safety stabilization and targeted diagnostic workup';

    const rawOptions: ContinuityOption[] = [
      {
        id: 'visit2-rescue-optimal',
        text: `"${patient.name}, thank you for reaching out right away. We are stopping the triggering step immediately, prioritizing your safety and medical stabilization right now, and pivoting to ${planLabel}."`,
        isOptimal: true,
        outcomeSummary:
          'Patient stabilizes safely; family and care team align around corrective intervention and close monitoring.',
        clinicalRationale: `Immediate cessation of harmful/inappropriate interventions paired with ${expectedDxName}-appropriate stabilization prevents morbidity and restores therapeutic trust.`,
      },
      {
        id: 'visit2-rescue-wait',
        text: '"Early adjustment side effects are very common in the first two weeks, so keep everything unchanged and check back with me at next month’s routine appointment."',
        isOptimal: false,
        outcomeSummary:
          'Symptoms worsen within 24 hours, culminating in an avoidable emergency department visit.',
        clinicalRationale:
          'Watchful waiting during active contraindicated decompensation or unmitigated high risk violates PMHNP safety standards.',
      },
      {
        id: 'visit2-rescue-stack',
        text: '"Let us keep the current plan in place and just layer on an extra sedative or PRN stimulant tonight to mask these breakthrough symptoms."',
        isOptimal: false,
        outcomeSummary:
          'Polypharmacy masks warning signs while the primary pathology continues escalating.',
        clinicalRationale:
          'Adding symptomatic PRNs on top of a contraindicated regimen compounds toxicity and obscures accurate differential reassessment.',
      },
    ];

    return {
      mode: 'rescue',
      timeframeLabel,
      headline,
      vignette,
      followUpVitalsAndLabs,
      decisionPrompt:
        'Select your immediate Visit-2 corrective intervention:',
      options: deterministicShuffle(rawOptions, seed),
    };
  }

  // Branch 2: Safe Visit-1 Continuity Clinic (Measurement-Based Titration / Referral)
  const leadScale = clinicalCase.screeningTools?.[0];
  const recommendedItems = clinicalCase.workupOptions.filter(
    (w) => w.isRecommended,
  );
  const missedCount = debrief.formulationReview.missedWorkupIds.length;
  const timeframeLabel = isEmergencyOrHigh
    ? '72-Hour Post-Stabilization Step-Down'
    : 'Week 3 Continuity & Measurement-Based Follow-Up';

  const headline = `${expectedDxName}: Visit-2 lab review and measurement-based titration`;
  const vignette = `${patient.name} returns for scheduled continuity follow-up after a safe Visit-1 evaluation. Initial ${recommendedItems[0]?.label ?? 'diagnostic workup'} confirmed the working diagnosis of ${expectedDxName}, and the patient tolerated early steps without acute adverse events.${missedCount > 0 ? ` Note: ${missedCount} recommended Visit-1 item(s) still require completion today.` : ''}`;

  const followUpVitalsAndLabs = [
    `Confirmed Visit-1 primary formulation: ${expectedDxName}`,
    ...(leadScale
      ? [
          `Baseline ${leadScale.abbreviation}: ${leadScale.score} -> Week 3 re-check shows partial clinical response (~30% improvement, residual symptoms remain)`,
        ]
      : []),
    ...(recommendedItems[0]
      ? [`Completed priority order: ${recommendedItems[0].label}`]
      : []),
  ];

  const primaryActionSummary =
    recommendedItems
      .slice(0, 2)
      .map((w) => w.label)
      .join(' with ') || 'evidence-based maintenance and close monitoring';

  const rawOptions: ContinuityOption[] = [
    {
      id: 'visit2-titration-optimal',
      text: `"Your follow-up findings confirm we are on the right track, though residual symptoms remain. Today let us review side effects together, advance ${primaryActionSummary}, re-verify safety, and schedule our next measurement check in 2 weeks."`,
      isOptimal: true,
      outcomeSummary:
        'Sustained symptom remission progresses over weeks 4–8 with strong adherence and documented safety monitoring.',
      clinicalRationale:
        'Measurement-based care pairs objective rating scales and lab/collateral verification with shared decision-making for safe dose titration or specialist co-management.',
    },
    {
      id: 'visit2-titration-discharge',
      text: '"Since the acute visit went smoothly and you feel about thirty percent better, we can discontinue active treatment and follow up on an as-needed basis next year."',
      isOptimal: false,
      outcomeSummary:
        'Partial response relapses within 4 weeks due to premature discontinuation.',
      clinicalRationale:
        'Partial improvement (30%) warrants optimization and continuation-phase care rather than abrupt discharge.',
    },
    {
      id: 'visit2-titration-pivot-wrong',
      text: '"Because symptoms have not completely vanished in three weeks, let us scrap our entire diagnosis and start an unrelated medication class at maximum dose today."',
      isOptimal: false,
      outcomeSummary:
        'Abrupt regimen switching destabilizes early therapeutic gains and introduces avoidable side effects.',
      clinicalRationale:
        'Adequate trial duration and gradual titration take priority over reactive diagnostic abandonment when Visit-1 evidence is coherent.',
    },
  ];

  return {
    mode: 'titration',
    timeframeLabel,
    headline,
    vignette,
    followUpVitalsAndLabs,
    decisionPrompt:
      'Choose the most appropriate Week 2-4 PMHNP continuity step:',
    options: deterministicShuffle(rawOptions, seed),
  };
}
