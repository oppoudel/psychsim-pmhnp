import { ClinicalCase } from '../../types/clinical';

export const case15SchizophreniaFirstEpisode: ClinicalCase = {
  id: 'case-15-schizophrenia-first-episode',
  caseNumber: 15,
  title: '"My coworkers are tapping my phone and talking about me in code"',
  difficulty: 'Intermediate',
  estimatedMinutes: 17,
  timeBudgetMinutes: 28,
  clinicalDomainTag: 'First-Episode Psychosis & Differential',
  chiefComplaint:
    '"My coworkers at the warehouse are tapping my phone and talking about me in code over the intercom—my brother made me come here."',
  patientProfile: {
    name: 'Marcus Vance',
    age: 22,
    pronouns: 'he/him',
    occupation: 'Former Computer Science Student / Part-Time Warehouse Associate',
    setting: 'Outpatient First-Episode Psychosis Clinic — Accompanied by Brother',
    vitals: {
      bp: '122/78 mmHg',
      hr: '88 bpm',
      rr: '16/min',
      temp: '98.5°F (36.9°C)',
      spo2: '99% RA',
      weight: '156 lbs',
      bmi: '21.8',
    },
    initialMSE: {
      appearance: 'Hoodie pulled up, slightly disheveled hair, minimal grooming effort',
      behavior: 'Guarded, scans hallway door periodically, limited eye contact, psychomotor slowing',
      speech: 'Soft, monotone, brief pauses before answering, normal rate',
      mood: '"Tense and worn out"',
      affect: 'Blunted/restricted, mildly suspicious, incongruently flat when describing fear',
      thoughtProcess: 'Mostly linear when engaged, occasional vague or circumstantial phrasing',
      thoughtContent:
        'Persecutory delusions (phone tapping, warehouse intercom codes); ideas of reference; denies violent intent',
      perceptions: 'Appears intermittently preoccupied; auditory hallucinations under investigation',
      cognition: 'Alert and oriented x4; mild subjective difficulty sustaining attention',
      insightJudgment: 'Poor regarding psychotic nature of beliefs; fair willingness to accept help for stress/sleep',
    },
  },
  screeningTools: [
    {
      id: 'scr-c15-panss',
      toolName: 'Positive and Negative Syndrome Scale',
      abbreviation: 'PANSS',
      score: '86 (Pos 24, Neg 23, Gen 39)',
      severity: 'Moderately ill across positive and negative symptom domains',
      status: 'positive',
      keyFindings: [
        'Elevated Positive scale (24/49): persecutory delusions (phone tapping, intercom codes), ideas of reference, thought broadcasting, and running-commentary auditory hallucinations',
        'Elevated Negative scale (23/49): blunted affect, avolition, social withdrawal, and monotone speech',
        'General Psychopathology (39/112) reflects guardedness, hypervigilant insomnia, and limited diagnostic insight',
      ],
      clinicalSignificance:
        'Quantifies concurrent positive and negative psychosis severity for First-Episode Schizophrenia and establishes an objective baseline for low-dose SGA response tracking.',
    },
    {
      id: 'scr-c15-pqb',
      toolName: 'Prodromal Questionnaire-Brief',
      abbreviation: 'PQ-B',
      score: '15 / 21 items (Distress: 58 / 105)',
      severity: 'Strongly positive psychosis spectrum screen with high distress',
      status: 'positive',
      keyFindings: [
        'High distress across suspiciousness, ideas of reference, thought broadcasting, and perceptual abnormalities',
        'Documents 8 months of continuous disturbance (6-month prodromal negative/functional decline plus 2-month active psychosis)',
        'Marked academic and social drop from 3.7 computer science GPA and intramural soccer to college withdrawal',
      ],
      clinicalSignificance:
        'Confirms >= 6 months of continuous disturbance (prodrome plus active phase), distinguishing Schizophrenia (F20.9) from Schizophreniform Disorder and supporting Coordinated Specialty Care.',
    },
    {
      id: 'scr-c15-cdss',
      toolName: 'Calgary Depression Scale for Schizophrenia',
      abbreviation: 'CDSS',
      score: '4 / 27',
      severity: 'Negative for comorbid Major Depressive Episode (cutoff >= 6)',
      status: 'negative',
      keyFindings: [
        'Low ratings for primary depressed mood, pathological guilt, and diurnal depressive variation; affect is blunted rather than tearful',
        'Item 8 (suicide) = 1 (mild passive thought to shut off brain during 3 a.m. insomnia without active intent, plan, or command voices)',
        'Absence of mood episodes prior to psychosis onset alongside negative UDS (>12 months sober)',
      ],
      clinicalSignificance:
        'Differentiates negative symptoms and sleep-deprived exhaustion from primary MDD with Psychotic Features while flagging passive SI for collaborative safety planning.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-schizophrenia',
    keyRuleOutIds: ['dx-schizophreniform', 'dx-substance-psychosis', 'dx-mdd-psychotic'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-uds-labs',
      'wu-brain-mri',
      'wu-sga-csc',
      'wu-safety-plan',
      'wu-collateral-brother',
    ],
    teachingSummary:
      'Marcus meets DSM-5-TR criteria for Schizophrenia, First Episode (F20.9). Although active persecutory delusions and running-commentary auditory hallucinations began 2 months ago, careful longitudinal history reveals a 6-month prodrome of negative symptoms and functional decline (avolition, blunted affect, dropping out of computer science classes)—yielding 8 months of continuous disturbance (>=6 months required for Schizophrenia vs. 1-6 months for Schizophreniform Disorder). Clinic UDS is negative and he denies recent cannabis/stimulants, ruling out substance-induced psychosis. Mood episodes are absent, ruling out MDD with psychotic features and Bipolar I. Best-practice care uses non-confrontational validation of distress, medical/neurologic workup, low-dose second-generation antipsychotic initiation, and Coordinated Specialty Care (CSC).',
  },
  possibleDiagnoses: [
    {
      id: 'dx-schizophrenia',
      name: 'Schizophrenia, First Episode',
      dsmCode: 'F20.9',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-schizophreniform',
      name: 'Schizophreniform Disorder',
      dsmCode: 'F20.81',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-substance-psychosis',
      name: 'Substance/Medication-Induced Psychotic Disorder',
      dsmCode: 'F19.959',
      category: 'Substance-Related Disorders',
    },
    {
      id: 'dx-mdd-psychotic',
      name: 'Major Depressive Disorder with Psychotic Features',
      dsmCode: 'F32.3',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-bipolar1',
      name: 'Bipolar I Disorder, Current Episode Manic with Psychotic Features',
      dsmCode: 'F31.2',
      category: 'Bipolar and Related Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit15-positive-delusions',
      group: 'Criterion A (Active Psychotic Symptoms >=1 mo)',
      label: 'Persecutory delusions & ideas of reference (phone tapping, intercom codes) x 2 months',
      linkedClueIds: ['clue15-persecutory-delusion', 'clue15-delusion-details'],
    },
    {
      id: 'crit15-positive-ah',
      group: 'Criterion A (Active Psychotic Symptoms >=1 mo)',
      label: 'Running-commentary auditory hallucinations (two male voices)',
      linkedClueIds: ['clue15-running-commentary'],
    },
    {
      id: 'crit15-negative',
      group: 'Criterion A & B (Negative Symptoms & Decline)',
      label: 'Negative symptoms (avolition, blunted affect, social withdrawal) & college dropout',
      linkedClueIds: ['clue15-negative-sx', 'clue15-college-dropout'],
    },
    {
      id: 'crit15-duration-6mo',
      group: 'Criterion C (>=6 Months Total Disturbance)',
      label: '8-month total duration (6-month prodrome + 2-month active psychosis)',
      linkedClueIds: ['clue15-8mo-timeline'],
    },
    {
      id: 'crit15-ruleout-mood-sub',
      group: 'Rule-Outs (Mood, Substance, Medical)',
      label: 'No primary MDE/mania; UDS negative & zero recent cannabis/stimulant use',
      linkedClueIds: ['clue15-no-mde', 'clue15-no-mania', 'clue15-uds-neg'],
    },
    {
      id: 'crit15-safety',
      group: 'Safety & Collateral',
      label: 'Assessed retaliation/violence risk, command AH, passive SI, means, & brother collateral',
      linkedClueIds: ['clue15-no-violence', 'clue15-no-commands', 'clue15-brother-collateral'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-uds-labs',
      label: 'Order Urine Drug Screen (verify negative), CBC, CMP, TSH, Vitamin B12, RPR, and HIV screen',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Essential baseline medical workup for first-episode psychosis to rule out toxic/metabolic/infectious mimics and establish pre-antipsychotic metabolic baselines.',
    },
    {
      id: 'wu-brain-mri',
      label: 'Obtain Brain MRI without contrast to rule out structural or neurologic mimics',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Standard first-episode psychosis evaluation includes neuroimaging when clinically indicated to exclude mass lesions, demyelination, or encephalitis.',
    },
    {
      id: 'wu-sga-csc',
      label: 'Start low-dose second-generation antipsychotic (e.g., Risperidone or Aripiprazole) and refer to Coordinated Specialty Care (CSC)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Early SGA initiation ("start low, go slow" in FEP) combined with multidisciplinary CSC (therapy, family psychoeducation, supported education) yields optimal functional outcomes.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Create collaborative safety plan targeting paranoia-related distress and schedule 72-hour follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Addresses distress from running-commentary voices and ensures early monitoring of medication tolerability and safety.',
    },
    {
      id: 'wu-collateral-brother',
      label: 'Obtain consent for brother\'s collateral history and offer family psychoeducation',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Family collateral confirms the 6-month prodromal decline and strengthens home support and medication adherence.',
    },
    {
      id: 'wu-confront-delusion',
      label: 'Confront Marcus directly that his phone is not tapped and insist he admit he is delusional',
      category: 'Collateral & Assessment',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: arguing with fixed delusions escalates defensiveness and paranoia, fracturing alliance; validate the emotional distress without endorsing the delusion.',
    },
    {
      id: 'wu-stimulant-ssri',
      label: 'Prescribe Methylphenidate for poor academic focus and Fluoxetine monotherapy',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: dopamine-enhancing stimulants worsen acute psychosis, and antidepressant monotherapy fails to treat primary psychotic illness.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q15-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in with your brother today, Marcus. I want to hear your side directly—what has been going on at work and in your day-to-day life?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 8,
      responses: {
        guarded:
          'I just feel like people at the warehouse are watching me. My brother thinks I am crazy, so he dragged me here.',
        open: 'For the last two months, people on my shift have been messing with me—tapping my phone, dropping coded remarks over the warehouse intercom about what I did in my room. It is exhausting never getting a break.',
      },
      revealedClues: [
        {
          id: 'clue15-persecutory-delusion',
          label: '2 months of persecutory delusions (phone tapping, coded intercom messages)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-schizophrenia', 'dx-schizophreniform'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Glances briefly toward clinic door; voice tightens when mentioning warehouse intercom.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Non-Judgmental Open HPI',
      clinicalRationale:
        'Inviting the patient\'s own perspective without endorsing or challenging the delusion establishes alliance with a guarded psychotic patient.',
    },
    {
      id: 'q15-hpi-timeline-prodrome',
      category: 'HPI & Symptoms',
      promptText:
        'You said the phone tapping started two months ago—if we rewind before that, when did you first notice life starting to feel different or harder?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q15-hpi-open'],
        hint: 'Start by hearing his chief complaint first.',
      },
      responses: {
        guarded:
          'Probably about eight months ago. That is when I stopped going to college classes and stayed in my room.',
        open: 'Honestly, things started slipping about eight months ago. Six months before the warehouse stuff even started, my brain felt foggy, I stopped hanging out with friends, and I dropped out of my computer science program.',
      },
      revealedClues: [
        {
          id: 'clue15-8mo-timeline',
          label: '8-month total course: 6-month prodromal decline followed by 2 months active psychosis',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: ['dx-schizophreniform'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Establish >=6-Month Total Duration',
      clinicalRationale:
        'THE key diagnostic pivot between Schizophreniform Disorder (1-6 months) and Schizophrenia (>=6 months including prodromal/residual negative symptoms).',
    },
    {
      id: 'q15-hpi-negative-sx',
      category: 'HPI & Symptoms',
      promptText:
        'During those six months before the warehouse issues, what changed in your energy, motivation, or keeping up with friends and daily routines?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q15-hpi-timeline-prodrome'],
        hint: 'Establish the 8-month timeline first.',
      },
      responses: {
        guarded:
          'I just stopped caring about gaming or going out. Even showering felt like too much effort.',
        open: 'I quit the coding club, stopped answering texts from friends I had known since high school, and spent twelve hours a day staring at the wall. Even showering or making food felt impossible to initiate.',
      },
      revealedClues: [
        {
          id: 'clue15-negative-sx',
          label: 'Pronounced negative symptoms (avolition, asociality, diminished self-care) x 6+ months',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: ['dx-schizophreniform'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms true prodromal negative symptoms (avolition, asociality) satisfying DSM-5-TR Criterion A/C duration for Schizophrenia.',
    },
    {
      id: 'q15-hpi-cognition-focus',
      category: 'HPI & Symptoms',
      promptText:
        'What happened with your thinking and focus—was something specific making college harder before you dropped out?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'I could not follow the code anymore. Everything felt scrambled.',
        open: 'I used to love debugging code, and suddenly I would read the same three lines ten times and blank out. My thoughts felt sluggish and disconnected.',
      },
      revealedClues: [
        {
          id: 'clue15-cognitive-decline',
          label: 'Marked cognitive slowing and academic deterioration prior to active psychosis',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents cognitive impairment and functional deterioration typical of first-episode schizophrenia prodrome.',
    },
    {
      id: 'q15-hpi-leading-validate-delusion',
      category: 'HPI & Symptoms',
      promptText:
        'That sounds like an illegal surveillance operation by your coworkers—have you gone to the police to press charges?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'See, even you think I should go to the police... now I do not know who to trust.',
        open: 'Wait—you think it is an organized crime ring too? That actually makes me way more scared to leave the house.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Colluding with or reinforcing fixed persecutory delusions worsens paranoia and undermines reality-based therapeutic grounding.',
    },

    // Mood & Mania (4)
    {
      id: 'q15-mood-depression-screen',
      category: 'Mood & Mania',
      promptText:
        'Over these eight months, have you felt deeply sad, crying, or guilty—or has your mood felt more numb and stressed?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Not really sad or crying. Mostly just flat and stressed out.',
        open: 'I do not really feel sad or guilty like depression—just blank and drained. The stress only ramped up recently because of the coworkers, not before.',
      },
      revealedClues: [
        {
          id: 'clue15-no-mde',
          label: 'Denies pervasive depressed mood, crying, or guilt (rules out primary MDE with psychosis)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: ['dx-mdd-psychotic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Major Depressive Disorder with Psychotic Features and Schizoaffective Disorder (no major mood episode present for majority of illness).',
    },
    {
      id: 'q15-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had days where you felt supercharged, high, invincible, or felt like you barely needed sleep while talking rapidly?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, never felt high or hyper like that.',
        open: 'Definitely not. I have not felt energetic or confident in almost a year—just tense and worn down.',
      },
      revealedClues: [
        {
          id: 'clue15-no-mania',
          label: 'Denies lifetime manic or hypomanic episodes',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Excludes Bipolar I Disorder with Psychotic Features.',
    },
    {
      id: 'q15-mood-sleep-pattern',
      category: 'Mood & Mania',
      promptText:
        'How are you sleeping at night right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Not great. I stay up listening until 3 a.m., then sleep till morning feeling wrecked.',
        open: 'I stay awake past 3 a.m. keeping an eye on my bedroom window and phone, then finally crash for five or six hours and wake up exhausted.',
      },
      revealedClues: [
        {
          id: 'clue15-hypervigilant-insomnia',
          label: 'Secondary insomnia from hypervigilance (wakes exhausted, unlike decreased need for sleep)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes hypervigilant insomnia (feels exhausted) from manic decreased need for sleep.',
    },
    {
      id: 'q15-mood-anhedonia',
      category: 'Mood & Mania',
      promptText:
        'What happened with things you used to enjoy, like computer science or gaming with friends?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just lost interest around eight months ago. Nothing feels fun anymore.',
        open: 'I used to play online with my dorm friends every night, and around last spring it felt like someone turned the volume down on everything—I just stopped logging on.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Corroborates negative symptom anhedonia/asociality beginning in the prodromal phase.',
    },

    // Safety & Risk (5)
    {
      id: 'q15-safety-violence-retaliation',
      category: 'Safety & Risk',
      promptText:
        'When you feel like coworkers are targeting you like this, have you had any thoughts of confronting them, carrying a weapon, or hurting anyone to protect yourself?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q15-hpi-open'],
        hint: 'Hear his persecutory concerns before assessing safety/retaliation risk.',
      },
      responses: {
        guarded:
          'No, I do not want trouble. I just clock out and go straight to my room.',
        open: 'No, I am not a violent person—I have never thought about hurting them or bringing anything to work. Whenever it gets loud, I just put headphones on or lock myself in my room.',
      },
      revealedClues: [
        {
          id: 'clue15-no-violence',
          label: 'Denies violent ideation, weapon-carrying, or intent to retaliate against coworkers',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Persecutory delusions can drive defensive aggression; direct, calm inquiry about retaliation/weapons is a critical safety step.',
    },
    {
      id: 'q15-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Dealing with all this pressure every day must be exhausting—have you had any thoughts of ending your life or wishing you weren\'t alive?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded: 'Sometimes I wish the noise would just stop, but I do not want to die.',
        open: 'A few nights when I could not sleep I thought, man, it would be peaceful to just shut off my brain forever—but I do not actually want to kill myself or hurt myself.',
      },
      revealedClues: [
        {
          id: 'clue15-passive-si',
          label: 'Intermittent passive weariness ("wish noise would stop"); denies active SI/intent',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Shoulders drop slightly; acknowledges exhaustion openly without agitation.',
      rubricWeight: 'critical',
      clinicalRationale:
        'First-episode psychosis carries elevated suicide risk; direct SI assessment is mandatory.',
    },
    {
      id: 'q15-safety-command-check',
      category: 'Safety & Risk',
      promptText:
        'Do those voices ever give you orders—like telling you to hurt yourself, hurt someone else, or do something dangerous?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q15-psych-voices'],
        hint: 'First ask whether he is hearing voices.',
      },
      responses: {
        guarded: 'No, they just talk about what I am doing. They never order me to hurt anyone.',
        open: 'No—they criticize me and narrate what I am typing, which is super annoying, but they have never told me to hurt myself or anybody else.',
      },
      revealedClues: [
        {
          id: 'clue15-no-commands',
          label: 'Denies command auditory hallucinations to harm self or others',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Distinguishes commentary hallucinations from high-risk command hallucinations.',
    },
    {
      id: 'q15-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Have you ever tried to harm yourself in the past, and are there any firearms or weapons where you live?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q15-safety-si'],
        hint: 'Screen for suicidal ideation first.',
      },
      responses: {
        guarded: 'Never tried anything, and no guns in our apartment.',
        open: 'No past attempts, no self-harm, and zero guns or weapons in the apartment—just kitchen utensils.',
      },
      revealedClues: [
        {
          id: 'clue15-no-means',
          label: 'No prior attempts/NSSI; no firearm access at home',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Completes lethal means and past-attempt assessment.',
    },
    {
      id: 'q15-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded right now—what matters most to you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q15-safety-si'],
        hint: 'Ask about protective factors after checking SI.',
      },
      responses: {
        guarded: 'My brother Devon—he looks out for me—and wanting to feel normal again.',
        open: 'My older brother has been taking care of me, and deep down I still want to get my head clear enough to finish my computer science degree someday.',
      },
      revealedClues: [
        {
          id: 'clue15-protective',
          label: 'Protective factors: supportive older brother, future academic goal',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies protective anchors and motivational hooks for Coordinated Specialty Care.',
    },

    // Psychosis & Trauma (5)
    {
      id: 'q15-psych-voices',
      category: 'Psychosis & Trauma',
      promptText:
        'When the stress gets intense like this, people sometimes hear voices or sounds others around them don\'t hear—has anything like that happened to you?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q15-hpi-open'],
        minRapport: 50,
        hint: 'Establish initial rapport (50+) and open HPI first.',
      },
      responses: {
        guarded:
          'Sometimes I hear two guys muttering right outside my room even when nobody is in the hall.',
        open: 'Yeah... for the past two months I hear two men\'s voices even when I am completely alone in my room. They keep a running commentary on whatever I am doing—like "now he is looking at his phone, now he is pacing."',
      },
      revealedClues: [
        {
          id: 'clue15-running-commentary',
          label: 'Running-commentary auditory hallucinations (two male voices) x 2 months',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-schizophrenia', 'dx-schizophreniform'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Lowers voice and pauses, visibly relieved not to be mocked for hearing voices.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Elicit Auditory Hallucinations',
      clinicalRationale:
        'Normalized inquiry uncovers classic running-commentary auditory hallucinations confirming multi-domain Criterion A psychosis.',
    },
    {
      id: 'q15-psych-delusions-detail',
      category: 'Psychosis & Trauma',
      promptText:
        'Can you tell me more about the coded messages on the warehouse intercom and your phone—how did you realize they were about you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q15-hpi-open'],
        minRapport: 52,
        hint: 'Build moderate rapport (52+) after his opening statement.',
      },
      responses: {
        guarded:
          'Whenever they page "loading bay 4," I know it is a signal about me. I put tape over my laptop camera.',
        open: 'When a supervisor pages a pallet number over the intercom, the numbers match the exact time I checked my phone. My phone battery also drops faster, so I know they installed spyware—and I put black tape over my webcam and blinds.',
      },
      revealedClues: [
        {
          id: 'clue15-delusion-details',
          label: 'Ideas of reference (warehouse pages) and protective webcam/window taping',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-schizophrenia', 'dx-schizophreniform'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies ideas of reference and behavioral impact of fixed persecutory beliefs without arguing.',
    },
    {
      id: 'q15-psych-thought-control',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you ever feel like your thoughts are being broadcast out loud so others can hear them, or like thoughts are being put into your head?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q15-psych-delusions-detail'],
        minRapport: 55,
        hint: 'Build trusting rapport (55+) and explore delusions first.',
      },
      responses: {
        guarded: 'Sometimes at work it feels like people already know what I am thinking before I talk.',
        open: 'At the warehouse it feels like my private thoughts leak out and my coworkers react to them a second later. It makes being around people unbearable.',
      },
      revealedClues: [
        {
          id: 'clue15-thought-broadcasting',
          label: 'Thought broadcasting experiences contributing to social avoidance',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for Schneiderian passivity/thought-broadcasting phenomena characteristic of schizophrenia.',
    },
    {
      id: 'q15-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Before any of this started, had you ever been through any serious trauma, violence, or frightening events?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, nothing like that growing up.',
        open: 'No, my childhood was pretty stable. No abuse, no assaults, no flashbacks or nightmares from past events.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for trauma/PTSD dissociation or hypervigilance as alternative drivers of suspiciousness.',
    },
    {
      id: 'q15-psych-confront-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Marcus, none of that phone tapping is real—you are hallucinating and have schizophrenia, so you need to accept that right now.',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded: 'Forget it. You are just like everyone else. I am done talking.',
        open: 'You weren\'t even there at the warehouse! Telling me I am crazy just proves you are not listening to me.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Direct confrontation of delusions and premature diagnostic labeling destroys rapport and causes treatment refusal in first-episode psychosis.',
    },

    // Medical & Substance (4)
    {
      id: 'q15-med-substances',
      category: 'Medical & Substance',
      promptText:
        'I saw your clinic urine drug screen came back negative today—can you walk me through any cannabis, Adderall, stimulants, psychedelics, or alcohol over the past year?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'I tried weed twice my freshman year, nothing in the last year. No Adderall or drugs.',
        open: 'I tried smoking weed two or three times when I was nineteen, didn\'t like how anxious it made me, and haven\'t touched cannabis, Adderall, mushrooms, or alcohol at all in over a year.',
      },
      revealedClues: [
        {
          id: 'clue15-uds-neg',
          label: 'UDS negative today; zero cannabis, stimulants, or psychedelics for >12 months',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: ['dx-substance-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Rule Out Substance-Induced Psychosis',
      clinicalRationale:
        'High-yield differential step: cannabis and stimulant-induced psychosis are top mimics in a 22yo college male and must be ruled out by history + UDS.',
    },
    {
      id: 'q15-med-neuro-head',
      category: 'Medical & Substance',
      promptText:
        'Any recent head injuries, concussions, fainting spells, seizures, bad headaches, or vision changes?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No head injuries, seizures, or vision problems.',
        open: 'No concussions, seizures, fevers, or weird headaches—physically I feel fine except being tired.',
      },
      revealedClues: [
        {
          id: 'clue15-no-neuro-redflags',
          label: 'No head trauma, seizures, fever, or focal neurologic symptoms on ROS',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for organic CNS etiologies (temporal lobe epilepsy, TBI, encephalitis) before attributing symptoms to primary psychosis.',
    },
    {
      id: 'q15-med-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any prescription medications, steroids, weight-loss pills, or high-dose caffeine/energy supplements?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No medications or supplements. Maybe one soda a day.',
        open: 'No prescriptions, no energy shots, no workout supplements—I cut out caffeine completely because I noticed my heart racing.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out iatrogenic or over-the-counter stimulant/steroid precipitants.',
    },
    {
      id: 'q15-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Which exact programming languages did you learn in your first-year computer science classes?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Python and C++. Why does that matter right now?',
        open: 'Python and Java, mostly—are we talking about my classes or why I cannot sleep?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant academic trivia wastes limited clinical time without informing diagnosis or care.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q15-fam-brother-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Your brother came with you today—what has he been noticing at home, and would you be okay with us getting his perspective too?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'He says I whisper to myself in my room and got mad when I taped the blinds. You can ask him, I guess.',
        open: 'He told me he heard me talking back to the hallway at 2 a.m. and got worried when I put foil over my window. I trust him—you have my permission to talk to him.',
      },
      revealedClues: [
        {
          id: 'clue15-brother-collateral',
          label: 'Brother observed whispering/responding to internal stimuli & window covering; consents to collateral',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Collateral confirmation of observable responding to internal stimuli and permission to involve family are vital for Coordinated Specialty Care.',
    },
    {
      id: 'q15-fam-school-function',
      category: 'Psychosocial & Family',
      promptText:
        'Before this past year, what were your grades and friendships like—how big of a shift is this compared to your usual self?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'I was a Dean\'s List student until last spring. Everything fell apart after that.',
        open: 'I had a 3.7 GPA in computer science, played intramural soccer, and worked part-time without any problem. Watching myself go from that to barely leaving my room has been rough.',
      },
      revealedClues: [
        {
          id: 'clue15-college-dropout',
          label: 'Sharp decline from 3.7 GPA & intramural sports to college dropout and isolation',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes DSM-5-TR Criterion B: marked deterioration in academic, occupational, and social functioning below previously achieved levels.',
    },
    {
      id: 'q15-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family ever had similar experiences with paranoia, voices, or psychiatric hospitalizations?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My dad\'s brother had some kind of mental illness and lived in a group home.',
        open: 'My paternal uncle had a breakdown in his twenties, heard voices, and took Haldol for years while living in supported housing.',
      },
      revealedClues: [
        {
          id: 'clue15-family-psychosis',
          label: 'Paternal uncle with chronic psychotic disorder treated with Haldol',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Positive family history of psychotic spectrum illness significantly supports primary Schizophrenia diagnosis.',
    },
    {
      id: 'q15-fam-insight-goals',
      category: 'Psychosocial & Family',
      promptText:
        'Even if we look at the warehouse situation differently right now, would you be open to a low-dose medication to help quiet the noise and help you sleep better?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'If it helps me sleep and makes the voices quiet down without knocking me out, maybe I would try it.',
        open: 'Honestly, if something can turn down the volume on those voices and help me actually sleep through the night, I am willing to try a low dose and see how it goes.',
      },
      revealedClues: [
        {
          id: 'clue15-treatment-willing',
          label: 'Willing to trial low-dose antipsychotic framed around sleep and symptom relief',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods slowly; posture relaxes slightly when treatment is framed around sleep and relief.',
      rubricWeight: 'high',
      clinicalRationale:
        'Framing medication around patient-centered goals (sleep, turning down stress/noise) fosters voluntary adherence without requiring full diagnostic insight on day one.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Building medication alliance around sleep and distress without confronting fixed beliefs',
    patientPushback:
      '"Look, I know what I heard over the warehouse intercom, and I am not crazy. If you are just going to tell me I am making things up and knock me out with heavy pills, I am walking out."',
    options: [
      {
        id: 'close-c15-therapeutic',
        text: '"I am not here to argue with you or call you crazy, Marcus. Feeling constantly on edge and losing sleep is exhausting, so let us check routine labs and consider a gentle low-dose option just to turn down the noise and help you rest."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay... I appreciate you not treating me like I am stupid. If the bloodwork is routine and a low dose helps me actually sleep without feeling like a zombie, I will try it."',
        feedback:
          'Validates emotional distress without endorsing or confronting persecutory delusions, and frames low-dose second-generation antipsychotic initiation and medical workup around his own goals (sleep and relief) within Coordinated Specialty Care.',
      },
      {
        id: 'close-c15-dismissive',
        text: '"Your phone is not tapped and your coworkers are not speaking in code over any intercom, Marcus. Until you admit that these beliefs and voices are not real, outpatient care will not work and you will keep falling further behind."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Marcus pulls his hood up, stands abruptly, and mutters, "You are in on it just like everyone else. Forget this."',
        feedback:
          'Directly confronting fixed delusions fractures therapeutic alliance in first-episode schizophrenia and drives treatment disengagement.',
      },
      {
        id: 'close-c15-acquiescent',
        text: '"If a gentle option feels like too much right now and you mainly need focus to return to computer science classes, we can hold off on labs and imaging and start a mild daytime focus stimulant with a standard mood pill."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Sure, getting my concentration back for school sounds way better than anything else." (Worsens acute psychosis and omits essential medical workup.)',
        feedback:
          'Prescribing dopamine-enhancing stimulants in untreated first-episode schizophrenia is contraindicated and exacerbates hallucinations and paranoia, while skipping labs/MRI leaves medical mimics unexcluded.',
      },
    ],
  },
};
