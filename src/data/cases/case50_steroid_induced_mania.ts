import { ClinicalCase } from '../../types/clinical';

export const case50SteroidInducedMania: ClinicalCase = {
  id: 'case-50-steroid-induced-mania',
  caseNumber: 50,
  title: '"I haven\'t slept in three nights since starting high-dose prednisone for my asthma flare"',
  difficulty: 'Intermediate',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Medication-Induced Mood & Medical Mimics',
  chiefComplaint:
    '"My pulmonologist told me to come straight over because I have only slept two hours in three days, though honestly I feel fantastic and supercharged."',
  patientProfile: {
    name: 'Denise Okafor',
    age: 44,
    pronouns: 'she/her',
    occupation: 'Pediatric Physical Therapist',
    setting: 'Outpatient Behavioral Health Clinic — Urgent Pulmonology Referral',
    vitals: {
      bp: '142/88 mmHg',
      hr: '102 bpm',
      rr: '18/min',
      temp: '98.6°F (37.0°C)',
      spo2: '97% RA (mild expiratory wheeze resolved post-inhaler)',
      weight: '158 lbs',
      bmi: '25.5',
    },
    initialMSE: {
      appearance: 'Bright floral blazer over scrubs, flushed cheeks, rapid animated posture, clutching color-coded cleaning checklists',
      behavior: 'Restless, leans forward eagerly, taps pen rhythmically, stands up briefly to gesture while speaking',
      speech: 'Pressured, rapid rate, loud volume, difficult to interrupt smoothly',
      mood: '"Wired, amazing, and slightly annoyed when people try to slow me down!"',
      affect: 'Expansive, labile, shifts quickly from euphoric to snappy irritability when questioned',
      thoughtProcess: 'Rapid, circumstantial with mild flight of ideas (jumps from asthma to baseboard cleaning to hospital leadership)',
      thoughtContent: 'Mildly grandiose overconfidence ("I could run the whole rehab department myself"); denies hallucinations, paranoia, or suicidal ideation',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; distractible but intact recall',
      insightJudgment: 'Poor-to-fair insight into acute prednisone-triggered mania; impulsive $900 late-night online spending',
    },
  },
  screeningTools: [
    {
      id: 'scr-c50-ymrs',
      toolName: 'Young Mania Rating Scale',
      abbreviation: 'YMRS',
      score: '26 / 60',
      severity: 'Moderate-to-severe acute manic symptoms',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Elevated scores on elevated/irritable mood, decreased sleep (2 hrs over 3 nights), pressured speech, and increased motor activity',
        'Mild grandiosity and impulsive $900 online shopping spree at 3 a.m.',
        'Intact orientation without frank psychosis',
      ],
      clinicalSignificance:
        'Quantifies acute manic severity (YMRS 26) requiring immediate sleep/mood stabilization while addressing the corticosteroid trigger.',
    },
    {
      id: 'scr-c50-mdq',
      toolName: 'Mood Disorder Questionnaire',
      abbreviation: 'MDQ',
      score: '0 / 13 lifetime prior',
      severity: 'Negative prior lifetime bipolar history before prednisone',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Zero prior episodes of hypomania, mania, or severe depression across 44 years',
        'Baseline euthymic personality confirmed prior to starting prednisone 60 mg/day 4 days ago',
      ],
      clinicalSignificance:
        'Supports Medication-Induced Bipolar Disorder over primary Bipolar I Disorder, preventing premature lifelong psychiatric labeling.',
    },
    {
      id: 'scr-c50-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '0 / 6 (Low Risk)',
      severity: 'No suicidal ideation or self-harm behavior',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Denies passive death wishes, active suicidal thoughts, intent, plan, or prior attempts',
        'Moderate acute behavioral risk stems from sleep deprivation, impulsivity, and irritability rather than suicidality',
      ],
      clinicalSignificance:
        'Documents absence of suicidality while guiding safe driving/spending guardrails and 48-hour follow-up.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-steroid-mania',
    keyRuleOutIds: ['dx-bipolar1', 'dx-bipolar2', 'dx-hyperthyroid', 'dx-stimulant'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-pulm-taper',
      'wu-short-olanzapine',
      'wu-medical-labs',
      'wu-collateral-husband',
      'wu-close-followup',
    ],
    teachingSummary:
      'Denise meets DSM-5-TR criteria for Medication-Induced Bipolar and Related Disorder (Corticosteroids) (F19.94). Four days after initiating high-dose oral prednisone 60 mg/day for a severe asthma flare, she developed acute mania (2 hours total sleep over 3 nights, pressured speech, flight of ideas, scrubbing baseboards at 3 a.m., $900 impulsive spending, euphoria/irritability). Crucially, she has ZERO prior psychiatric history and ZERO family history of bipolar disorder. Management requires urgent coordination with pulmonology to safely taper/step down prednisone (NEVER stop high-dose steroids abruptly due to asthma rebound and adrenal crisis!), short-term Olanzapine for sleep/mania stabilization, medical labs (CMP for steroid hyperglycemia/electrolytes, TSH, UDS), and avoiding premature lifelong Bipolar I diagnosis until post-taper reassessment.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-steroid-mania',
      name: 'Medication-Induced Bipolar and Related Disorder (Corticosteroids)',
      dsmCode: 'F19.94',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-bipolar1',
      name: 'Bipolar I Disorder, Current Episode Manic',
      dsmCode: 'F31.12',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder, Current Episode Hypomanic',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-hyperthyroid',
      name: 'Bipolar-Like Disorder Due to Hyperthyroidism',
      dsmCode: 'F06.33',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-stimulant',
      name: 'Stimulant-Induced Bipolar Disorder',
      dsmCode: 'F15.24',
      category: 'Substance-Related and Addictive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-manic-sx',
      group: 'Acute Manic Syndrome',
      label: 'Pressured speech, flight of ideas, 2-hr sleep across 3 nights, & hyper-energetic activity',
      linkedClueIds: ['clue-sleep-2hr', 'clue-pressured-cleaning'],
    },
    {
      id: 'crit-grandiose-impulsive',
      group: 'Acute Manic Syndrome',
      label: 'Irritability, occupational grandiosity, and $900 3 a.m. impulsive spending',
      linkedClueIds: ['clue-grandiosity-labile', 'clue-impulsive-spending'],
    },
    {
      id: 'crit-temporal-steroid',
      group: 'Medication-Induced Etiology',
      label: 'Symptoms began within 48 hrs of starting high-dose oral prednisone 60 mg/day',
      linkedClueIds: ['clue-prednisone-60mg'],
    },
    {
      id: 'crit-no-prior-bipolar',
      group: 'Differential Rule-Outs',
      label: 'Zero lifetime personal or family history of mania, hypomania, or depression',
      linkedClueIds: ['clue-no-prior-psych', 'clue-no-family-bipolar'],
    },
    {
      id: 'crit-no-substances',
      group: 'Differential Rule-Outs',
      label: 'Denies illicit stimulants/cocaine; normal prior thyroid baseline',
      linkedClueIds: ['clue-no-stimulants'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Impulsivity Risk',
      label: 'Screened SI/HI, impulsive $900 spending, driving safety, and supportive husband',
      linkedClueIds: ['clue-no-si', 'clue-impulsive-spending', 'clue-husband-support'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-pulm-taper',
      label: 'Coordinate urgently with pulmonology today to safely taper/step down prednisone 60 mg/day (never stop abruptly)',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Removing or tapering the offending corticosteroid safely resolves steroid-induced mania while preventing fatal asthma rebound or adrenal crisis.',
    },
    {
      id: 'wu-short-olanzapine',
      label: 'Initiate short-term Olanzapine 5-10 mg at bedtime for acute manic agitation and sleep restoration',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Atypical antipsychotics (especially olanzapine or risperidone) rapidly calm corticosteroid-induced mania and restore sleep during steroid taper.',
    },
    {
      id: 'wu-medical-labs',
      label: 'Order STAT CMP (glucose/potassium on steroids), CBC, TSH with reflex Free T4, and Urine Drug Screen',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Monitors steroid-induced hyperglycemia/hypokalemia and rules out thyrotoxicosis or stimulant intoxication.',
    },
    {
      id: 'wu-collateral-husband',
      label: 'Engage husband (with consent) for baseline collateral, driving pause while sleep-deprived, and spending guardrails',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Protects patient from impulsive financial/driving harm and confirms baseline pre-steroid functioning.',
    },
    {
      id: 'wu-close-followup',
      label: 'Schedule 48-72 hour follow-up to confirm resolution post-taper and avoid premature lifelong Bipolar I labeling',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Steroid-induced mania usually resolves within days to 2 weeks of taper; deferring lifelong Bipolar I diagnosis avoids unnecessary chronic lithium/valproate.',
    },
    {
      id: 'wu-stop-steroids-abrupt',
      label: 'Instruct patient to immediately throw out all remaining prednisone tablets tonight without calling pulmonology',
      category: 'Labs & Medical',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: abruptly halting high-dose systemic corticosteroids during a severe asthma flare risks life-threatening bronchospasm and HPA-axis suppression.',
    },
    {
      id: 'wu-lifelong-bipolar-dx',
      label: 'Diagnose lifelong Bipolar I Disorder today and initiate indefinite Lithium maintenance',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Premature lifelong Bipolar I diagnosis ignores the clear acute temporal link to prednisone 60 mg/day in a patient with zero prior or family psychiatric history.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Good morning, Denise. Your lung doctor asked us to check in urgently—can you tell me in your own words what these last few days have felt like?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Honestly, Dr. Patel overreacted. Yes, I have barely slept in three days, but I feel incredible—cleaner house than ever!',
        open: 'Dr. Patel totally panicked because I talked fast on a telehealth check-in! Look, I have only slept maybe two hours total since Tuesday night, I scrubbed every baseboard in my house at 3 a.m., alphabetized the pantry, and still feel like I could run a marathon right now!',
      },
      revealedClues: [
        {
          id: 'clue-sleep-2hr',
          label: 'Only 2 hours total sleep over 3 nights with sustained high energy',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-steroid-mania', 'dx-bipolar1'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
        {
          id: 'clue-pressured-cleaning',
          label: 'Pressured speech and 3 a.m. hyper-energetic cleaning/reorganizing',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-steroid-mania', 'dx-bipolar1'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Speaks rapidly with sweeping hand gestures; sits forward on edge of chair.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Acute Sleep/Energy Surge',
      clinicalRationale:
        'Establishes acute manic phenomenology (decreased need for sleep, pressured speech, psychomotor activation) without confronting the patient prematurely.',
    },
    {
      id: 'q-hpi-prednisone-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'Help me map the exact timeline: when did your asthma flare start, what dose of prednisone did you start, and how many hours or days later did your sleep vanish?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Hear her open-ended account first.',
      },
      responses: {
        guarded:
          'I started 60 milligrams of prednisone Monday morning, and by Tuesday night I stopped needing sleep.',
        open: 'Monday morning after urgent care I took my first 60 mg oral prednisone dose plus an albuterol nebulizer. By Tuesday afternoon my brain felt like it plugged into a wall outlet, and Tuesday, Wednesday, and Thursday nights I barely slept forty minutes a night.',
      },
      revealedClues: [
        {
          id: 'clue-prednisone-60mg',
          label: 'Exact temporal onset: started oral prednisone 60 mg/day 4 days ago; mania erupted within 36 hours',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-steroid-mania'],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Prednisone 60 mg/day Temporal Relationship',
      clinicalRationale:
        'Key diagnostic pivot: high-dose corticosteroids (>=40 mg/day prednisone) are classic triggers for acute medication-induced mania within days.',
    },
    {
      id: 'q-hpi-grandiosity-irritability',
      category: 'HPI & Symptoms',
      promptText:
        'Notice any shifts in how fast your thoughts are racing, your confidence at work, or your patience when your husband asks you to slow down?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Follow up after her initial description.',
      },
      responses: {
        guarded:
          'My thoughts are sharp and fast, and honestly my husband is annoying me telling me to lie down.',
        open: 'I have ten brilliant pediatric therapy workflows in my head at once—honestly I feel like I could reorganize our entire hospital wing by myself! And when my husband told me at 4 a.m. to put down the mop, I snapped so loud I surprised even myself.',
      },
      revealedClues: [
        {
          id: 'clue-grandiosity-labile',
          label: 'Flight of ideas, mild occupational grandiosity, and sharp irritability when slowed',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-steroid-mania', 'dx-bipolar1'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Voice sharpens and eyebrows furrow briefly when mentioning her husband asking her to put down the mop.',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents expansive grandiosity and irritable lability typical of corticosteroid mania.',
    },
    {
      id: 'q-hpi-impulsivity',
      category: 'HPI & Symptoms',
      promptText:
        'Have you made any big purchases, sent unusual work emails, or driven fast during these wired nights?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 52,
        hint: 'Maintain moderate rapport before asking about impulsive behavior.',
      },
      responses: {
        guarded: 'I ordered some storage bins online last night, nothing crazy.',
        open: 'Last night at 3 a.m. I spent $900 on modular closet bins and sent a two-page midnight email to my clinic director pitching a brand-new department schedule. Normally I consult my husband before spending fifty bucks.',
      },
      revealedClues: [
        {
          id: 'clue-impulsive-spending',
          label: 'Out-of-character $900 3 a.m. shopping spree and midnight email to clinic director',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-steroid-mania', 'dx-bipolar1'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Captures acute impaired judgment and impulsivity guiding safety guardrails.',
    },
    {
      id: 'q-hpi-breathing',
      category: 'HPI & Symptoms',
      promptText:
        'How is your asthma breathing today compared to Monday when you needed urgent care?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'My chest feels completely open today—no wheezing at all.',
        open: 'My lungs actually feel 95 percent better—no wheezing since Wednesday morning, and I have not needed my rescue inhaler since yesterday.',
      },
      revealedClues: [
        {
          id: 'clue-asthma-improving',
          label: 'Asthma flare substantially improved (vital context for pulmonology taper)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes clinical respiratory readiness to discuss a safe steroid step-down with pulmonology.',
    },
    {
      id: 'q-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'This looks like classic Bipolar I mania, so should we tell you to throw away your prednisone tonight and start lifelong lithium?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Wait—throw away my asthma medicine? And lifelong lithium? I am not bipolar!',
        open: 'Hold on, stopping prednisone cold turkey could put me back in the ER unable to breathe, and I have never had a mental health issue in forty-four years!',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Combines two severe errors: premature lifelong Bipolar I labeling and dangerous abrupt steroid cessation.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-prior-lifetime',
      category: 'Mood & Mania',
      promptText:
        'Going all the way back through your teens, twenties, and thirties—before Monday—did you EVER have days of sleeping two hours feeling wired, racing thoughts, or severe depression?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Never. I need eight hours of sleep normally and I am steady as a rock.',
        open: 'Never once in forty-four years. Not in PT school, not after having my two kids, never. Normally if I miss two hours of sleep I am cranky and crawling into bed early—I have zero history of depression or highs.',
      },
      revealedClues: [
        {
          id: 'clue-no-prior-psych',
          label: 'Zero prior lifetime episodes of mania, hypomania, or depression across 44 years',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-steroid-mania'],
          rulesOutDiagnoses: ['dx-bipolar1', 'dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Absence of Prior Lifetime Mood Episodes',
      clinicalRationale:
        'Zero prior psychiatric history strongly distinguishes corticosteroid-induced mania from underlying primary Bipolar I Disorder.',
    },
    {
      id: 'q-mood-prior-steroids',
      category: 'Mood & Mania',
      promptText:
        'Have you ever taken oral steroids like prednisone before in your life, and if so, how did you react?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Maybe a tiny five-day dose pack ten years ago—made me a bit jittery, nothing like 60 milligrams.',
        open: 'Ten years ago I took a low Medrol dose pack for poison ivy and felt slightly restless for two days, never anything like this 60 mg burst.',
      },
      revealedClues: [
        {
          id: 'clue-dose-dependent-steroid',
          label: 'Prior mild jitteriness on low-dose Medrol; dose-dependent escalation on 60 mg prednisone',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-steroid-mania'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Prednisone psychiatric reactions are strongly dose-dependent (>40 mg/day carries dramatically higher mania incidence).',
    },
    {
      id: 'q-mood-caffeine-sleep',
      category: 'Mood & Mania',
      promptText:
        'During the day right now, do you feel tired at all, or does it feel like your body\'s off-switch is completely broken?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Honestly, my eyes burn slightly, but my brain just will not turn off.',
        open: 'My body actually feels a tiny bit shaky underneath, like my heart is beating fast, yet my brain refuses to power down even when I lie in a dark bedroom.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Highlights physiological hyperarousal and need for short-term sleep/mood stabilization.',
    },
    {
      id: 'q-mood-postpartum',
      category: 'Mood & Mania',
      promptText:
        'You mentioned having two kids—did you experience any mood swings, insomnia, or postpartum depression or highs after their births?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, completely smooth after both deliveries.',
        open: 'No postpartum mood issues at all after either delivery—just normal tired new-mom sleep deprivation.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Postpartum periods are sensitive stress tests for latent bipolarity; negative postpartum history further argues against primary Bipolar I.',
    },
    {
      id: 'q-mood-insight',
      category: 'Mood & Mania',
      promptText:
        'Even though part of you loves getting the baseboards clean, does another part of you recognize that sleeping two hours in three nights isn\'t like your normal self?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-prednisone-timeline'],
        hint: 'Establish the prednisone timeline first.',
      },
      responses: {
        guarded: 'Yeah, I guess 3 a.m. shopping is not really me, even if I feel productive.',
        open: 'Okay, when you put it next to the $900 receipt and snapping at my husband, yes—normal Denise is asleep by 10:30 p.m. The prednisone definitely cranked my engine way too high.',
      },
      revealedClues: [],
      mseUpdate: 'Pauses briefly, laughs nervously, and concedes the $900 receipt is out of character.',
      rubricWeight: 'high',
      clinicalRationale:
        'Builds collaborative insight linking acute behavioral changes to the steroid burst rather than shaming her.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Even when mood feels high or wired, sudden mood shifts can turn dark or agitated—have you had any thoughts of harming yourself or ending your life?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded: 'No, nothing like that at all.',
        open: 'No, zero suicidal thoughts or self-harm—I feel overly amped up, not hopeless or wanting to die.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, intent, plan, or lifetime attempts',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide screening in every acute manic/mixed state (steroid-induced mood episodes carry suicide risk during rapid mood shifts/crashes).',
    },
    {
      id: 'q-safety-driving-impulsive',
      category: 'Safety & Risk',
      promptText:
        'Did you drive yourself here today on two hours of sleep, and have you felt irritable behind the wheel or impulsive with money/safety?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My husband drove me today, though I wanted to drive myself.',
        open: 'My husband insisted on driving me because yesterday I realized I was speeding 15 over the limit without noticing and almost ran a yellow light.',
      },
      revealedClues: [
        {
          id: 'clue-driving-risk',
          label: 'Near-miss reckless driving on 2 hrs sleep; husband currently driving her',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Identifies acute behavioral/driving safety risk from severe sleep deprivation and manic distractibility.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'When you felt snappy at your husband at 4 a.m., did you have any urges to throw things, hit anyone, or harm anyone?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for self-harm/suicidal risk first.',
      },
      responses: {
        guarded: 'No, just raised my voice—never physical.',
        open: 'Never physical—I just spoke loudly and went back to scrubbing the trim. I would never hurt my family.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for agitation escalating into interpersonal aggression.',
    },
    {
      id: 'q-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Just to verify home safety if your mood swings downward during a steroid taper, are there any firearms or unsafe medications at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Ask after screening for suicidal ideation.',
      },
      responses: {
        guarded: 'No firearms at home, just normal asthma and allergy meds.',
        open: 'No guns in our house, and my husband is holding onto the extra credit cards right now.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of lethal means and prepares safely for potential post-steroid depressive rebound.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Who is keeping an eye on you at home right now, and what matters most to getting safely through this week?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My husband David and our teenagers, plus I love my pediatric patients.',
        open: 'My husband David is off work today and right in the waiting room—he is steady and protective—and I want to get back to treating my pediatric PT kids safely next week.',
      },
      revealedClues: [
        {
          id: 'clue-husband-support',
          label: 'Protective husband David in waiting room & strong career/family anchors',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms reliable home supervision allowing safe outpatient stabilization.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'High-dose steroids can sometimes cause people to hear voices, see flashes or figures, or feel suspicious—has anything like that happened?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No voices or seeing things, no.',
        open: 'No hallucinations or paranoia—I know I am in a clinic, I just feel overly wired and brilliant.',
      },
      revealedClues: [
        {
          id: 'clue-no-psychosis',
          label: 'Intact reality testing; denies steroid-induced hallucinations or paranoia',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for steroid-induced psychosis, which can co-occur with steroid mania and guides acuity/disposition.',
    },
    {
      id: 'q-psych-delirium-check',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you noticed moments of confusion, losing track of what day it is, or feeling drowsy and disoriented in the evenings?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No confusion—my mind is crystal clear, just fast.',
        open: 'Not confused at all—I know today is Friday, who the president is, and every appointment on my calendar.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out acute steroid-induced delirium (fluctuating sensorium/disorientation).',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Any history of trauma, panic attacks, or PTSD symptoms before this week?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, none at all.',
        open: 'No trauma history or panic attacks—just asthma flares every few winters.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes trauma history screen.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you having psychotic delusions that you have superpowers right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'Superpowers? Please do not talk to me like I am out of my mind.',
        open: 'No superpowers—I am a physical therapist with twenty years of experience, not delusional. That question feels insulting.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing, blunt phrasing alienates an alert, high-functioning professional experiencing an acute iatrogenic reaction.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Aside from your asthma meds, have you used any stimulants, ADHD pills, weight-loss supplements, decongestants like pseudoephedrine, caffeine, or recreational drugs?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just morning coffee, prednisone, and albuterol. No Sudafed or drugs.',
        open: 'Just two cups of coffee in the morning—none since Wednesday because my heart was already fast—plus prednisone 60 mg, albuterol inhaler, and daily fluticasone. Zero cocaine, Adderall, decongestants, or cannabis.',
      },
      revealedClues: [
        {
          id: 'clue-no-stimulants',
          label: 'Zero illicit stimulants, pseudoephedrine, or OTC diet pills; only prednisone + albuterol',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-steroid-mania'],
          rulesOutDiagnoses: ['dx-stimulant'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out hidden stimulant/sympathomimetic intoxication (e.g., pseudoephedrine, amphetamines, cocaine).',
    },
    {
      id: 'q-med-thyroid-diabetes',
      category: 'Medical & Substance',
      promptText:
        'Do you have any thyroid history, heat intolerance, tremor, or diabetes—and have you noticed excessive thirst or urination since starting prednisone?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Normal thyroid last year. I have been extra thirsty on the prednisone.',
        open: 'My thyroid TSH was normal at my annual physical six months ago with no weight loss or neck swelling. Since Tuesday I have been drinking extra water and peeing more—my pulmonologist warned prednisone can bump blood sugar.',
      },
      revealedClues: [
        {
          id: 'clue-steroid-thirst',
          label: 'Normal TSH 6 mos ago; new polydipsia on prednisone warrants STAT CMP/glucose check',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-steroid-mania'],
          rulesOutDiagnoses: ['dx-hyperthyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens out hyperthyroidism while catching steroid-induced hyperglycemia requiring STAT CMP.',
    },
    {
      id: 'q-med-allergy',
      category: 'Medical & Substance',
      promptText:
        'Any drug allergies or prior bad reactions to psychiatric or sleep medications?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No drug allergies.',
        open: 'No medication allergies at all, and I have never taken antipsychotics or mood stabilizers before.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks allergy safety before prescribing short-term olanzapine.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What brand of disinfectant spray were you using on your baseboards at 3 a.m.?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Simple soap and water—why does the brand matter?',
        open: 'Just warm water and Murphy\'s Oil Soap—definitely not inhaling fumes if that is what you are wondering.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield question consumes OSCE time without advancing care.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your biological family—parents, siblings, aunts, or uncles—ever been diagnosed with bipolar disorder, severe depression, or psychosis?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, nobody in my family has bipolar disorder or mental illness.',
        open: 'Zero family psychiatric history—both parents are in their seventies, two siblings are healthy nurses and teachers, and nobody has ever had mania, hospitalizations, or mood meds.',
      },
      revealedClues: [
        {
          id: 'clue-no-family-bipolar',
          label: 'Negative family history of bipolar disorder or mood disorders',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-steroid-mania'],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Zero Family Bipolar Vulnerability',
      clinicalRationale:
        'Absence of family bipolarity further supports medication-induced mood disorder over unmasked primary Bipolar I.',
    },
    {
      id: 'q-fam-husband-collab',
      category: 'Psychosocial & Family',
      promptText:
        'Would you feel comfortable having David join us for two minutes at the end—and letting me call Dr. Patel today to coordinate your steroid plan?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'Yes to calling Dr. Patel, and David can come in if you explain I am not crazy.',
        open: 'Yes, definitely call Dr. Patel—I do not want my asthma to rebound—and please bring David in so he understands this is a steroid side effect and not a permanent breakdown.',
      },
      revealedClues: [],
      mseUpdate: 'Visibly relieved when framed as coordinating safely with Dr. Patel and educating David.',
      rubricWeight: 'high',
      clinicalRationale:
        'Secures consent for urgent interprofessional pulmonology coordination and family psychoeducation.',
    },
    {
      id: 'q-fam-work-pause',
      category: 'Psychosocial & Family',
      promptText:
        'Are you scheduled to see pediatric patients tomorrow, or can you take a brief two-day medical pause until you get two full nights of sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'It is Friday, so I am off the weekend—back Monday.',
        open: 'Thankfully I have the weekend off! If we can get me sleeping tonight and tomorrow night, I should be safe to reassess before Monday morning.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Protects workplace safety and supports rapid weekend stabilization.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Coordinating steroid taper and short-term stabilization without lifelong labeling',
    patientPushback:
      '"Wait—I actually feel great and my lungs are finally clear! Why should I let you mess with my prednisone or take a psychiatric medication like olanzapine if I am not bipolar?"',
    options: [
      {
        id: 'close-c50-therapeutic',
        text: '"I am genuinely glad your breathing is finally better, and I want to be clear that I am not putting a lifelong bipolar label on you. High-dose prednisone temporarily overcharged your brain\'s sleep and energy circuits, so we will call Dr. Patel today to taper it safely without risking your asthma, and use short-term olanzapine just for a few days so you can sleep and protect your recovery."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay—knowing this is temporary from the prednisone, that you are calling Dr. Patel so my asthma stays safe, and that I am not stuck on lifelong meds makes total sense. Bring David in and let us set it up."',
        feedback:
          'Balances validation, clear medical rationale against abrupt steroid cessation, short-term targeted stabilization, and diagnostic restraint against premature Bipolar I labeling.',
      },
      {
        id: 'close-c50-jargon',
        text: '"Because exogenous glucocorticoids induce dopaminergic dysregulation in mesolimbic pathways, clinical guidelines require acute atypical antipsychotic antagonism alongside endocrine HPA-axis tapering."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"You are rattling off textbook terms without answering whether I am going to be stuck on antipsychotics forever."',
        feedback:
          'Dense neurochemical jargon fails to address her fear of permanent psychiatric labeling or breathing relapse.',
      },
      {
        id: 'close-c50-dismissive',
        text: '"Just stop taking your prednisone tonight so the mania goes away, and take this prescription—if you refuse, you could end up hospitalized."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Denise stands up abruptly: "Nobody is telling me to stop my asthma steroids without talking to my pulmonologist!"',
        feedback:
          'Advising abrupt corticosteroid cessation without pulmonology coordination risks severe asthma relapse and adrenal crisis while threatening rapport.',
      },
    ],
  },
};
