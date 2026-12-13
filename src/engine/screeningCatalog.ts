import {
  ClinicalCase,
  ScreeningAvailability,
  ScreeningToolFinding,
} from '../types/clinical';

export interface ScreeningCatalogEntry {
  abbreviation: string;
  toolName: string;
  domain: string;
  defaultScore: string;
  defaultSeverity: string;
  defaultFinding: string;
  defaultSignificance: string;
}

const INTAKE_ABBREVIATIONS = new Set([
  'PHQ-9',
  'GAD-7',
  'EPDS',
  'ISI',
  'SPIN',
  'SCOFF',
  'PHQ-A',
  'SCARED',
]);

export const SCREENING_TOOL_CATALOG: ScreeningCatalogEntry[] = [
  {
    abbreviation: 'PHQ-9',
    toolName: 'Patient Health Questionnaire-9',
    domain: 'Mood & Depression',
    defaultScore: '3 / 27',
    defaultSeverity: 'Minimal depressive symptoms',
    defaultFinding: 'No persistent depressed mood or anhedonia endorsed; Item 9 = 0.',
    defaultSignificance: 'Does not indicate a primary Major Depressive Episode.',
  },
  {
    abbreviation: 'GAD-7',
    toolName: 'Generalized Anxiety Disorder-7',
    domain: 'Anxiety',
    defaultScore: '3 / 21',
    defaultSeverity: 'Minimal anxiety symptoms',
    defaultFinding: 'Occasional situational worry without persistent hyperarousal.',
    defaultSignificance: 'Low likelihood of primary Generalized Anxiety Disorder.',
  },
  {
    abbreviation: 'MDQ',
    toolName: 'Mood Disorder Questionnaire',
    domain: 'Bipolar Spectrum',
    defaultScore: '1 / 13 endorsed',
    defaultSeverity: 'Negative bipolar screen',
    defaultFinding: 'No clustering of decreased need for sleep, pressured speech, or grandiosity.',
    defaultSignificance: 'Does not support lifetime hypomanic or manic episodes.',
  },
  {
    abbreviation: 'C-SSRS',
    toolName: 'Columbia-Suicide Severity Rating Scale',
    domain: 'Safety & Suicide Risk',
    defaultScore: '0 / 6 (Low Risk)',
    defaultSeverity: 'No suicidal ideation or behavior',
    defaultFinding: 'Denies passive wish to die, active ideation, intent, plan, and prior attempts.',
    defaultSignificance: 'Documents baseline low acute suicide risk when corroborated clinically.',
  },
  {
    abbreviation: 'AUDIT-C',
    toolName: 'Alcohol Use Disorders Identification Test-C',
    domain: 'Substance Use',
    defaultScore: '1 / 12',
    defaultSeverity: 'Negative hazardous drinking screen',
    defaultFinding: 'Infrequent social alcohol intake without binge episodes.',
    defaultSignificance: 'Unlikely primary alcohol-induced presentation.',
  },
  {
    abbreviation: 'AUDIT',
    toolName: 'Alcohol Use Disorders Identification Test',
    domain: 'Substance Use',
    defaultScore: '2 / 40',
    defaultSeverity: 'Low-risk alcohol use',
    defaultFinding: 'No tolerance, loss of control, or morning withdrawal reported.',
    defaultSignificance: 'Rules out moderate-to-severe Alcohol Use Disorder.',
  },
  {
    abbreviation: 'CIWA-Ar',
    toolName: 'Clinical Institute Withdrawal Assessment for Alcohol',
    domain: 'Withdrawal & Detox',
    defaultScore: '1 / 67',
    defaultSeverity: 'No active alcohol withdrawal',
    defaultFinding: 'No tremor, paroxysmal sweats, tactile disturbances, or agitation.',
    defaultSignificance: 'Acute alcohol withdrawal syndrome is not present.',
  },
  {
    abbreviation: 'COWS',
    toolName: 'Clinical Opiate Withdrawal Scale',
    domain: 'Withdrawal & Detox',
    defaultScore: '1 / 48',
    defaultSeverity: 'No active opioid withdrawal',
    defaultFinding: 'Normal pupil size, no piloerection, rhinorrhea, yawning, or GI distress.',
    defaultSignificance: 'Does not indicate acute opioid withdrawal.',
  },
  {
    abbreviation: 'DAST-10',
    toolName: 'Drug Abuse Screening Test-10',
    domain: 'Substance Use',
    defaultScore: '0 / 10',
    defaultSeverity: 'No drug-related problems reported',
    defaultFinding: 'Denies non-medical prescription or illicit substance misuse.',
    defaultSignificance: 'Low probability of primary Substance Use Disorder.',
  },
  {
    abbreviation: 'CUDIT-R',
    toolName: 'Cannabis Use Disorder Identification Test-R',
    domain: 'Substance Use',
    defaultScore: '0 / 32',
    defaultSeverity: 'Negative cannabis use disorder screen',
    defaultFinding: 'No recent or high-potency cannabis/THC concentrate use.',
    defaultSignificance: 'Cannabis-induced etiology not supported.',
  },
  {
    abbreviation: 'ASRS v1.1',
    toolName: 'Adult ADHD Self-Report Scale',
    domain: 'Neurodevelopmental',
    defaultScore: '1 / 6 Part A',
    defaultSeverity: 'Negative adult ADHD screen',
    defaultFinding: 'Concentration complaints are situational or acute rather than lifelong.',
    defaultSignificance: 'Does not support childhood-onset ADHD.',
  },
  {
    abbreviation: 'PCL-5',
    toolName: 'PTSD Checklist for DSM-5',
    domain: 'Trauma & Stressor',
    defaultScore: '10 / 80',
    defaultSeverity: 'Below PTSD clinical threshold',
    defaultFinding: 'No intrusive flashbacks, trauma avoidance, or marked hypervigilance.',
    defaultSignificance: 'Primary Posttraumatic Stress Disorder is unlikely.',
  },
  {
    abbreviation: 'Y-BOCS',
    toolName: 'Yale-Brown Obsessive Compulsive Scale',
    domain: 'Obsessive-Compulsive',
    defaultScore: '2 / 40',
    defaultSeverity: 'Subclinical obsessive-compulsive symptoms',
    defaultFinding: 'No time-consuming ego-dystonic obsessions or checking rituals.',
    defaultSignificance: 'Does not support primary Obsessive-Compulsive Disorder.',
  },
  {
    abbreviation: 'PDSS',
    toolName: 'Panic Disorder Severity Scale',
    domain: 'Anxiety & Panic',
    defaultScore: '2 / 28',
    defaultSeverity: 'Minimal panic symptoms',
    defaultFinding: 'No recurrent unexpected panic surges or agoraphobic avoidance.',
    defaultSignificance: 'Does not indicate primary Panic Disorder.',
  },
  {
    abbreviation: 'YMRS',
    toolName: 'Young Mania Rating Scale',
    domain: 'Bipolar Spectrum',
    defaultScore: '2 / 60',
    defaultSeverity: 'Euthymic / No current mania',
    defaultFinding: 'Normal speech rate, sleep need, thought stream, and motor activity.',
    defaultSignificance: 'No active manic or hypomanic state observed.',
  },
  {
    abbreviation: 'PANSS',
    toolName: 'Positive and Negative Syndrome Scale',
    domain: 'Psychosis',
    defaultScore: '32 / 210 (Baseline)',
    defaultSeverity: 'No active psychotic syndrome',
    defaultFinding: 'Intact reality testing without delusions, hallucinations, or formal thought disorder.',
    defaultSignificance: 'Does not support a primary schizophrenia-spectrum disorder.',
  },
  {
    abbreviation: 'MSI-BPD',
    toolName: 'McLean Screening Instrument for BPD',
    domain: 'Personality',
    defaultScore: '1 / 10',
    defaultSeverity: 'Negative borderline personality screen',
    defaultFinding: 'Stable identity, relationships, and no recurrent abandonment panic or NSSI.',
    defaultSignificance: 'Low likelihood of Borderline Personality Disorder.',
  },
  {
    abbreviation: 'ISI',
    toolName: 'Insomnia Severity Index',
    domain: 'Sleep',
    defaultScore: '5 / 28',
    defaultSeverity: 'No clinically significant primary insomnia',
    defaultFinding: 'Sleep disturbance, if present, is secondary or mild.',
    defaultSignificance: 'Not consistent with standalone severe Insomnia Disorder.',
  },
  {
    abbreviation: 'STOP-BANG',
    toolName: 'Obstructive Sleep Apnea Screen',
    domain: 'Sleep & Medical Mimics',
    defaultScore: '1 / 8',
    defaultSeverity: 'Low risk for obstructive sleep apnea',
    defaultFinding: 'No loud snoring, witnessed apneas, or neck circumference risk.',
    defaultSignificance: 'Low clinical suspicion for OSA.',
  },
  {
    abbreviation: 'MoCA',
    toolName: 'Montreal Cognitive Assessment',
    domain: 'Neurocognitive',
    defaultScore: '28 / 30',
    defaultSeverity: 'Normal global cognition',
    defaultFinding: 'Intact delayed recall, executive trails, naming, and orientation.',
    defaultSignificance: 'No objective neurodegenerative cognitive impairment.',
  },
  {
    abbreviation: 'CAM',
    toolName: 'Confusion Assessment Method',
    domain: 'Neurocognitive / Delirium',
    defaultScore: 'Negative (0 / 4)',
    defaultSeverity: 'No acute delirium',
    defaultFinding: 'Alert with intact sustained attention and non-fluctuating sensorium.',
    defaultSignificance: 'Rules out acute delirium at time of assessment.',
  },
  {
    abbreviation: 'Hunter Criteria',
    toolName: 'Hunter Serotonin Toxicity Criteria',
    domain: 'Medical Emergency',
    defaultScore: 'Negative',
    defaultSeverity: 'No serotonin toxicity',
    defaultFinding: 'No spontaneous or inducible clonus, ocular clonus, hyperthermia, or diaphoresis.',
    defaultSignificance: 'Does not meet criteria for Serotonin Syndrome.',
  },
  {
    abbreviation: 'AIMS',
    toolName: 'Abnormal Involuntary Movement Scale',
    domain: 'Movement / Extrapyramidal',
    defaultScore: '0 / 28',
    defaultSeverity: 'No tardive dyskinesia movements',
    defaultFinding: 'No orofacial, lingual, extremity, or truncal choreoathetoid movements.',
    defaultSignificance: 'Negative for abnormal involuntary movements.',
  },
  {
    abbreviation: 'BARS',
    toolName: 'Barnes Akathisia Rating Scale',
    domain: 'Movement / Extrapyramidal',
    defaultScore: '0 / 14',
    defaultSeverity: 'No akathisia observed',
    defaultFinding: 'No subjective inner motor restlessness or pacing/marching movements.',
    defaultSignificance: 'Negative for antipsychotic-induced akathisia.',
  },
  {
    abbreviation: 'BFCRS',
    toolName: 'Bush-Francis Catatonia Rating Scale',
    domain: 'Catatonia / Emergency',
    defaultScore: '0 / 69',
    defaultSeverity: 'No catatonic signs',
    defaultFinding: 'Normal spontaneous speech, movement, and absence of waxy flexibility or negativism.',
    defaultSignificance: 'Does not indicate catatonia.',
  },
  {
    abbreviation: 'FTND',
    toolName: 'Fagerstrom Test for Nicotine Dependence',
    domain: 'Substance Use',
    defaultScore: '0 / 10',
    defaultSeverity: 'No nicotine dependence',
    defaultFinding: 'Non-smoker / no daily nicotine vaping reported.',
    defaultSignificance: 'Nicotine dependence not present.',
  },
];

export function getScreeningAvailability(
  tool: ScreeningToolFinding,
): ScreeningAvailability {
  if (tool.availability) return tool.availability;
  return INTAKE_ABBREVIATIONS.has(tool.abbreviation) ? 'intake' : 'orderable';
}

export function getOrderableCatalogForCase(
  clinicalCase: ClinicalCase,
): Array<{ abbreviation: string; toolName: string; domain: string }> {
  const byAbbr = new Map<
    string,
    { abbreviation: string; toolName: string; domain: string }
  >();

  for (const entry of SCREENING_TOOL_CATALOG) {
    byAbbr.set(entry.abbreviation, {
      abbreviation: entry.abbreviation,
      toolName: entry.toolName,
      domain: entry.domain,
    });
  }

  for (const tool of clinicalCase.screeningTools ?? []) {
    if (getScreeningAvailability(tool) === 'orderable' && !byAbbr.has(tool.abbreviation)) {
      byAbbr.set(tool.abbreviation, {
        abbreviation: tool.abbreviation,
        toolName: tool.toolName,
        domain: clinicalCase.clinicalDomainTag,
      });
    }
  }

  return Array.from(byAbbr.values()).sort((a, b) =>
    a.abbreviation.localeCompare(b.abbreviation),
  );
}
