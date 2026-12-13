import { ClinicalCase } from '../../types/clinical';

export const case20InsomniaDisorder: ClinicalCase = {
  id: 'case-20-insomnia-disorder',
  caseNumber: 20,
  title: '"I lie awake for hours every night and dread getting into bed"',
  difficulty: 'Intermediate',
  estimatedMinutes: 16,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Sleep-Wake Disorders & Behavioral Sleep Medicine',
  chiefComplaint:
    '"I haven\'t slept right in seven months. I lie awake staring at the clock for hours, and I just want something strong like Ambien so I can actually function."',
  patientProfile: {
    name: 'David Chen',
    age: 48,
    pronouns: 'he/him',
    occupation: 'Regional Logistics Manager',
    setting: 'Outpatient Behavioral Health & Sleep Consultation Clinic',
    vitals: {
      bp: '128/80 mmHg',
      hr: '74 bpm',
      rr: '15/min',
      temp: '98.3°F (36.8°C)',
      spo2: '99% RA',
      weight: '176 lbs',
      bmi: '24.8',
    },
    initialMSE: {
      appearance: 'Business-casual polo and slacks, tired eyes with mild dark circles, well-groomed',
      behavior: 'Cooperative, slightly restless leg bounce, rubs temples occasionally',
      speech: 'Normal rate and volume, articulate, mild sighing when discussing nights',
      mood: '"Exhausted and frustrated"',
      affect: 'Mildly irritable and weary, reactive when joking about his coffee habit',
      thoughtProcess: 'Linear, logical, goal-directed',
      thoughtContent: 'Preoccupied with sleep performance and next-day work fatigue; denies delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; reports afternoon concentration slips',
      insightJudgment: 'Fair; recognizes daytime toll but expects hypnotic medication as the primary fix',
    },
  },
  screeningTools: [
    {
      id: 'scr-c20-isi',
      toolName: 'Insomnia Severity Index',
      abbreviation: 'ISI',
      score: '20 / 28',
      severity: 'Moderate-to-severe clinical insomnia (cutoff >= 15)',
      status: 'positive',
      keyFindings: [
        'Severe difficulty falling asleep (90-120 min latency) and maintaining sleep (2:30/4:00 a.m. awakenings) 4-5 nights/week for 7 months',
        'Marked dissatisfaction with sleep pattern, clock-watching, and conditioned bedroom arousal',
        'Noticeable daytime fatigue, afternoon concentration slips, and reduced Thursday basketball participation',
      ],
      clinicalSignificance:
        'Confirms clinically significant Persistent Insomnia Disorder (>=15 threshold) and establishes a baseline severity metric to track response to first-line CBT-I.',
    },
    {
      id: 'scr-c20-stopbang',
      toolName: 'STOP-BANG Sleep Apnea Questionnaire',
      abbreviation: 'STOP-BANG',
      score: '2 / 8',
      severity: 'Low risk for Obstructive Sleep Apnea (negative; cutoff >= 3)',
      status: 'negative',
      keyFindings: [
        'Positive items limited to daytime tiredness (T) and male gender (G); age 48 (<50) and BMI 24.8 (<35) negative',
        'Denies loud snoring, observed apneas (corroborated by bed-partner collateral), gasping, or hypertension (BP 128/80)',
        'Absence of morning headaches, dry mouth, or elevated neck circumference risk',
      ],
      clinicalSignificance:
        'Low pretest probability rules against Obstructive Sleep Apnea and avoids unnecessary polysomnography while keeping focus on conditioned arousal and CBT-I.',
    },
    {
      id: 'scr-c20-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '4 / 27',
      severity: 'Minimal depressive symptoms (normal range 0-4)',
      status: 'negative',
      keyFindings: [
        'Endorses sleep disturbance (3) and mild daytime fatigue (1) directly attributable to chronic sleep loss',
        'Scores 0 on depressed mood, anhedonia (enjoys grilling with kids when rested), guilt, and psychomotor changes',
        'Item 9 (suicidal ideation) = 0; denies active or passive SI or self-harm intent',
      ],
      clinicalSignificance:
        'Rules out a primary Major Depressive Episode as the driver of insomnia, supporting Insomnia Disorder rather than initiating an antidepressant.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-insomnia',
    keyRuleOutIds: ['dx-osa', 'dx-mdd', 'dx-gad'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-cbti',
      'wu-sleep-diary',
      'wu-caffeine-stimulus',
      'wu-avoid-chronic-zdrug',
    ],
    teachingSummary:
      'David meets DSM-5-TR criteria for Insomnia Disorder, Persistent (F51.01): >=3 nights/week (here 4-5 nights/week) for >=3 months (7 months) of difficulty initiating and maintaining sleep despite adequate opportunity, causing daytime fatigue and cognitive impairment. Key maintaining factors are conditioned bedroom arousal (sleepy on the couch, wide awake once in bed), clock-watching, 3:30 p.m. double espresso, and 45 minutes of doomscrolling in bed. Bed-partner collateral rules out OSA (no snoring/apneas), and mood/worry screening rules out MDD, bipolarity, and GAD. First-line treatment is Cognitive Behavioral Therapy for Insomnia (CBT-I), avoiding chronic z-drugs/benzodiazepines as monotherapy.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-insomnia',
      name: 'Insomnia Disorder, Persistent',
      dsmCode: 'F51.01',
      category: 'Sleep-Wake Disorders',
    },
    {
      id: 'dx-osa',
      name: 'Obstructive Sleep Apnea',
      dsmCode: 'G47.33',
      category: 'Sleep-Wake Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-circadian',
      name: 'Circadian Rhythm Sleep-Wake Disorder, Delayed Sleep Phase Type',
      dsmCode: 'G47.21',
      category: 'Sleep-Wake Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-insom-freq',
      group: 'DSM-5-TR Insomnia Criteria',
      label: 'Sleep initiation & maintenance difficulty >=4 nights/week for 7 months',
      linkedClueIds: ['clue-insom-7mo', 'clue-insom-schedule'],
    },
    {
      id: 'crit-insom-opp',
      group: 'DSM-5-TR Insomnia Criteria',
      label: 'Occurs despite adequate opportunity for sleep (8 hrs in bed) with daytime impairment',
      linkedClueIds: ['clue-insom-schedule', 'clue-insom-daytime'],
    },
    {
      id: 'crit-conditioned',
      group: 'Maintaining Factors',
      label: 'Conditioned bedroom arousal (drowsy on couch, wired in bed) & clock-watching',
      linkedClueIds: ['clue-conditioned-arousal'],
    },
    {
      id: 'crit-habits',
      group: 'Maintaining Factors',
      label: 'Afternoon double espresso (3:30 p.m.), doomscrolling in bed, & Friday alcohol rebound',
      linkedClueIds: ['clue-caffeine-late', 'clue-doomscroll', 'clue-alcohol-rebound'],
    },
    {
      id: 'crit-ro-osa',
      group: 'Differential Rule-Outs',
      label: 'OSA unlikely: no snoring, witnessed apneas, gasping, or morning headaches',
      linkedClueIds: ['clue-no-osa', 'clue-wife-collateral'],
    },
    {
      id: 'crit-ro-mood-gad',
      group: 'Differential Rule-Outs',
      label: 'MDD, hypomania, and GAD ruled out (euthymic baseline; worry limited to sleep)',
      linkedClueIds: ['clue-no-mdd', 'clue-no-gad', 'clue-no-mania'],
    },
    {
      id: 'crit-safety',
      group: 'Safety Assessment',
      label: 'Assessed SI/HI, driving drowsiness risk, and protective factors',
      linkedClueIds: ['clue-no-si', 'clue-drowsy-driving'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-cbti',
      label: 'Refer for / initiate Cognitive Behavioral Therapy for Insomnia (CBT-I) as first-line treatment',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'AASM and ACP guidelines recommend CBT-I (stimulus control, sleep restriction, cognitive restructuring) as gold-standard first-line therapy for chronic insomnia.',
    },
    {
      id: 'wu-sleep-diary',
      label: 'Initiate 2-week consensus sleep diary and provide stimulus-control coaching (20-minute out-of-bed rule)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Quantifies sleep efficiency to guide CBT-I sleep restriction and breaks the conditioned association between bed and wakeful frustration.',
    },
    {
      id: 'wu-caffeine-stimulus',
      label: 'Recommend caffeine cutoff before noon, removing screens/clock-watching from bed, and avoiding alcohol near bedtime',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Eliminates adenosine blockade from 3:30 p.m. espresso, blue-light/cognitive arousal from doomscrolling, and alcohol-induced middle-of-night rebound.',
    },
    {
      id: 'wu-avoid-chronic-zdrug',
      label: 'Decline chronic zolpidem (Ambien) or benzodiazepine monotherapy and counsel on falls, tolerance, and rebound insomnia',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Chronic sedative-hypnotic monotherapy carries tolerance, dependence, parasomnia, and next-day driving impairment risks without resolving conditioned arousal.',
    },
    {
      id: 'wu-start-ambien',
      label: 'Prescribe Zolpidem (Ambien) 10 mg nightly #30 with 3 refills as standalone therapy',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Inappropriate first-line chronic monotherapy for persistent insomnia; increases risks of tolerance, dependence, and next-morning driving impairment.',
    },
    {
      id: 'wu-start-xanax',
      label: 'Prescribe Alprazolam (Xanax) 0.5 mg at bedtime for sleep',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Short-acting benzodiazepines disrupt sleep architecture, carry high dependence/rebound anxiety risk, and are not indicated for chronic insomnia.',
    },
    {
      id: 'wu-inpatient-psg',
      label: 'Order urgent overnight in-lab polysomnography (sleep study) prior to starting CBT-I',
      category: 'Labs & Medical',
      isRecommended: false,
      rationale:
        'Low-value when bed-partner collateral and clinical exam show zero snoring, witnessed apneas, gasping, or elevated BMI/neck risk.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in, David. Walk me through what your nights and days have looked like over these past seven months.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'It has been brutal. At least four or five nights a week I just lie there wide awake, and by mid-afternoon I am dragging.',
        open: 'Honestly, it feels like my off-switch broke about seven months ago after a busy warehouse rollout. Four or five nights a week I am staring at the ceiling for hours, and I walk through the next day feeling hollowed out.',
      },
      revealedClues: [
        {
          id: 'clue-insom-7mo',
          label: '7-month history of sleep difficulty 4-5 nights/week',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Rubs eyes and leans forward, visibly relieved to describe the seven-month pattern.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Insomnia Duration & Frequency',
      clinicalRationale:
        'Establishes chronicity (>=3 months) and frequency (>=3 nights/week) required for Persistent Insomnia Disorder.',
    },
    {
      id: 'q-hpi-schedule',
      category: 'HPI & Symptoms',
      promptText:
        'What time do you typically get into bed, how long does it take to fall asleep, how often do you wake up, and when do you get up?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Start with his open-ended sleep story first.',
      },
      responses: {
        guarded:
          'In bed around 10:30, awake past midnight, up again at 2:30 or 4, alarm at 6:30.',
        open: 'I get in bed at 10:30 p.m. giving myself a full eight hours before my 6:30 alarm. But it takes 90 minutes to two hours to drift off, then I wake up at 2:30 and 4:00 a.m. and sometimes cannot get back down.',
      },
      revealedClues: [
        {
          id: 'clue-insom-schedule',
          label: 'Adequate 8-hr sleep opportunity (10:30-6:30) with 90-120 min latency & middle awakenings',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: ['dx-circadian'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms both sleep-onset and sleep-maintenance difficulty despite adequate opportunity, ruling out simple sleep deprivation or classic delayed phase.',
    },
    {
      id: 'q-hpi-conditioned-arousal',
      category: 'HPI & Symptoms',
      promptText:
        'Notice any difference between how sleepy you feel on the couch in the evening versus the moment your head hits your pillow?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-schedule'],
        hint: 'Clarify his bedtime schedule first.',
      },
      responses: {
        guarded:
          'Weirdly, yes—I nod off on the couch around 9:30, then wake right back up in bed.',
        open: 'Yes! That is the maddening part. My eyelids are drooping on the sofa at 9:45, then I brush my teeth, get into bed, and my brain snaps wide awake like an alarm bell. I end up checking the clock every twenty minutes doing math on how many hours I have left.',
      },
      revealedClues: [
        {
          id: 'clue-conditioned-arousal',
          label: 'Classic conditioned bedroom arousal & nocturnal clock-watching',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Animation increases slightly as he describes his brain "snapping wide awake" in bed.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Conditioned Bedroom Arousal',
      clinicalRationale:
        'Hallmark behavioral mechanism of chronic insomnia—explains why CBT-I stimulus control succeeds where pills only mask symptoms.',
    },
    {
      id: 'q-hpi-daytime',
      category: 'HPI & Symptoms',
      promptText:
        'How are these bad nights affecting your energy, focus, and mood during the workday?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I feel foggy in afternoon meetings and snap quicker at my team than I used to.',
        open: 'By 2 p.m. my eyes burn, I lose track of spreadsheets, and I catch myself getting short-tempered with my dispatchers. I stopped playing Thursday basketball because I just feel too wiped out.',
      },
      revealedClues: [
        {
          id: 'clue-insom-daytime',
          label: 'Daytime fatigue, poor concentration, irritability, & reduced social activity',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents DSM-5-TR Criterion B daytime distress and occupational/social impairment.',
    },
    {
      id: 'q-hpi-med-expectation',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned wanting something like Ambien today—what have you tried so far for sleep, and what feels most urgent about getting a prescription?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'I tried melatonin and Tylenol PM for a week, and they left me groggy. My neighbor takes Ambien and sleeps great.',
        open: 'Melatonin did nothing and diphenhydramine just gave me a hangover the next morning. My neighbor swears by Ambien, and with Q4 shipping deadlines coming up I just want a reliable knockout pill so I stop dreading bedtime.',
      },
      revealedClues: [
        {
          id: 'clue-prior-otc',
          label: 'Tried melatonin & OTC diphenhydramine without relief; seeking zolpidem',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Explores treatment expectations and prior OTC trials, preparing collaborative psychoeducation on CBT-I vs z-drugs.',
    },
    {
      id: 'q-hpi-leading-ambien',
      category: 'HPI & Symptoms',
      promptText:
        'If you have been miserable for seven months, would it be easiest if we just start Ambien tonight and skip talking about sleep habits?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -11,
      responses: {
        guarded:
          'I mean, I asked for it, though I kind of thought a sleep specialist would figure out why my brain does this.',
        open: 'Part of me wants a quick pill, sure, but honestly if we do not figure out why my brain panics at bedtime I worry I will be stuck on sleeping pills forever.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Colluding with a request for chronic sedative-hypnotic monotherapy bypasses diagnostic assessment and guideline-concordant CBT-I.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-mdd-screen',
      category: 'Mood & Mania',
      promptText:
        'Setting the exhaustion aside, how has your underlying mood been—do you still enjoy weekends or hobbies when you happen to get a decent night?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Yeah, when I get one good night on a Saturday I feel like myself again—no sadness or anything.',
        open: 'Oh, definitely. When I snag a seven-hour night on a weekend, I love grilling with my kids or tinkering in the garage. I do not feel depressed or hopeless—I just feel beat down from not sleeping.',
      },
      revealedClues: [
        {
          id: 'clue-no-mdd',
          label: 'Euthymic mood & intact hedonic capacity after rested nights (rules out MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Depression vs. Primary Insomnia',
      clinicalRationale:
        'Differentiates primary Insomnia Disorder from Major Depressive Disorder; intact enjoyment and euthymia when rested argue strongly against MDE.',
    },
    {
      id: 'q-mood-worry-scope',
      category: 'Mood & Mania',
      promptText:
        'When your mind races at night, what kinds of things are you worrying about—and does that worry follow you across the whole day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Mostly I just obsess over not falling asleep and how tired I will be at my 8 a.m. meeting.',
        open: 'During the day I handle work fine—I am not a chronic worrier about finances or family health. It is specifically at bedtime that my thoughts spiral around "If I do not sleep in twenty minutes, tomorrow is shot."',
      },
      revealedClues: [
        {
          id: 'clue-no-gad',
          label: 'Anxiety/rumination strictly focused on sleep performance rather than generalized worry',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes sleep-specific conditioned anxiety in Insomnia Disorder from pervasive uncontrollable worry across domains in GAD.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'On the nights you only sleep two or three hours, have you ever felt weirdly energized, fast-talking, or like you did not even need sleep?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No way—I feel like a zombie the next day, never energized.',
        open: 'Never. Not once in my life have I run well on three hours of sleep. I feel hungover and sluggish every single time, and I desperately want to sleep.',
      },
      revealedClues: [
        {
          id: 'clue-no-mania',
          label: 'No decreased need for sleep or hypomanic/manic episodes',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes insomnia (wants sleep, fatigued next day) from hypomania/mania (decreased need for sleep, energized next day).',
    },
    {
      id: 'q-mood-catchup-naps',
      category: 'Mood & Mania',
      promptText:
        'Do you try to catch up on sleep with daytime naps, or sleep in very late on Saturday and Sunday mornings?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Sometimes I crash on the recliner for 45 minutes on Sunday afternoon and sleep till 9 a.m. on weekends.',
        open: 'If I have a brutal week, I sleep in until 9:00 or 9:30 on Saturday and take an hour nap Sunday afternoon—and then Sunday night is always my worst night of the week.',
      },
      revealedClues: [
        {
          id: 'clue-weekend-drift',
          label: 'Weekend sleep-ins (9:30 a.m.) & Sunday naps reduce homeostatic sleep drive',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies compensatory naps and irregular wake times that erode sleep pressure (Process S) and fuel Sunday-night insomnia.',
    },
    {
      id: 'q-mood-leading-depressed',
      category: 'Mood & Mania',
      promptText:
        'People with seven months of bad sleep are almost always hiding clinical depression—are you sure you aren\'t just minimizing feeling hopeless?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'I am telling you honestly how I feel. I do not appreciate feeling doubted.',
        open: 'Look, I know what depression looks like—my brother went through it. I am frustrated and tired, not hopeless, and it feels dismissive when you tell me I am hiding something.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Confrontational, leading assumption damages alliance after the patient has already reported euthymic baseline functioning.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Seven months of poor sleep takes a real toll on anyone—have you had any thoughts of wishing you weren\'t here or thoughts of harming yourself?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'No, nothing like that. I just want to sleep.',
        open: 'No, never any thoughts of suicide or hurting myself. I love my life—I just want my nights back so I can enjoy my family and do my job.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies active or passive suicidal ideation or self-harm intent',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide risk screening in any chronic psychiatric/sleep evaluation, especially given insomnia is an independent risk factor for SI.',
    },
    {
      id: 'q-safety-driving',
      category: 'Safety & Risk',
      promptText:
        'With how exhausted you feel during the week, have you ever caught yourself nodding off while driving or operating equipment?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-daytime'],
        hint: 'Ask about his daytime fatigue first.',
      },
      responses: {
        guarded:
          'Not nodding off, though my eyes feel heavy on the highway commute home sometimes.',
        open: 'I have not fallen asleep at the wheel, thank goodness, but twice last month on my 35-minute interstate drive home I had to roll the window down and blast cold air because my eyelids felt heavy.',
      },
      revealedClues: [
        {
          id: 'clue-drowsy-driving',
          label: 'Mild drowsy-driving risk on 35-min interstate commute (important safety counseling)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Looks briefly sobered when acknowledging rolling down the car window on the interstate.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Essential safety assessment in sleep medicine: evaluates drowsy-driving risk and reinforces why sedating z-drugs can worsen morning driving impairment.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded when you are feeling worn down after a string of bad nights?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My wife and kids, mostly. We are a tight family.',
        open: 'My wife Sarah and our two teenagers—watching my son\'s soccer games on Saturdays and coaching his rec league keeps me going.',
      },
      revealedClues: [
        {
          id: 'clue-protective-family',
          label: 'Strong protective factors: supportive spouse, two teenagers, active community role',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents protective factors and confirms low acute self-harm risk.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'You mentioned snapping at your team when tired—have you ever had thoughts of hurting anyone or felt unsafe around others?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never. Just mild verbal impatience that I apologize for.',
        open: 'Oh, no—nothing physical or violent at all. I just sound terse on a call and then feel bad about it five minutes later.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard violence/aggression safety screen.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever gone through a terrifying or traumatic event that brings nightmares, flashbacks, or makes you feel on guard at night?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, nothing like that. No nightmares.',
        open: 'No trauma history, and when I actually do fall asleep I do not have nightmares or wake up sweating from bad dreams.',
      },
      revealedClues: [
        {
          id: 'clue-no-trauma',
          label: 'Denies trauma history, nightmares, or PTSD hypervigilance',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out PTSD-related nocturnal hyperarousal and nightmare disorder.',
    },
    {
      id: 'q-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'Even when severely sleep-deprived, have you ever heard voices, seen shadows or figures, or felt like anyone was out to get you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never.',
        open: 'No hallucinations or paranoia at all—just my own brain replaying tomorrow\'s shipping schedule.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for perceptual disturbances or hypnagogic phenomena associated with severe sleep deprivation or primary psychosis.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you afraid to fall asleep because you believe someone might break into your mind or house while you are unconscious?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'What? No—where did that come from? I just cannot fall asleep.',
        open: 'No, not at all. Asking if people are breaking into my mind feels pretty strange when I am just here for insomnia.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Abrupt, pathologizing phrasing erodes patient trust when gentler trauma/perceptual screening suffices.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-caffeine',
      category: 'Medical & Substance',
      promptText:
        'Walk me through everything caffeinated you drink in a typical day—coffee, espresso, energy drinks, soda—and what time you have your last one.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Two cups of coffee in the morning, and usually a double espresso around 3:30 p.m. to get through the afternoon.',
        open: 'I have two big mugs at 7 a.m., then around 3:30 p.m. when that afternoon wall hits I grab an iced double espresso. I figured six or seven hours before bed was plenty of time, right?',
      },
      revealedClues: [
        {
          id: 'clue-caffeine-late',
          label: '3:30 p.m. double espresso (~150+ mg caffeine with 5-7 hr half-life)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Looks genuinely surprised when considering how late afternoon espresso lingers at bedtime.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Afternoon Caffeine Half-Life',
      clinicalRationale:
        'Caffeine has a 5-7 hour half-life; a 3:30 p.m. double espresso leaves significant adenosine receptor blockade at 10:30 p.m., directly impairing sleep onset and depth.',
    },
    {
      id: 'q-med-screens',
      category: 'Medical & Substance',
      promptText:
        'What happens in the last hour before bed—and what do you do in bed while waiting to fall asleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        minRapport: 50,
        hint: 'Build modest rapport (50+) to explore evening screen habits without sounding preachy.',
      },
      responses: {
        guarded:
          'I usually scroll work emails or news on my phone in bed for a while.',
        open: 'Once I am in bed and wide awake, I grab my phone and doomscroll news feeds and work Slack for 45 minutes—telling myself it will tire my eyes out, even though it just winds me up.',
      },
      revealedClues: [
        {
          id: 'clue-doomscroll',
          label: '45 min of doomscrolling work Slack & news in bed (blue light + cognitive arousal)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Uncovers blue-light melatonin suppression and emotional/cognitive activation in bed—a prime target for CBT-I stimulus control.',
    },
    {
      id: 'q-med-alcohol-subs',
      category: 'Medical & Substance',
      promptText:
        'Do you ever use alcohol, cannabis, nicotine, or stimulants to unwind or push through the day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        minRapport: 52,
        hint: 'Establish engaged rapport (52+) for candid alcohol/substance disclosure.',
      },
      responses: {
        guarded:
          'No nicotine or drugs. A couple drinks on Friday nights, that is about it.',
        open: 'No tobacco, cannabis, or stimulants. On Friday or Saturday night I sometimes have two bourbons around 9 p.m. thinking it will knock me out—I fall asleep faster, then wake up wired at 2:30 a.m. with my heart thumping.',
      },
      revealedClues: [
        {
          id: 'clue-alcohol-rebound',
          label: 'Weekend bourbon causes REM/sympathetic rebound awakenings at 2:30 a.m.',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Alcohol shortens sleep latency briefly but fragments second-half sleep via sympathetic rebound and suppresses REM sleep.',
    },
    {
      id: 'q-med-osa-screen',
      category: 'Medical & Substance',
      promptText:
        'Do you snore loudly, wake up gasping or choking for air, or get dry mouth and headaches in the morning?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No gasping or morning headaches, and I do not think I snore.',
        open: 'No choking or gasping at all, no dry mouth or morning headaches. My wife actually says I breathe quietly unless I have a bad head cold.',
      },
      revealedClues: [
        {
          id: 'clue-no-osa',
          label: 'Denies snoring, gasping, witnessed apneas, or morning headaches (STOP-BANG low)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-osa'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Crucial medical differential: rules out Obstructive Sleep Apnea (where sedative-hypnotics can worsen airway collapse).',
    },
    {
      id: 'q-med-rls-medical',
      category: 'Medical & Substance',
      promptText:
        'Any creepy-crawly urge to move your legs at night, nighttime heartburn, pain, or recent thyroid/medical changes?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Legs feel fine, no heartburn or pain. My physical and thyroid labs six months ago were normal.',
        open: 'No restless legs, no reflux, no chronic pain or frequent urination at night. My PCP ran routine bloodwork including a thyroid panel six months ago and everything came back normal.',
      },
      revealedClues: [
        {
          id: 'clue-no-rls-medical',
          label: 'Denies RLS, GERD, nocturia, or pain; normal routine labs & TSH 6 months ago',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Restless Legs Syndrome, nocturnal pain, reflux, and hyperthyroidism as secondary sleep disruptors.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-partner-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Has your wife noticed anything about how you sleep—like pauses in breathing, leg kicks, or restlessness?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-med-osa-screen'],
        hint: 'Ask David about snoring/apnea symptoms first before seeking bed-partner collateral.',
      },
      responses: {
        guarded:
          'She says I toss and turn a lot, which wakes her up, so I sometimes move to the guest room.',
        open: 'She has never heard me snore loudly or stop breathing—she is a light sleeper and would tell me immediately! She just hears me sighing, flipping over, and grabbing my phone at 3 a.m.',
      },
      revealedClues: [
        {
          id: 'clue-wife-collateral',
          label: 'Bed-partner confirms quiet breathing without apneas, just tossing & phone checking',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: ['dx-osa'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Bed-partner collateral is gold-standard clinical corroboration for ruling out OSA and PLMD.',
    },
    {
      id: 'q-fam-stress-precipitant',
      category: 'Psychosocial & Family',
      promptText:
        'You mentioned a big warehouse rollout seven months ago—what was happening then, and is that stress still going on?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore the 7-month timeline first.',
      },
      responses: {
        guarded:
          'The rollout finished four months ago, so work is back to normal, yet the bad sleep stuck around.',
        open: 'That rollout had me answering calls at midnight for six weeks—which kicked off the poor sleep. The ironic part is that project ended four months ago and work is calm now, yet my brain never unlearned the sleeplessness.',
      },
      revealedClues: [
        {
          id: 'clue-3p-model',
          label: '3P Insomnia pattern: acute work stress resolved 4 mo ago, perpetuating habits maintain it',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Illustrates Spielman\'s 3P model (Precipitating stressor resolved, Perpetuating behaviors now sustain chronic insomnia).',
    },
    {
      id: 'q-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family struggle with chronic insomnia, sleep apnea, or mood disorders?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My brother had depression years ago, and my mom was a light sleeper.',
        open: 'My mom always called herself a light sleeper, and my younger brother had a brief episode of depression after a divorce ten years ago. No family history of sleep apnea or bipolar disorder.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses familial vulnerability to insomnia and mood disorders.',
    },
    {
      id: 'q-fam-cbti-readiness',
      category: 'Psychosocial & Family',
      promptText:
        'If there is a structured, drug-free program called CBT-I that retrains your brain to fall asleep naturally within a few weeks, how open would you be to trying that?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-conditioned-arousal'],
        minRapport: 55,
        hint: 'Uncover his conditioned bedroom arousal and build engaged rapport (55+) before proposing CBT-I.',
      },
      responses: {
        guarded:
          'I guess I could hear more about it, as long as it is not just basic "drink chamomile tea" advice.',
        open: 'Honestly, if it actually breaks this cycle of snapping awake when I hit the pillow—and isn\'t just generic "take a warm bath" tips—I would way rather fix the root cause than depend on a sleeping pill.',
      },
      revealedClues: [
        {
          id: 'clue-cbti-ready',
          label: 'Motivated for structured CBT-I once conditioned arousal mechanism is validated',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-insomnia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods thoughtfully, shoulders drop noticeably as he considers a non-medication path.',
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses readiness for first-line CBT-I and distinguishes evidence-based stimulus control/sleep restriction from generic sleep hygiene.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Addressing sleeping pill expectations and introducing behavioral sleep therapy',
    patientPushback:
      '"Look, I have barely slept in seven months and I have a demanding logistics job. Why cannot you just prescribe Ambien for a few months instead of sending me to talk therapy about sleep hygiene?"',
    options: [
      {
        id: 'close-c20-therapeutic',
        text: '"I hear how exhausting seven months of broken sleep has been, David. Nightly sleeping pills like Ambien build tolerance and cause next-day grogginess, whereas structured behavioral sleep therapy goes beyond basic hygiene to directly retrain your brain for steady, natural rest."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay, knowing it actually retrains the brain and is not just generic chamomile tea tips makes a huge difference. I would rather fix the cycle than rely on Ambien every night."',
        feedback:
          'Validates chronic fatigue while distinguishing first-line CBT-I (stimulus control, sleep restriction, cognitive restructuring) from basic sleep hygiene and explaining why chronic zolpidem monotherapy risks tolerance, dependence, and drowsy driving.',
      },
      {
        id: 'close-c20-jargon',
        text: '"Chronic non-benzodiazepine GABA-A positive allosteric modulators carry risks of receptor tolerance, rebound sleep fragmentation, and complex parasomnias, whereas clinical guidelines designate structured stimulus control, circadian consolidation, and cognitive restructuring as first-line intervention for conditioned hyperarousal."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"That sounds like a textbook lecture, honestly. I just want to know whether I am going to actually sleep this week."',
        feedback:
          'Pharmacologic jargon fails to address his skepticism about non-medication therapy or explain what CBT-I practically involves.',
      },
      {
        id: 'close-c20-acquiescent',
        text: '"Given how demanding your logistics schedule is and how long you have been exhausted, we can start Ambien nightly with three refills right away so you finally get consistent rest, and revisit behavioral strategies later if needed."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Great, thank you. Picking up a prescription on the way home is way easier than starting weekly sessions." (Reinforces hypnotic dependence and leaves conditioned arousal untreated.)',
        feedback:
          'Prescribing chronic standalone zolpidem for persistent Insomnia Disorder violates AASM/ACP guidelines (which mandate CBT-I first-line) and increases tolerance, rebound wakefulness, and morning driving risk.',
      },
    ],
  },
};
