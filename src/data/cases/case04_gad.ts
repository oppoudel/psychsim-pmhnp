import { ClinicalCase } from '../../types/clinical';

export const case04Gad: ClinicalCase = {
  id: 'case-04-gad',
  caseNumber: 4,
  title: '"I can\'t stop worrying about everything since starting grad school"',
  difficulty: 'Foundational',
  estimatedMinutes: 15,
  timeBudgetMinutes: 20,
  clinicalDomainTag: 'Anxiety Disorders & Caffeine Cofactor Assessment',
  chiefComplaint:
    '"Since starting my MSN program eight months ago, my mind never shuts off—I worry about every single thing from clinicals to my parents\' health, and my stomach and neck are constantly in knots."',
  patientProfile: {
    name: 'Chloe Ramirez',
    age: 25,
    pronouns: 'she/her',
    occupation: 'Graduate Nursing Student & Part-Time ICU Tech',
    setting: 'Outpatient Behavioral Health Clinic — Initial Intake',
    vitals: {
      bp: '122/78 mmHg',
      hr: '88 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '134 lbs',
      bmi: '22.3',
    },
    initialMSE: {
      appearance: 'Neat scrubs with university hoodie, holding an empty iced coffee cup, tired eyes',
      behavior: 'Cooperative, rubs back of neck periodically, mild fidgeting with pen',
      speech: 'Normal to slightly brisk rate, clear, earnest tone',
      mood: '"Exhausted and constantly braced for something to go wrong"',
      affect: 'Anxious, tense, reactive with brief nervous laugh',
      thoughtProcess: 'Linear, coherent, mildly circumstantial when listing worries',
      thoughtContent: 'Pervasive future-oriented worries across multiple domains; no delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; reports difficulty sustaining focus when studying',
      insightJudgment: 'Good; recognizes worry is excessive and interferes with functioning',
    },
  },
  screeningTools: [
    {
      id: 'scr-c04-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '17 / 21',
      severity: 'Severe generalized anxiety (cutoff >= 15)',
      status: 'positive',
      keyFindings: [
        'Scores 3 (nearly every day) on uncontrollable worry, multi-domain worrying, and inability to relax',
        'Endorses daily neck/jaw muscle tension (bruxism), irritability, and feeling braced for disaster',
        'Symptoms persisted for 8 months (>= 6-month DSM-5-TR threshold) and continued during a 2-week caffeine washout',
      ],
      clinicalSignificance:
        'Confirms severe Generalized Anxiety Disorder meeting duration and impairment thresholds, establishing a quantitative baseline to track CBT, first-line SSRI/SNRI, and caffeine-taper response.',
    },
    {
      id: 'scr-c04-pswq',
      toolName: 'Penn State Worry Questionnaire',
      abbreviation: 'PSWQ',
      score: '68 / 80',
      severity: 'High pathological uncontrollable worry (GAD cutoff >= 62)',
      status: 'positive',
      keyFindings: [
        'Strongly endorses pervasive, intrusive "what-if" worry ("30 browser tabs open 24/7") across school, loans, and family health',
        'Reports inability to stop worrying even on rare homework-free Saturdays',
        'Worry themes center on future everyday catastrophizing rather than trauma flashbacks or OCD rituals',
      ],
      clinicalSignificance:
        'Specifically quantifies pathological worry uncontrollability characteristic of GAD, helping distinguish primary GAD from transient academic stress or Panic Disorder.',
    },
    {
      id: 'scr-c04-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '7 / 27',
      severity: 'Mild secondary symptom overlap (range 5-9)',
      status: 'borderline',
      keyFindings: [
        'Endorses initial insomnia (90-minute sleep latency), afternoon fatigue, and difficulty focusing while reading',
        'Items 1-2 (anhedonia and depressed mood) minimal; maintains intact enjoyment with friends and niece',
        'Item 9 (suicidal ideation) = 0: explicitly denies death wishes or self-harm',
      ],
      clinicalSignificance:
        'Demonstrates that mild PHQ-9 elevation reflects GAD-related sleep disruption and mental exhaustion rather than a primary Major Depressive Episode, while confirming low safety risk.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-gad',
    keyRuleOutIds: ['dx-caffeine-anxiety', 'dx-panic', 'dx-mdd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-gad7-phq9',
      'wu-labs-tsh-cbc',
      'wu-caffeine-taper',
      'wu-cbt-ssri',
      'wu-sleep-hygiene',
    ],
    teachingSummary:
      'Chloe meets DSM-5-TR criteria for Generalized Anxiety Disorder (F41.1): 8 months (>= 6 months) of excessive, difficult-to-control worry across multiple life domains (school, finances, family health, driving), accompanied by >= 3 associated symptoms (restlessness, fatigue, impaired concentration, irritability, neck/jaw muscle tension, and initial insomnia) plus somatic GI distress. Although she consumes 400+ mg/day of caffeine, careful timeline questioning reveals that pervasive uncontrollable worry preceded heavy energy-drink use and persisted unchanged during a 2-week caffeine-free winter break—ruling out pure Caffeine-Induced Anxiety while identifying caffeine as an aggravating cofactor requiring taper.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-caffeine-anxiety',
      name: 'Substance/Medication-Induced Anxiety Disorder (Caffeine)',
      dsmCode: 'F15.980',
      category: 'Substance-Induced Disorders',
    },
    {
      id: 'dx-panic',
      name: 'Panic Disorder',
      dsmCode: 'F41.0',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-hyperthyroid',
      name: 'Anxiety Disorder Due to Hyperthyroidism',
      dsmCode: 'F06.4',
      category: 'Medical Mimics',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-gad-duration',
      group: 'DSM-5-TR GAD Criteria (>= 6 mos)',
      label: '8 months of excessive worry occurring more days than not across multiple domains',
      linkedClueIds: ['clue-hpi-8mo', 'clue-multi-domain'],
    },
    {
      id: 'crit-gad-control',
      group: 'DSM-5-TR GAD Criteria (>= 6 mos)',
      label: 'Worry is difficult to control ("mental tabs stay open 24/7")',
      linkedClueIds: ['clue-uncontrollable'],
    },
    {
      id: 'crit-gad-somatic',
      group: 'Associated Symptoms (>= 3 of 6)',
      label: 'Muscle tension (bruxism/neck knots), GI upset, fatigue, irritability, poor sleep, & poor focus',
      linkedClueIds: ['clue-tension-gi', 'clue-sleep-fatigue'],
    },
    {
      id: 'crit-caffeine-cofactor',
      group: 'Rule-Outs & Cofactors',
      label: '400+ mg/day caffeine aggravates jitters, but worry persisted during 2-week caffeine washout',
      linkedClueIds: ['clue-caffeine-400', 'clue-caffeine-timeline'],
    },
    {
      id: 'crit-no-panic-mdd',
      group: 'Rule-Outs & Cofactors',
      label: 'No unexpected panic attacks/agoraphobia and intact hedonic capacity (rules out Panic/MDD)',
      linkedClueIds: ['clue-no-panic', 'clue-no-mde'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Risk',
      label: 'Denies SI/HI; strong protective anchors (Low risk)',
      linkedClueIds: ['clue-no-si'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-gad7-phq9',
      label: 'Administer GAD-7 and PHQ-9 baseline severity scales',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Quantifies baseline GAD severity (typically moderate-to-severe) and monitors treatment response over time.',
    },
    {
      id: 'wu-labs-tsh-cbc',
      label: 'Verify/order baseline TSH with reflex Free T4, CBC, and CMP',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Standard medical rule-out for thyroid dysfunction or anemia contributing to fatigue and autonomic symptoms.',
    },
    {
      id: 'wu-caffeine-taper',
      label: 'Implement gradual caffeine taper (<100-150 mg/day before noon) to avoid withdrawal headaches',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Reducing 400+ mg/day caffeine lowers sympathetic arousal and improves sleep latency without abrupt withdrawal.',
    },
    {
      id: 'wu-cbt-ssri',
      label: 'Offer first-line CBT (worry exposure/cognitive restructuring) and/or SSRI/SNRI (e.g., Escitalopram or Sertraline)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Evidence-based first-line treatments for GAD; CBT plus SSRI offers robust long-term remission.',
    },
    {
      id: 'wu-sleep-hygiene',
      label: 'Provide structured sleep hygiene, diaphragmatic breathing, and progressive muscle relaxation plan',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Directly targets evening rumination, bruxism/neck tension, and delayed sleep onset.',
    },
    {
      id: 'wu-alprazolam-daily',
      label: 'Prescribe scheduled Alprazolam 0.5 mg TID for daytime worry',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated as first-line chronic GAD therapy due to tolerance, dependence, and cognitive impairment for a nursing student.',
    },
    {
      id: 'wu-stimulant-focus',
      label: 'Prescribe Methylphenidate for her studying concentration difficulties',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: poor concentration here stems from GAD worry overload and sleep debt; stimulants worsen anxiety.',
    },
  ],
  questions: [
    // HPI & Symptoms (7)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Hi Chloe, thanks for making time between school and shifts. What has life felt like for you over the past eight months?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Just nonstop stress since grad school started. My brain never turns off and I feel tense all the time.',
        open: 'Honestly, it feels like I have thirty browser tabs open in my head 24/7 since my MSN program started eight months ago. Even when an exam goes well, my brain immediately jumps to clinicals, my student loans, my mom\'s blood pressure, or whether my car brakes sound weird.',
      },
      revealedClues: [
        {
          id: 'clue-hpi-8mo',
          label: '8-month duration of pervasive anxiety since starting graduate nursing school',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
        {
          id: 'clue-multi-domain',
          label: 'Worry spans multiple unrelated domains (academics, finances, family health, car)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gad'],
          rulesOutDiagnoses: ['dx-panic'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Rubs the back of her neck while listing multiple unrelated worries rapidly.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Duration & Multi-Domain Worry (GAD Core)',
      clinicalRationale:
        'Establishes both >=6 months duration (8 months) and pervasive multi-domain worry required for DSM-5-TR GAD.',
    },
    {
      id: 'q-hpi-controllability',
      category: 'HPI & Symptoms',
      promptText:
        'When those "what-if" worries start spiraling, how hard is it to pause them or put them aside when you want to relax?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Ask her open-ended story first.',
      },
      responses: {
        guarded:
          'Pretty hard. I tell myself to chill out, and two minutes later I am spiraling again.',
        open: 'Almost impossible. Even on a rare Saturday off with zero homework, my brain manufactures a new disaster to rehearse. I know I am overreacting, which makes me even more frustrated because I cannot shut it off.',
      },
      revealedClues: [
        {
          id: 'clue-uncontrollable',
          label: 'Difficulty controlling worry even on days off (GAD Criterion B)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Clenches jaw briefly and exhales hard while describing her inability to shut off worries on weekends.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Confirms DSM-5-TR Criterion B (difficulty controlling the worry), distinguishing clinical GAD from normal grad-school stress.',
    },
    {
      id: 'q-hpi-somatic-tension-gi',
      category: 'HPI & Symptoms',
      promptText:
        'Where does all that worry show up physically in your body—like muscle tension, headaches, or your stomach?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'My shoulders stay up by my ears and my stomach gets upset before shifts.',
        open: 'My dentist actually asked if I\'m grinding my teeth because my jaw aches every morning, my traps feel like concrete, and I get nausea and cramping almost daily—even though my GI checkup was totally fine.',
      },
      revealedClues: [
        {
          id: 'clue-tension-gi',
          label: 'Chronic muscle tension (bruxism, neck/shoulder knots) and functional GI distress',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Captures physical GAD Criterion C symptoms (muscle tension) and classic somatic GI manifestations.',
    },
    {
      id: 'q-hpi-sleep-fatigue-focus',
      category: 'HPI & Symptoms',
      promptText:
        'How is this affecting your sleep, daytime energy, and ability to focus when reading?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I lie awake replaying clinical checklists, wake up tired, and reread the same textbook paragraph four times.',
        open: 'It takes me an hour and a half to fall asleep because my brain replays every patient interaction and tomorrow\'s to-do list. I wake up unrefreshed, feel wiped out by afternoon, and reread pharmacology pages three times without absorbing them.',
      },
      revealedClues: [
        {
          id: 'clue-sleep-fatigue',
          label: 'Initial insomnia from rumination, easy fatigability, and impaired concentration',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents three more GAD Criterion C symptoms (sleep disturbance, fatigability, difficulty concentrating).',
    },
    {
      id: 'q-hpi-panic-screen',
      category: 'HPI & Symptoms',
      promptText:
        'Do you get sudden 10-minute surges of terror out of the blue where you think you are dying or avoid leaving places?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Not really out of nowhere—I feel steadily tense rather than sudden terror attacks.',
        open: 'No, I have never had a full-blown panic attack where I thought I was having a heart attack or had to flee a store. My anxiety is more like a constant low-to-medium hum that spikes when I drink too much caffeine.',
      },
      revealedClues: [
        {
          id: 'clue-no-panic',
          label: 'No unexpected panic attacks or agoraphobic avoidance (rules out Panic Disorder)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gad'],
          rulesOutDiagnoses: ['dx-panic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates continuous anticipatory worry in GAD from discrete unexpected panic surges.',
    },
    {
      id: 'q-hpi-ocd-check',
      category: 'HPI & Symptoms',
      promptText:
        'Are these worries tied to unwanted bizarre images or repetitive rituals like checking locks ten times, or are they everyday life concerns?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Everyday stuff—grades, money, family—not checking locks or rituals.',
        open: 'Definitely real-life stuff blown out of proportion—exams, loans, family health. No intrusive disturbing images or repetitive rituals.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes real-life GAD worry from ego-dystonic obsessions and compulsions.',
    },
    {
      id: 'q-hpi-leading-xanax',
      category: 'HPI & Symptoms',
      promptText:
        'Since grad school is temporary, wouldn\'t it be easiest if I just gave you a daily benzodiazepine like Xanax until you graduate?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'Wait—we learn in pharmacology that daily benzos are a bad idea for long-term anxiety.',
        open: 'Whoa, I am a nursing student—I definitely do not want to get dependent on daily Xanax when I am doing 12-hour ICU shifts! I want safe, long-term skills and options.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Proposing chronic benzodiazepine monotherapy violates clinical guidelines and erodes credibility, especially with a knowledgeable patient.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-depression-screen',
      category: 'Mood & Mania',
      promptText:
        'With how drained you feel, have you felt persistently sad, hopeless, or stopped enjoying hanging out with friends or things you usually love?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'No, I still love seeing my friends and going to clinicals—I just feel worn out from worrying.',
        open: 'Actually, when I do manage to distract myself at trivia night with classmates or play with my niece, I laugh and genuinely enjoy myself. I do not feel depressed or hopeless—just mentally exhausted from constantly worrying.',
      },
      revealedClues: [
        {
          id: 'clue-no-mde',
          label: 'Intact hedonic capacity and mood reactivity (rules out primary MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-gad'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles warmly for the first time when talking about trivia night and her niece.',
      rubricWeight: 'high',
      clinicalRationale:
        'Preserved pleasure and absence of pervasive dysphoria distinguish GAD from Major Depressive Disorder.',
    },
    {
      id: 'q-mood-irritability',
      category: 'Mood & Mania',
      promptText:
        'Have you noticed yourself getting more irritable or snappy when things interrupt your routine?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'A little, yeah—mostly with my roommate over dishes when I am stressed.',
        open: 'Yes, I feel bad about it—when my bandwidth is maxed out, tiny noises or my roommate leaving dishes in the sink make me snap, then I feel guilty.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Captures irritability, another DSM-5-TR GAD Criterion C symptom.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had a stretch of days where you barely slept and felt euphoric, hyper-energized, or acted impulsively?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never. When I sleep badly, I feel awful the next day.',
        open: 'Never. I have never had high periods like that—if I lose sleep I feel miserable and rely on energy drinks just to function.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard bipolar rule-out prior to SSRI consideration.',
    },
    {
      id: 'q-mood-leading-mdd',
      category: 'Mood & Mania',
      promptText:
        'Fatigue, poor sleep, and trouble studying basically mean you are severely depressed right now, don\'t you think?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'No, I really don\'t feel depressed—just anxious and wired.',
        open: 'That doesn\'t fit what I am experiencing at all. I am excited about becoming a nurse practitioner; I just cannot stop worrying.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Conflating GAD neurovegetative overlap (fatigue/sleep/focus) with severe depression ignores mood reactivity.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Even when anxiety is the main issue, carrying this level of stress for eight months is heavy—have you had any thoughts of hurting yourself or wishing you weren\'t alive?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded: 'No, never anything like that. I just want to manage my stress better.',
        open: 'No, definitely not. I love my life and my career path—I am just tired of feeling wound up all the time.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, self-harm, or passive death wishes',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Direct Suicidal Ideation Screen',
      clinicalRationale:
        'Mandatory safety assessment in every intake regardless of low apparent distress.',
    },
    {
      id: 'q-safety-means-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever had any past self-harm or suicide attempts, or any unsafe items/firearms at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for current SI first.',
      },
      responses: {
        guarded: 'No past history and no weapons in my apartment.',
        open: 'Never any past self-harm or attempts, and no firearms at home.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents negative lifetime self-harm and absence of lethal means.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded and looking forward right now despite how busy school is?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My family, my classmates, and graduating next year.',
        open: 'My close-knit cohort, my family who live an hour away, and my dream of working in pediatric primary care after graduation.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: supportive family, nursing cohort, clear career goals',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms future orientation and protective social anchors.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Any thoughts of harming anyone else when you feel overwhelmed?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, not at all.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard violence risk screen.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'When you are overtired from shifts and studying, have you ever heard voices, seen things, or felt paranoid that people are out to get you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'No hallucinations or paranoia—just normal test anxiety and worrying too much.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Excludes perceptual disturbances or psychotic processes.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Working in the ICU or in your personal life, have you experienced any traumatic events that trigger flashbacks or nightmares?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Codes in the ICU are intense, but no nightmares or trauma symptoms.',
        open: 'Seeing sick patients in the ICU makes me worry more about my parents\' health, which feeds my GAD worries, but I do not have nightmares, flashbacks, or PTSD avoidance.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks for healthcare secondary trauma / PTSD while linking ICU exposure to health-worry themes.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you think your clinical preceptors are secretly sabotaging your evaluations?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'No! My preceptors are actually super supportive.',
        open: 'No, not at all—my preceptors give me great feedback. My worry is internal, not thinking people are sabotaging me.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Ungrounded leading paranoia prompt harms rapport.',
    },

    // Medical & Substance (5) — Caffeine Cofactor Differential
    {
      id: 'q-med-caffeine-amount',
      category: 'Medical & Substance',
      promptText:
        'I noticed your iced coffee cup—between coffee, espresso, and energy drinks for shifts, how much caffeine are you having on a typical day?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore her presenting complaints before quantifying caffeine intake.',
      },
      responses: {
        guarded:
          'Probably two coffees and an energy drink on long days.',
        open: 'Oh man, more than I should admit. Usually a double espresso at 7 a.m., a 200 mg Celsius energy drink before afternoon class, and sometimes a second energy drink on 12-hour ICU shifts—so easily 400 to 500 milligrams a day.',
      },
      revealedClues: [
        {
          id: 'clue-caffeine-400',
          label: 'Consumes 400-500 mg/day caffeine (espresso + two 200 mg energy drinks)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-caffeine-anxiety', 'dx-gad'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Glances sheepishly at her empty iced coffee cup when tallying the energy drinks.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Quantify High-Dose Caffeine Intake',
      clinicalRationale:
        'Quantifying caffeine >400 mg/day is essential because high-dose caffeine mimics and amplifies anxiety, restlessness, GI upset, and insomnia.',
    },
    {
      id: 'q-med-caffeine-timeline',
      category: 'Medical & Substance',
      promptText:
        'To tell whether caffeine is the main cause or pouring fuel on the fire: did your nonstop worrying start before the energy drinks, or have you ever taken a break from caffeine to see what happens?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-med-caffeine-amount'],
        minRapport: 54,
        hint: 'Quantify her caffeine intake and maintain rapport (54+) before testing the temporal relationship.',
      },
      responses: {
        guarded:
          'I stopped energy drinks over winter break for two weeks, and my mind still worried constantly.',
        open: 'Good question—I actually started the Celsius drinks around midterms to compensate for sleeping poorly from worrying! Over winter break I tapered down to one decaf tea for two weeks: my jitters got a bit better, yet I still lay awake worrying about spring clinicals and my parents\' health.',
      },
      revealedClues: [
        {
          id: 'clue-caffeine-timeline',
          label: 'Worry preceded caffeine escalation and persisted during 2-week winter break washout',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-gad'],
          rulesOutDiagnoses: ['dx-caffeine-anxiety'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Timeline: Primary GAD vs. Caffeine-Induced Anxiety',
      clinicalRationale:
        'Key differential pivot: symptoms persisting during a 2-week caffeine reduction prove primary GAD rather than pure Caffeine-Induced Anxiety Disorder.',
    },
    {
      id: 'q-med-other-substances',
      category: 'Medical & Substance',
      promptText:
        'How about alcohol, cannabis, nicotine vapes, or study stimulants like Adderall?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Maybe a glass of wine on weekends. No drugs or stimulants.',
        open: 'One glass of wine every other weekend, no nicotine, no cannabis—we get drug tested for clinicals—and zero non-prescribed stimulants.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out alcohol withdrawal, cannabis-induced anxiety, or occult stimulant use.',
    },
    {
      id: 'q-med-thyroid-physical',
      category: 'Medical & Substance',
      promptText:
        'Have you had recent physical bloodwork like a thyroid panel, or noticed weight loss, heat intolerance, or racing pulse at rest?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My nursing school physical four months ago had normal labs and thyroid.',
        open: 'I had full clearance labs for grad school four months ago—CBC, CMP, and TSH were all completely normal. Weight is steady and no heat intolerance.',
      },
      revealedClues: [
        {
          id: 'clue-normal-tsh',
          label: 'Normal TSH, CBC, CMP 4 months ago; weight stable (rules out Hyperthyroidism)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-hyperthyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out hyperthyroidism and anemia with recent objective school clearance labs.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What exact flavor of Celsius energy drink do you usually buy?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Peach vibe... does the flavor matter?',
        open: 'Sparkling peach—I think the 200 mg of caffeine is the part that matters, right?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant detail wastes interview time.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does anxiety or any other mental health condition run in your family, and were you ever an anxious kid or teen?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'My mom is a big worrier too, and I was always a perfectionist.',
        open: 'My mom has generalized anxiety and takes Lexapro, which helped her a lot. Looking back, I was always a high-strung perfectionist in undergrad, though grad school pushed it from manageable into nonstop.',
      },
      revealedClues: [
        {
          id: 'clue-fam-gad',
          label: 'Maternal GAD (responsive to escitalopram) and lifelong trait perfectionism',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-gad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Heritable GAD vulnerability and prior maternal SSRI response inform psychoeducation and medication choice.',
    },
    {
      id: 'q-fam-function-impact',
      category: 'Psychosocial & Family',
      promptText:
        'How is all this worrying affecting your relationships, shifts, or day-to-day life right now?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'I am still passing classes, just completely drained and snapping at my roommate.',
        open: 'I am keeping my grades up through sheer over-studying, but I spend twice as long on assignments checking for mistakes, avoid calls with friends because I feel behind, and feel physically depleted.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes clinically significant distress/impairment (GAD Criterion D) even when academic grades appear intact.',
    },
    {
      id: 'q-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Who supports you when school and work get heavy—do you have people you can lean on?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My parents and two close nursing classmates check on me.',
        open: 'My mom and dad are super supportive, and two classmates in my cohort are great about grabbing lunch and reminding me I am not failing.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies healthy social support network.',
    },
    {
      id: 'q-fam-collab-plan',
      category: 'Psychosocial & Family',
      promptText:
        'Given how clearly this fits GAD—with those 400 mg energy drinks turning up the physical volume—how open are you to pairing CBT skills and gradual caffeine tapering with discussing a first-line non-habit-forming option like an SSRI?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q-med-caffeine-timeline'],
        minRapport: 58,
        hint: 'Clarify the caffeine vs. GAD timeline and build trusting rapport (58+) before shared planning.',
      },
      responses: {
        guarded: 'That makes total sense. I am definitely willing to taper the energy drinks and try CBT.',
        open: 'That makes so much sense—I knew the Celsius wasn\'t helping my sleep, and seeing that my mom did great on an SSRI makes me much more open to combining CBT with a low-dose SSRI if needed.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Collaborative treatment planning aligns patient motivation around CBT, caffeine reduction, and safe first-line pharmacotherapy.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Treatment alignment on persistent worry and stimulant taper',
    patientPushback:
      '"I barely survive twelve-hour clinicals on iced coffee and Celsius as it is. Cannot you just give me something fast-acting like Xanax for exam days instead of making me give up caffeine and wait weeks for therapy?"',
    options: [
      {
        id: 'close-c04-therapeutic',
        text: '"Balancing grad school and ICU shifts is exhausting, and wanting fast relief makes sense. Quick sedatives can fog your clinical focus and rebound later, so let us gradually taper caffeine while starting CBT skills and a steady daily option if needed."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay, thinking about staying sharp during ICU shifts makes a lot of sense. Trimming the Celsius slowly instead of quitting cold turkey feels way more doable."',
        feedback:
          'Empathizes with academic/clinical strain, explains benzodiazepine risks in practical safety terms, and partners on gradual caffeine tapering, CBT, and first-line SSRI options for GAD.',
      },
      {
        id: 'close-c04-dismissive',
        text: '"Four hundred milligrams of caffeine is causing half your problem, and as a nursing student you should already know we do not hand out Xanax for school stress, so you need to quit energy drinks and stick to therapy."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Chloe looks stung and pulls back: "I came here for help, not to be scolded about what a nursing student ought to know."',
        feedback:
          'Shaming a nursing student for caffeine use and dismissing her request damages therapeutic alliance and reduces adherence.',
      },
      {
        id: 'close-c04-acquiescent',
        text: '"Since your clinical schedule is so intense right now, I can write a small prescription for Xanax to take on tough exam and hospital days, and you can keep your current caffeine routine until semester break."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thanks, having Xanax in my bag for clinicals will definitely take the edge off." (Reinforces dependence risk and cognitive sedation without addressing chronic worry or 400+ mg caffeine.)',
        feedback:
          'Prescribing benzodiazepines for daytime GAD worry introduces tolerance, dependence, and cognitive impairment while leaving underlying generalized anxiety untreated.',
      },
    ],
  },
};
