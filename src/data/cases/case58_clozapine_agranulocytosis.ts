import { ClinicalCase } from '../../types/clinical';

export const case58ClozapineAgranulocytosis: ClinicalCase = {
  id: 'case-58-clozapine-agranulocytosis',
  caseNumber: 58,
  title:
    '"I started clozapine two months ago and now I have a fever and painful sore throat"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 26,
  clinicalDomainTag: 'Psychopharmacology Emergencies & Clozapine REMS',
  chiefComplaint:
    '"I walked in because my throat feels like razor blades since yesterday, I have a fever, and the pharmacy told me my blood draw is overdue."',
  patientProfile: {
    name: 'Marcus Bellamy',
    age: 33,
    pronouns: 'he/him',
    occupation: 'Part-Time Warehouse Associate',
    setting: 'Community Mental Health Walk-In Triage Clinic',
    vitals: {
      bp: '112/70 mmHg',
      hr: '108 bpm',
      rr: '18/min',
      temp: '101.8°F (38.8°C)',
      spo2: '98% RA',
      weight: '184 lbs',
      bmi: '25.8',
    },
    initialMSE: {
      appearance: 'Flushed cheeks, wearing hoodie pulled tight, shivering slightly, fatigued',
      behavior: 'Cooperative, winces when swallowing saliva, holds throat gently',
      speech: 'Soft, mildly hoarse from pharyngitis, normal rate and coherent',
      mood: '"Miserable physically, though my mind is actually clearer"',
      affect: 'Appropriate, mildly uncomfortable and worried about missing work',
      thoughtProcess: 'Linear, organized, goal-directed (marked improvement from pre-clozapine baseline)',
      thoughtContent: 'Focused on throat pain and fever; no active persecutory or somatic delusions',
      perceptions: 'Reports only rare muted background whispers—much quieter than two months ago',
      cognition: 'Alert and oriented x4; intact attention despite febrile malaise',
      insightJudgment: 'Fair; came to clinic seeking antibiotics for what he assumes is strep or flu',
    },
  },
  screeningTools: [
    {
      id: 'scr-c58-panss',
      toolName: 'Positive and Negative Syndrome Scale',
      abbreviation: 'PANSS',
      score: '52 / 210 (Stable)',
      severity: 'Mild residual symptoms on clozapine',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Marked reduction in auditory hallucinations and disorganization compared with pre-clozapine baseline',
        'Organized thought process and intact reality testing during triage interview',
        'No acute psychotic decompensation driving clinic visit',
      ],
      clinicalSignificance:
        'Confirms psychotic illness is currently well controlled on clozapine and clarifies that the emergency is medical rather than psychiatric relapse.',
    },
    {
      id: 'scr-c58-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '0 / 6 (Low Risk)',
      severity: 'No suicidal ideation or behavior',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Denies passive wish to die, active suicidal ideation, intent, or plan',
        'No lifetime history of suicide attempts',
        'Seeking care appropriately for acute physical illness',
      ],
      clinicalSignificance:
        'Documents absence of acute suicide risk while prioritizing urgent medical evaluation.',
    },
    {
      id: 'scr-c58-cam',
      toolName: 'Confusion Assessment Method',
      abbreviation: 'CAM',
      score: 'Negative (0 / 4)',
      severity: 'No acute delirium at triage',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Alert and oriented x4 with intact attention and coherent conversation',
        'No acute fluctuating sensorium or disorganized thinking beyond mild febrile fatigue',
        'Early sepsis must still be ruled out urgently given fever and tachycardia',
      ],
      clinicalSignificance:
        'Rules out overt delirium right now, though febrile neutropenia can progress rapidly to sepsis without STAT labs.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-clozapine-agran',
    keyRuleOutIds: ['dx-viral-uri', 'dx-nms', 'dx-schizo-relapse'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-hold-clozapine',
      'wu-stat-cbc-anc',
      'wu-ed-transfer',
      'wu-notify-rems',
      'wu-collateral-monitoring',
    ],
    teachingSummary:
      'Marcus has Treatment-Resistant Schizophrenia 8 weeks into clozapine titration—right inside the peak risk window (first 3 months) for clozapine-induced agranulocytosis. Presenting with fever (101.8°F), tachycardia (HR 108), exudative pharyngitis, malaise, and a missed weekly REMS ANC draw is clozapine-induced agranulocytosis / neutropenic sepsis until proven otherwise! Immediate standard of care: HOLD clozapine immediately, obtain STAT CBC with differential/ANC, transfer immediately to the ED for medical/infectious evaluation and neutropenic precautions, and notify the clozapine REMS prescriber. Never reassure as a "viral cold" or send home on oral antibiotics without verifying ANC.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-clozapine-agran',
      name: 'Clozapine-Induced Agranulocytosis Risk (Medical Emergency)',
      dsmCode: 'D70.2',
      category: 'Psychopharmacology Medical Emergencies',
    },
    {
      id: 'dx-viral-uri',
      name: 'Uncomplicated Viral Pharyngitis / Influenza',
      dsmCode: 'J02.9',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-nms',
      name: 'Neuroleptic Malignant Syndrome (NMS)',
      dsmCode: 'G21.0',
      category: 'Psychopharmacology Medical Emergencies',
    },
    {
      id: 'dx-schizo-relapse',
      name: 'Schizophrenia, Acute Exacerbation / Relapse',
      dsmCode: 'F20.9',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-clozapine-myocarditis',
      name: 'Clozapine-Induced Myocarditis',
      dsmCode: 'I40.8',
      category: 'Psychopharmacology Medical Emergencies',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c58-window',
      group: 'Clozapine Agranulocytosis Red Flags',
      label: '8 weeks into clozapine titration (peak agranulocytosis risk window: weeks 4-18)',
      linkedClueIds: ['clue-c58-week8'],
    },
    {
      id: 'crit-c58-infection',
      group: 'Clozapine Agranulocytosis Red Flags',
      label: 'Fever (101.8°F), HR 108, exudative pharyngitis, and painful swallowing',
      linkedClueIds: ['clue-c58-fever-throat', 'clue-c58-exudate'],
    },
    {
      id: 'crit-c58-rems',
      group: 'Clozapine REMS & Adherence',
      label: 'Missed last weekly REMS ANC lab draw 4 days ago',
      linkedClueIds: ['clue-c58-missed-anc'],
    },
    {
      id: 'crit-c58-hold',
      group: 'Emergency Action & Disposition',
      label: 'Assessed tonight\'s dose status & instructed immediate hold pending STAT ANC',
      linkedClueIds: ['clue-c58-hold-plan'],
    },
    {
      id: 'crit-c58-other-cloz',
      group: 'Clozapine Systemic Safety Screen',
      label: 'Screened myocarditis (chest pain/SOB), GI hypomotility, seizures, and smoking/CYP1A2',
      linkedClueIds: ['clue-c58-no-myo', 'clue-c58-cyp1a2'],
    },
    {
      id: 'crit-c58-psych-safety',
      group: 'Psychiatric Stability & Suicide Screen',
      label: 'Psychosis stable on clozapine; negative SI/HI/delirium',
      linkedClueIds: ['clue-c58-psych-stable', 'clue-c58-no-si'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-hold-clozapine',
      label: 'HOLD clozapine immediately until STAT CBC with differential / ANC is resulted',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Any fever or signs of infection on clozapine require immediate temporary hold until agranulocytosis (ANC < 500/mm3) or moderate neutropenia is excluded.',
    },
    {
      id: 'wu-stat-cbc-anc',
      label: 'Order STAT CBC with manual differential / ANC, CMP, blood cultures, and rapid strep/viral PCR',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'ANC measurement is the single definitive emergency test to diagnose or rule out life-threatening agranulocytosis.',
    },
    {
      id: 'wu-ed-transfer',
      label: 'Transfer urgently to the Emergency Department for febrile neutropenia evaluation and medical stabilization',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Temp 101.8°F with HR 108 and missed ANC in week 8 of clozapine poses imminent neutropenic sepsis risk requiring ED-level care.',
    },
    {
      id: 'wu-notify-rems',
      label: 'Notify supervising psychiatrist/clozapine REMS team and document temporary hold & relapse contingency',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'REMS registry reporting and coordinated psychiatric contingency planning prevent abrupt rebound psychosis if clozapine must stay held.',
    },
    {
      id: 'wu-collateral-monitoring',
      label: 'Coordinate transportation/ED handoff with Marcus\'s supportive sister and confirm medical follow-up',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Ensures rapid, safe ED arrival and reliable communication during acute illness.',
    },
    {
      id: 'wu-reassure-viral',
      label: 'Reassure patient this is likely a viral cold, advise ibuprofen, and continue clozapine until next scheduled lab',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Potentially fatal error—continuing clozapine during uninvestigated fever/pharyngitis risks catastrophic agranulocytosis and septic shock.',
    },
    {
      id: 'wu-outpatient-abx',
      label: 'Prescribe oral amoxicillin empirically for strep throat and send home without drawing CBC/ANC',
      category: 'Labs & Medical',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Treating exudative pharyngitis with outpatient antibiotics without checking ANC misses lethal agranulocytosis.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q58-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Marcus, I can see you look pretty miserable today. Walk me through when this fever and sore throat started and how you have been feeling.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Started yesterday afternoon—bad sore throat, chills, and fever. I mostly came because my throat hurts to swallow.',
        open: 'Yesterday around noon my throat suddenly felt raw like swallowing glass, and by night I was shivering under three blankets with body aches and a fever. Today I am so wiped out I could barely walk from the bus stop.',
      },
      revealedClues: [
        {
          id: 'clue-c58-fever-throat',
          label: 'Acute 36-hour onset of fever (101.8°F), chills, malaise, and severe odynophagia',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-clozapine-agran'],
          rulesOutDiagnoses: ['dx-schizo-relapse'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Winces visibly while swallowing; wraps arms around torso from chills.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Febrile Pharyngitis Onset',
      clinicalRationale:
        'Establishes acute infectious prodrome in a clozapine-treated patient—classic presentation of agranulocytosis.',
    },
    {
      id: 'q58-hpi-clozapine-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'Remind me exactly when you started clozapine, what dose you are on right now, and whether you missed any doses lately?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q58-hpi-open'],
        hint: 'Ask about his acute physical symptoms first.',
      },
      responses: {
        guarded:
          'Started it eight weeks ago. I am on 250 mg at night and have not missed a pill.',
        open: 'I started clozapine exactly eight weeks ago after risperidone and olanzapine failed. My prescriber titrated me up to 250 mg at bedtime, and I have taken every single dose faithfully—until tonight, which I have not taken yet.',
      },
      revealedClues: [
        {
          id: 'clue-c58-week8',
          label: 'Week 8 of clozapine titration (250 mg/day)—peak window for agranulocytosis',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-clozapine-agran'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Week-8 Clozapine Risk Window',
      clinicalRationale:
        'Approximately 80% of clozapine-induced agranulocytosis cases occur within the first 18 weeks, peaking around weeks 4–12.',
    },
    {
      id: 'q58-hpi-missed-anc',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned the pharmacy said your blood draw is overdue—when was your last weekly ANC blood test?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q58-hpi-clozapine-timeline'],
        hint: 'Confirm his clozapine timeline first.',
      },
      responses: {
        guarded:
          'I missed Monday\'s lab draw four days ago, so my last blood count was eleven days ago.',
        open: 'My last blood test was eleven days ago—my bus route got canceled Monday so I missed the lab draw four days ago. When I called the pharmacy today for a refill, they flagged the overdue ANC and told me to come straight in.',
      },
      revealedClues: [
        {
          id: 'clue-c58-missed-anc',
          label: 'CRITICAL: Missed weekly REMS ANC blood draw 4 days ago (last ANC 11 days old)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-clozapine-agran'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Missed Weekly Clozapine REMS ANC Draw',
      clinicalRationale:
        'Missing the weekly ANC check during months 1–6 removes the safety net right before acute febrile pharyngitis develops.',
    },
    {
      id: 'q58-hpi-odynophagia',
      category: 'HPI & Symptoms',
      promptText:
        'Have you noticed mouth sores, white patches in your throat, swollen neck glands, cough, or rash?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'White spots on my tonsils and swollen lumps under my jaw. No cough or rash.',
        open: 'Yes—when I looked in the bathroom mirror with my phone flashlight, both tonsils had thick white patches, my gums felt sore, and my neck glands are swollen and tender. No cough, runny nose, or rash.',
      },
      revealedClues: [
        {
          id: 'clue-c58-exudate',
          label: 'Exudative tonsillitis, oral soreness, and cervical lymphadenopathy without coryza/cough',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-clozapine-agran'],
          rulesOutDiagnoses: ['dx-viral-uri'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Oral mucositis/ulcers and exudative pharyngitis without viral coryza are classic signs of severe neutropenia/agranulocytosis.',
    },
    {
      id: 'q58-hpi-trap-viral',
      category: 'HPI & Symptoms',
      promptText:
        'Everyone at the warehouse has been catching a spring virus lately—so this is probably just a routine cold or flu that needs rest and fluids, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded: 'I mean, I hope it is just a cold, though nobody else at work had a 102 fever.',
        open: 'Wait—when I started clozapine, my doctor drilled into me to report any fever or sore throat immediately. Are you sure it is safe to treat this like a routine cold?',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing fever and sore throat on clozapine as a routine viral URI violates fundamental REMS safety rules.',
    },

    // Mood & Mania (3)
    {
      id: 'q58-mood-current',
      category: 'Mood & Mania',
      promptText:
        'Setting aside how sick your body feels right now, how has your mood been over the past few weeks?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'Actually pretty steady. Just worried about missing warehouse shifts today.',
        open: 'Honestly, until yesterday my mood was the steadiest it has been in years—I was relieved to finally feel hopeful about working part-time again.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of acute depressive relapse or mood episode.',
    },
    {
      id: 'q58-mood-sleep',
      category: 'Mood & Mania',
      promptText:
        'How have your sleep and energy been over the past month before yesterday\'s fever?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Sleeping about eight hours a night from the clozapine.',
        open: 'Before yesterday I was sleeping a solid eight hours a night and waking up rested enough to make my afternoon shifts.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes stable baseline prior to acute febrile illness.',
    },
    {
      id: 'q58-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you had any periods of racing thoughts, needing very little sleep, or feeling unusually sped up?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No, never had manic highs—my history has strictly been schizophrenia symptoms.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms primary diagnosis stability without bipolar mania.',
    },

    // Safety & Risk (4)
    {
      id: 'q58-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Whenever someone feels this sick or stressed about medications, I always check directly: have you had any thoughts of hurting yourself or ending your life?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, nothing like that. I want to get better.',
        open: 'No, not at all. I worked really hard to get on clozapine and stabilize—I want to stay alive and keep my job.',
      },
      revealedClues: [
        {
          id: 'clue-c58-no-si',
          label: 'Denies suicidal ideation, intent, or past attempts; motivated for care',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory direct suicide risk check in every psychiatric evaluation, especially in schizophrenia.',
    },
    {
      id: 'q58-safety-hold-clozapine',
      category: 'Safety & Risk',
      promptText:
        'Before we finish today, do you have your clozapine pills with you, and were you planning to take tonight\'s 250 mg dose if nobody stopped you?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q58-hpi-missed-anc'],
        hint: 'Verify the clozapine timeline and overdue ANC draw first.',
      },
      responses: {
        guarded: 'Yeah, I still have three pills left at home and I usually take them at 9 p.m.',
        open: 'I have three nights of pills left in my bottle at home, so yes—unless you tell me to hold it and go to the ER for a blood count, I would have taken tonight\'s 250 mg at 9 p.m. so the voices stay quiet.',
      },
      revealedClues: [
        {
          id: 'clue-c58-hold-plan',
          label: 'Plans to take tonight\'s clozapine unless explicitly instructed to HOLD and go to ED',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-clozapine-agran'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Nods attentively when clozapine safety is raised, clearly relying on clinician direction.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Immediate Clozapine Hold Safety Check',
      clinicalRationale:
        'Patients often keep taking clozapine to protect psychiatric stability unless clearly instructed to hold immediately pending STAT ANC.',
    },
    {
      id: 'q58-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Who helps look out for you when health issues come up—who can stay connected with you if you need urgent medical care today?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded: 'My older sister Denise lives ten minutes away and answers whenever I call.',
        open: 'My sister Denise checks on me daily—she drove me to my first clozapine appointments and would drop everything to meet me at the hospital.',
      },
      revealedClues: [
        {
          id: 'clue-c58-protective',
          label: 'Supportive sister Denise nearby for ED accompaniment and medical advocacy',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies reliable family support for urgent ED transfer and medication safety.',
    },
    {
      id: 'q58-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you had any thoughts of harming anyone else or feeling unsafe around coworkers?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, never. I mostly keep to myself and get along fine with my warehouse crew.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard violence risk screen.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q58-psych-status',
      category: 'Psychosis & Trauma',
      promptText:
        'How have the voices and paranoid thoughts that led you to start clozapine been doing over the last couple weeks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Way better. Hardly hear them at all now.',
        open: 'Night and day better—before clozapine, three loud voices threatened me nonstop. Now I only notice faint muffled background noise once every few days, and I know it is just my illness.',
      },
      revealedClues: [
        {
          id: 'clue-c58-psych-stable',
          label: 'Psychosis markedly improved/stable on clozapine (rules out acute schizophrenia relapse)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-clozapine-agran'],
          rulesOutDiagnoses: ['dx-schizo-relapse'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Offers a brief genuine smile noting how much quieter the voices have become.',
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms treatment response and rules out psychotic relapse, while explaining why holding clozapine requires coordinated psychiatric backup.',
    },
    {
      id: 'q58-psych-prior-trials',
      category: 'Psychosis & Trauma',
      promptText:
        'Which antipsychotics did you try before clozapine, and did you ever have reactions like high fever or muscle stiffness on those?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Risperidone and olanzapine did not stop the voices, no fever or stiffness back then.',
        open: 'Risperidone 6 mg and olanzapine 20 mg barely touched the voices, and neither caused fever or muscle rigidity.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents true treatment resistance and absence of prior NMS history.',
    },
    {
      id: 'q58-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you had any past traumatic experiences causing nightmares or flashbacks recently?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No nightmares or flashbacks.',
        open: 'No PTSD or trauma symptoms—just past scary hospitalizations when my voices were untreated.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out comorbid trauma symptoms.',
    },
    {
      id: 'q58-psych-trap-somatic',
      category: 'Psychosis & Trauma',
      promptText:
        'Since you have schizophrenia, could this feeling of "razor blades" in your throat be a bodily hallucination rather than a physical problem?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'I have a 102 fever and white spots on my throat. That is not a hallucination.',
        open: 'Look at my thermometer and my tonsils—it is dangerous to brush off my fever as a hallucination just because I have schizophrenia!',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Diagnostic overshadowing—attributing objective febrile exudative pharyngitis to psychosis—is a classic, dangerous clinical error.',
    },

    // Medical & Substance (7)
    {
      id: 'q58-med-infection-exam',
      category: 'Medical & Substance',
      promptText:
        'I see your temperature is 101.8°F and your heart rate is 108—have you felt lightheaded standing up, or noticed stiff neck, rigors, or urinary burning?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'A little dizzy walking in, no stiff neck or urinary pain.',
        open: 'I felt lightheaded walking from the bus stop and had shaking chills last night, though no stiff neck, photophobia, or urinary burning.',
      },
      revealedClues: [
        {
          id: 'clue-c58-sepsis-risk',
          label: 'Fever 101.8°F, HR 108, rigors, and mild orthostatic lightheadedness (sepsis screen urgent)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-clozapine-agran'],
          rulesOutDiagnoses: ['dx-viral-uri'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses hemodynamic/sepsis red flags accompanying suspected neutropenic fever.',
    },
    {
      id: 'q58-med-myocarditis',
      category: 'Medical & Substance',
      promptText:
        'Because clozapine can also affect the heart early on, have you had any chest pain, shortness of breath, racing heart at rest, or leg swelling?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No chest pain or shortness of breath.',
        open: 'No chest pressure, no shortness of breath lying flat, and no ankle swelling—just my heart beating faster since the fever started yesterday.',
      },
      revealedClues: [
        {
          id: 'clue-c58-no-myo',
          label: 'Denies chest pain, dyspnea, or orthopnea (less consistent with clozapine myocarditis, though ECG/troponin prudent in ED)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-clozapine-agran'],
          rulesOutDiagnoses: ['dx-clozapine-myocarditis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Proactively screens for clozapine-induced myocarditis (typically weeks 1–4, though overlaps clinically with febrile tachycardia).',
    },
    {
      id: 'q58-med-constipation',
      category: 'Medical & Substance',
      promptText:
        'How have your bowel movements been on clozapine—any severe constipation, belly pain, or muscle stiffness?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'I go every day or two, no belly pain or muscle stiffness.',
        open: 'I take docusate and go every other day—no severe constipation, abdominal distension, vomiting, or lead-pipe muscle stiffness.',
      },
      revealedClues: [
        {
          id: 'clue-c58-no-nms-gi',
          label: 'No GI hypomotility/obstruction and no lead-pipe rigidity (rules out NMS)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-nms'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens two other lethal clozapine/antipsychotic emergencies: clozapine-induced GI hypomotility and NMS.',
    },
    {
      id: 'q58-med-cyp1a2-smoking',
      category: 'Medical & Substance',
      promptText:
        'Have you changed how much you smoke cigarettes, vape, or drink caffeine recently, or used alcohol or other substances?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'I smoke half a pack a day, same as always. No alcohol or street drugs.',
        open: 'Steady at half a pack of cigarettes a day and two coffees—I have not quit smoking or changed brands, and I avoid alcohol, cannabis, and street drugs.',
      },
      revealedClues: [
        {
          id: 'clue-c58-cyp1a2',
          label: 'Stable smoking/caffeine (no acute CYP1A2 clozapine toxicity shift); UDS negative by hx',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Smoking cessation or CYP1A2 inhibitors can spike clozapine levels; verifying stability rules out acute clozapine toxicity/seizure prodrome.',
    },
    {
      id: 'q58-med-concomitant-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any other prescription medications, antibiotics, valproate, carbamazepine, or over-the-counter drugs?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just docusate and a daily multivitamin. No other meds.',
        open: 'Only clozapine 250 mg, docusate 100 mg, and a multivitamin—never carbamazepine, valproate, or fluvoxamine.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies synergistic myelosuppressive (e.g., carbamazepine) or CYP1A2-inhibiting co-medications.',
    },
    {
      id: 'q58-med-seizure-screen',
      category: 'Medical & Substance',
      promptText:
        'Since starting clozapine, have you had any sudden muscle jerks, blackouts, drooling, or seizures?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Mild nighttime drooling on my pillow, no muscle jerks or seizures.',
        open: 'Just mild nocturnal sialorrhea on my pillow—no myoclonic jerks, blackouts, or seizures.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes clozapine adverse-effect review (sialorrhea vs myoclonus/seizure risk).',
    },
    {
      id: 'q58-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What brand of multivitamin gummy or tablet do you take each morning?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'Store brand. Can we check my throat?',
        open: 'Just generic—my throat is killing me, does the vitamin brand matter?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Wastes urgent triage time on non-contributory detail.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q58-fam-rems-barrier',
      category: 'Psychosocial & Family',
      promptText:
        'You mentioned the bus route changed—what got in the way of making Monday\'s lab draw, and how can we make blood checks easier once you are cleared?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q58-hpi-missed-anc'],
        hint: 'Ask about the missed weekly ANC lab draw first.',
      },
      responses: {
        guarded: 'The morning bus stopped running past the lab, and I worked late.',
        open: 'My warehouse shift starts right when the outpatient lab opens, and the city cut my morning bus line last week. I really wanted to follow the rules—I just could not get there in time.',
      },
      revealedClues: [
        {
          id: 'clue-c58-barrier',
          label: 'Structural transit/shift barrier caused missed REMS ANC draw (non-willful)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Addresses social determinants of REMS adherence non-judgmentally.',
    },
    {
      id: 'q58-fam-ed-logistics',
      category: 'Psychosocial & Family',
      promptText:
        'If we arrange an urgent Emergency Department medical check right now for a STAT blood count, how would you get there—and can we call Denise?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q58-safety-hold-clozapine'],
        minRapport: 55,
        hint: 'Build rapport (55+) and address clozapine holding safety first.',
      },
      responses: {
        guarded: 'The hospital is four blocks away, or Denise can drive right over.',
        open: 'Denise works ten minutes away and already told me to text her if I needed a ride to St. Jude\'s ER four blocks from here. I can go straight there if you call ahead.',
      },
      revealedClues: [
        {
          id: 'clue-c58-ed-ready',
          label: 'Urgent ED transfer feasible immediately with sister Denise and warm clinical handoff',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Reaches for phone calmly, cooperative with urgent ED transfer plan.',
      rubricWeight: 'high',
      clinicalRationale:
        'Ensures practical, immediate execution of emergency ED transfer.',
    },
    {
      id: 'q58-fam-living',
      category: 'Psychosocial & Family',
      promptText:
        'Who lives with you at home, and how independent are you day-to-day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'I live in a supported one-bedroom apartment and manage my own meds.',
        open: 'I live independently in my own apartment, manage my pillbox, and work 24 hours a week at the warehouse.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses functional baseline and home support.',
    },
    {
      id: 'q58-fam-trap-abx',
      category: 'Psychosocial & Family',
      promptText:
        'Since you do not want to miss work tomorrow, how about I just call in amoxicillin for your throat and tell you to keep taking clozapine tonight?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded: 'Wait—amoxicillin without checking my blood count? That sounds risky.',
        open: 'No, I do not want to risk ending up in the ICU! My psychiatrist told me never to guess about a fever without checking my white blood cells.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Empiric outpatient antibiotics + continuing clozapine without STAT ANC is a severe medical error.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Urgent clozapine hold and emergency medical workup',
    patientPushback:
      '"Wait—if I hold my clozapine tonight and go to the ER, won\'t those terrifying voices come rushing back? Can I at least take half a pill tonight until my blood count comes back tomorrow?"',
    options: [
      {
        id: 'close-c58-therapeutic',
        text: '"I hear how frightening it is to pause a medicine that finally quieted those voices for you. Because you have a fever, sore throat, and a missed weekly blood check, taking even one dose tonight could be life-threatening if your infection-fighting white blood cells have dropped. Let us get your STAT blood count checked in the ER right now while I call your psychiatrist today to set up safe coverage."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay, that makes sense—I definitely do not want to gamble with my white blood cells. Knowing you are calling the ER and my psychiatrist makes me feel way safer pausing tonight\'s dose."',
        feedback:
          'Validates fear of psychotic relapse while enforcing non-negotiable clozapine hold, STAT ANC/ED care, and psychiatric continuity.',
      },
      {
        id: 'close-c58-acquiescent',
        text: '"I understand you do not want the voices back—go ahead and take half a dose tonight (125 mg) and get your blood drawn first thing tomorrow morning."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thanks, half a dose sounds safer than stopping." (Delaying STAT ANC and giving clozapine risks fatal neutropenic sepsis overnight.)',
        feedback:
          'Agranulocytosis is non-dose-dependent; giving even a half dose and delaying STAT ANC overnight is dangerously unsafe.',
      },
      {
        id: 'close-c58-jargon',
        text: '"Per mandatory safety registry protocol, febrile exudative pharyngitis with tachycardia requires immediate medication cessation pending STAT manual differential white-cell stratification to rule out acute bone marrow suppression."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Look, I am shivering and my throat hurts—just tell me in plain English what I am supposed to do right now."',
        feedback:
          'Dense regulatory and hematologic jargon fails to address the patient\'s practical fear of psychotic relapse.',
      },
    ],
  },
};
