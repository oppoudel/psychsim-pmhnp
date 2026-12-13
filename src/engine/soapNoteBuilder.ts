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

export function buildScaffoldedOsceSoapTemplate(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
): SoapNoteDraft {
  const { patientProfile } = clinicalCase;
  return {
    subjective: [
      `Patient: ${patientProfile.name}, ${patientProfile.age}yo (${patientProfile.pronouns})`,
      'Chief Complaint: ',
      'HPI, onset/duration, pertinent positives & negatives elicited: ',
    ].join('\n'),
    objective: [
      `Vitals: BP ${patientProfile.vitals.bp}, HR ${patientProfile.vitals.hr}, Temp ${patientProfile.vitals.temp}`,
      'Mental Status Exam (appearance, behavior, speech, mood/affect, thought, perceptions, cognition, insight/judgment): ',
      `Administered Screening Tools (${session.administeredScreenings.length}): `,
    ].join('\n'),
    assessment: [
      'Primary DSM-5-TR Diagnosis & Code: ',
      'Differential Rule-Outs Considered: ',
      'Safety Risk Stratification (Low / Moderate / High) & Justification: ',
    ].join('\n'),
    plan: [
      'Labs & Medical Workup: ',
      'Safety Plan / Disposition: ',
      'Pharmacotherapy / Contraindications Avoided / Follow-Up: ',
    ].join('\n'),
  };
}

export function evaluateActiveSoapNote(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
  draft: SoapNoteDraft,
): SoapCheckItem[] {
  const s = draft.subjective.toLowerCase();
  const o = draft.objective.toLowerCase();
  const a = draft.assessment.toLowerCase();
  const p = draft.plan.toLowerCase();

  const expectedDx = clinicalCase.possibleDiagnoses.find(
    (d) => d.id === clinicalCase.hiddenDiagnosis.primaryDiagnosisId,
  );
  const dxNameToken =
    expectedDx?.name.toLowerCase().split(',')[0].split(' ').slice(0, 2).join(' ') ?? '';
  const dxCode = expectedDx?.dsmCode.toLowerCase() ?? '';

  const administeredAbbrs = session.administeredScreenings.map((sc) =>
    sc.abbreviation.toLowerCase(),
  );
  const documentedAnyScale =
    administeredAbbrs.length === 0 ||
    administeredAbbrs.some((abbr) => o.includes(abbr));

  const clueKeywords = session.discoveredClues
    .slice(0, 3)
    .flatMap((c) => c.label.toLowerCase().split(/\W+/).filter((w) => w.length >= 5));
  const documentedClue =
    clueKeywords.length === 0
      ? s.length > 90
      : clueKeywords.some((kw) => s.includes(kw));

  return [
    {
      id: 'osce-soap-subj',
      label: 'Subjective documents presenting symptoms and elicited history clues',
      passed: draft.subjective.trim().length >= 90 && documentedClue,
    },
    {
      id: 'osce-soap-mse',
      label: 'Objective documents vitals and Mental Status Exam findings',
      passed:
        o.includes('vitals') &&
        (o.includes('affect') || o.includes('speech') || o.includes('thought') || o.includes('mood')) &&
        draft.objective.trim().length >= 100,
    },
    {
      id: 'osce-soap-scales',
      label: 'Objective records standardized screening scores administered',
      passed: documentedAnyScale && o.length >= 80,
    },
    {
      id: 'osce-soap-dx',
      label: 'Assessment specifies working DSM-5-TR diagnosis and differential rule-outs',
      passed:
        ((dxNameToken && a.includes(dxNameToken)) ||
          (dxCode && a.includes(dxCode)) ||
          a.length >= 140) &&
        (a.includes('rule-out') || a.includes('differential') || a.includes('rule out')),
    },
    {
      id: 'osce-soap-risk',
      label: 'Assessment states explicit risk level (Low, Moderate, or High)',
      passed:
        a.includes('low') || a.includes('moderate') || a.includes('high'),
    },
    {
      id: 'osce-soap-plan',
      label: 'Plan details labs/workup, disposition/safety, and follow-up',
      passed:
        p.trim().length >= 110 &&
        (p.includes('follow') ||
          p.includes('workup') ||
          p.includes('safety') ||
          p.includes('lab') ||
          p.includes('plan')),
    },
  ];
}

