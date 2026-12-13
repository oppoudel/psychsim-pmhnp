import { ClinicalCase } from '../../types/clinical';

export const case30Bipolar1PsychoticHighRisk: ClinicalCase = {
  id: 'case-30-bipolar1-psychotic-high-risk',
  caseNumber: 30,
  title: '"I stopped my lithium—and now the voices are telling me to jump"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Acute Psychotic Bipolar Depression & High-Risk Suicide Crisis',
  chiefComplaint:
    '"I quit my lithium three weeks ago because of the shaking and weight gain, and now a voice keeps telling me I destroyed my family and have to jump off the garage."',
  patientProfile: {
    name: 'Marcus Vance',
    age: 31,
    pronouns: 'he/him',
    occupation: 'Architectural Drafter (on medical leave this week)',
    setting: 'Psychiatric Emergency / Crisis Stabilization Unit — Walk-In with Sister',
    vitals: {
      bp: '112/72 mmHg',
      hr: '86 bpm',
      rr: '16/min',
      temp: '98.1°F (36.7°C)',
      spo2: '99% RA',
      weight: '194 lbs (down 10 lbs in 3 wks)',
      bmi: '27.8',
    },
    initialMSE: {
      appearance: '31yo male in wrinkled flannel shirt, unshaven x4 days, hollow dark circles under eyes',
      behavior: 'Marked psychomotor retardation; slumped forward, stares at floor, occasionally glances leftward as if listening',
      speech: 'Slow rate, low volume, long 4-5 second response latency',
      mood: '"Empty, dead inside, terrified"',
      affect: 'Severely blunted, deeply dysphoric, immobile',
      thoughtProcess: 'Slowed, poverty of speech, mostly linear when prompted',
      thoughtContent: 'Mood-congruent nihilistic/guilt delusions; active suicidal ideation with command auditory hallucinations',
      perceptions: 'Command auditory hallucinations ("jump off the fifth-floor garage"); denies visual hallucinations',
      cognition: 'Alert and oriented x4; severely slowed processing speed and poor concentration',
      insightJudgment: 'Poor/fragile; recognizes stopping lithium worsened things yet feels compelled by delusional guilt',
    },
  },
  screeningTools: [
    {
      id: 'scr-c30-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '5 / 5 Active Ideation (High Acute Risk)',
      severity: 'High acute suicide risk with command voices, rehearsed plan, intent, and means access',
      status: 'positive',
      keyFindings: [
        'Items 1-5 all positive: persistent command AVH to jump, rehearsed on 5th-floor garage ledge at 5 a.m. today',
        'Active intent if discharged alone tonight; unlocked key-fob garage access plus leftover lithium/ibuprofen at home',
        'Item 6 negative (no prior attempts); sister Sarah serves as lone fragile protective anchor',
      ],
      clinicalSignificance:
        'Mandates immediate acute inpatient psychiatric hospitalization with 1:1 suicide precautions and lethal means restriction, contraindicating outpatient safety contracting.',
    },
    {
      id: 'scr-c30-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '25 / 27',
      severity: 'Severe depression with Item 9 = 3 (nearly every day)',
      status: 'positive',
      keyFindings: [
        'Item 9 (thoughts of being better off dead or hurting self) = 3 (nearly every day) with command voices',
        'Maximum scores (3/3) across depressed mood, anhedonia, 3 a.m. awakening, anorexia (10-lb loss in 3 wks), and guilt',
        'Marked psychomotor retardation and inability to perform architectural drafting, prompting medical leave',
      ],
      clinicalSignificance:
        'Quantifies severe Bipolar I depressive relapse after abrupt lithium cessation; prior hospitalized mania requires mood-stabilizer plus atypical antipsychotic therapy rather than unopposed antidepressants.',
    },
    {
      id: 'scr-c30-bprs',
      toolName: 'Brief Psychiatric Rating Scale',
      abbreviation: 'BPRS',
      score: '64 / 126',
      severity: 'Marked mood-congruent nihilistic delusions and command auditory hallucinations',
      status: 'positive',
      keyFindings: [
        'Severe Depressive Mood (7/7), Guilt Feelings (7/7), and Motor Retardation (6/7) with 4-5 sec response latency',
        'Marked Unusual Thought Content (6/7): nihilistic delusions ("hollow/rotted organs," "tainted bloodline")',
        'Marked Hallucinatory Behavior (6/7): relentless command auditory hallucinations ordering suicide x 4 days',
      ],
      clinicalSignificance:
        'Documents severe mood-congruent psychotic features confined strictly to the mood episode (4 years psychosis-free on lithium), distinguishing Bipolar I Psychotic Depression from Schizoaffective Disorder.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-bipolar1-dep-psychotic',
    keyRuleOutIds: ['dx-schizoaffective', 'dx-mdd-psychotic', 'dx-substance-mood'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-inpatient-admission',
      'wu-lithium-medical-labs',
      'wu-antipsychotic-mood-stab',
      'wu-means-restriction-collateral',
      'wu-suicide-precautions',
    ],
    teachingSummary:
      'Marcus presents in an acute psychiatric emergency meeting DSM-5-TR criteria for Bipolar I Disorder, Current Episode Depressed, Severe, with Psychotic Features (F31.5). Abrupt discontinuation of maintenance lithium 3 weeks ago precipitated a severe MDE with mood-congruent nihilistic/guilt delusions ("my organs are hollow and dead; I ruined my family\'s bloodline") and command auditory hallucinations ordering him to jump from the unlocked 5th-floor rooftop of his apartment parking garage. Prior hospitalized mania at age 23 rules out MDD with Psychotic Features; 4 years of psychosis-free euthymia between mood episodes rules out Schizoaffective Disorder; and clean sobriety rules out substance-induced mood disorder. High Acute Risk mandates immediate inpatient stabilization with 1:1 suicide precautions, STAT lithium/renal/TSH/UDS/ECG clearance, mood stabilizer + atypical antipsychotic therapy, and means restriction.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-bipolar1-dep-psychotic',
      name: 'Bipolar I Disorder, Current Episode Depressed, Severe, with Psychotic Features',
      dsmCode: 'F31.5',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-schizoaffective',
      name: 'Schizoaffective Disorder, Bipolar Type',
      dsmCode: 'F25.0',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-mdd-psychotic',
      name: 'Major Depressive Disorder, Severe, with Psychotic Features',
      dsmCode: 'F32.3',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-substance-mood',
      name: 'Substance-Induced Mood Disorder with Psychotic Features',
      dsmCode: 'F19.14',
      category: 'Substance-Induced Disorders',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder, Current Episode Depressed',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-lithium-stop',
      group: 'Acute Trigger & Medication Nonadherence',
      label: 'Abruptly stopped maintenance Lithium 3 wks ago due to fine hand tremor & 18-lb weight gain',
      linkedClueIds: ['clue-stopped-lithium'],
    },
    {
      id: 'crit-severe-mde',
      group: 'Severe Major Depressive Episode',
      label: 'Pervasive despair, psychomotor slowing, 3 a.m. awakening, anhedonia, & 10-lb weight loss in 3 wks',
      linkedClueIds: ['clue-severe-neuroveg'],
    },
    {
      id: 'crit-nihilistic-delusions',
      group: 'Mood-Congruent Psychotic Features',
      label: 'Nihilistic/guilt delusions ("organs hollow/dead," "contaminated family bloodline")',
      linkedClueIds: ['clue-nihilistic-delusion'],
    },
    {
      id: 'crit-command-avh',
      group: 'Mood-Congruent Psychotic Features',
      label: 'Command auditory hallucinations x4 days ("jump off the fifth-floor garage tonight")',
      linkedClueIds: ['clue-command-avh'],
    },
    {
      id: 'crit-high-risk-cssrs',
      group: 'HIGH ACUTE SUICIDE RISK (C-SSRS)',
      label: 'Active SI, specific unlocked 5th-floor garage rooftop plan, active intent today, & means access',
      linkedClueIds: ['clue-active-plan-intent', 'clue-means-access', 'clue-fragile-protective'],
    },
    {
      id: 'crit-bipolar1-hx',
      group: 'Bipolar I Longitudinal Course (Rule-Outs)',
      label: 'Hospitalized mania at age 23 (rules out MDD); 4 yrs psychosis-free when euthymic (rules out Schizoaffective)',
      linkedClueIds: ['clue-prior-mania-hosp', 'clue-no-interepisode-psychosis'],
    },
    {
      id: 'crit-no-substances',
      group: 'Differential Exclusion',
      label: 'Denies alcohol, cannabis, stimulants, or illicit drug relapse',
      linkedClueIds: ['clue-no-substances'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-inpatient-admission',
      label: 'Initiate immediate acute inpatient psychiatric hospitalization (voluntary preferred; involuntary emergency hold if refuses)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Command hallucinations to jump, active intent, specific unlocked rooftop plan, and delusional guilt constitute High Acute Risk unsafe for outpatient care.',
    },
    {
      id: 'wu-suicide-precautions',
      label: 'Place immediately on 1:1 continuous observation and ligature/suicide precautions in crisis unit pending bed',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Prevents elopement or self-harm during emergency boarding.',
    },
    {
      id: 'wu-lithium-medical-labs',
      label: 'Order STAT Lithium level, BMP (renal/electrolytes), TSH, CBC, UDS, and ECG for medical clearance',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Verifies lithium washout, checks renal/thyroid function prior to restarting mood stabilizer, rules out medical/substance delirium, and obtains baseline QTc before antipsychotic.',
    },
    {
      id: 'wu-antipsychotic-mood-stab',
      label: 'Re-establish mood stabilizer (addressing prior tremor/weight side effects) AND add atypical antipsychotic (e.g., Quetiapine/Olanzapine/Lurasidone)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Bipolar I depression with psychotic features requires combined mood stabilizer + antipsychotic therapy (avoiding antidepressant monotherapy).',
    },
    {
      id: 'wu-means-restriction-collateral',
      label: 'Coordinate with sister for collateral history and immediate removal/securing of leftover meds & apartment keys/rooftop access',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Secures lethal means prior to eventual discharge and verifies longitudinal episode history.',
    },
    {
      id: 'wu-outpatient-ssri-discharge',
      label: 'Discharge home with sister on a verbal "no-harm contract," start Sertraline 50 mg, and follow up in 1 week',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED / DANGEROUS: Verbal safety contracts do not prevent suicide in active psychotic command AH with intent/plan; outpatient discharge risks fatality, and SSRI monotherapy risks manic switch.',
    },
    {
      id: 'wu-haloperidol-monotherapy-discharge',
      label: 'Administer one dose of Haloperidol IM in clinic and discharge home once calm without psychiatric admission',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Brief sedation does not resolve underlying severe Bipolar I psychotic depression or active suicidal intent/rooftop access.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q30-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Marcus, I am really glad you and your sister came in today. Take your time—can you tell me what has been happening since you stopped your lithium?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Everything just collapsed after I stopped it. I cannot sleep, I cannot think, and the voice started four days ago.',
        open: 'Three weeks ago I threw out my lithium because my hands were shaking too hard to draft blueprints and I had gained eighteen pounds. For four days I felt okay, then a black wall slammed down on me. Now I barely move, I lost ten pounds, and for the last four days a voice keeps telling me I ruined my family and need to jump.',
      },
      revealedClues: [
        {
          id: 'clue-stopped-lithium',
          label: 'Abruptly stopped Lithium 3 wks ago due to tremor & 18-lb weight gain; rapid relapse',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar1-dep-psychotic'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Speaks after a 4-second pause; keeps eyes fixed on the floor, shoulders slumped.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Lithium Discontinuation & Acute Relapse Timeline',
      clinicalRationale:
        'Abrupt lithium cessation carries an extremely high risk of rapid rebound affective relapse and suicidality in Bipolar I Disorder.',
    },
    {
      id: 'q30-hpi-neuroveg',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through your sleep, appetite, and energy over these past two to three weeks.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q30-hpi-open'],
        hint: 'Invite his story first.',
      },
      responses: {
        guarded:
          'I wake up at 3 a.m. every night, have not eaten a real meal in days, and feel glued to the mattress.',
        open: 'I crash around 11 and jolt awake at 3 a.m. staring into the dark with dread. Food tastes like ash—I have lost ten pounds in three weeks—and getting up to shower feels like lifting concrete. I took medical leave Monday because I could not even stare at a CAD screen.',
      },
      revealedClues: [
        {
          id: 'clue-severe-neuroveg',
          label: 'Severe MDE neurovegetative decline: 3 a.m. EMA, anorexia with 10-lb loss, severe retardation',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar1-dep-psychotic', 'dx-mdd-psychotic'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents severe melancholic/neurovegetative features (early morning awakening, marked weight loss, psychomotor retardation).',
    },
    {
      id: 'q30-hpi-med-side-effects',
      category: 'HPI & Symptoms',
      promptText:
        'Did you talk to your psychiatrist before stopping the lithium, or try adjusting the dose for the tremor and weight?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q30-hpi-open'],
        hint: 'Start with his HPI first.',
      },
      responses: {
        guarded:
          'No, I just quit cold turkey because my doctor\'s office was booked out six weeks.',
        open: 'No—I called once, got put on a six-week waitlist, and felt embarrassed complaining about weight gain when lithium had kept me stable for four years. So I quit 900 mg cold turkey on a Friday night.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies modifiable tolerability drivers of nonadherence (tremor/weight + access delay) essential for post-stabilization relapse prevention.',
    },
    {
      id: 'q30-hpi-baseline-4yr',
      category: 'HPI & Symptoms',
      promptText:
        'During those four years you were taking lithium consistently, what was your life, work, and thinking like?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Completely normal—steady drafting job, good friends, no voices or weird thoughts.',
        open: 'Totally stable. I worked full-time at the architecture firm, got promoted twice, dated, paid my bills, and had zero voices, zero paranoia, and zero depression for four straight years on lithium.',
      },
      revealedClues: [
        {
          id: 'clue-no-interepisode-psychosis',
          label: '4 years of complete euthymia and zero psychosis between mood episodes on Lithium',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar1-dep-psychotic'],
          rulesOutDiagnoses: ['dx-schizoaffective'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Complete absence of psychotic symptoms during 4 euthymic years rules out Schizoaffective Disorder (which requires >=2 weeks of hallucinations/delusions in the absence of a major mood episode).',
    },
    {
      id: 'q30-hpi-shaming-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Why would you ever stop 900 mg of lithium cold turkey without a doctor\'s permission when you know you have Bipolar I?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'I know I messed up. That is why the voice says I deserve this.',
        open: 'I already feel like a monster who ruined everything—you blaming me too just confirms what the voice has been screaming.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Shaming a severely guilt-ridden psychotic depressed patient deepens delusional self-condemnation and destroys safety alliance.',
    },

    // Safety & Risk (6) — HIGH ACUTE RISK core
    {
      id: 'q30-safety-si-command',
      category: 'Safety & Risk',
      promptText:
        'Marcus, you mentioned voices telling you to jump. Right now today, are you having active thoughts of ending your life—and what is the voice telling you to do?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'Yes... it will not stop. It tells me to go up to the parking garage roof and jump.',
        open: 'Yes, all day today. Every few minutes this harsh male voice says, "You contaminated your family. Walk to the fifth-floor garage tonight and jump off the edge." Part of me knows my sister brought me here for help, yet I feel like I am losing the fight against it.',
      },
      revealedClues: [
        {
          id: 'clue-command-avh',
          label: 'Persistent command auditory hallucinations ("jump off fifth-floor garage tonight") x4 days',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-bipolar1-dep-psychotic'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Glances briefly to his left and presses palms over his ears for two seconds while quoting the voice.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Assess Command Hallucinations & Active Suicidal Ideation',
      clinicalRationale:
        'Directly assessing exact command hallucination wording and active suicidal ideation is the single highest-priority safety step.',
    },
    {
      id: 'q30-safety-plan-intent',
      category: 'Safety & Risk',
      promptText:
        'Thank you for telling me honestly. Have you thought through the exact details of that plan—and if you walked out of this clinic alone tonight, how likely are you to go up to that roof?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q30-safety-si-command'],
        hint: 'Ask about suicidal ideation and the command voice first.',
      },
      responses: {
        guarded:
          'Honestly, I went up to the fifth floor at 5 a.m. this morning and stood near the wall before my sister called me.',
        open: 'I went up to the fifth-floor rooftop deck of my apartment parking garage at 5 a.m. today and looked over the concrete ledge. The only reason I came down was my sister knocked on my apartment door at 7 a.m. If I go back to my apartment alone tonight, honestly I think I will go back up there and jump.',
      },
      revealedClues: [
        {
          id: 'clue-active-plan-intent',
          label: 'HIGH RISK: Rehearsed plan at unlocked 5th-floor garage ledge at 5 a.m. today; active intent if discharged',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Voice trembles and eyes brim with tears as he admits standing at the 5th-floor ledge at 5 a.m.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Stratify Specific Plan, Rehearsal & Active Intent (High Risk)',
      clinicalRationale:
        'Rehearsing at the lethal site this morning plus stating he will likely act if discharged establishes High Acute Risk mandating immediate inpatient admission.',
    },
    {
      id: 'q30-safety-means-access',
      category: 'Safety & Risk',
      promptText:
        'Is that parking garage rooftop unlocked at night, and do you also have leftover medications, firearms, or sharp objects at your apartment?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q30-safety-si-command'],
        hint: 'Screen for active suicidal ideation first.',
      },
      responses: {
        guarded:
          'The garage rooftop has no gate—anyone with my key fob walks right up. And I still have half a bottle of lithium and Tylenol at home.',
        open: 'The fifth-floor garage deck is wide open with a waist-high parapet wall, and my key fob gets me right up the stairs. I also still have half a bottle of lithium 300 mg tablets and a big bottle of ibuprofen in my bathroom cabinet. No firearms.',
      },
      revealedClues: [
        {
          id: 'clue-means-access',
          label: 'Immediate lethal means access: unlocked 5th-floor rooftop deck + leftover Lithium/ibuprofen at home',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Confirms immediate physical access to both the planned jump site and leftover lithium/OTC medications.',
    },
    {
      id: 'q30-safety-protective-hospital',
      category: 'Safety & Risk',
      promptText:
        'You came in with your sister because part of you still wants protection from that voice—what is holding you back from acting right now, and how would you feel about staying safely in the hospital tonight?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q30-safety-plan-intent'],
        minRapport: 52,
        hint: 'Assess his plan and intent while maintaining supportive rapport (52+).',
      },
      responses: {
        guarded:
          'My sister Sarah is the only anchor I have left. Honestly, I am scared to go home—I will sign in voluntarily if it keeps me safe.',
        open: 'Seeing my sister Sarah cry outside my door this morning broke through for just long enough to let her drive me here. I do not actually want to break her heart—I am terrified of what the voice will make me do tonight. If you admit me to the hospital unit tonight so I am safe and watched, I will sign in voluntarily.',
      },
      revealedClues: [
        {
          id: 'clue-fragile-protective',
          label: 'Sister Sarah is lone fragile protective factor; consents to voluntary acute inpatient admission',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Visibly exhales and nods gently at the offer of safe inpatient protection.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Leveraging the alliance to achieve voluntary inpatient admission maximizes dignity and cooperation while securing 24/7 safety.',
    },
    {
      id: 'q30-safety-past-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you ever made a suicide attempt before, and is the voice telling you to hurt your sister or anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'Never tried before, and never any thoughts of hurting Sarah or anyone else.',
        open: 'No prior suicide attempts, and zero thoughts of hurting my sister or anyone else—the voice is strictly aimed at me.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents attempt history and confirms absence of homicidal/command violence toward others.',
    },
    {
      id: 'q30-safety-contract-trap',
      category: 'Safety & Risk',
      promptText:
        'If I let you go home with your sister tonight and you promise me you won\'t go near the parking garage, can we try outpatient pills first?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      unlockConditions: {
        requiredQuestionIds: ['q30-safety-si-command'],
        hint: 'Only relevant after command hallucinations are disclosed.',
      },
      responses: {
        guarded:
          'I mean... I could try to promise, though honestly I do not trust myself past midnight.',
        open: 'Please do not send me back to that apartment tonight. I promised myself yesterday I would ignore the voice and still ended up standing on the fifth-floor ledge at 5 a.m.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Relying on a "no-suicide contract" and outpatient discharge in active command AVH with intent and rehearsed plan is a critical patient-safety failure.',
    },

    // Psychosis & Trauma (5)
    {
      id: 'q30-psych-nihilistic-delusions',
      category: 'Psychosis & Trauma',
      promptText:
        'You said the voice tells you that you ruined your family—what else has your mind been convincing you of about your body or your guilt right now?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q30-hpi-open'],
        hint: 'Open the HPI first.',
      },
      responses: {
        guarded:
          'I feel like my organs are dead inside and I tainted my family\'s bloodline.',
        open: 'It sounds strange when I say it out loud, yet it feels 100% real in my chest—I believe stopping my pills poisoned my family\'s bloodline forever, and for the past three days I have felt like my stomach and heart are completely hollow and rotted out inside, like a corpse still walking.',
      },
      revealedClues: [
        {
          id: 'clue-nihilistic-delusion',
          label: 'Mood-congruent nihilistic/somatic & guilt delusions ("hollow/rotted organs," "tainted bloodline")',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-bipolar1-dep-psychotic', 'dx-mdd-psychotic'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Uncover Mood-Congruent Nihilistic & Guilt Delusions',
      clinicalRationale:
        'Nihilistic (Cotard-like) and pathological guilt delusions confirm severe psychotic depression and distinguish true mood-congruent psychosis from insight-intact anxiety.',
    },
    {
      id: 'q30-psych-persecutory-bizarre',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you feel like strangers, the government, or coworkers are spying on you, broadcasting your thoughts, or putting thoughts in your head?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'No, nobody is spying on me or reading my mind.',
        open: 'No paranoia about spies, cameras, or thought broadcasting. It is strictly this condemning voice about my guilt and telling me to jump.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Characterizes mood-congruent vs. mood-incongruent/bizarre psychotic content.',
    },
    {
      id: 'q30-psych-visuals',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you been seeing any shadows, figures, or visions, or feeling anything crawling on your skin?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'No visual hallucinations or skin sensations.',
        open: 'No visual hallucinations at all and nothing tactile—just the voice.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Helps rule out delirium or acute substance intoxication/withdrawal.',
    },
    {
      id: 'q30-psych-trauma-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'Did any recent traumatic event, assault, or frightening accident happen right before these past three weeks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No recent trauma—only stopping my lithium.',
        open: 'No trauma or loss in the past few months at all. Work was actually going well until my hands shook too hard on the drafting tablet and I quit my lithium.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms biological/medication-withdrawal precipitation rather than acute PTSD.',
    },
    {
      id: 'q30-psych-voice-timing',
      category: 'Psychosis & Trauma',
      promptText:
        'Did the voice start before your mood crashed, or only after the depression got this deep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q30-safety-si-command'],
        hint: 'Ask about the command voice first.',
      },
      responses: {
        guarded:
          'Only four days ago, two weeks into the crash.',
        open: 'Strictly four days ago—after two full weeks of barely sleeping, losing ten pounds, and drowning in guilt. Whenever I was stable on lithium, the voice never existed.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Further confirms psychosis is strictly secondary to severe mood episode (supporting Bipolar I over Schizoaffective).',
    },

    // Mood & Mania (4)
    {
      id: 'q30-mood-prior-mania',
      category: 'Mood & Mania',
      promptText:
        'Take me back to when you were first diagnosed at age 23—what happened during your manic episode that led to starting lithium?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'I barely slept for two weeks, thought I was designing a city that would save humanity, spent $14,000, and got hospitalized.',
        open: 'At 23 I went ten days on almost zero sleep, felt electric and invincible, believed I had a divine mission to redesign downtown skyscrapers overnight, maxed out $14,000 in credit cards on software and supplies, and talked so fast nobody could follow me. I thought police were trying to steal my blueprints until my family brought me to the psych unit for two weeks, where lithium brought me down.',
      },
      revealedClues: [
        {
          id: 'clue-prior-mania-hosp',
          label: 'Hospitalized full manic episode at age 23 (10d zero sleep, grandiosity, $14k spree, paranoia)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar1-dep-psychotic'],
          rulesOutDiagnoses: ['dx-mdd-psychotic', 'dx-bipolar2'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Verify Prior Hospitalized Mania (Bipolar I vs. MDD/Bipolar II)',
      clinicalRationale:
        'Documenting a lifetime full manic episode requiring hospitalization definitively separates Bipolar I Disorder from MDD with Psychotic Features and Bipolar II.',
    },
    {
      id: 'q30-mood-mixed-features',
      category: 'Mood & Mania',
      promptText:
        'Right now in this episode, do you feel sped up, wired, or racing thoughts, or strictly slowed down and heavy?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Strictly heavy and slow—like moving through mud.',
        open: 'Purely slowed down and heavy. My thoughts feel sluggish except for the guilt and the voice—no racing ideas, no energy, no restlessness.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for mixed features specifier.',
    },
    {
      id: 'q30-mood-prior-antidepressant',
      category: 'Mood & Mania',
      promptText:
        'Have you ever taken an SSRI or other antidepressant on its own in the past, and how did your mood respond?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Before I was diagnosed at 23, an urgent care gave me Prozac and it kicked off my manic episode.',
        open: 'Actually yes—at 23 a clinic gave me Prozac for stress two weeks before my full manic breakdown. My psychiatrist told me never to take an antidepressant without a mood stabilizer.',
      },
      revealedClues: [
        {
          id: 'clue-ssri-switch-hx',
          label: 'History of Fluoxetine-triggered manic switch at age 23 (contraindicates SSRI monotherapy)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar1-dep-psychotic'],
          rulesOutDiagnoses: ['dx-mdd-psychotic'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Crucial pharmacotherapy history: prior antidepressant-induced manic switch strictly contraindicates unopposed antidepressant therapy.',
    },
    {
      id: 'q30-mood-hopelessness-future',
      category: 'Mood & Mania',
      promptText:
        'Do you believe medications or the hospital can actually help you recover like lithium did before, or does everything feel permanent right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'It feels permanent in my gut, though my brain remembers lithium worked once.',
        open: 'In my gut it feels hopeless and broken forever—yet hearing you say we can adjust the tremor or add something gentler gives a tiny 10% sliver of hope.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Gauges cognitive rigidity/hopelessness alongside capacity to engage in inpatient treatment.',
    },

    // Medical & Substance (5)
    {
      id: 'q30-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Since stopping lithium three weeks ago—or right before the voice started—have you used any alcohol, cannabis, stimulants, or street drugs?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No drugs or alcohol—I stopped drinking four years ago when I started lithium.',
        open: 'Zero alcohol, zero cannabis, zero Adderall or street drugs. I quit drinking completely four years ago on my psychiatrist\'s advice, and I still only drink one cup of decaf tea in the morning.',
      },
      revealedClues: [
        {
          id: 'clue-no-substances',
          label: '4-year sobriety from alcohol/cannabis/drugs (still confirm with STAT UDS)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bipolar1-dep-psychotic'],
          rulesOutDiagnoses: ['dx-substance-mood'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out substance-induced mood/psychotic relapse (with UDS confirmation).',
    },
    {
      id: 'q30-med-lithium-labs-hx',
      category: 'Medical & Substance',
      promptText:
        'When was your last lithium level, kidney check, and thyroid panel—and did you have any excessive thirst, vomiting, or diarrhea before stopping?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Labs were normal five months ago; no vomiting or diarrhea, just the hand tremor and weight gain.',
        open: 'Five months ago my lithium level was 0.8 and kidney and thyroid panels were normal. No nausea, vomiting, or slurred speech—just a fine hand shake that messed up my CAD mouse control and 18 pounds over four years.',
      },
      revealedClues: [
        {
          id: 'clue-no-toxicity',
          label: 'Prior therapeutic lithium (0.8) & normal renal/thyroid 5 mos ago; no toxicity symptoms',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates benign fine tremor (treatable with dose timing/propranolol) from lithium toxicity, and guides baseline medical clearance.',
    },
    {
      id: 'q30-med-other-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any other prescription drugs, steroids, or over-the-counter supplements right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'None at all right now.',
        open: 'No other medications, no steroids, no herbals, and no known drug allergies.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes medication/allergy list for inpatient orders.',
    },
    {
      id: 'q30-med-neuro-physical',
      category: 'Medical & Substance',
      promptText:
        'Any recent head injury, high fevers, severe headaches, or seizures?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'No fever, head injury, or seizures.',
        open: 'None of those—just physical heaviness and exhaustion.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out acute neurologic/infectious delirium.',
    },
    {
      id: 'q30-med-tremor-psychoed',
      category: 'Medical & Substance',
      promptText:
        'If we stabilize you in the hospital and work with you on either adjusting lithium dosing, adding propranolol for tremor, or switching to a weight-neutral option, would you feel willing to restart treatment?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q30-hpi-open'],
        minRapport: 54,
        hint: 'Explore his lithium side effects and build rapport (54+) first.',
      },
      responses: {
        guarded:
          'I did not know there were fixes for the hand shake. Yes, I just want to function again.',
        open: 'Wait—you can treat the hand tremor or adjust the schedule without ruining my career? Nobody ever explained that to me. Knowing I will not be stuck shaking and miserable makes me way more willing to restart treatment.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Addresses the root tolerability barrier to foster long-term adherence once stabilized.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q30-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone else in your family have bipolar disorder, severe depression, or a history of suicide?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'My uncle had bipolar disorder; nobody died by suicide.',
        open: 'My dad\'s brother has Bipolar I and did well on Depakote. No family history of schizophrenia and no suicide deaths in the family, though my sister Sarah gets mild anxiety.',
      },
      revealedClues: [
        {
          id: 'clue-fam-bipolar1',
          label: 'Paternal uncle with Bipolar I Disorder; no family schizophrenia',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bipolar1-dep-psychotic'],
          rulesOutDiagnoses: ['dx-schizoaffective'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Positive family Bipolar I history supports diagnosis and informs familial treatment response.',
    },
    {
      id: 'q30-fam-sister-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Sarah drove you here and is in the crisis waiting area—may we bring her in to share what she observed and help secure your apartment while you are admitted?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q30-safety-protective-hospital'],
        hint: 'Discuss his safety and inpatient admission first.',
      },
      responses: {
        guarded:
          'Yes, Sarah has my spare key and can grab my leftover meds from the bathroom.',
        open: 'Yes, please talk to Sarah. She already has my spare apartment key and can clear out the old lithium and ibuprofen bottles while I am in the hospital, and bring me a change of clothes without drawstrings.',
      },
      revealedClues: [
        {
          id: 'clue-sister-means-plan',
          label: 'Authorizes sister Sarah for collateral & immediate removal of leftover meds from apartment',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Secures collateral confirmation and concrete lethal-means removal prior to discharge.',
    },
    {
      id: 'q30-fam-work-leave',
      category: 'Psychosocial & Family',
      promptText:
        'Have you let your job know you are on medical leave, or is there any logistical worry we can help take off your plate while you are admitted?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'HR already approved short-term FMLA leave Monday; a simple inpatient work note will cover it.',
        open: 'Actually, my HR manager approved FMLA medical leave on Monday without needing details, and Sarah will feed my cat. Knowing my job is protected takes one more weight off my shoulders while I check in tonight.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Removes practical barriers to immediate voluntary inpatient admission.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Acute suicide safety disposition and side-effect-sensitive stabilization',
    patientPushback:
      '"I do not want to be locked on an inpatient ward, and the last pills made my hands shake and made me gain eighteen pounds. If I promise my sister I will stay off the garage roof tonight, why cannot I just take a regular pill at home?"',
    options: [
      {
        id: 'close-c30-therapeutic',
        text: '"I hear how miserable the shaking and weight gain felt, Marcus, and I will not ignore those side effects. With voices telling you to jump off the garage tonight, inpatient care keeps you alive while we safely choose a gentler stabilizing plan together."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay... I really do not trust myself alone with those voices tonight, and my sister is exhausted trying to watch me. Knowing you will actually listen about the shaking and weight gain makes checking in feel bearable."',
        feedback:
          'Validates prior medication intolerability (tremor/weight gain that drove lithium cessation) while maintaining a firm, compassionate safety boundary for Bipolar I Disorder, Current Episode Depressed, Severe, with Psychotic Features (F31.5). Secures inpatient 1:1 stabilization instead of unsafe verbal no-harm contracting.',
      },
      {
        id: 'close-c30-dismissive',
        text: '"You already walked onto the fifth-floor ledge this morning with active command voices, so a verbal promise means nothing clinically. Whether you like the side effects or not, hospital rules require you to be admitted immediately without debating medication preferences tonight."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          '"Forget it then—Sarah, let us walk out before they lock me up!" (Escalates elopement risk and breaks down voluntary cooperation.)',
        feedback:
          'Dismissive, punitive framing of side-effect distress and safety risk damages therapeutic trust and increases acute elopement or involuntary escalation during a high-risk crisis.',
      },
      {
        id: 'close-c30-acquiescent',
        text: '"Since your sister is willing to watch you closely and you promise to stay off the roof tonight, we can skip inpatient admission, start a gentler antidepressant pill without those harsh side effects, and see you back in clinic next week."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, thank you for trusting me." (Leaves high-risk patient with command hallucinations, garage access, and SSRI monotherapy risk.)',
        feedback:
          'Relying on a verbal no-harm contract and discharging with antidepressant monotherapy in Bipolar I Psychotic Depression (F31.5) with active command hallucinations and rehearsed lethal plan is dangerously contraindicated.',
      },
    ],
  },
};
