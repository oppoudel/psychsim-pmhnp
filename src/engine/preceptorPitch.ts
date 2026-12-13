import {
  ClinicalCase,
  FormulationSubmission,
  InterviewSessionState,
} from '../types/clinical';

export interface PreceptorPitchDraft {
  oneLiner: string;
  pertinentEvidence: string;
  vitalsAndMse: string;
  differentialAndRisk: string;
  immediatePlan: string;
}

export interface PreceptorChecklistItem {
  id: string;
  label: string;
  passed: boolean;
}

function includesAny(text: string, terms: string[]): boolean {
  const low = text.toLowerCase();
  return terms.some((t) => t.length >= 3 && low.includes(t.toLowerCase()));
}

export function buildPreceptorPitchTemplate(): PreceptorPitchDraft {
  return {
    oneLiner: '',
    pertinentEvidence: '',
    vitalsAndMse: '',
    differentialAndRisk: '',
    immediatePlan: '',
  };
}

export function buildPreceptorPitchReference(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
  formulation: FormulationSubmission,
): PreceptorPitchDraft {
  const p = clinicalCase.patientProfile;
  const primaryDx = clinicalCase.possibleDiagnoses.find(
    (d) => d.id === clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
  );
  const expectedRuleOuts = clinicalCase.possibleDiagnoses
    .filter((d) => clinicalCase.hiddenDiagnosis.keyRuleOutIds.includes(d.id))
    .map((d) => d.name);
  const redFlags = session.discoveredClues
    .filter((c) => c.isRedFlag)
    .map((c) => c.label);
  const otherClues = session.discoveredClues
    .filter((c) => !c.isRedFlag)
    .slice(0, 4)
    .map((c) => c.label);
  const workupLabels = clinicalCase.workupOptions
    .filter((w) => clinicalCase.hiddenDiagnosis.recommendedWorkupIds.includes(w.id))
    .map((w) => w.label);

  return {
    oneLiner: `${p.name} is a ${p.age}-year-old (${p.pronouns}) presenting to ${p.setting} with ${clinicalCase.chiefComplaint}`,
    pertinentEvidence: [
      ...(redFlags.length > 0 ? [`Red flags: ${redFlags.join('; ')}`] : []),
      ...(otherClues.length > 0
        ? [`Key clinical findings: ${otherClues.join('; ')}`]
        : ['Elicited longitudinal timeline and symptom course.']),
    ].join('. '),
    vitalsAndMse: `Vitals BP ${p.vitals.bp}, HR ${p.vitals.hr}, Temp ${p.vitals.temp}. MSE notable for affect (${p.initialMSE.affect}), thought content (${p.initialMSE.thoughtContent}), and cognition (${p.initialMSE.cognition}).${session.mseUpdates.length > 0 ? ` Dynamic shift: ${session.mseUpdates.map((m) => m.observation).join('; ')}.` : ''}`,
    differentialAndRisk: `Leading working diagnosis is ${primaryDx?.name ?? clinicalCase.hiddenDiagnosis.primaryDiagnosisId} (${primaryDx?.dsmCode ?? ''}), actively ruling out ${expectedRuleOuts.join(', ') || 'medical/substance mimics'}. Risk stratification: ${clinicalCase.hiddenDiagnosis.riskLevel} (student selected ${formulation.riskLevel}).`,
    immediatePlan:
      workupLabels.length > 0
        ? `Immediate priorities: ${workupLabels.join('; ')}.`
        : 'Targeted diagnostic labs, safety planning, and shared follow-up.',
  };
}

export function evaluatePreceptorPitch(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
  draft: PreceptorPitchDraft,
): PreceptorChecklistItem[] {
  const p = clinicalCase.patientProfile;
  const primaryDx = clinicalCase.possibleDiagnoses.find(
    (d) => d.id === clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
  );
  const clueTokens = session.discoveredClues
    .flatMap((c) => c.label.split(/\W+/))
    .filter((w) => w.length >= 4);

  const hasIdAndAge =
    includesAny(draft.oneLiner, [
      p.name.split(' ')[0],
      String(p.age),
      'year',
      'yo',
    ]) && draft.oneLiner.trim().length >= 25;

  const hasEvidence =
    draft.pertinentEvidence.trim().length >= 30 &&
    (clueTokens.length === 0 || includesAny(draft.pertinentEvidence, clueTokens));

  const hasVitalsMse = includesAny(draft.vitalsAndMse, [
    'bp',
    'hr',
    'vital',
    'affect',
    'mood',
    'mse',
    'speech',
    'cognition',
    'temp',
  ]);

  const dxTerms = primaryDx
    ? primaryDx.name
        .split(/[\s,/()-]+/)
        .filter((w) => w.length >= 4)
        .concat(primaryDx.dsmCode)
    : [];
  const hasDxAndRisk =
    includesAny(draft.differentialAndRisk, ['low', 'moderate', 'high', 'risk']) &&
    (dxTerms.length === 0 || includesAny(draft.differentialAndRisk, dxTerms));

  const hasPlan =
    draft.immediatePlan.trim().length >= 25 &&
    includesAny(draft.immediatePlan, [
      'lab',
      'screen',
      'safety',
      'plan',
      'avoid',
      'stop',
      'start',
      'refer',
      'ed',
      'icu',
      'follow',
      'order',
    ]);

  return [
    {
      id: 'pitch-id',
      label: 'Concise 1-liner (demographics, setting, chief complaint)',
      passed: hasIdAndAge,
    },
    {
      id: 'pitch-evidence',
      label: 'Pertinent positives, negatives, and uncovered red flags',
      passed: hasEvidence,
    },
    {
      id: 'pitch-mse',
      label: 'Objective vitals and Mental Status Exam findings',
      passed: hasVitalsMse,
    },
    {
      id: 'pitch-diff',
      label: 'Ranked working diagnosis, key rule-outs, and risk level',
      passed: hasDxAndRisk,
    },
    {
      id: 'pitch-plan',
      label: 'Actionable immediate workup, safety, and disposition plan',
      passed: hasPlan,
    },
  ];
}

export function formatPreceptorPitchMarkdown(
  clinicalCase: ClinicalCase,
  draft: PreceptorPitchDraft,
): string {
  return `# 60-Second Preceptor Oral Case Presentation: ${clinicalCase.patientProfile.name}

## 1. Opening One-Liner
${draft.oneLiner || '_Not documented_'}

## 2. Pertinent Evidence & Red Flags
${draft.pertinentEvidence || '_Not documented_'}

## 3. Vitals & Mental Status Exam
${draft.vitalsAndMse || '_Not documented_'}

## 4. Ranked Differential & Risk Stratification
${draft.differentialAndRisk || '_Not documented_'}

## 5. Immediate Workup & Management Plan
${draft.immediatePlan || '_Not documented_'}
`;
}