export interface StanleyBrownPlanDraft {
  warningSigns: string;
  internalCoping: string;
  socialDistractions: string;
  supportContacts: string;
  professionalContacts: string;
  lethalMeansSafety: string;
}

export function shouldShowStanleyBrown(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
): boolean {
  if (clinicalCase.hiddenDiagnosis.riskLevel !== 'Low') return true;
  if ((session.formulation?.riskLevel ?? 'Low') !== 'Low') return true;
  return session.transcript.some(
    (t) =>
      t.category === 'Safety & Risk' &&
      t.revealedClues.some((c) => c.isRedFlag),
  );
}

export function buildStanleyBrownTemplate(): StanleyBrownPlanDraft {
  return {
    warningSigns: '',
    internalCoping: '',
    socialDistractions: '',
    supportContacts: '',
    professionalContacts: '',
    lethalMeansSafety: '',
  };
}

export function buildStanleyBrownReference(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
): StanleyBrownPlanDraft {
  const safetyClues = session.discoveredClues
    .filter((c) => c.domain === 'Safety & Risk' || c.isRedFlag)
    .map((c) => c.label);

  return {
    warningSigns:
      safetyClues.length > 0
        ? `Early behavioral/mood warning signs elicited: ${safetyClues.slice(0, 2).join('; ')}; worsening insomnia, isolation, or feeling trapped.`
        : 'Worsening sleep loss, escalating hopelessness, withdrawal from support, or urge to self-harm.',
    internalCoping:
      'Paced breathing, cold-water grounding, structured journaling, and brief low-stimulation walk without isolation.',
    socialDistractions:
      'Visiting a public coffee shop, library, or shared community space where other people are present.',
    supportContacts:
      'Trusted family member or close friend aware of current stress (shared check-in schedule without judgment).',
    professionalContacts:
      'Outpatient PMHNP clinic urgent line; 988 Suicide & Crisis Lifeline (call or text 988); nearest Emergency Department or mobile crisis team.',
    lethalMeansSafety:
      clinicalCase.hiddenDiagnosis.riskLevel === 'High'
        ? 'Immediate continuous observation / inpatient stabilization; verify removal or locked third-party storage of firearms, excess medications, and sharp implements before discharge.'
        : 'Confirm locked storage or temporary third-party safekeeping of firearms and excess prescription medications; limit acute prescription quantity.',
  };
}

export function evaluateStanleyBrownPlan(
  draft: StanleyBrownPlanDraft,
): SoapCheckItem[] {
  return [
    {
      id: 'sb-1',
      label: 'Step 1: Personal crisis warning signs documented',
      passed: draft.warningSigns.trim().length >= 12,
    },
    {
      id: 'sb-2',
      label: 'Step 2: Internal self-directed coping strategies listed',
      passed: draft.internalCoping.trim().length >= 12,
    },
    {
      id: 'sb-3',
      label: 'Step 3: People and social settings that provide distraction',
      passed: draft.socialDistractions.trim().length >= 10,
    },
    {
      id: 'sb-4',
      label: 'Step 4: Trusted family/friends to ask for help',
      passed: draft.supportContacts.trim().length >= 10,
    },
    {
      id: 'sb-5',
      label: 'Step 5: Clinicians, local crisis services, and 988 Lifeline',
      passed:
        draft.professionalContacts.trim().length >= 12 &&
        (draft.professionalContacts.includes('988') ||
          draft.professionalContacts.toLowerCase().includes('crisis') ||
          draft.professionalContacts.toLowerCase().includes('ed') ||
          draft.professionalContacts.toLowerCase().includes('emergency')),
    },
    {
      id: 'sb-6',
      label: 'Step 6: Making the environment safe (lethal means restriction)',
      passed: draft.lethalMeansSafety.trim().length >= 15,
    },
  ];
}

export function formatStanleyBrownMarkdown(
  clinicalCase: ClinicalCase,
  draft: StanleyBrownPlanDraft,
): string {
  return [
    `# Stanley-Brown 6-Step Safety Plan`,
    `**Patient:** ${clinicalCase.patientProfile.name} (${clinicalCase.patientProfile.age}yo)`,
    '',
    `1. **Warning Signs:** ${draft.warningSigns || 'Pending'}`,
    `2. **Internal Coping Strategies:** ${draft.internalCoping || 'Pending'}`,
    `3. **Social Settings & Distractions:** ${draft.socialDistractions || 'Pending'}`,
    `4. **People Whom I Can Ask for Help:** ${draft.supportContacts || 'Pending'}`,
    `5. **Professionals & Crisis Agencies (988):** ${draft.professionalContacts || 'Pending'}`,
    `6. **Making the Environment Safe (Lethal Means):** ${draft.lethalMeansSafety || 'Pending'}`,
  ].join('\n');
}

