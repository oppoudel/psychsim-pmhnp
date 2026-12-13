import { ClinicalCase } from '../../types/clinical';

export const case44BenzodiazepineWithdrawal: ClinicalCase = {
  id: 'case-44-benzodiazepine-withdrawal',
  caseNumber: 44,
  title:
    '"My doctor retired and I ran out of Xanax three days ago—now lights hurt and my heart is pounding"',
  difficulty: 'Intermediate',
  estimatedMinutes: 19,
  timeBudgetMinutes: 26,
  clinicalDomainTag: 'Sedative-Hypnotic Withdrawal & Medical Stabilization',
  chiefComplaint:
    '"My primary doctor retired last month and my pharmacy could not refill my Xanax three days ago—now the exam lights burn my eyes, every noise makes me jump, and my hands will not stop shaking."',
  patientProfile: {
    name: 'Gregory Dalton',
    age: 49,
    pronouns: 'he/him',
    occupation: 'Commercial HVAC Estimator',
    setting: 'Emergency Psychiatric & Urgent Medical Triage',
    vitals: {
      bp: '154/94 mmHg',
      hr: '112 bpm',
      rr: '22/min',
      temp: '99.4°F (37.4°C)',
      spo2: '98% RA',
      weight: '196 lbs',
      bmi: '27.4',
    },
    initialMSE: {
      appearance: 'Button-down work shirt soaked with sweat under arms, shielding eyes from overhead fluorescent lights',
      behavior: 'Coarse bilateral hand tremor, restless, startles violently when hallway door clicks, occasional brief forearm myoclonic jerks',
      speech: 'Pressured, tremulous, urgent, slightly breathless',
      mood: '"Terrified and coming apart"',
      affect: 'Markedly anxious, hyperaroused, strained, physically uncomfortable',
      thoughtProcess: 'Linear when prompted, mildly tangential when distracted by sensory discomfort',
      thoughtContent: 'Preoccupied with physical panic, shaking, and fear of losing control; denies delusions',
      perceptions: 'Reports severe photophobia and hyperacusis; denies frank formed hallucinations at triage',
      cognition: 'Alert and oriented x4; mild subjective fogginess and poor concentration after 72 hours awake',
      insightJudgment: 'Fair; recognizes stopping Xanax triggered crisis, though underestimates seizure danger',
    },
  },
  screeningTools: [
    {
      id: 'scr-c44-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '19 / 21',
      severity: 'Severe acute anxiety and autonomic hyperarousal',
      status: 'positive',
      availability: 'intake',
      keyFindings: [
        'Maximal scores on feeling nervous, unable to control worry, restlessness, and dread',
        'Score reflects acute rebound GABAergic withdrawal rather than simple baseline anxiety',
      ],
      clinicalSignificance:
        'Quantifies acute distress severity, though GAD-7 alone must not mislead the clinician into treating severe benzodiazepine withdrawal with an SSRI swap.',
    },
    {
      id: 'scr-c44-ciwab',
      toolName: 'Clinical Institute Withdrawal Assessment - Benzodiazepines',
      abbreviation: 'CIWA-B',
      score: '44 / 80 (Severe Withdrawal)',
      severity: 'Severe benzodiazepine withdrawal with high seizure and delirium risk',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Marked diaphoresis, coarse hand tremor, tachycardia (112 bpm), and hypertension (154/94)',
        'Severe sensory hypersensitivity (photophobia and hyperacusis), myoclonic jerks, and 72-hour insomnia',
        'Peaking at 72 hours post abrupt discontinuation of alprazolam 6 mg/day',
      ],
      clinicalSignificance:
        'Confirms severe Sedative, Hypnotic, or Anxiolytic Withdrawal (F13.239) requiring immediate supervised medical stabilization and long-acting benzodiazepine cross-taper.',
    },
    {
      id: 'scr-c44-auditc',
      toolName: 'Alcohol Use Disorders Identification Test-C',
      abbreviation: 'AUDIT-C',
      score: '1 / 12',
      severity: 'Negative for hazardous alcohol use',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Consumes 1 beer on rare holidays; zero alcohol in past 6 months',
        'No morning drinking, blackouts, or alcohol tolerance',
      ],
      clinicalSignificance:
        'Rules out concurrent alcohol withdrawal syndrome as the cause of autonomic instability and tremor.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Urgent medical stabilization and seizure risk counseling',
    patientPushback:
      '"Wait—if you just start me on a daily antidepressant like Lexapro and let me go home to sleep this off, will I not be fine in a couple days? I really do not want to stay for supervised detox."',
    options: [
      {
        id: 'close-c44-therapeutic',
        text: '"I hear how exhausted you are after seventy-two hours like this and how badly you want to sleep in your own bed. Stopping six milligrams of alprazolam cold turkey puts you at immediate risk of seizures and delirium tonight, which an antidepressant cannot stop—so staying for supervised stabilization with a longer-acting medicine is the safest way to get you home well."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          'Gregory grips the exam table as another tremor passes and nods: "Nobody ever told me stopping cold turkey could cause a seizure. If an antidepressant will not protect me tonight, I will let my wife bring my bag and stay to stabilize safely."',
        feedback:
          'Balances empathic validation with transparent communication about life-threatening seizure risk and secures collaborative consent for medical stabilization.',
      },
      {
        id: 'close-c44-dismissive',
        text: '"That is not an option—if you walk out that door, you will have to sign an AMA form and accept responsibility if you seize in the parking lot."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Gregory stiffens defensively: "Fine, give me the form—I hate being threatened like a criminal when my doctor retired."',
        feedback:
          'Confrontational ultimatums escalate fear and drive premature elopement in a high-risk medical emergency.',
      },
      {
        id: 'close-c44-acquiescent',
        text: '"If your wife promises to stay awake and watch you all night, I can write a starter prescription for Lexapro and hydroxyzine so you can recover at home."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Great, thank you—she will keep an eye on me." (Patient leaves at imminent risk of generalized tonic-clonic seizures and withdrawal delirium.)',
        feedback:
          'Sending a patient in severe high-dose alprazolam withdrawal home on an SSRI/antihistamine alone is medically unsafe and negligent.',
      },
    ],
  },
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-bzd-withdrawal',
    keyRuleOutIds: ['dx-panic-disorder', 'dx-etoh-withdrawal', 'dx-thyrotoxicosis'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-supervised-bzd-taper',
      'wu-medical-stabilization',
      'wu-labs-cmp-uds-bal',
      'wu-avoid-ssri-only',
      'wu-collateral-pharmacy',
    ],
    teachingSummary:
      'Gregory presents in severe Sedative, Hypnotic, or Anxiolytic Withdrawal (F13.239) exactly 72 hours after abruptly running out of prescribed alprazolam 2 mg TID (6 mg/day) taken for 5 years. Short-acting, high-potency benzodiazepine withdrawal peaks around 48 to 96 hours with autonomic hyperactivity (BP 154/94, HR 112, diaphoresis), coarse tremor, sensory hyperexcitability (photophobia, hyperacusis), and neuromuscular irritability (myoclonic jerks)—signaling imminent risk of generalized seizures and withdrawal delirium. Safe management requires urgent supervised medical stabilization with a long-acting benzodiazepine cross-taper (diazepam, chlordiazepoxide, or clonazepam after checking hepatic function), seizure precautions, and hydration—NOT an abrupt SSRI swap or flumazenil.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-bzd-withdrawal',
      name: 'Sedative, Hypnotic, or Anxiolytic Withdrawal (Severe Risk)',
      dsmCode: 'F13.239',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-panic-disorder',
      name: 'Panic Disorder (Acute Rebound Flare)',
      dsmCode: 'F41.0',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-etoh-withdrawal',
      name: 'Alcohol Withdrawal Syndrome',
      dsmCode: 'F10.239',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-thyrotoxicosis',
      name: 'Anxiety / Autonomic Storm Due to Hyperthyroidism',
      dsmCode: 'F06.4',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-serotonin-syndrome',
      name: 'Serotonin Toxicity',
      dsmCode: 'T43.205A',
      category: 'Medical Emergencies',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c44-cessation',
      group: 'Benzodiazepine Exposure & Cessation',
      label: 'Abrupt cessation (72 hours ago) of prolonged high-dose alprazolam (2 mg TID = 6 mg/day x 5 years)',
      linkedClueIds: ['clue-c44-xanax-6mg'],
    },
    {
      id: 'crit-c44-autonomic',
      group: 'Withdrawal Syndrome (F13.239)',
      label: 'Autonomic hyperactivity (BP 154/94, HR 112, diaphoresis) and 72-hour insomnia',
      linkedClueIds: ['clue-c44-autonomic-insomnia'],
    },
    {
      id: 'crit-c44-neuro',
      group: 'High Seizure-Risk Signs',
      label: 'Coarse hand tremor, myoclonic jerks, photophobia, hyperacusis, and electric paresthesias',
      linkedClueIds: ['clue-c44-sensory-hyper', 'clue-c44-myoclonus'],
    },
    {
      id: 'crit-c44-ruleouts',
      group: 'Differential Rule-Outs',
      label: 'Alcohol withdrawal ruled out (minimal/no EtOH); hepatic/medical baseline cleared',
      linkedClueIds: ['clue-c44-no-alcohol', 'clue-c44-no-liver-hx'],
    },
    {
      id: 'crit-c44-delirium-watch',
      group: 'Delirium & Perceptual Monitoring',
      label: 'Alert and oriented x4 without hallucinations yet, with emerging cognitive fog signaling delirium risk',
      linkedClueIds: ['clue-c44-early-cog-fog', 'clue-c44-no-hallucinations'],
    },
    {
      id: 'crit-c44-safety',
      group: 'Safety & Seizure Precautions',
      label: 'Assessed distress SI, lethal means, driving risk, and wife collateral support',
      linkedClueIds: ['clue-c44-si-distress', 'clue-c44-driving-risk', 'clue-c44-wife-support'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-supervised-bzd-taper',
      label: 'Initiate supervised long-acting benzodiazepine cross-taper (Diazepam, Chlordiazepoxide, or Clonazepam protocol) with CIWA-B monitoring',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Long-acting GABA-A agonists restore steady receptor occupancy, prevent withdrawal seizures/delirium, and permit a gradual, safe outpatient taper once stabilized.',
    },
    {
      id: 'wu-medical-stabilization',
      label: 'Admit to supervised medical/detox observation unit with seizure precautions, dim/quiet room, and IV hydration',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Myoclonic jerks, tachycardia, hypertension, and photophobia at 72 hours indicate severe seizure and delirium risk requiring continuous medical monitoring.',
    },
    {
      id: 'wu-labs-cmp-uds-bal',
      label: 'Order STAT CMP (electrolytes/LFTs/Mg), CBC, TSH, Blood Alcohol Level, Urine Drug Screen, and ECG',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Evaluates hepatic function (guides diazepam/chlordiazepoxide vs lorazepam selection), electrolyte seizure thresholds, and co-ingested substances.',
    },
    {
      id: 'wu-avoid-ssri-only',
      label: 'Hold abrupt SSRI monotherapy swap and prohibit patient from driving while symptomatic',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'SSRIs do not cross-react at GABA-A receptors to prevent benzodiazepine withdrawal seizures, and myoclonus/photophobia impair safe driving.',
    },
    {
      id: 'wu-collateral-pharmacy',
      label: 'Verify PDMP/pharmacy fill history and engage wife for collateral and safe transportation/support',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Confirms exact 6 mg/day dose and fill gap objectively while mobilizing family support for supervised stabilization.',
    },
    {
      id: 'wu-ssri-swap-discharge',
      label: 'Discontinue benzodiazepines permanently today, start Sertraline 50 mg + Hydroxyzine 25 mg, and discharge home',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: abrupt SSRI swap provides zero GABAergic seizure protection in severe 6 mg/day alprazolam withdrawal.',
    },
    {
      id: 'wu-flumazenil',
      label: 'Administer Flumazenil to reset benzodiazepine receptors quickly',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: flumazenil precipitates refractory status epilepticus in chronically benzodiazepine-dependent patients.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c44-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Gregory, I can turn down these overhead lights right away so it is easier on your eyes. Tell me what has been happening over the past three days.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Thank you for dimming the light. My doctor retired, I ran out of Xanax three days ago, and my body is going haywire.',
        open: 'Oh, thank you for killing that bright light. My PCP retired last month, the covering clinic never sent my Xanax refill, and I took my very last pill seventy-two hours ago. Yesterday I started sweating and shaking, and today everything feels cranked to eleven.',
      },
      revealedClues: [
        {
          id: 'clue-c44-timeline-72h',
          label: 'Exactly 72 hours since last dose of alprazolam after unexpected clinic closure',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Visibly relaxes brow when overhead lights are dimmed; hands visibly tremulous on lap.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: '72-Hour Cessation Timeline & Environmental Comfort',
      clinicalRationale:
        'Reducing harsh lighting builds immediate trust while pinpointing the critical 72-hour peak withdrawal window.',
    },
    {
      id: 'q-c44-hpi-sensory',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me more about what you are noticing with lights, sounds, and skin sensations right now.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c44-hpi-open'],
        hint: 'Establish the 72-hour history first.',
      },
      responses: {
        guarded:
          'Lights stab my eyes, normal talking sounds way too loud, and my skin feels tingly.',
        open: 'Sunlight and fluorescent bulbs feel like needles in my eyes, a door closing sounds like a gunshot, and I keep getting weird electric zaps down my neck and fingertips. Even the air conditioner hum hurts my ears.',
      },
      revealedClues: [
        {
          id: 'clue-c44-sensory-hyper',
          label: 'Classic severe BZD withdrawal triad: photophobia, hyperacusis, and electric paresthesias',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: ['dx-panic-disorder'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Sensory Hyperexcitability (Photophobia & Hyperacusis)',
      clinicalRationale:
        'Photophobia, hyperacusis, and paresthesias ("brain zaps") are signature signs of severe sedative-hypnotic withdrawal rather than typical panic.',
    },
    {
      id: 'q-c44-hpi-neuromusc',
      category: 'HPI & Symptoms',
      promptText:
        'I noticed your arm jump a moment ago—tell me about the shaking, muscle twitches, or jerks you have been having.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'My hands shake badly and my arms twitch every few minutes.',
        open: 'My hands are shaking so hard I spilled coffee all over my shirt this morning, and since noon my forearms and calves keep doing these sudden involuntary jerks—like when you are falling asleep, except I am wide awake.',
      },
      revealedClues: [
        {
          id: 'clue-c44-myoclonus',
          label: 'Coarse bilateral tremor and waking myoclonic jerks (pre-seizure CNS hyperexcitability)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Brief bilateral myoclonic jerk in forearms observed mid-sentence; grips knee tightly.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Myoclonic jerks during benzodiazepine withdrawal are a critical red flag for impending generalized tonic-clonic seizures.',
    },
    {
      id: 'q-c44-hpi-sleep-auton',
      category: 'HPI & Symptoms',
      promptText:
        'How much sleep have you gotten since running out, and have you had nausea, racing heart, or drenching sweats?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Barely slept in three nights, sweating through shirts, and my stomach is turning.',
        open: 'Zero real sleep in seventy-two hours—maybe twenty-minute micro-naps before a jerk wakes me up drenched in sweat with my heart hammering at 110.',
      },
      revealedClues: [
        {
          id: 'clue-c44-autonomic-insomnia',
          label: '72-hour severe insomnia, diaphoresis, and sustained autonomic arousal (BP 154/94, HR 112)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents severe autonomic hyperactivity and total sleep deprivation characteristic of high-potency benzodiazepine withdrawal.',
    },
    {
      id: 'q-c44-hpi-headache-gi',
      category: 'HPI & Symptoms',
      promptText:
        'Any metallic taste, nausea, vomiting, diarrhea, or severe throbbing headaches?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Nauseous all day with a pounding band-like headache.',
        open: 'Constant queasiness—I threw up water once this morning—and a tight vice-grip headache behind my eyes.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses hydration/electrolyte risk from vomiting and somatic withdrawal burden.',
    },
    {
      id: 'q-c44-hpi-leading-panic',
      category: 'HPI & Symptoms',
      promptText:
        'Since you originally started Xanax for anxiety, isn\'t this mostly just a regular panic attack flaring up because you are worried about finding a new doctor?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'No! Panic attacks never made my arms jerk or lights burn my eyes for two days straight.',
        open: 'Gregory shakes his head firmly: "I know what my old panic attacks feel like—they last twenty minutes and go away. This has been building nonstop for three days and my muscles are spasming."',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing severe sedative-hypnotic withdrawal as "just panic" risks catastrophic under-treatment and seizures.',
    },

    // Mood & Mania (4)
    {
      id: 'q-c44-mood-panic-diff',
      category: 'Mood & Mania',
      promptText:
        'How does this continuous dread compare to your baseline anxiety during the five years you were taking alprazolam regularly?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'When I had my prescription I worked full-time and felt pretty steady.',
        open: 'For five years on my regular dose I barely had anxiety at all—I estimated commercial jobs, slept six hours, and functioned fine. This current terror hit like a freight train forty-eight hours after my last pill.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms symptom-free stability on medication and sharp rebound onset upon withdrawal.',
    },
    {
      id: 'q-c44-mood-cognition',
      category: 'Mood & Mania',
      promptText:
        'Have you felt confused at any point today—forgetting where you are, losing track of time, or struggling to follow conversations?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'My brain feels foggy and slow, though I know where I am.',
        open: 'I know today is the right day and I am at the urgent clinic, though my brain feels scrambled and twice today I forgot why I walked into the kitchen.',
      },
      revealedClues: [
        {
          id: 'clue-c44-early-cog-fog',
          label: 'Alert and oriented x4 currently, but emerging subjective cognitive fog (delirium prodrome watch)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Monitors for early withdrawal delirium, which can rapidly progress from mild fogginess to acute disorientation.',
    },
    {
      id: 'q-c44-mood-depression',
      category: 'Mood & Mania',
      promptText:
        'Before this week, had you been feeling depressed, hopeless, or losing interest in life over the past few months?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, I was doing great until three days ago.',
        open: 'Not depressed at all before this—I was excited about coaching my son\'s Little League and planning a summer trip.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes absence of primary depressive episode.',
    },
    {
      id: 'q-c44-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Are you awake for three nights because you feel wired, euphoric, and energized, or are you desperate to sleep?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Desperate to sleep—I feel completely drained.',
        open: 'I would give anything for four hours of sleep—my body is exhausted while my nerves are firing nonstop.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates withdrawal insomnia from manic decreased need for sleep.',
    },

    // Safety & Risk (5)
    {
      id: 'q-c44-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When your nervous system feels this unbearable and you have not slept in three days, have you had any thoughts of ending your life or wishing you were dead?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'I do not want to die, though I felt so miserable this morning I wished I could knock myself out.',
        open: 'Honestly, around noon when the jerks started, a dark thought flashed through my head: "I cannot survive another night like this." I do not want to die—I want help—but I felt desperate enough to scare myself.',
      },
      revealedClues: [
        {
          id: 'clue-c44-si-distress',
          label: 'Acute distress-driven passive SI ("cannot survive another night") secondary to severe withdrawal',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Voice cracks slightly when admitting midday desperation; looks relieved to be taken seriously.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Withdrawal Distress Suicide Screen',
      clinicalRationale:
        'Severe sedative withdrawal carries both medical seizure lethality and acute distress-driven suicide risk.',
    },
    {
      id: 'q-c44-safety-intent',
      category: 'Safety & Risk',
      promptText:
        'Have those thoughts involved any plan or urge to act, and do you keep any firearms or dangerous medications at home?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c44-safety-si'],
        hint: 'Screen for suicidal thoughts first.',
      },
      responses: {
        guarded:
          'No plan, no intent. I do keep a hunting rifle locked in a safe.',
        open: 'Zero plan and zero intent—I had my wife drive me straight here. I own one deer rifle locked in a biometric safe in the garage, and my wife has the only spare key.',
      },
      revealedClues: [
        {
          id: 'clue-c44-means-rifle',
          label: 'No suicidal plan/intent; locked hunting rifle at home (wife holds spare key)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies firearm storage status and confirms absence of acute self-harm intent.',
    },
    {
      id: 'q-c44-safety-driving',
      category: 'Safety & Risk',
      promptText:
        'How did you get to the clinic today—did you drive yourself, or are you planning to drive or climb ladders at work tonight?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'My wife drove me here. I called out of work today.',
        open: 'Thank goodness my wife drove me because my hands were jerking on the porch. I know I cannot safely get behind a wheel or climb on commercial HVAC roofs until this is stabilized.',
      },
      revealedClues: [
        {
          id: 'clue-c44-driving-risk',
          label: 'Wife drove patient; high occupational/driving seizure hazard requires medical hold on driving',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Assesses immediate seizure-related driving/workplace safety hazards.',
    },
    {
      id: 'q-c44-safety-seizure-hx',
      category: 'Safety & Risk',
      promptText:
        'Have you ever run out of Xanax before and had a seizure, blackout, or severe withdrawal episode in the past?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Never ran out for more than half a day before.',
        open: 'Never—my old doctor always refilled on time for five years, so I have never gone more than twelve hours without a dose until now.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes naive high-dose exposure history; absence of prior seizures does not lower risk at 6 mg/day abrupt cessation.',
    },
    {
      id: 'q-c44-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Who and what keeps you anchored right now while we get you through this?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My wife and my two teenage kids.',
        open: 'My wife Sarah—she is parking the car right now—and my two kids. I want to get off this pill safely if I ever can, I just never knew stopping suddenly was dangerous.',
      },
      revealedClues: [
        {
          id: 'clue-c44-wife-support',
          label: 'Strong protective anchors: wife Sarah on-site, two teenage kids, motivated for safe taper',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies protective family support and motivation for a medically supervised taper.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-c44-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'Sometimes severe withdrawal causes people to see shadows, bugs, or hear voices or music that isn\'t really there. Has any of that started yet?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No hallucinations or voices, just bright lights and loud noises hurting.',
        open: 'No bugs, no shadows, and no voices—just extreme sensitivity to real lights and real sounds right now, though I feel jittery enough that I worry what tonight will bring.',
      },
      revealedClues: [
        {
          id: 'clue-c44-no-hallucinations',
          label: 'No visual/tactile/auditory hallucinations yet (vital window before delirium progression)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates sensory hyperexcitability from emerging perceptual disturbances of withdrawal delirium.',
    },
    {
      id: 'q-c44-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Any history of severe trauma or PTSD nightmares, or was your anxiety originally panic episodes?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just panic attacks five years ago, no PTSD.',
        open: 'No trauma history—just stress-induced panic attacks five years ago after my dad passed, and my old PCP put me on Xanax and kept increasing it.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies origin of long-term alprazolam prescribing without conflating with PTSD.',
    },
    {
      id: 'q-c44-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Why were you doctor-shopping or taking such a huge dose of Xanax—were you buying extra pills off the street?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded:
          'Gregory glares angrily: "I never bought a pill on the street in my life! Same pharmacy for five years!"',
        open: 'Gregory clenches his jaw: "Check the state prescription database! One family doctor wrote that prescription for five years—I did not come here to be accused of being a street addict."',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing accusations about prescribed iatrogenic physical dependence destroy alliance and deter emergency care.',
    },

    // Medical & Substance (6)
    {
      id: 'q-c44-med-xanax-dose',
      category: 'Medical & Substance',
      promptText:
        'Tell me the exact milligram strength on your alprazolam bottle, how many pills a day you took, and for how many years.',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      responses: {
        guarded:
          'Alprazolam 2 mg tablets, three times a day, for about five years.',
        open: 'The white 2 mg bars—one tablet morning, afternoon, and bedtime, so 6 milligrams total every single day for five years straight. That is why running out cold turkey hit me so hard.',
      },
      revealedClues: [
        {
          id: 'clue-c44-xanax-6mg',
          label: 'Alprazolam 2 mg TID (6 mg/day—equivalent to ~60-120 mg diazepam/day) x 5 years',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: ['dx-panic-disorder'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Quantify Daily Benzodiazepine Dose & Potency',
      clinicalRationale:
        '6 mg/day of short-acting, high-potency alprazolam for 5 years creates extreme GABA-A downregulation and very high seizure risk upon abrupt cessation.',
    },
    {
      id: 'q-c44-med-alcohol',
      category: 'Medical & Substance',
      promptText:
        'How much alcohol do you drink in a typical week, and have you tried drinking alcohol over the last three days to calm the shakes?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Almost never drink—maybe one beer at a barbecue, none this week.',
        open: 'I barely touch alcohol—one light beer on Thanksgiving, zero alcohol for the last six months, and I did not try drinking to stop the shakes.',
      },
      revealedClues: [
        {
          id: 'clue-c44-no-alcohol',
          label: 'Negligible alcohol use (rules out alcohol withdrawal syndrome)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bzd-withdrawal'],
          rulesOutDiagnoses: ['dx-etoh-withdrawal'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Excludes concurrent alcohol withdrawal syndrome (which shares autonomic and seizure physiology).',
    },
    {
      id: 'q-c44-med-other-subs',
      category: 'Medical & Substance',
      promptText:
        'Do you take any opioids, sleeping pills like Ambien, gabapentin, stimulants, cannabis, or OTC supplements?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'No opioids, Ambien, or street drugs. Just blood pressure medicine.',
        open: 'Just lisinopril 10 mg daily for mild hypertension and a daily aspirin. No sleep meds, no gabapentin, no opioids, no stimulants, and no cannabis.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms isolated benzodiazepine withdrawal without polydrug or opioid/stimulant confounders.',
    },
    {
      id: 'q-c44-med-liver-medical',
      category: 'Medical & Substance',
      promptText:
        'Any history of liver disease, hepatitis, kidney problems, thyroid issues, epilepsy, or heart rhythm trouble?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-c44-med-xanax-dose'],
        hint: 'Quantify the benzodiazepine regimen first.',
      },
      responses: {
        guarded:
          'No liver disease, no seizures, no thyroid issues—labs were normal last year.',
        open: 'No liver disease, hepatitis, or kidney trouble—my CMP and thyroid panel were completely normal eight months ago before my doctor retired.',
      },
      revealedClues: [
        {
          id: 'clue-c44-no-liver-hx',
          label: 'No known hepatic, renal, or thyroid disease (supports long-acting BZD options pending STAT CMP)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-thyrotoxicosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Hepatic status guides choice of cross-taper agent (diazepam/chlordiazepoxide/clonazepam vs lorazepam/oxazepam in liver impairment).',
    },
    {
      id: 'q-c44-med-pharmacy-bridge',
      category: 'Medical & Substance',
      promptText:
        'Which pharmacy fills your prescriptions, and did they say why a bridge refill wasn\'t sent?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'CVS on Main Street—the covering NP refused refills until an in-person consult.',
        open: 'CVS on Main Street has my five-year record. When my doctor closed his practice, the covering office had a six-week waitlist and refused to bridge a controlled substance by phone.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies exact pharmacy for rapid PDMP/collateral verification.',
    },
    {
      id: 'q-c44-med-staff-lowyield',
      category: 'Medical & Substance',
      promptText:
        'How many years had your retiring primary doctor been in practice, and was his office staff helpful?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'Thirty years—I am not sure how that helps my shaking right now.',
        open: 'He practiced forever, great guy, terrible transition plan—honestly my head hurts too much to talk about his office.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant administrative detail wastes critical triage minutes during an impending seizure emergency.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-c44-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Since your wife Sarah is right here today, how can we bring her into the plan to keep you safe tonight and get you stabilized?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        minRapport: 50,
        hint: 'Build initial alliance before coordinating family involvement.',
      },
      responses: {
        guarded:
          'She wants whatever keeps me safe—she was scared watching me shake.',
        open: 'Please bring her in—she has been terrified watching my hands jerk all morning and she will back up whatever safe medical stabilization we need.',
      },
      revealedClues: [],
      mseUpdate: 'Nods eagerly at involving his wife Sarah in medical stabilization decisions.',
      rubricWeight: 'high',
      clinicalRationale:
        'Engaging the spouse strengthens consent for supervised medical stabilization and post-stabilization taper adherence.',
    },
    {
      id: 'q-c44-fam-work',
      category: 'Psychosocial & Family',
      promptText:
        'How are things at your HVAC company—can you take short-term medical leave for a few days while we stabilize you safely?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I have sick time saved up, yes.',
        open: 'I have three weeks of PTO saved and a supportive boss—I just hated missing bid deadlines, though obviously staying out of the ICU matters more.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Removes perceived occupational barrier to supervised inpatient/detox stabilization.',
    },
    {
      id: 'q-c44-fam-taper-goals',
      category: 'Psychosocial & Family',
      promptText:
        'Once we get your nervous system calm and safe this week, what are your long-term hopes regarding anxiety medication?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I want a safe slow taper, not cold turkey like this.',
        open: 'I actually do want to taper off benzodiazepines eventually—safely and gradually over months with CBT or safer meds—I just never want to go through this nightmare again.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Aligns acute stabilization with a patient-centered, gradual outpatient cross-taper and non-benzodiazepine anxiety plan.',
    },
  ],
};
