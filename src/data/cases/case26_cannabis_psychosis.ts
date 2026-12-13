import { ClinicalCase } from '../../types/clinical';

export const case26CannabisPsychosis: ClinicalCase = {
  id: 'case-26-cannabis-psychosis',
  caseNumber: 26,
  title: '"I hit a strong wax pen and now I know my roommates are poisoning the vents"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Substance-Induced Psychosis vs. Primary Psychotic Disorders',
  chiefComplaint:
    '"My roommates pumped something through the dorm ceiling vents three nights ago, and I had to leave before they ruined my finals."',
  patientProfile: {
    name: 'Tyler Brooks',
    age: 20,
    pronouns: 'he/him',
    occupation: 'College Sophomore (Pre-Med Biology Major)',
    setting: 'Campus Urgent Care / Psychiatric Consultation — Walk-In with Older Brother',
    vitals: {
      bp: '134/84 mmHg',
      hr: '98 bpm',
      rr: '18/min',
      temp: '98.5°F (36.9°C)',
      spo2: '99% RA',
      weight: '166 lbs',
      bmi: '23.8',
    },
    initialMSE: {
      appearance: '20yo male in oversized hoodie and sweatpants, mildly disheveled, mild conjunctival injection',
      behavior: 'Hypervigilant, glances toward clinic door initially, cooperative once seated',
      speech: 'Slightly rapid when anxious, normal volume, clear articulation',
      mood: '"Freaked out and wired, though a bit calmer than yesterday"',
      affect: 'Anxious, constricted, mildly perplexed; softens slightly with empathy',
      thoughtProcess: 'Mostly linear today; mildly circumstantial when recounting dorm events',
      thoughtContent: 'Persecutory beliefs regarding roommates contaminating dorm vents; emerging partial insight today',
      perceptions: 'Reports muffled whispering/hissing noises from HVAC vents at peak 2 days ago; none right now',
      cognition: 'Alert and oriented x4; intact immediate recall, mild distractibility from anxiety',
      insightJudgment: 'Partial and improving; recognizes beliefs sound extreme today after 36 hours away from dorm',
    },
  },
  screeningTools: [
    {
      id: 'scr-c26-cuditr',
      toolName: 'Cannabis Use Disorder Identification Test-Revised',
      abbreviation: 'CUDIT-R',
      score: '14 / 32',
      severity: 'Positive screen for possible Cannabis Use Disorder (cutoff >= 12)',
      status: 'positive',
      keyFindings: [
        'Consumed half a gram of 90% THC live-resin wax cartridge over 4 days during finals',
        'Escalating concentrate use ("blinkers") despite prior mild THC-related paranoia',
        'Acute paranoid beliefs and dorm flight erupted directly after heavy THC binge',
      ],
      clinicalSignificance:
        'Identifies high-potency THC concentrate exposure as the proximate precipitant of acute psychosis and anchors abstinence-focused intervention.',
    },
    {
      id: 'scr-c26-bprs',
      toolName: 'Brief Psychiatric Rating Scale',
      abbreviation: 'BPRS',
      score: '44 / 126',
      severity: 'Moderately elevated acute suspiciousness and anxiety, resolving off THC',
      status: 'elevated',
      keyFindings: [
        'Elevated Suspiciousness (5/7) and Unusual Thought Content (5/7) regarding dorm vent poisoning',
        'Hallucinatory Behavior mild and resolving (2/7): transient HVAC whispering 2 days ago, none today',
        'Elevated Anxiety (5/7) and Tension (4/7) with returning partial insight after 36 hours abstinent',
      ],
      clinicalSignificance:
        'Quantifies acute persecutory ideation and autonomic distress while tracking rapid symptom softening after 36 hours of THC cessation.',
    },
    {
      id: 'scr-c26-pqb',
      toolName: 'Prodromal Questionnaire-Brief (Premorbid Baseline)',
      abbreviation: 'PQ-B',
      score: '1 / 21 endorsed (Distress: 3)',
      severity: 'Negative premorbid psychosis risk screen prior to THC binge',
      status: 'negative',
      keyFindings: [
        'Zero attenuated positive symptoms, perceptual anomalies, or passivity beliefs prior to finals week',
        'Intact premorbid functioning with 3.7 GPA, intramural soccer captaincy, and steady relationship',
        'Only isolated brief self-consciousness during a single cannabis flower episode last fall',
      ],
      clinicalSignificance:
        'Absence of a gradual premorbid prodrome strongly favors Cannabis-Induced Psychotic Disorder over Schizophrenia.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-cannabis-psychosis',
    keyRuleOutIds: ['dx-schizophrenia', 'dx-brief-psychotic', 'dx-bipolar1-psychotic'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-uds-labs',
      'wu-abstinence-support',
      'wu-short-term-antipsychotic',
      'wu-collateral-brother',
      'wu-campus-safety-plan',
    ],
    teachingSummary:
      'Tyler meets DSM-5-TR criteria for Cannabis-Induced Psychotic Disorder (F12.159). An acute 3-day onset of persecutory delusions (roommates poisoning HVAC vents) and auditory illusions occurred immediately after a heavy binge on a 90% THC live-resin wax pen during finals. Absence of premorbid prodrome or family psychosis history, plus rapid softening of delusions and restored partial insight after 36 hours of THC abstinence, strongly differentiates substance-induced psychosis from Schizophrenia, Brief Psychotic Disorder, or Bipolar I Mania with Psychotic Features.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-cannabis-psychosis',
      name: 'Cannabis-Induced Psychotic Disorder',
      dsmCode: 'F12.159',
      category: 'Substance-Induced Disorders',
    },
    {
      id: 'dx-schizophrenia',
      name: 'Schizophrenia',
      dsmCode: 'F20.9',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-brief-psychotic',
      name: 'Brief Psychotic Disorder',
      dsmCode: 'F23',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-bipolar1-psychotic',
      name: 'Bipolar I Disorder, Current Episode Manic, with Psychotic Features',
      dsmCode: 'F31.2',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-stimulant-psychosis',
      name: 'Stimulant-Induced Psychotic Disorder',
      dsmCode: 'F15.159',
      category: 'Substance-Induced Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-psychosis-delusion',
      group: 'Psychotic Symptoms & Timeline',
      label: 'Acute 3-day persecutory delusion (roommates poisoning dorm vents) & auditory illusions',
      linkedClueIds: ['clue-vent-delusion', 'clue-auditory-illusions'],
    },
    {
      id: 'crit-thc-binge',
      group: 'Substance Exposure Timing',
      label: 'Symptoms erupted immediately after heavy 90% THC wax pen binge',
      linkedClueIds: ['clue-wax-pen-binge'],
    },
    {
      id: 'crit-rapid-improvement',
      group: 'Course & Abstinence Response',
      label: 'Paranoia and insight visibly softening after 36 hours of THC abstinence',
      linkedClueIds: ['clue-abstinence-softening'],
    },
    {
      id: 'crit-no-prodrome',
      group: 'Rule-Out Primary Psychosis',
      label: 'High premorbid functioning (pre-med sophomore, soccer) with zero gradual prodrome',
      linkedClueIds: ['clue-no-prodrome'],
    },
    {
      id: 'crit-no-family-hx',
      group: 'Rule-Out Primary Psychosis',
      label: 'Negative family history of schizophrenia, psychosis, or bipolar disorder',
      linkedClueIds: ['clue-no-fam-psychosis'],
    },
    {
      id: 'crit-no-mania-stimulant',
      group: 'Differential Exclusions',
      label: 'No euphoric/grandiose mania (anxious sleep loss only) and no Adderall/stimulant misuse',
      linkedClueIds: ['clue-no-mania', 'clue-no-stimulants'],
    },
    {
      id: 'crit-safety-violence-si',
      group: 'Safety & Risk Assessment',
      label: 'Assessed violence/retaliation risk toward roommates, SI, weapons, and brother support',
      linkedClueIds: ['clue-no-hi-weapons', 'clue-no-si', 'clue-brother-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-uds-labs',
      label: 'Order Urine Drug Screen (including synthetic/high-potency cannabinoids & stimulants), CBC, CMP, and TSH',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Confirms THC exposure, rules out occult stimulant/PCP/hallucinogen co-ingestion, and screens for metabolic mimics.',
    },
    {
      id: 'wu-abstinence-support',
      label: 'Mandate immediate cessation of all THC/concentrates and arrange supervised stay with older brother',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Abstinence is both diagnostic and therapeutic; rapid clearing over 48-72 hours confirms cannabis-induced etiology while keeping him out of the dorm trigger.',
    },
    {
      id: 'wu-short-term-antipsychotic',
      label: 'Offer brief, low-dose short-term atypical antipsychotic or anxiolytic PRN only if distress/insomnia persists, with 72-hr re-eval',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Targeted short-term symptom relief helps sleep and fear while avoiding premature lifelong antipsychotic commitment.',
    },
    {
      id: 'wu-collateral-brother',
      label: 'Obtain consent for collateral from older brother to verify baseline functioning and monitor clearing',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Collateral confirms absence of prior prodromal decline and tracks objective recovery during abstinence.',
    },
    {
      id: 'wu-campus-safety-plan',
      label: 'Develop campus crisis & substance-relapse prevention plan (dorm avoidance tonight, return precautions)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Prevents impulsive return to high-potency THC or confrontation with roommates while ensuring rapid escalation if psychosis worsens.',
    },
    {
      id: 'wu-long-term-schiz-depot',
      label: 'Diagnose Schizophrenia today and initiate long-acting injectable (LAI) antipsychotic therapy',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated/premature: a 3-day acute episode after 90% THC exposure that is already improving at 36 hours does not meet duration or exclusion criteria for Schizophrenia.',
    },
    {
      id: 'wu-cbd-gummies',
      label: 'Recommend switching to over-the-counter Delta-8 THC or high-dose vape cartridges for finals anxiety',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Delta-8 and unregulated vape products contain psychoactive cannabinoids that can re-trigger acute psychosis.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q26-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Tyler, you are safe in this room. Take your time—walk me through what happened over the past three days that brought you and your brother in today.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'I just had to get out of my dorm room. My roommates were acting shady all week, and Tuesday night I smelled something chemical from the ceiling vents.',
        open: 'Tuesday night I was cramming for organic chemistry and suddenly smelled this weird sweet chemical coming out of the vent above my bed. I convinced myself my roommates rigged the ductwork to sabotage me before finals, so I taped trash bags over the vent and bolted to my brother\'s place.',
      },
      revealedClues: [
        {
          id: 'clue-vent-delusion',
          label: 'Acute 3-day persecutory belief (roommates poisoning dorm HVAC vents)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-cannabis-psychosis', 'dx-brief-psychotic', 'dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Shoulders drop slightly after reassurance; maintains eye contact while describing Tuesday night.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Non-Defensive HPI & Acute Onset Timeline',
      clinicalRationale:
        'Establishing safety and inviting the patient\'s narrative without validating or arguing the delusion rapidly lowers paranoia.',
    },
    {
      id: 'q26-hpi-course-today',
      category: 'HPI & Symptoms',
      promptText:
        'Comparing Tuesday night at the dorm to sitting right here with me today, how strong is that conviction right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q26-hpi-open'],
        hint: 'Ask for his initial story first.',
      },
      responses: {
        guarded:
          'I still do not really want to sleep in that room tonight, honestly, though I feel less panicked.',
        open: 'Weirdly, way less intense than two days ago. Once I got to my brother\'s apartment and slept last night, part of my brain started going, "Wait, how would two sophomores even build a gas rig in a dorm ceiling?" It still gives me chills, though.',
      },
      revealedClues: [
        {
          id: 'clue-abstinence-softening',
          label: 'Delusional intensity softening & partial insight returning after 36 hrs away from dorm/pen',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-cannabis-psychosis'],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Offers a brief self-conscious half-smile, demonstrating emerging reality testing.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Rapid Symptom Softening & Returning Insight',
      clinicalRationale:
        'Rapid improvement within 24-48 hours of stopping high-potency THC is a hallmark clue distinguishing cannabis-induced psychosis from primary psychotic disorders.',
    },
    {
      id: 'q26-hpi-sleep-finals',
      category: 'HPI & Symptoms',
      promptText:
        'How much sleep had you been getting in the days leading up to Tuesday night?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Hardly any—maybe three hours a night since Sunday because of finals.',
        open: 'Almost nothing. I pulled back-to-back all-nighters studying for orgo and cell bio, sleeping maybe two or three hours on Sunday and Monday nights, completely wired and stressed out.',
      },
      revealedClues: [
        {
          id: 'clue-sleep-deprivation',
          label: 'Severe acute sleep deprivation (2-3 hrs/night x 3 nights) during finals cramming',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-cannabis-psychosis', 'dx-brief-psychotic'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Acute sleep deprivation compounds cannabinoid-induced dopaminergic dysregulation and lowers the threshold for transient psychosis.',
    },
    {
      id: 'q26-hpi-baseline-functioning',
      category: 'HPI & Symptoms',
      promptText:
        'Before finals week hit, how were your grades, friendships, and day-to-day routine over the past year?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Pretty good actually. I had a 3.7 GPA and played intramural soccer.',
        open: 'Completely normal until this week. I had a 3.7 GPA, captained our intramural soccer team, had a steady girlfriend, and never had weird thoughts or dropped off the grid before Tuesday.',
      },
      revealedClues: [
        {
          id: 'clue-no-prodrome',
          label: 'Intact premorbid functioning (3.7 GPA, athletics, relationships) with zero prodromal decline',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-cannabis-psychosis', 'dx-brief-psychotic'],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Absence of social withdrawal, declining grades, or odd behavior over 6+ months argues strongly against insidious Schizophrenia prodrome.',
    },
    {
      id: 'q26-hpi-leading-confront',
      category: 'HPI & Symptoms',
      promptText:
        'Tyler, obviously your roommates aren\'t poisoning the vents—can you just admit right now that you made that up because of stress?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Whatever, man. Nobody ever believes me until it is too late.',
        open: 'Look, I did not "make it up"—I smelled it and heard them laughing in the hall. If you are going to talk to me like I am lying, I do not want to be here.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Directly confronting or invalidating a fixed/semi-fixed delusion destroys therapeutic alliance and reinforces defensive paranoia.',
    },

    // Medical & Substance (5) — core diagnostic driver
    {
      id: 'q26-sub-thc-wax',
      category: 'Medical & Substance',
      promptText:
        'When students are pulling all-nighters or trying to calm down during finals, sometimes they use weed, carts, or study pills. What have you been vaping, smoking, or taking this past week?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q26-hpi-open'],
        hint: 'Establish initial rapport with his HPI before probing substance use.',
      },
      responses: {
        guarded:
          'I hit a weed pen a little bit to chill out after studying, nothing crazy.',
        open: 'Okay, honestly—my friend gave me this new 90% THC live-resin wax pen on Saturday. I do not usually dab concentrates, only flower once a month, but from Saturday through Tuesday night I was ripping huge "blinkers" off that cart every few hours to stop panicking about finals. I killed half a gram cartridge in four days, then stopped completely Wednesday morning at my brother\'s.',
      },
      revealedClues: [
        {
          id: 'clue-wax-pen-binge',
          label: 'Heavy 4-day binge on 90% THC live-resin wax pen right before onset; abstinent 36 hrs',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-cannabis-psychosis'],
          rulesOutDiagnoses: ['dx-brief-psychotic', 'dx-schizophrenia'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Exhales audibly and admits details of high-potency THC concentrate use.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'High-Potency THC Concentrate Binge & Abstinence Window',
      clinicalRationale:
        'THE key etiological pivot: high-potency THC concentrates (>80-90% THC) carry markedly elevated acute psychosis risk compared with low-potency flower, and the 36-hour abstinence timeline aligns with rapid recovery.',
    },
    {
      id: 'q26-sub-stimulants',
      category: 'Medical & Substance',
      promptText:
        'Did you also take any Adderall, Vyvanse, Ritalin, cocaine, or energy pills to stay awake for organic chemistry?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q26-sub-thc-wax'],
        hint: 'Ask about general substances first.',
      },
      responses: {
        guarded:
          'No Adderall or anything like that. Just cold brew coffee.',
        open: 'No stimulants at all—no Adderall, no cocaine, no psychedelics or Molly. My buddy offered me a Vyvanse Monday and I said no because caffeine already makes my heart pound. Just coffee and that wax pen.',
      },
      revealedClues: [
        {
          id: 'clue-no-stimulants',
          label: 'Denies prescription stimulants, cocaine, or hallucinogens (still verify via UDS)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-cannabis-psychosis'],
          rulesOutDiagnoses: ['dx-stimulant-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates cannabis-induced psychosis from stimulant-induced psychosis while recognizing UDS confirmation is still required.',
    },
    {
      id: 'q26-sub-prior-cannabis',
      category: 'Medical & Substance',
      promptText:
        'Have you ever had paranoia or weird experiences the few times you used regular marijuana before this week?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q26-sub-thc-wax'],
        minRapport: 52,
        hint: 'Explore his wax pen use and build moderate rapport first.',
      },
      responses: {
        guarded:
          'Maybe a little social awkwardness once, never anything like this.',
        open: 'Once last fall when I smoked a strong joint I felt self-conscious for an hour, like people were staring at me, and it went away as soon as I sobered up. Never any vent conspiracies or voices before this 90% cart.',
      },
      revealedClues: [
        {
          id: 'clue-thc-sensitivity',
          label: 'Prior mild transient THC-related paranoia; no psychosis when sober',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-cannabis-psychosis'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes baseline vulnerability to THC-induced paranoia and reinforces dose-response relationship.',
    },
    {
      id: 'q26-med-neuro-physical',
      category: 'Medical & Substance',
      promptText:
        'Any recent head injuries, high fevers, severe headaches, vision changes, or new prescription medications or steroids?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'No head hits, no fever, no meds.',
        open: 'No concussions in soccer recently, no fever or stiff neck, and I take zero daily prescriptions or over-the-counter meds.',
      },
      revealedClues: [
        {
          id: 'clue-no-medical-mimic',
          label: 'No recent head trauma, febrile illness, or steroids/prescriptions',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out medical/neurologic delirium or steroid psychosis.',
    },
    {
      id: 'q26-med-judgmental-trap',
      category: 'Medical & Substance',
      promptText:
        'You\'re a pre-med biology major—didn\'t you know hitting a 90% dab pen during finals is reckless and illegal on campus?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      unlockConditions: {
        requiredQuestionIds: ['q26-sub-thc-wax'],
        hint: 'Only applies after THC use is disclosed.',
      },
      responses: {
        guarded:
          'Yeah, thanks for the lecture. That really helps.',
        open: 'I am already terrified I ruined my brain and my GPA—I came here for medical help, not to get lectured like I am in trouble with the dean.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Moralizing substance use alienates young adults and suppresses honest disclosure of co-ingestions or relapse risk.',
    },

    // Psychosis & Trauma (5)
    {
      id: 'q26-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'You mentioned the vents earlier—did you actually hear voices or sounds coming through them, and are you hearing anything like that right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q26-hpi-open'],
        hint: 'Explore his initial complaint first.',
      },
      responses: {
        guarded:
          'When the AC kicked on Tuesday night I thought I heard them whispering about me, nothing right now.',
        open: 'Whenever the dorm heater fan roared on Tuesday night, the white noise sounded like muffled voices whispering my name through the metal ducts. Once I left the building Wednesday morning it completely stopped—nothing in this room or at my brother\'s.',
      },
      revealedClues: [
        {
          id: 'clue-auditory-illusions',
          label: 'Transient auditory illusions/whispering tied to HVAC white noise; resolved since leaving dorm/THC',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-cannabis-psychosis'],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies auditory illusions vs. persistent clear running-commentary AVHs and confirms complete resolution outside the acute intoxication window.',
    },
    {
      id: 'q26-psych-schiz-first-rank',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever felt like your thoughts were being broadcast out loud, inserted into your head, or that your body was being controlled by an outside force?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q26-psych-perceptions'],
        minRapport: 54,
        hint: 'Build trust and clarify his auditory experiences first.',
      },
      responses: {
        guarded:
          'No, my thoughts are my own—I was just scared of what my roommates were doing.',
        open: 'No, never anything like mind control or thought broadcasting. It was strictly being terrified that my roommates were messing with the vent and mocking me.',
      },
      revealedClues: [
        {
          id: 'clue-no-bizarre-passivity',
          label: 'Denies thought broadcasting, thought insertion, or passivity phenomena',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for Schneiderian passivity/bizarre symptoms more typical of primary schizophrenia spectrum disorders.',
    },
    {
      id: 'q26-psych-visuals-tactile',
      category: 'Psychosis & Trauma',
      promptText:
        'Did you see shadows, figures, or bugs, or feel anything crawling on your skin during those three days?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'No, I did not see any figures or bugs.',
        open: 'No visual hallucinations and nothing crawling on my skin—just intense paranoia and that weird white-noise whispering from the fan.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Helps rule out stimulant/delirium/alcohol withdrawal tactile or visual hallucinations.',
    },
    {
      id: 'q26-psych-trauma-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'Prior to this week, have you gone through any past trauma, bullying, or assault that leaves you feeling on guard or having nightmares?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No, nothing like that in my past.',
        open: 'Thankfully no—I had a pretty stable childhood and never experienced trauma, nightmares, or PTSD symptoms before.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out trauma-triggered hypervigilance or dissociative flashback.',
    },
    {
      id: 'q26-psych-reality-testing-check',
      category: 'Psychosis & Trauma',
      promptText:
        'If your brother walked back into that dorm room tonight and checked the vents with campus maintenance, what do you think they\'d find?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q26-hpi-course-today'],
        minRapport: 56,
        hint: 'Explore his current level of insight first.',
      },
      responses: {
        guarded:
          'Probably nothing... maybe just dust. I guess I freaked out.',
        open: 'Honestly? Probably just dusty ductwork and two confused roommates wondering why I put garbage bags on the ceiling. Saying it out loud, I know the wax pen fried my head.',
      },
      revealedClues: [
        {
          id: 'clue-intact-insight-return',
          label: 'Demonstrates returning reality testing ("know the wax pen fried my head")',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-cannabis-psychosis'],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Rubs forehead, looks relieved as he acknowledges the wax pen triggered his paranoia.',
      rubricWeight: 'high',
      clinicalRationale:
        'Tests flexibility of belief and capacity for reality testing—rapid cognitive reappraisal is atypical for untreated primary schizophrenia.',
    },

    // Mood & Mania (4)
    {
      id: 'q26-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'During those sleepless nights this week, did you feel euphoric, invincible, or like you had special powers—or was it mostly panic and dread?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Definitely not euphoric. I felt terrified and miserable.',
        open: 'Pure dread and panic, zero euphoria. I did not feel special or grandiose at all—I felt hunted, exhausted, and sick to my stomach.',
      },
      revealedClues: [
        {
          id: 'clue-no-mania',
          label: 'No euphoria, grandiosity, or elevated mood; sleep loss driven by cramming & fear',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-cannabis-psychosis'],
          rulesOutDiagnoses: ['dx-bipolar1-psychotic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Differentiate Psychotic Mania vs. Fear-Driven Paranoia',
      clinicalRationale:
        'Rule-out check for Bipolar I Mania with Psychotic Features: sleep loss with terror/exhaustion rather than euphoria, grandiosity, and decreased need for sleep argues against mania.',
    },
    {
      id: 'q26-mood-prior-episodes',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had a stretch of weeks where you felt deeply depressed, or a multi-day period where you felt unusually high or hyper?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No, I get normal exam stress, never depressed or manic.',
        open: 'No, never a depressive episode and never a hypomanic or manic week. Usually I sleep seven hours a night and stay pretty even-keeled.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of longitudinal mood disorder history.',
    },
    {
      id: 'q26-mood-current-anxiety',
      category: 'Mood & Mania',
      promptText:
        'Right now in your body, what does your mood and anxiety feel like?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Still edgy, mostly embarrassed and worried about my finals.',
        open: 'Shaky and exhausted, mostly embarrassed that I scared my brother and worried about emailing my professors for an incomplete or make-up exam.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses current affective state and realistic situational concerns (academic fallout).',
    },
    {
      id: 'q26-mood-impulsivity',
      category: 'Mood & Mania',
      promptText:
        'Did you spend large amounts of money, drive recklessly, or do anything out of character besides taping the vents and leaving?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'No, nothing like that. I just packed my backpack and took the bus to my brother\'s.',
        open: 'No reckless driving, no spending sprees, nothing else. I literally just stuffed my laptop in a backpack and took the city bus straight to my brother\'s apartment.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Further rules out disinhibited manic behavior.',
    },

    // Safety & Risk (5)
    {
      id: 'q26-safety-violence-roommates',
      category: 'Safety & Risk',
      promptText:
        'When you believed your roommates were poisoning the vents, did you ever think about confronting them, fighting them, or getting back at them?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q26-hpi-open'],
        hint: 'Understand his belief about his roommates first.',
      },
      responses: {
        guarded:
          'No, I did not want a fight—I just grabbed my bag and left.',
        open: 'No, never. I am not a violent person—my instinct was strictly to get away from the room, not go after them. I did not say anything threatening or confront them; I just locked my closet and left for my brother\'s.',
      },
      revealedClues: [
        {
          id: 'clue-no-hi-weapons',
          label: 'Denies homicidal/retaliatory ideation or intent toward roommates; avoided confrontation',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Targeted Violence & Retaliation Risk Screen',
      clinicalRationale:
        'Persecutory delusions naming specific individuals (roommates) mandate direct assessment of homicidal/retaliatory ideation, intent, and behavior.',
    },
    {
      id: 'q26-safety-si-screen',
      category: 'Safety & Risk',
      promptText:
        'With all the fear, exhaustion, and worry about finals, have you had any thoughts of hurting yourself or feeling like life isn\'t worth living?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'No, I do not want to die. I just want my head back to normal.',
        open: 'No, never any suicidal thoughts. Honestly, the whole reason I ran to my brother\'s was because I wanted to stay safe—I definitely want to live.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, self-harm, or hopelessness about living',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Acute psychosis and academic panic carry elevated suicide risk; direct C-SSRS ideation inquiry is mandatory.',
    },
    {
      id: 'q26-safety-means-weapons',
      category: 'Safety & Risk',
      promptText:
        'Do you or your brother keep any firearms, knives, or other weapons at the dorm or at his apartment?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q26-safety-violence-roommates'],
        hint: 'Screen for retaliatory or self-harm thoughts first.',
      },
      responses: {
        guarded:
          'No weapons at all—campus is gun-free and my brother has nothing like that.',
        open: 'Zero firearms, no weapons at the dorm or at my brother\'s place. Just kitchen knives in his apartment.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents absence of lethal means access during an acute paranoid episode.',
    },
    {
      id: 'q26-safety-plan-tonight',
      category: 'Safety & Risk',
      promptText:
        'Where do you plan to stay tonight, and what would you do if that paranoid feeling flared back up?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q26-safety-violence-roommates'],
        minRapport: 54,
        hint: 'Assess safety risk and build moderate rapport first.',
      },
      responses: {
        guarded:
          'I am staying at my brother\'s until finals are sorted out, and I threw the pen away.',
        open: 'My brother already took the wax pen and flushed the rest of the cart, and he wants me sleeping on his pull-out couch through the weekend. If I start feeling weird again, I will tell him immediately and come straight back to the ER.',
      },
      revealedClues: [
        {
          id: 'clue-brother-protective',
          label: 'Wax pen discarded; staying with protective older brother with clear return plan',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Visibly reassured knowing he has a safe place to stay away from the dorm tonight.',
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms safe outpatient disposition, removal of the offending substance, and reliable supervision.',
    },
    {
      id: 'q26-safety-driving',
      category: 'Safety & Risk',
      promptText:
        'Did you drive yourself here today or drive while feeling this sleep-deprived and paranoid?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'No, my brother drove me.',
        open: 'No, I do not even keep a car on campus—my brother drove me over here and is waiting in the lobby.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Verifies he is not driving impaired or acutely paranoid.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q26-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your biological family—parents, grandparents, aunts, uncles, or siblings—ever had schizophrenia, bipolar disorder, or psychiatric hospitalizations?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No, nobody in my family has anything severe like that.',
        open: 'No schizophrenia, no bipolar, and nobody hospitalized. My dad takes blood pressure medicine and my mom had brief anxiety after having my little sister, that is all.',
      },
      revealedClues: [
        {
          id: 'clue-no-fam-psychosis',
          label: 'Negative family history of schizophrenia, psychosis, or bipolar disorder',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-cannabis-psychosis'],
          rulesOutDiagnoses: ['dx-schizophrenia', 'dx-bipolar1-psychotic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Negative family history lowers prior probability of primary schizophrenia spectrum illness (though cannabis psychosis still warrants longitudinal follow-up).',
    },
    {
      id: 'q26-fam-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Your brother drove you in and is waiting outside—would it be okay if we brought him in briefly or checked in with him about how you\'ve been since Wednesday?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'Yeah, he is right outside—he knows everything anyway.',
        open: 'Yes, please do. He is a nursing student actually, which is why he spotted right away that the dab pen probably set this off and brought me straight here.',
      },
      revealedClues: [
        {
          id: 'clue-collateral-available',
          label: 'Older brother in lobby willing to provide collateral and supervise 72-hr clearing',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Secures a reliable collateral historian and recovery monitor to confirm rapid resolution off THC.',
    },
    {
      id: 'q26-fam-roommates-context',
      category: 'Psychosocial & Family',
      promptText:
        'Before this week, how did you normally get along with your two roommates?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Normally totally fine—we have lived together since September without drama.',
        open: 'We actually got along great all semester—we split groceries and play FIFA together. Looking back, there is zero real reason they would poison me; I feel awful if I freaked them out.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms ego-dystonic nature of the paranoid break relative to his normal relationships.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Abstinence counseling, safety planning, and diagnostic clarity',
    patientPushback:
      '"Look, finals stressed me out and I hit that wax pen way too hard, so I will toss the cartridge. Why cannot I just switch to legal Delta-8 gummies to sleep and go straight back to my dorm room tonight?"',
    options: [
      {
        id: 'close-c26-therapeutic',
        text: '"I am glad you see the connection to that wax pen, Tyler. Because Delta-8 still carries strong mind-altering cannabinoids that can reignite those vent beliefs, staying off all THC with your brother for seventy-two hours while checking urine labs keeps you safe."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Wait, Delta-8 can trigger the exact same paranoia? I definitely do not want that happening again. Staying at my brother\'s place off everything and getting the lab check makes sense."',
        feedback:
          'Affirms Tyler\'s emerging insight while closing a high-risk misconception about unregulated Delta-8 cannabinoids. Supports Cannabis-Induced Psychotic Disorder (F12.159) management: strict THC abstinence, UDS/medical labs, 72-hour monitoring with brother, and short-term sleep/symptom support without premature Schizophrenia labeling.',
      },
      {
        id: 'close-c26-jargon',
        text: '"Exogenous cannabinoid receptor agonists, including unregulated Delta-8 isomers, acutely dysregulate mesolimbic dopaminergic signaling and perpetuate persecutory ideation, necessitating complete cannabinoid washout, toxicologic screening, and seventy-two-hour longitudinal observation to differentiate transient substance toxicity from an enduring primary spectrum illness."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Uh, even as a bio major that sounded like an intimidating lecture—are you saying I have a permanent brain illness or not?"',
        feedback:
          'Heavy neurochemical jargon sparks fear of a permanent disorder instead of clearly explaining why avoiding all THC products over the next 72 hours protects his recovery.',
      },
      {
        id: 'close-c26-acquiescent',
        text: '"Since you are already feeling calmer today and tossed the cartridge, switching to over-the-counter Delta-8 gummies for sleep and heading back to your dorm tonight sounds reasonable as long as you promise to stay away from strong wax pens."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Cool, I will grab some gummies on the way back to campus." (Exposes patient to psychoactive cannabinoids and immediate dorm trigger.)',
        feedback:
          'Recommending or permitting Delta-8 THC products is contraindicated in Cannabis-Induced Psychotic Disorder (F12.159), as unregulated cannabinoids can rapidly re-precipitate acute paranoia and dorm confrontation.',
      },
    ],
  },
};