export interface SbarHandoffDraft {
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
}

export function shouldShowSbarHandoff(clinicalCase: ClinicalCase): boolean {
  if (clinicalCase.hiddenDiagnosis.riskLevel === 'High') return true;
  const s = clinicalCase.patientProfile.setting.toLowerCase();
  const d = clinicalCase.clinicalDomainTag.toLowerCase();
  return (
    s.includes('emergency') ||
    s.includes('urgent') ||
    s.includes('inpatient') ||
    s.includes('consult') ||
    d.includes('emergency') ||
    d.includes('toxicity') ||
    d.includes('delirium') ||
    d.includes('catatonia') ||
    d.includes('agranulocytosis') ||
    d.includes('withdrawal')
  );
}

export function buildSbarTemplate(): SbarHandoffDraft {
  return {
    situation: '',
    background: '',
    assessment: '',
    recommendation: '',
  };
}

export function buildSbarReference(
  clinicalCase: ClinicalCase,
  session: InterviewSessionState,
  formulation: FormulationSubmission,
): SbarHandoffDraft {
  const { patientProfile, hiddenDiagnosis } = clinicalCase;
  const expectedDx = clinicalCase.possibleDiagnoses.find(
    (d) => d.id === hiddenDiagnosis.primaryDiagnosisId,
  );
  const redFlags = session.discoveredClues
    .filter((c) => c.isRedFlag)
    .map((c) => c.label);
  const workups = clinicalCase.workupOptions
    .filter((w) => hiddenDiagnosis.recommendedWorkupIds.includes(w.id))
    .map((w) => w.label);

  return {
    situation: `Handing off ${patientProfile.name}, ${patientProfile.age}yo (${patientProfile.pronouns}) evaluated in ${patientProfile.setting} with chief complaint: ${clinicalCase.chiefComplaint}`,
    background: `Triage vitals: BP ${patientProfile.vitals.bp}, HR ${patientProfile.vitals.hr}, Temp ${patientProfile.vitals.temp}, SpO2 ${patientProfile.vitals.spo2}. Key elicited findings: ${redFlags.slice(0, 3).join('; ') || 'see transcript'}.`,
    assessment: `Working impression: ${expectedDx ? `${expectedDx.name} (${expectedDx.dsmCode})` : 'Acute evaluation'}. Safety stratification: ${hiddenDiagnosis.riskLevel} Risk (selected ${formulation.riskLevel}).`,
    recommendation: `Urgent next steps: ${workups.slice(0, 3).join('; ')}. Avoid contraindicated interventions; confirm disposition and monitoring level immediately.`,
  };
}

export function evaluateSbarHandoff(draft: SbarHandoffDraft): SoapCheckItem[] {
  return [
    {
      id: 'sbar-s',
      label: 'S (Situation): Identifies patient, setting, and acute concern',
      passed: draft.situation.trim().length >= 25,
    },
    {
      id: 'sbar-b',
      label: 'B (Background): Summarizes vitals, timeline, and pertinent red flags',
      passed: draft.background.trim().length >= 25,
    },
    {
      id: 'sbar-a',
      label: 'A (Assessment): States working diagnosis and acuity/safety risk level',
      passed: draft.assessment.trim().length >= 20,
    },
    {
      id: 'sbar-r',
      label: 'R (Recommendation): Specifies immediate stabilization, labs, or disposition',
      passed: draft.recommendation.trim().length >= 25,
    },
  ];
}

export function formatSbarMarkdown(
  clinicalCase: ClinicalCase,
  draft: SbarHandoffDraft,
): string {
  return [
    `# Acute Psychiatric / Medical SBAR Handoff`,
    `**Patient:** ${clinicalCase.patientProfile.name} (${clinicalCase.patientProfile.age}yo)`,
    '',
    `## S - Situation`,
    draft.situation || 'Pending',
    '',
    `## B - Background`,
    draft.background || 'Pending',
    '',
    `## A - Assessment`,
    draft.assessment || 'Pending',
    '',
    `## R - Recommendation`,
    draft.recommendation || 'Pending',
  ].join('\n');
}
