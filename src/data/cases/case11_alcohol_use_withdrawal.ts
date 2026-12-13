import { ClinicalCase } from '../../types/clinical';

export const case11AlcoholUseWithdrawal: ClinicalCase = {
  id: 'case-11-alcohol-use-withdrawal',
  caseNumber: 11,
  title: '"I\'ve been drinking to quiet my mind, and now my hands shake in the morning"',
  difficulty: 'Foundational',
  estimatedMinutes: 16,
  timeBudgetMinutes: 24,
  clinicalDomainTag: 'Substance Use Disorders & Acute Withdrawal Safety',
  chiefComplaint:
    '"I\'ve been drinking to quiet my mind, and now my hands shake in the morning—I just need something to steady my nerves."',
  patientProfile: {
    name: 'Raymond "Ray" Kowalski',
    age: 46,
    pronouns: 'he/him',
    occupation: 'Commercial Warehouse Shift Supervisor',
    setting: 'Outpatient Urgent Primary Care / Psychiatric Bridge Clinic',
    vitals: {
      bp: '148/92 mmHg',
      hr: '102 bpm',
      rr: '18/min',
      temp: '98.9°F (37.2°C)',
      spo2: '98% RA',
      weight: '186 lbs',
      bmi: '26.7',
    },
    initialMSE: {
      appearance: 'Slightly rumpled work polo, mild facial flushing, damp forehead/palms',
      behavior: 'Restless in chair, wipes palms on jeans, fine bilateral hand tremor when reaching for water cup',
      speech: 'Slightly pressured when requesting nerve medication, otherwise normal rate',
      mood: '"Jittery and exhausted"',
      affect: 'Anxious, mildly irritable when pressed on drinking, guarded initially',
      thoughtProcess: 'Linear, goal-directed',
      thoughtContent: 'Focused on getting a quick medication for morning tremors and nerves; minimizes drinking initially',
      perceptions: 'Denies overt hallucinations at intake; reports vivid nightmares on low-drink nights',
      cognition: 'Alert and oriented x4; mild morning brain fog',
      insightJudgment: 'Limited initially regarding withdrawal danger; judgment impaired around morning driving/alcohol',
    },
  },
  screeningTools: [
    {
      id: 'scr-c11-audit',
      toolName: 'Alcohol Use Disorders Identification Test',
      abbreviation: 'AUDIT',
      score: '29 / 40',
      severity: 'Severe hazardous drinking and probable dependence (cutoff >= 20)',
      status: 'positive',
      keyFindings: [
        'Daily intake of 6 to 8 standard vodka drinks starting with a 7 a.m. eye-opener shot and heavy evening pours',
        'Endorses marked tolerance, 2 failed cold-turkey quit attempts (18-hour rebound tremor/nausea), 3 blackouts this year, and missed shifts',
        'Hazardous use confirmed by driving his pickup on the highway after taking a morning vodka shot to stop hand tremor',
      ],
      clinicalSignificance:
        'Establishes severe Alcohol Use Disorder with physiological dependence and poor nutrition (Wernicke risk), requiring medically supervised detox and Thiamine before glucose.',
    },
    {
      id: 'scr-c11-ciwaar',
      toolName: 'Clinical Institute Withdrawal Assessment for Alcohol, Revised',
      abbreviation: 'CIWA-Ar',
      score: '14 / 67',
      severity: 'Moderate acute alcohol withdrawal (score 8 to 15)',
      status: 'positive',
      keyFindings: [
        'Objective autonomic instability: BP 148/92 mmHg, HR 102 bpm, damp forehead/palms, and visible bilateral hand tremor',
        'Endorses morning nausea/dry heaves, marked agitation/jitteriness, and 3:30 a.m. diaphoretic awakenings',
        'Alert and oriented x4 without alcoholic hallucinosis or tactile disturbances at intake',
      ],
      clinicalSignificance:
        'Signals moderate active alcohol withdrawal progressing toward seizure/DT risk, mandating inpatient or monitored medical detox instead of outpatient take-home benzodiazepines.',
    },
    {
      id: 'scr-c11-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '13 / 21',
      severity: 'Moderate anxiety symptoms (withdrawal-confounded)',
      status: 'elevated',
      keyFindings: [
        'Reports severe morning nervousness, restlessness, poor sleep, and dread peaking around 5:30 a.m.',
        'Symptoms resolve within 20 minutes after morning vodka and were completely absent prior to heavy drinking 2 years ago',
        'No lifetime panic disorder, pre-alcohol chronic worry, or episodic hypomania',
      ],
      clinicalSignificance:
        'Demonstrates that elevated GAD-7 anxiety reflects daily inter-dose alcohol withdrawal rather than primary GAD, preventing inappropriate outpatient alprazolam prescribing.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-aud-severe',
    keyRuleOutIds: ['dx-gad', 'dx-essential-tremor', 'dx-bipolar2'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-ciwa-detox',
      'wu-labs-aud',
      'wu-thiamine-first',
      'wu-avoid-outpt-benzo',
      'wu-aud-relapse-plan',
    ],
    teachingSummary:
      'Ray meets DSM-5-TR criteria for Alcohol Use Disorder, Severe (F10.20) with active early Alcohol Withdrawal (tachycardia HR 102, hypertension BP 148/92, morning diaphoresis, and tremor relieved by a morning "eye-opener" drink). He drinks 6–8 standard vodka drinks daily with marked tolerance, failed cold-turkey quit attempts (18-hour rebound tremor/nausea), morning impairment, and continued use despite hypertension and driving risks. Morning-only tremor that resolves 20 minutes after vodka rules out Essential Tremor, and absence of pre-drinking chronic anxiety or hypomania rules out GAD and Bipolar II. Immediate priorities are CIWA-Ar assessment, medically supervised detoxification, Thiamine BEFORE glucose, and strictly avoiding unsupervised outpatient benzodiazepines.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-aud-severe',
      name: 'Alcohol Use Disorder, Severe (Acute Withdrawal Risk)',
      dsmCode: 'F10.20',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-essential-tremor',
      name: 'Essential Tremor',
      dsmCode: 'G25.0',
      category: 'Neurological / Medical Mimics',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder, Current Episode Depressed',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-aud-quantity',
      group: 'Alcohol Use Disorder Criteria (>= 6 = Severe)',
      label: 'Drinks 6–8 standard vodka drinks daily; larger amounts over 2 years',
      linkedClueIds: ['clue-6-8-vodka'],
    },
    {
      id: 'crit-aud-withdrawal',
      group: 'Alcohol Use Disorder Criteria (>= 6 = Severe)',
      label: 'Physiological withdrawal: morning tremor, diaphoresis, HR 102, BP 148/92 relieved by morning drink',
      linkedClueIds: ['clue-eye-opener', 'clue-autonomic-wd'],
    },
    {
      id: 'crit-aud-tolerance',
      group: 'Alcohol Use Disorder Criteria (>= 6 = Severe)',
      label: 'Marked tolerance and failed quit attempts (18-hour rebound tremor/nausea)',
      linkedClueIds: ['clue-tolerance-quit'],
    },
    {
      id: 'crit-aud-impairment',
      group: 'Alcohol Use Disorder Criteria (>= 6 = Severe)',
      label: 'Cravings, hiding bottles, calling out sick, and risky morning driving after drinking',
      linkedClueIds: ['clue-craving-impairment', 'clue-driving-risk'],
    },
    {
      id: 'crit-ro-tremor-gad',
      group: 'Differential Rule-Outs',
      label: 'Tremor resolves within 20 min of alcohol (rules out Essential Tremor); no pre-alcohol GAD/hypomania',
      linkedClueIds: ['clue-tremor-resolves', 'clue-no-primary-gad'],
    },
    {
      id: 'crit-medical-safety',
      group: 'Detox & Safety Priorities',
      label: 'Poor nutrition/skips breakfast (Wernicke risk -> Thiamine before glucose); screened SI & DT history',
      linkedClueIds: ['clue-poor-nutrition', 'clue-si-screen'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-ciwa-detox',
      label: 'Administer CIWA-Ar immediately and arrange medically supervised detoxification (inpatient or monitored medical detox)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Autonomic instability (HR 102, BP 148/92), morning tremor, daily high-volume vodka intake, and prior failed cold-turkey withdrawal put him at high risk for seizures/DTs.',
    },
    {
      id: 'wu-labs-aud',
      label: 'Order CBC, CMP (AST/ALT, electrolytes, Mg), GGT, INR, serum EtOH, and urine drug screen',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Evaluates hepatic synthetic function, transaminitis, electrolyte/magnesium depletion, and co-ingested substances before detox medication.',
    },
    {
      id: 'wu-thiamine-first',
      label: 'Order Thiamine (Vitamin B1) BEFORE any glucose administration, plus folate and multivitamin',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Prevents precipitating acute Wernicke encephalopathy in chronic alcohol use with poor oral intake.',
    },
    {
      id: 'wu-avoid-outpt-benzo',
      label: 'Decline unsupervised take-home benzodiazepines (e.g., outpatient Xanax/Ativan) due to CNS depression risk with vodka',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Giving an active heavy drinker an unsupervised outpatient benzodiazepine prescription risks fatal overdose and respiratory depression.',
    },
    {
      id: 'wu-aud-relapse-plan',
      label: 'Plan post-detox relapse prevention (Naltrexone or Acamprosate once abstinent, MI/CBT, driving safety counseling)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Medication-assisted treatment plus behavioral recovery support doubles long-term abstinence rates after safe detoxification.',
    },
    {
      id: 'wu-unsupervised-xanax',
      label: 'Prescribe Alprazolam (Xanax) 1 mg TID #90 outpatient for morning nerves and discharge home',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: combining take-home short-acting benzodiazepines with active daily vodka drinking carries lethal overdose and withdrawal-rebound risk.',
    },
    {
      id: 'wu-abrupt-stop-home',
      label: 'Advise patient to quit all alcohol cold turkey at home tonight without medical monitoring or detox meds',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: unmedicated abrupt cessation in severe physiological alcohol dependence risks life-threatening withdrawal seizures and delirium tremens.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Welcome, Ray. Tell me what brought you in today and what these morning nerves and hand shakes have been like.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'My hands shake every morning until late morning, my heart races, and I sweat through my undershirt. I just need something to calm my nerves down so I can work.',
        open: 'Every morning for the last four months I wake up at 5:30 a.m. with my heart hammering, my shirt damp with sweat, and my hands shaking so badly I spill my coffee. I started drinking at night two years ago to quiet my racing mind, and now my body feels stuck on high alert.',
      },
      revealedClues: [
        {
          id: 'clue-autonomic-wd',
          label: '4-month history of morning tremor, diaphoresis, and tachycardia (HR 102, BP 148/92)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Wipes damp palms on jeans; slight coarse tremor visible in outstretched fingers.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Autonomic Symptoms',
      clinicalRationale:
        'Opens non-judgmentally around the patient\'s stated concern ("morning nerves") to capture autonomic withdrawal signs and timeline.',
    },
    {
      id: 'q-hpi-tremor-pattern',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me about the timing of that hand tremor—does it stay the same all day, or does anything make it stop or settle down?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore his presenting complaint first.',
      },
      responses: {
        guarded:
          'It is worst first thing in the morning and usually eases up later.',
        open: 'Honestly, it is brutal at 6 a.m., then by 7:30—after I put a little splash of something in my travel mug, I admit—it settles right down within twenty minutes. By afternoon my hands are steady unless I go too long without a drink.',
      },
      revealedClues: [
        {
          id: 'clue-tremor-resolves',
          label: 'Morning tremor resolves within 20 minutes of alcohol (rules out Essential Tremor)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: ['dx-essential-tremor'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Tremor Timing & Alcohol Relief',
      clinicalRationale:
        'While essential tremor can transiently improve with alcohol, Ray\'s tremor occurs exclusively during morning alcohol drop-off and disappears rapidly with an eye-opener—classic withdrawal tremor.',
    },
    {
      id: 'q-hpi-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned drinking to quiet your mind started two years ago—what was happening in your life then, and how were your nerves before that?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Warehouse restructuring put me on rotating shifts two years ago. Before that I slept fine and had no anxiety.',
        open: 'Two years ago our warehouse cut staff and switched me to grueling swing shifts. Before that I was steady as a rock—never had panic, morning shakes, or chronic worry. Drinking started as two beers to unwind after shift and snowballed.',
      },
      revealedClues: [
        {
          id: 'clue-no-primary-gad',
          label: 'No pre-drinking anxiety disorder; "morning nerves" emerged after heavy drinking escalated',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes temporal sequence: anxiety/tremor followed chronic heavy alcohol exposure (withdrawal anxiety), ruling out primary lifelong GAD.',
    },
    {
      id: 'q-hpi-functioning',
      category: 'HPI & Symptoms',
      promptText:
        'How is all of this affecting your job at the warehouse or your responsibilities at home?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I have called in sick a few Mondays and gotten written up once for being late.',
        open: 'I got a formal warning last month after missing two Monday morning shift huddles because I was too shaky and nauseous to drive in. I chew wintergreen gum all shift and lock my office door so my crew does not notice.',
      },
      revealedClues: [
        {
          id: 'clue-craving-impairment',
          label: 'Occupational impairment (missed shifts, formal HR warning, hiding use at work)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents DSM-5-TR AUD Criterion 5 (failure to fulfill major role obligations at work).',
    },
    {
      id: 'q-hpi-leading-gad',
      category: 'HPI & Symptoms',
      promptText:
        'It sounds like straightforward lifelong Generalized Anxiety Disorder—would you like me to just call in a quick Xanax prescription for your nerves?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded:
          'Yeah, honestly a script for Xanax is what I was hoping for so I can get back to work.',
        open: 'I mean, I asked for something for nerves, sure—but nobody even asked me how much I am drinking yet, and I know deep down pills alone are not the real story.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Failing to screen substance use before validating a benzodiazepine request is a dangerous clinical trap in alcohol withdrawal.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-depression-pattern',
      category: 'Mood & Mania',
      promptText:
        'Outside of those shaky mornings, what has your mood been like overall—sad, flat, or mostly irritable and worn down?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Mostly just worn down and mad at myself for letting drinking get out of hand.',
        open: 'I feel ashamed and beat down when I think about needing a drink just to hold a pen, yeah—but on Saturdays when I am hanging out with my daughter after lunch, I still laugh and enjoy our time. It is mostly shame and hangover fog.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates alcohol-induced mood dysphoria/shame from an independent primary Major Depressive Episode.',
    },
    {
      id: 'q-mood-sleep-rebound',
      category: 'Mood & Mania',
      promptText:
        'What happens to your sleep at night—do you pass out easily and then wake up wired in the middle of the night?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Yeah, I pass out fast around 11, then wake up sweating at 3:30 a.m. wide awake.',
        open: 'Every night: I pass out quickly after evening drinks, then jolt awake around 3:30 or 4 a.m. with my heart thumping and my sheets damp once the alcohol wears off. Then I toss and turn until morning.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Classic alcohol-rebound sympathetic surge in the second half of the night.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had multi-day stretches—completely sober—where you felt invincible, barely needed any sleep, talked non-stop, or went on big spending sprees?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'Never. Before the last two years I was as steady as they come—never had mood highs or sleepless energized streaks.',
      },
      revealedClues: [
        {
          id: 'clue-no-bipolar',
          label: 'No lifetime hypomanic or manic episodes (rules out Bipolar II)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Bipolar II Disorder as an underlying driver of secondary substance use.',
    },
    {
      id: 'q-mood-guilt-shame',
      category: 'Mood & Mania',
      promptText:
        'A lot of people feel embarrassed talking about needing a morning drink—what has carrying that secret felt like for you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q-med-alcohol-quant'],
        hint: 'Ask after he discloses his drinking pattern.',
      },
      responses: {
        guarded:
          'Pretty awful. I hate sneaking around like this.',
        open: 'Honestly, it makes me feel like a hypocrite. I run safety briefings at a warehouse all day while hiding a pint in my truck console. Saying it out loud to you without getting lectured is the first relief I have felt in months.',
      },
      revealedClues: [],
      mseUpdate: 'Shoulders drop slightly; exhales audibly and makes steadier eye contact.',
      rubricWeight: 'high',
      clinicalRationale:
        'Motivational interviewing empathy reduces shame and unlocks honest disclosure for safe detox planning.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When the shame and withdrawal feel relentless, have you had any thoughts of ending your life or feeling like your family would be better off without you?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Sometimes I feel hopeless about ever quitting, like what is the point, though I would not actually do anything.',
        open: 'A few mornings sitting on the edge of my bed shaking, I have thought, "What is the point if I cannot beat a bottle?"—not that I want to die, I just feel trapped. I would never hurt myself.',
      },
      revealedClues: [
        {
          id: 'clue-si-screen',
          label: 'Fleeting passive hopelessness ("what is the point") without active intent or plan',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Looks down at his trembling hands briefly while admitting morning hopelessness.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Suicide Risk Screen in Severe AUD',
      clinicalRationale:
        'Severe Alcohol Use Disorder carries markedly elevated suicide risk; direct, non-judgmental screening is mandatory.',
    },
    {
      id: 'q-safety-intent-means',
      category: 'Safety & Risk',
      promptText:
        'Thank you for being straight with me. Have those thoughts ever turned into a plan, active intent, or past attempts—and do you have firearms at home?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for suicidal ideation first.',
      },
      responses: {
        guarded: 'No plan, no past attempts, and no guns in my apartment.',
        open: 'No plan, no intent, and never any attempts in my life. No firearms in my place either—I do not want to die, I want to get clean.',
      },
      revealedClues: [],
      rubricWeight: 'critical',
      clinicalRationale:
        'Clarifies absence of active suicidal intent, plan, or lethal firearm access.',
    },
    {
      id: 'q-safety-driving-risk',
      category: 'Safety & Risk',
      promptText:
        'You mentioned needing a morning drink to steady your hands before work—are you driving to the warehouse or operating forklifts after drinking?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-med-alcohol-quant'],
        hint: 'Uncover his daily/morning drinking pattern first.',
      },
      responses: {
        guarded:
          'I stay off the forklifts, though I do drive my pickup twenty minutes to work.',
        open: 'I stay off heavy machinery at work, yes—but I have been driving my pickup twenty minutes down the highway after taking a morning shot so I do not shake on the wheel. That scares me too.',
      },
      revealedClues: [
        {
          id: 'clue-driving-risk',
          label: 'Physically hazardous use: driving pickup on highway after morning vodka shot',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Identifies acute public/personal safety hazard (impaired driving) and DSM-5-TR hazardous-use criterion.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What matters most to you right now—what keeps you showing up and wanting to turn this around?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My fifteen-year-old daughter and my sister Diane.',
        open: 'My fifteen-year-old daughter, Zoe—I have her every other weekend and I refuse to let her grow up watching me destroy myself like my dad did. My sister Diane lives ten minutes away too.',
      },
      revealedClues: [
        {
          id: 'clue-protective-daughter',
          label: 'Strong protective factors: 15-year-old daughter and nearby sister Diane',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies motivational anchors and nearby family support for safe detox coordination.',
    },
    {
      id: 'q-safety-judgmental-trap',
      category: 'Safety & Risk',
      promptText:
        'Driving after drinking vodka is completely reckless—you are going to kill somebody if you do not just show some willpower and stop today.',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -15,
      unlockConditions: {
        requiredQuestionIds: ['q-med-alcohol-quant'],
        hint: 'Only possible after alcohol disclosure.',
      },
      responses: {
        guarded:
          'Yeah, well, lecture heard. Maybe I should just leave.',
        open: 'Look, I know it is dangerous—that is why I finally came to a doctor. Shaming me and telling me to use "willpower" when my hands shake without it just makes me want to walk out.',
      },
      revealedClues: [],
      mseUpdate: 'Jaw clenches, sits back defensively, and glances toward the exam room door.',
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Moralizing confrontation destroys therapeutic alliance and risks the patient leaving untreated into dangerous withdrawal.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-wd-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'When your withdrawal hits hardest in the morning or during those quit attempts, have you ever seen things moving in the corners, heard voices, or felt bugs crawling on your skin?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, nothing like bugs or hallucinations—just vivid bad dreams.',
        open: 'No, thank God—no seeing things, no voices, and no skin-crawling sensations. Just racing heart, sweating, shaking, and restless nightmares if I cut back.',
      },
      revealedClues: [
        {
          id: 'clue-no-dts-yet',
          label: 'No alcoholic hallucinosis or delirium tremens yet (uncomplicated moderate withdrawal progressing)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Crucial CIWA-Ar neurological screen for perceptual disturbances/delirium tremens.',
    },
    {
      id: 'q-psych-seizure-hx',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever had a seizure, blacked out and woken up confused about where you were, or ended up in the ER during a withdrawal?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Never a seizure or ER visit for withdrawal, though I have had a couple alcohol blackouts at night.',
        open: 'Never a withdrawal seizure or DTs—though during my last quit attempt at 18 hours I got dizzy, drenched, and violently nauseous so I drank to make it stop. I have had three evening blackouts this year.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Prior withdrawal seizures or DTs predict severe recurrent withdrawal; 18-hour autonomic surge confirms high medical detox need.',
    },
    {
      id: 'q-psych-trauma-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'Did any traumatic event happen two years ago—or earlier in life—that you are trying to drink away?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No major trauma, just work burnout and a rough divorce six years ago.',
        open: 'No flashbacks or trauma events—just chronic shift-work stress and insomnia that spiraled once I started using vodka as a sleep aid.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for comorbid PTSD driving alcohol self-medication.',
    },
    {
      id: 'q-psych-paranoia',
      category: 'Psychosis & Trauma',
      promptText:
        'Outside of worrying coworkers will smell alcohol, have you felt paranoid that people are plotting against you or watching you?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, just normal guilt about hiding my drinking.',
        open: 'No paranoia—just realistic worry about my crew noticing my hands shaking.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out primary psychotic disorder.',
    },

    // Medical & Substance (6)
    {
      id: 'q-med-alcohol-quant',
      category: 'Medical & Substance',
      promptText:
        'To check what could be driving a pulse of 102 and blood pressure of 148/92, can you walk me through honestly how much alcohol you are drinking on a typical day—morning through night?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'More than I should—a couple heavy pours of vodka at night, and sometimes a small nip before work.',
        open: 'Alright, straight up: I drink vodka every day—usually a strong shot around 7 a.m. to steady my hands, maybe a small nip at lunch if I am jittery, and four or five heavy pours at night. Probably six to eight standard drinks a day.',
      },
      revealedClues: [
        {
          id: 'clue-6-8-vodka',
          label: 'Drinks 6–8 standard drinks/day of vodka, beginning at 7 a.m.',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: ['dx-gad', 'dx-essential-tremor'],
          isRedFlag: true,
        },
        {
          id: 'clue-eye-opener',
          label: 'Uses morning "eye-opener" shot to relieve tremor and diaphoresis',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: ['dx-essential-tremor'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Looks relieved yet sobered after admitting his full daily vodka intake.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Quantify Daily Alcohol & Morning Eye-Opener',
      clinicalRationale:
        'THE core diagnostic pivot: linking elevated HR/BP and morning tremor to 6–8 daily drinks and morning relief use prevents fatal misdiagnosis as GAD.',
    },
    {
      id: 'q-med-tolerance-quits',
      category: 'Medical & Substance',
      promptText:
        'Over the past year, have you noticed needing way more vodka to feel relaxed, or tried to cut back or stop on your own?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-med-alcohol-quant'],
        hint: 'Quantify daily alcohol intake first.',
      },
      responses: {
        guarded:
          'Yeah, my tolerance went way up, and I tried quitting twice without making it a full day.',
        open: 'Two years ago two beers knocked me out—now six drinks barely gets me sleepy. I tried quitting cold turkey twice this spring and both times by hour eighteen my heart raced, my hands shook violently, and I threw up until I drank again.',
      },
      revealedClues: [
        {
          id: 'clue-tolerance-quit',
          label: 'Marked tolerance and 2 failed cold-turkey attempts aborted at 18 hrs due to severe withdrawal',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Tolerance & Failed Cold-Turkey Withdrawals',
      clinicalRationale:
        'Confirms physiological dependence and proves unassisted home cessation is unsafe—mandating medically supervised detox.',
    },
    {
      id: 'q-med-nutrition-gi',
      category: 'Medical & Substance',
      promptText:
        'How have you been eating lately—do you eat regular meals, and have you had any stomach pain, yellowing eyes, numbness in your feet, or trouble with balance?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I skip breakfast and mostly grab takeout at night. Mild morning nausea, no yellow eyes.',
        open: 'Honestly, I have no appetite in the morning—just coffee and vodka, maybe half a sandwich at 2 p.m., and pizza or fries at night. Mild sour stomach and morning dry heaves, no jaundice or foot numbness yet.',
      },
      revealedClues: [
        {
          id: 'clue-poor-nutrition',
          label: 'Skips breakfast / poor nutrition with chronic vodka use (high Wernicke risk -> Thiamine first)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-aud-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes thiamine depletion risk, making Thiamine administration BEFORE glucose mandatory during detox.',
    },
    {
      id: 'q-med-other-substances',
      category: 'Medical & Substance',
      promptText:
        'Are you using any other substances—like benzodiazepines, cannabis, opioids, or stimulants—or taking any daily prescriptions?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just cigarettes, half a pack a day. No drugs or prescriptions.',
        open: 'Half a pack of cigarettes a day and coffee. Zero cocaine, opioids, cannabis, or borrowed Xanax—I came here specifically instead of buying pills off the street.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for polysubstance withdrawal (e.g., concurrent benzodiazepine dependence) that would complicate detox dosing.',
    },
    {
      id: 'q-med-physical-hx',
      category: 'Medical & Substance',
      promptText:
        'Have you ever been told you have high blood pressure, liver issues, pancreatitis, or stomach ulcers?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'My blood pressure was borderline high last year, never followed up.',
        open: 'A clinic nurse told me my blood pressure was 144/90 last year and asked if I drank, and I brushed it off. Never had pancreatitis or liver labs checked.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Reinforces need for baseline CMP/GGT/CBC/INR and medical stabilization.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Do you drink domestic or imported vodka, and do you mix it with tonic or club soda?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'Cheap store-brand straight. Why does the brand matter?',
        open: 'Whatever plastic handle is on sale, straight or with tap water—I do not think the brand changes what it is doing to my body.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant beverage preference wastes interview time; standard drink ethanol content is what matters clinically.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family have a history of alcohol problems, liver disease, or mood disorders?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My dad drank heavily and died of liver failure at 61.',
        open: 'My dad drank whiskey every day until cirrhosis took him at 61. Watching him end up yellow in the ICU is honestly why I am sitting here today instead of ignoring this another year.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Positive family history of severe AUD and cirrhosis informs both genetic risk and Ray\'s motivation for change.',
    },
    {
      id: 'q-fam-detox-support',
      category: 'Psychosocial & Family',
      promptText:
        'If we set up safe medical detox today—so you do not go through those 18-hour shakes alone—who could help look after things or support you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build solid rapport (52+) before planning detox logistics.',
      },
      responses: {
        guarded:
          'My sister Diane would step in right away if I told her the truth.',
        open: 'My sister Diane is a nurse ten minutes away—she has suspected something for months and offered to watch Zoe or drive me to a detox program anytime I asked. I have sick days saved up at work too.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Mobilizes concrete family support and FMLA/sick-leave logistics for safe medical detoxification.',
    },
    {
      id: 'q-fam-readiness',
      category: 'Psychosocial & Family',
      promptText:
        'Now that we have put all the cards on the table—the pulse, blood pressure, and morning shakes—how open are you to medically supervised detox instead of an outpatient nerve pill?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-med-alcohol-quant', 'q-med-tolerance-quits'],
        minRapport: 55,
        hint: 'Uncover daily drinking and failed quits with good rapport (55+) before collaborative detox planning.',
      },
      responses: {
        guarded:
          'Honestly, scared, but I know taking Xanax on top of vodka would be stupid. Tell me what safe detox looks like.',
        open: 'I came in wanting an easy pill, I will admit it—but hearing how dangerous quitting cold turkey or mixing Xanax with vodka is makes total sense. If you can get me into a safe medical detox so I do not seize up, I am ready to call Diane right now.',
      },
      revealedClues: [],
      rubricWeight: 'critical',
      clinicalRationale:
        'Engages shared decision-making to transition the patient from seeking unsafe outpatient benzodiazepines to accepting supervised medical detox.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Shared decision-making on supervised detox and outpatient medication safety',
    patientPushback:
      '"Wait, so you will not just give me a nerve pill to take at home? I cannot miss a week of warehouse shifts if I can just taper myself off over the weekend."',
    options: [
      {
        id: 'close-c11-therapeutic',
        text: '"I hear how worried you are about missing shifts, Ray, and wanting quick relief makes complete sense. With your high pulse, blood pressure, and morning shakes, stopping abruptly or mixing a take-home nerve pill with vodka risks dangerous seizures, so let us arrange safe medical monitoring first."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"I did not realize stopping on my own or taking a pill with vodka could trigger a seizure. I do not want to end up in the ER—if you can help me set up safe monitoring, I will call Diane."',
        feedback:
          'Validates his occupational worry while clearly explaining why autonomic instability (HR 102, BP 148/92, morning tremor) and active vodka intake preclude outpatient benzodiazepines and require supervised medical detoxification with thiamine before glucose.',
      },
      {
        id: 'close-c11-jargon',
        text: '"Because severe physiological dependence creates unopposed NMDA-mediated glutamatergic excitotoxicity and GABA-A receptor downregulation, prescribing unsupervised outpatient benzodiazepines is strictly contraindicated by clinical guidelines given your elevated autonomic instability and CIWA-Ar score."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Whoa, you lost me with all that medical talk. Feels like you are just reading a textbook at me instead of helping me figure out what to do about work."',
        feedback:
          'Dense neurochemical jargon alienates the patient during an acute medical decision and fails to build collaborative buy-in for supervised detoxification.',
      },
      {
        id: 'close-c11-acquiescent',
        text: '"I understand you cannot afford to lose your warehouse shift right now, Ray. If you promise not to drink vodka while taking them, I can prescribe a small supply of fast-acting nerve pills so you can taper at home and check back next week."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Alright, thank you—I will try to cut back on the vodka and just take the pills before work." (Leaves high-risk withdrawal and lethal CNS depression unaddressed.)',
        feedback:
          'Prescribing unsupervised outpatient benzodiazepines to an active heavy drinker (6-8 vodka drinks daily with morning eye-openers and driving risk) is clinically contraindicated and risks fatal overdose or withdrawal seizures.',
      },
    ],
  },
};
