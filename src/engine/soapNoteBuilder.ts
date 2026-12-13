import {
  ClinicalCase,
  FormulationSubmission,
  InterviewSessionState,
  SAFETY_FACTOR_LABELS,
} from '../types/clinical';

export interface SoapNoteDraft {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

export interface SoapCheckItem {
  id: string;
  label: string;
  passed: boolean;
}

export function buildDraftSoapNote(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
  formulation: FormulationSubmission,
): SoapNoteDraft {
  const { patientProfile } = clinicalCase;
  const primaryDx = clinicalCase.possibleDiagnoses.find(
    (d) => d.id === formulation.primaryDiagnosisId,
  );
  const ruleOutNames = clinicalCase.possibleDiagnoses
    .filter((d) => formulation.ruleOutIds.includes(d.id))
    .map((d) => `${d.name} (${d.dsmCode})`);

  const clueLines =
    session.discoveredClues.length > 0
      ? session.discoveredClues.map((c) => `- ${c.label}`).join('\n')
      : '- Limited clinical clues elicited during encounter.';

  const subjective = [
    `Patient: ${patientProfile.name}, ${patientProfile.age}yo (${patientProfile.pronouns}), ${patientProfile.occupation}.`,
    `Setting: ${patientProfile.setting}.`,
    `Chief Complaint: ${clinicalCase.chiefComplaint}`,
    `HPI & Relevant History Elicited (${session.transcript.length} questions, ${session.timeElapsed} min):`,
    clueLines,
  ].join('\n');

  const mse = patientProfile.initialMSE;
  const liveMse =
    session.mseUpdates.length > 0
      ? `Live Observations:\n${session.mseUpdates.map((u) => `- Turn ${u.turnNumber}: ${u.observation}`).join('\n')}`
      : 'Live Observations: No acute changes noted beyond baseline MSE.';

  const screeningLines =
    session.administeredScreenings.length > 0
      ? session.administeredScreenings
          .map((s) => `- ${s.abbreviation} (${s.toolName}): ${s.score} - ${s.severity}`)
          .join('\n')
      : '- No standardized screening instruments administered.';

  const objective = [
    `Vitals: BP ${patientProfile.vitals.bp}, HR ${patientProfile.vitals.hr}, RR ${patientProfile.vitals.rr}, Temp ${patientProfile.vitals.temp}, SpO2 ${patientProfile.vitals.spo2}${patientProfile.vitals.weight ? `, Wt ${patientProfile.vitals.weight}` : ''}${patientProfile.vitals.bmi ? `, BMI ${patientProfile.vitals.bmi}` : ''}.`,
    `Mental Status Exam: Appearance: ${mse.appearance}. Behavior: ${mse.behavior}. Speech: ${mse.speech}. Mood: ${mse.mood}. Affect: ${mse.affect}. Thought Process: ${mse.thoughtProcess}. Thought Content: ${mse.thoughtContent}. Perceptions: ${mse.perceptions}. Cognition: ${mse.cognition}. Insight/Judgment: ${mse.insightJudgment}.`,
    liveMse,
    `Validated Screening Scores:\n${screeningLines}`,
  ].join('\n\n');

  const riskFactorText =
    formulation.riskFactors.length > 0
      ? formulation.riskFactors.map((k) => SAFETY_FACTOR_LABELS[k]).join('; ')
      : 'None documented';

  const assessment = [
    `Primary Diagnosis: ${primaryDx ? `${primaryDx.name} (${primaryDx.dsmCode})` : 'Not specified'}.`,
    `Differential Rule-Outs Considered: ${ruleOutNames.length > 0 ? ruleOutNames.join('; ') : 'None selected'}.`,
    `Safety Risk Stratification: ${formulation.riskLevel} Risk.`,
    `Risk Domains Evaluated: ${riskFactorText}.`,
  ].join('\n');

  const selectedWorkups = clinicalCase.workupOptions.filter((w) =>
    formulation.workupIds.includes(w.id),
  );
  const workupLines =
    selectedWorkups.length > 0
      ? selectedWorkups.map((w) => `- [${w.category}] ${w.label}`).join('\n')
      : '- No diagnostic workup or disposition interventions selected.';

  const plan = [
    `Diagnostic Workup, Safety & Treatment Plan:`,
    workupLines,
    `Follow-Up & Patient Education: Reviewed clinical rationale, warning signs, and return precautions with patient.`,
  ].join('\n');

  return { subjective, objective, assessment, plan };
}

export function evaluateSoapCompleteness(draft: SoapNoteDraft): SoapCheckItem[] {
  const s = draft.subjective.toLowerCase();
  const o = draft.objective.toLowerCase();
  const a = draft.assessment.toLowerCase();
  const p = draft.plan.toLowerCase();

  return [
    {
      id: 'soap-cc',
      label: 'Subjective documents Chief Complaint and HPI findings',
      passed: s.includes('chief complaint') && draft.subjective.trim().length > 60,
    },
    {
      id: 'soap-vitals-mse',
      label: 'Objective includes triage vitals and full Mental Status Exam',
      passed: o.includes('vitals') && o.includes('mental status exam'),
    },
    {
      id: 'soap-screenings',
      label: 'Objective integrates standardized screening tool scores',
      passed: o.includes('screening') && !o.includes('no standardized screening'),
    },
    {
      id: 'soap-dx',
      label: 'Assessment states DSM-5-TR working diagnosis and differential rule-outs',
      passed: a.includes('primary diagnosis') && a.includes('differential'),
    },
    {
      id: 'soap-safety',
      label: 'Assessment documents explicit Safety Risk Stratification',
      passed: a.includes('risk stratification') && (a.includes('low') || a.includes('moderate') || a.includes('high')),
    },
    {
      id: 'soap-plan',
      label: 'Plan specifies workup, safety disposition, and follow-up education',
      passed: p.includes('-') && draft.plan.trim().length > 60,
    },
  ];
}

export function formatSoapNoteMarkdown(
  clinicalCase: ClinicalCase,
  draft: SoapNoteDraft,
): string {
  return [
    `# Psychiatric Diagnostic Evaluation — SOAP Note`,
    `**Patient:** ${clinicalCase.patientProfile.name} (${clinicalCase.patientProfile.age}yo, ${clinicalCase.patientProfile.pronouns})`,
    `**Simulation Case:** ${clinicalCase.title} (Educational OSCE Simulation — Fictional Data)`,
    '',
    `## S — Subjective`,
    draft.subjective,
    '',
    `## O — Objective`,
    draft.objective,
    '',
    `## A — Assessment`,
    draft.assessment,
    '',
    `## P — Plan`,
    draft.plan,
  ].join('\n');
}
