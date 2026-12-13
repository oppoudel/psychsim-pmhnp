import { ClinicalCase } from '../../types/clinical';

export const case34Pmdd: ClinicalCase = {
  id: 'case-34-pmdd',
  caseNumber: 34,
  title:
    '"Every month the week before my period I turn into someone I don\'t recognize"',
  difficulty: 'Foundational',
  estimatedMinutes: 15,
  timeBudgetMinutes: 23,
  clinicalDomainTag: 'Reproductive Psychiatry & Premenstrual Mood Disorders',
  chiefComplaint:
    '"For over a year, like clockwork six days before my period, I become snappy, tearful, bloated, and feel completely hopeless—then two days into bleeding it lifts like a curtain."',
  patientProfile: {
    name: 'Camille Brooks',
    age: 31,
    pronouns: 'she/her',
    occupation: 'Marketing Operations Manager',
    setting:
      'Outpatient Women\'s Behavioral Health Clinic — Follow-Up Intake (Cycle Day 7; brings 2-month prospective symptom chart)',
    vitals: {
      bp: '114/72 mmHg',
      hr: '72 bpm',
      rr: '15/min',
      temp: '98.5°F (36.9°C)',
      spo2: '99% RA',
      weight: '146 lbs',
      bmi: '23.6',
    },
    initialMSE: {
      appearance:
        '31yo female in crisp blazer, well-groomed, organized binder with color-coded menstrual cycle chart',
      behavior: 'Engaged, cooperative, polite, expressive gestures',
      speech: 'Normal rate, clear articulation, thoughtful pacing',
      mood: '"Calm and normal today—because it is day 7 of my cycle"',
      affect: 'Full range, euthymic today, visibly frustrated when describing luteal weeks',
      thoughtProcess: 'Linear, logical, organized',
      thoughtContent:
        'No current hopelessness or SI; describes severe premenstrual rejection sensitivity and self-criticism confined to days -6 to +2',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition:
        'Alert and oriented x4; sharp today, reports subjective luteal "brain fog"',
      insightJudgment:
        'Strong; completed 2 months of prospective daily cycle tracking to clarify her pattern',
    },
  },
  screeningTools: [
    {
      id: 'scr-c34-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      availability: 'intake',
      score: '4 / 27 (Follicular Visit Today)',
      severity: 'Minimal depressive symptoms during follicular baseline',
      status: 'negative',
      keyFindings: [
        'Administered on Cycle Day 7 (post-menses): euthymic mood, normal energy, and intact interest',
        'Item 9 (suicidal ideation) = 0',
        'Illustrates why single-day intake screening outside the luteal window misses cyclic PMDD',
      ],
      clinicalSignificance:
        'Documents full symptom remission during the follicular phase, helping rule out continuous Major Depressive Disorder with premenstrual exacerbation.',
    },
    {
      id: 'scr-c34-drsp',
      toolName: 'Daily Record of Severity of Problems',
      abbreviation: 'DRSP',
      availability: 'orderable',
      turnCost: 1,
      score: 'Luteal Peak 92 / 144 vs. Follicular 26 / 144',
      severity: 'Positive prospective 2-cycle PMDD confirmation',
      status: 'positive',
      keyFindings: [
        'Two consecutive prospectively charted cycles demonstrate >= 50% symptom surge in days -6 to +1 before menses',
        'Severe ratings (5-6/6) on affective lability, anger/irritability, depressed mood/hopelessness, and rejection sensitivity',
        'Marked physical bloating, breast tenderness, carb cravings, and hypersomnia resolving completely by cycle day 4',
      ],
      clinicalSignificance:
        'Meets DSM-5-TR gold-standard requirement for 2 months of prospective daily ratings confirming Premenstrual Dysphoric Disorder rather than retrospective recall bias.',
    },
    {
      id: 'scr-c34-mdq',
      toolName: 'Mood Disorder Questionnaire',
      abbreviation: 'MDQ',
      availability: 'orderable',
      turnCost: 1,
      score: '1 / 13 endorsed',
      severity: 'Negative bipolar spectrum screen',
      status: 'negative',
      keyFindings: [
        'Denies lifetime episodes of decreased need for sleep, grandiosity, euphoria, or reckless spending',
        'Periodic irritability is strictly time-locked to late luteal hormone drop rather than autonomous hypomania',
      ],
      clinicalSignificance:
        'Rules out rapid-cycling Bipolar II Disorder before initiating first-line SSRI therapy.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-c34-pmdd',
    keyRuleOutIds: ['dx-c34-mdd-pme', 'dx-c34-bipolar2', 'dx-c34-bpd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu34-ssri-luteal-or-daily',
      'wu34-cbt-lifestyle',
      'wu34-labs-tsh-cbc-hcg',
      'wu34-ocp-discussion',
      'wu34-continue-drsp',
    ],
    teachingSummary:
      'Camille meets DSM-5-TR criteria for Premenstrual Dysphoric Disorder (F32.81). Across 14 months of regular 28-day cycles—and confirmed prospectively via 2 consecutive cycles of Daily Record of Severity of Problems (DRSP) charting—she develops marked affective lability, severe irritability/interpersonal conflict, depressed mood with hopelessness, rejection sensitivity, concentration fog, fatigue/hypersomnia, food cravings, and bloating starting 6 days pre-menses and remitting completely within 2-3 days of menstrual flow. Normal follicular baseline (PHQ-9 = 4 today) rules out MDD with premenstrual exacerbation; negative DIGFAST/MDQ rules out Bipolar II; and stable relationships during weeks 1-3 rule out Borderline Personality Disorder. First-line pharmacotherapy is an SSRI (Fluoxetine or Sertraline—continuous or luteal-phase dosing, as neurosteroid modulation acts rapidly within days in PMDD), alongside CBT, stress/sleep hygiene, and baseline TSH/CBC/UPT.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-c34-pmdd',
      name: 'Premenstrual Dysphoric Disorder',
      dsmCode: 'F32.81',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-c34-mdd-pme',
      name: 'Major Depressive Disorder with Premenstrual Exacerbation',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-c34-bipolar2',
      name: 'Bipolar II Disorder, Rapid Cycling',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-c34-bpd',
      name: 'Borderline Personality Disorder',
      dsmCode: 'F60.3',
      category: 'Personality Disorders',
    },
    {
      id: 'dx-c34-thyroid-anemia',
      name: 'Depressive Disorder Due to Hypothyroidism / Perimenstrual Anemia',
      dsmCode: 'F06.32',
      category: 'Medical Mimics',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit34-timing-pattern',
      group: 'PMDD Core Timing (>= 1 yr, Majority of Cycles)',
      label: '14-month pattern: onset ~6 days pre-menses, lifts by day 2-3 of bleeding, absent follicular phase',
      linkedClueIds: ['clue34-luteal-on-off'],
    },
    {
      id: 'crit34-criterion-b',
      group: 'Criterion B (Affective Symptoms >= 1)',
      label: 'Marked affective lability, severe irritability/conflict, hopelessness, & rejection sensitivity',
      linkedClueIds: ['clue34-affective-lability', 'clue34-luteal-depressed'],
    },
    {
      id: 'crit34-criterion-c',
      group: 'Criterion C (Physical/Behavioral >= 5 Total)',
      label: 'Concentration fog, hypersomnia, carb cravings, breast tenderness, & abdominal bloating',
      linkedClueIds: ['clue34-physical-behavioral'],
    },
    {
      id: 'crit34-prospective-chart',
      group: 'Prospective Confirmation',
      label: 'Confirmed across 2 consecutive cycles via prospective daily charting (DRSP)',
      linkedClueIds: ['clue34-prospective-2cycles'],
    },
    {
      id: 'crit34-mdd-bipolar-ruleout',
      group: 'Differential Rule-Outs',
      label: 'Complete follicular euthymia (rules out MDD/PME); negative DIGFAST (rules out Bipolar II)',
      linkedClueIds: ['clue34-follicular-euthymic', 'clue34-no-hypomania'],
    },
    {
      id: 'crit34-bpd-ruleout',
      group: 'Differential Rule-Outs',
      label: 'Calm, secure marriage & work function weeks 1-3 (rules out Borderline Personality Disorder)',
      linkedClueIds: ['clue34-stable-follicular-rel'],
    },
    {
      id: 'crit34-safety-check',
      group: 'Safety & Protective Anchors',
      label: 'Denies suicidal intent/plan; supportive spouse and strong protective factors',
      linkedClueIds: ['clue34-no-si-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu34-ssri-luteal-or-daily',
      label: 'Offer first-line SSRI (Sertraline 50 mg or Fluoxetine 20 mg, either luteal-phase Days 14-menses OR continuous daily dosing)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'SSRIs are first-line FDA-approved treatment for PMDD; unlike MDD, PMDD responds within days via allopregnanolone neurosteroid modulation, allowing luteal-only or continuous regimens.',
    },
    {
      id: 'wu34-cbt-lifestyle',
      label: 'Recommend targeted CBT for luteal cognitive reframing plus aerobic exercise, sleep regularity, & reduced caffeine/alcohol pre-menses',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Augments pharmacotherapy and reduces interpersonal conflict during late luteal sensitivity.',
    },
    {
      id: 'wu34-labs-tsh-cbc-hcg',
      label: 'Order baseline TSH, CBC with ferritin, CMP, and Urine Pregnancy Test',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Excludes thyroid dysfunction or iron-deficiency anemia and confirms non-pregnant baseline before medication.',
    },
    {
      id: 'wu34-ocp-discussion',
      label: 'Discuss combined drospirenone/ethinyl estradiol OCP (24/4 regimen) as an evidence-based alternative or adjunct if contraception is desired (screening migraine with aura/VTE)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Suppressing ovulation stabilizes luteal hormone fluctuations; FDA-approved for PMDD when no estrogen contraindications exist.',
    },
    {
      id: 'wu34-continue-drsp',
      label: 'Continue prospective DRSP symptom tracking for 2 treatment cycles to objectively measure response',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Provides objective longitudinal measurement of luteal symptom reduction.',
    },
    {
      id: 'wu34-lithium-bipolar',
      label: 'Initiate Lithium Carbonate 600 mg/day for presumed rapid-cycling Bipolar II Disorder',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED / MISDIAGNOSIS: Monthly clockwork luteal dysphoria with negative DIGFAST and euthymic follicular weeks is PMDD, not Bipolar II.',
    },
    {
      id: 'wu34-alprazolam-luteal',
      label: 'Prescribe Alprazolam 1 mg TID during premenstrual week as standalone primary therapy',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Benzodiazepines do not treat core PMDD mood/physical symptoms and carry dependence risk compared to SSRIs.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q34-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for bringing your symptom binder today, Camille. In your own words, what happens each month and how did you notice the pattern?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Every month right before my period I turn snappy, miserable, and exhausted for about a week, then feel fine again.',
        open: 'For fourteen months, like clockwork six days before my period starts, I wake up feeling like a stranger hijacked my brain. I snap at my husband over dishes, sob at dog food commercials, feel totally hopeless at work, and get awful bloating. Then two days into my period it lifts like a curtain and I am completely normal again.',
      },
      revealedClues: [
        {
          id: 'clue34-luteal-on-off',
          label: '14-month clockwork pattern: onset 6 days pre-menses, remits by day 2 of bleeding',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: ['dx-c34-mdd-pme'],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Opens color-coded cycle binder eagerly and points precisely to premenstrual week highlights.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Clockwork Luteal Onset & Post-Menses Offset',
      clinicalRationale:
        'Establishes the pathognomonic DSM-5-TR PMDD temporal curve: symptom onset in late luteal phase and rapid disappearance after menses begins.',
    },
    {
      id: 'q34-hpi-prospective-chart',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through the two months of daily tracking in your binder—did you fill it out in real time each evening?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q34-hpi-open'],
        hint: 'Ask about her monthly pattern first.',
      },
      responses: {
        guarded:
          'Yes, every single night for two full 28-day cycles before today\'s visit.',
        open: 'Yes, my last visit nurse asked me to rate every symptom nightly for two full cycles without looking backward. From cycle day 4 through day 21 my scores are almost all zeros—then days 22 through 28 spike straight to 5s and 6s, then drop back to zero by day 3 of bleeding.',
      },
      revealedClues: [
        {
          id: 'clue34-prospective-2cycles',
          label: '2 consecutive cycles of prospective daily symptom charting confirm strict luteal pattern',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: '2-Cycle Prospective Chart Confirmation',
      clinicalRationale:
        'DSM-5-TR requires prospective daily ratings for at least 2 symptomatic cycles to confirm PMDD and eliminate retrospective recall bias.',
    },
    {
      id: 'q34-hpi-affective-symptoms',
      category: 'HPI & Symptoms',
      promptText:
        'During those six premenstrual days, what are the emotional shifts like—mood swings, sensitivity to rejection, anger, or sadness?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Huge mood swings, biting my husband\'s head off, and feeling completely worthless.',
        open: 'All four hit hard: I go from fine to crying in twenty seconds, feel intensely irritable so my coworkers walk on eggshells, take any neutral email as personal rejection, and feel deeply depressed and hopeless like I am failing at life.',
      },
      revealedClues: [
        {
          id: 'clue34-affective-lability',
          label: 'Severe luteal affective lability, anger/irritability, rejection sensitivity, & depressed mood',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Shakes head ruefully and tightens jaw while recounting snapping at coworkers over neutral emails.',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents all four DSM-5-TR Criterion B affective domains (only >= 1 required, here all 4 prominent).',
    },
    {
      id: 'q34-hpi-physical-behavioral',
      category: 'HPI & Symptoms',
      promptText:
        'What physical and day-to-day changes show up alongside the mood drop—sleep, energy, focus, cravings, or body symptoms?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Extreme fatigue, sleeping ten hours, intense carb cravings, brain fog, and painful breast swelling/bloating.',
        open: 'I get massive brain fog in client meetings, sleep ten hours yet feel weighed down, crave salty chips and chocolate nonstop, and get painful breast tenderness and abdominal bloating that makes my jeans two inches tight.',
      },
      revealedClues: [
        {
          id: 'clue34-physical-behavioral',
          label: 'Luteal brain fog, lethargy/hypersomnia, carb cravings, breast tenderness, & bloating',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms DSM-5-TR Criterion C symptoms bringing total well above the >= 5-symptom threshold.',
    },
    {
      id: 'q34-hpi-follicular-baseline',
      category: 'HPI & Symptoms',
      promptText:
        'Contrast that with weeks one through three of your cycle, like today on day 7—is there any leftover depression, irritability, or impairment then?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'None at all. Weeks 1 to 3 I feel totally happy, patient, and sharp.',
        open: 'Zero! Between day 4 of my period and ovulation I am energetic, patient with my husband, killing it at work, hitting Pilates four times a week, and wondering how I could ever feel so awful the week before.',
      },
      revealedClues: [
        {
          id: 'clue34-follicular-euthymic',
          label: 'Complete symptom-free euthymia during follicular weeks (rules out MDD with PME)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: ['dx-c34-mdd-pme'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles warmly and gestures openly when describing feeling strong during weeks 1-3.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Follicular Symptom-Free Baseline (PMDD vs. MDD)',
      clinicalRationale:
        'Full remission during the follicular phase differentiates PMDD from underlying Major Depressive Disorder with premenstrual exacerbation (PME).',
    },
    {
      id: 'q34-hpi-leading-pms-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Most women get a little cranky and bloated before their period—isn\'t this mostly just normal PMS that you need to manage with heating pads?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'I came here because I am nearly ruining my marriage and crying in office bathrooms every month.',
        open: 'Please do not minimize this as "normal PMS." Heating pads do not stop me from feeling hopeless, sabotaging work meetings, and fearing I am going to blow up my marriage six days every month.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing severe functional impairment as "normal PMS" invalidates a DSM-5-TR disorder affecting 3-8% of menstruating individuals.',
    },

    // Mood & Mania (4)
    {
      id: 'q34-mood-digfast-bipolar',
      category: 'Mood & Mania',
      promptText:
        'Because your mood shifts feel dramatic every month, have you ever had periods of days where you felt unusually high, needed barely any sleep, talked rapidly, or spent impulsively?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No, my good weeks are just normal steady energy, never wired or sleeping three hours.',
        open: 'Never! When the premenstrual fog lifts, I do not shoot up into feeling wired or invincible—I just sleep my normal 7.5 hours, work calmly, and feel like myself. No racing speech, no spending sprees, no euphoria.',
      },
      revealedClues: [
        {
          id: 'clue34-no-hypomania',
          label: 'Denies decreased need for sleep, euphoria, or DIGFAST hypomania (rules out Bipolar II)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: ['dx-c34-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Exclude Rapid-Cycling Bipolar II',
      clinicalRationale:
        'Distinguishes rapid-cycling Bipolar II from cyclic luteal dysphoria returning to true euthymia.',
    },
    {
      id: 'q34-mood-luteal-hopelessness',
      category: 'Mood & Mania',
      promptText:
        'During those bad premenstrual days, how severe does the hopelessness get—does it interfere with work deadlines or your marriage?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I avoid big client pitches that week and pick fights with my husband, then apologize days later.',
        open: 'It genuinely hurts my life. I reschedule big client presentations out of week 4 because I feel incompetent, and my husband dreads that week because I get so snappy and tearful before apologizing three days later.',
      },
      revealedClues: [
        {
          id: 'clue34-luteal-depressed',
          label: 'Clinically significant luteal functional impairment at work and in marriage',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Voice lowers apologetically when describing rescheduling client pitches during week 4.',
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms DSM-5-TR Criterion D (clinically significant distress or interference with work/relationships), separating PMDD from mild PMS.',
    },
    {
      id: 'q34-mood-prior-mdd',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had a depressive episode lasting weeks or months outside of your menstrual cycle—like in college or after a stressful life event?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never had prolonged depression before 14 months ago.',
        open: 'No, never—I never had prolonged depression in my twenties. This only began 14 months ago after I came off birth control pills to take a break from hormones.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Stopping anovulatory OCPs frequently unmasks underlying neurosteroid sensitivity in PMDD.',
    },
    {
      id: 'q34-mood-bpd-stability',
      category: 'Mood & Mania',
      promptText:
        'During weeks one through three, how are your relationships, sense of self, and emotional reactions when something stressful happens?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Super steady—my husband and I rarely argue except during that 6-day window.',
        open: 'Very steady and secure. I have had the same close college friends for ten years and a loving 4-year marriage. Outside that premenstrual week, I handle constructive feedback and stress calmly.',
      },
      revealedClues: [
        {
          id: 'clue34-stable-follicular-rel',
          label: 'Stable identity & calm relationships weeks 1-3 (rules out Borderline Personality Disorder)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: ['dx-c34-bpd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Borderline Personality Disorder, where affective instability and abandonment fears are chronic and non-cyclical.',
    },

    // Safety & Risk (4)
    {
      id: 'q34-safety-si-luteal',
      category: 'Safety & Risk',
      promptText:
        'Both today and during those dark premenstrual days, have you ever had thoughts that you\'d be better off dead, thoughts of hurting yourself, or a suicide plan?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'No suicide plan or self-harm—just feeling really hopeless for a few days before my period.',
        open: 'Even on my worst premenstrual day, I have never had suicidal thoughts, never wanted to end my life, and never hurt myself. I just feel overwhelmingly sad and irritable until my period starts.',
      },
      revealedClues: [
        {
          id: 'clue34-no-si-protective',
          label: 'Denies SI, NSSI, intent, or plan even during peak luteal days; strong marriage & career anchors',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Luteal & Baseline Suicide Risk Screen',
      clinicalRationale:
        'Crucial to ask specifically about the symptomatic luteal window (not just today\'s euthymic day); establishes Low risk.',
    },
    {
      id: 'q34-safety-hi-impulsivity',
      category: 'Safety & Risk',
      promptText:
        'When the premenstrual anger peaks, has it ever turned physical toward anyone, or led to unsafe driving or impulsive behaviors?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No physical aggression or dangerous behavior—just verbal snapping and crying.',
        open: 'Never physical or reckless—at worst I say something curt or slam a cabinet door, then go cry in the bedroom because I feel terrible about snapping.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses violence risk and impulsivity during peak affective lability.',
    },
    {
      id: 'q34-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What helps you get through that week right now, and who supports you when things flare up?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'My husband has been really patient, and reminding myself it ends in six days helps.',
        open: 'My husband actually learned to check my cycle app so we pause big relationship talks until day 4! Plus my sister lives nearby and keeps me grounded.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies protective relational supports.',
    },
    {
      id: 'q34-safety-blaming-trap',
      category: 'Safety & Risk',
      promptText:
        'If you know it only lasts six days, why haven\'t you just practiced biting your tongue at home so your husband doesn\'t have to walk on eggshells?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'I try every month—if I could just switch it off by willpower, I would.',
        open: 'Believe me, I bite my tongue until my jaw aches. Framing a monthly neurochemical crash as a lack of self-control is demoralizing.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Moralizing neuroendocrine affective lability erodes rapport and ignores biology.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q34-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you experienced any past trauma, abuse, or distressing events that feel triggered around your cycle?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No trauma or abuse history.',
        open: 'No trauma history, safe childhood, and very respectful relationship with my husband.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out trauma/PTSD triggers.',
    },
    {
      id: 'q34-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'During the premenstrual week or anytime else, have you ever heard voices, seen things, or felt suspicious paranoia?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No hallucinations or paranoia ever—just heightened sensitivity to criticism.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychotic features.',
    },
    {
      id: 'q34-psych-panic-anxiety',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you get full panic attacks or chronic generalized worry outside the luteal week?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No panic attacks, and my anxiety disappears once my period arrives.',
        open: 'No panic attacks—only feeling tense and edgy during days -6 to +1 before menses.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out independent Panic Disorder or GAD.',
    },
    {
      id: 'q34-psych-lowyield-app',
      category: 'Psychosis & Trauma',
      promptText:
        'Which specific brand name of period-tracking app do you have downloaded on your phone?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just a standard free tracker—not sure the app brand matters.',
        open: 'Just a basic calendar app, though I wrote the real symptoms on paper for the DRSP.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential question wastes limited OSCE time without diagnostic value.',
    },

    // Medical & Substance (5)
    {
      id: 'q34-med-gyn-thyroid',
      category: 'Medical & Substance',
      promptText:
        'Are your menstrual cycles regular at 28 days, and have you had any thyroid labs, anemia checks, migraines with aura, or blood clot history?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Regular 28-day cycles; no blood clots or migraines with aura; haven\'t had thyroid labs in two years.',
        open: 'Clockwork 28-day cycles with normal 4-day flow, zero endometriosis pain, no migraines with aura, and no clotting history. I have not had a TSH or ferritin check in two years, though.',
      },
      revealedClues: [
        {
          id: 'clue34-med-clear-labs-needed',
          label: 'Regular 28-day cycles; no migraine w/ aura or VTE hx; needs baseline TSH/CBC/UPT',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for thyroid/anemia mimics and checks estrogen-OCP safety (migraine with aura/VTE contraindications).',
    },
    {
      id: 'q34-med-repro-plans',
      category: 'Medical & Substance',
      promptText:
        'Are you currently using any birth control, trying to conceive right now, or could there be any chance of pregnancy?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'We use condoms consistently, not trying to conceive for another year or two.',
        open: 'We use condoms carefully and I just finished my period four days ago—not pregnant and not planning to try for kids for about two years. I stopped my old pill 14 months ago just to see my natural cycle, and that is when all this started.',
      },
      revealedClues: [
        {
          id: 'clue34-post-ocp-unmasking',
          label: 'Symptoms emerged 14 mos ago immediately after stopping combined OCP; uses condoms',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Explains 14-month onset (ovulation resumed after stopping OCP) and informs safe pharmacotherapy choices.',
    },
    {
      id: 'q34-med-substances-caffeine',
      category: 'Medical & Substance',
      promptText:
        'How much caffeine, alcohol, nicotine, or supplements do you use—especially during that premenstrual week?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'Two coffees a day, maybe two glasses of wine on weekends; no nicotine or cannabis.',
        open: 'Two cups of coffee daily, 1-2 glasses of wine on weekends, no nicotine or drugs. Honestly, I noticed having wine during my premenstrual week makes me way more tearful the next morning.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out substance-induced mood symptoms and identifies alcohol/caffeine lifestyle targets.',
    },
    {
      id: 'q34-med-meds-allergies',
      category: 'Medical & Substance',
      promptText:
        'Do you take any prescription meds, herbal remedies like St. John\'s wort or vitex, and do you have any medication allergies?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'Just ibuprofen for mild cramps on day 1; no herbs or drug allergies.',
        open: 'Only occasional ibuprofen on cycle day 1, a daily multivitamin with calcium/B6, and zero drug allergies.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks for serotonergic herbals (St. John\'s wort) and allergies prior to SSRI discussion.',
    },
    {
      id: 'q34-med-diet-cravings',
      category: 'Medical & Substance',
      promptText:
        'Do the premenstrual food cravings ever turn into feeling out of control with binge eating or purging?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No binge eating or purging—just wanting extra chocolate and chips for a few days.',
        open: 'No binges or purging—just annoying salt and sweet cravings during days 23 to 28 that vanish once bleeding starts.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates normative PMDD cravings from Eating Disorders.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q34-fam-psych-repro-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has your mother or any sister experienced severe premenstrual mood symptoms, postpartum depression, or bipolar disorder?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'My mom had bad premenstrual mood swings too until menopause, and no bipolar disorder.',
        open: 'Yes—my mom and older sister both struggled horribly the week before their periods, and my sister\'s symptoms got way better once her OB started low-dose sertraline. No bipolar disorder or psychosis in the family.',
      },
      revealedClues: [
        {
          id: 'clue34-fam-pmdd-ssri',
          label: 'Strong family PMDD pattern (mother & sister); sister responded well to Sertraline',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-c34-pmdd'],
          rulesOutDiagnoses: ['dx-c34-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Heritable hormone-sensitivity pattern supports PMDD and predicts likely SSRI responsiveness.',
    },
    {
      id: 'q34-fam-treatment-goals',
      category: 'Psychosocial & Family',
      promptText:
        'What kind of treatment feels most doable for you—are you hoping for relief just during that premenstrual week, or open to daily options too?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q34-hpi-prospective-chart'],
        minRapport: 54,
        hint: 'Review her prospective chart and build rapport (54+) before discussing treatment preferences.',
      },
      responses: {
        guarded:
          'Honestly, I do not love taking a pill every day when three weeks of the month I feel completely fine.',
        open: 'I would really love something targeted just for that premenstrual stretch if possible, because three weeks of the month I feel great! Though if daily is way better, I am open to hearing how it works.',
      },
      revealedClues: [],
      mseUpdate: 'Nods eagerly when asked about targeted premenstrual vs daily treatment options.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies patient preference aligning smoothly with evidence-based luteal-phase SSRI dosing.',
    },
    {
      id: 'q34-fam-stress-habits',
      category: 'Psychosocial & Family',
      promptText:
        'Besides Pilates on your good weeks, what happens to your exercise and sleep routines during week 4?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I skip Pilates, stay up scrolling, and feel guilty about it.',
        open: 'I drop Pilates completely when bloating hits, work late trying to push through brain fog, and then crash into 10 hours of sluggish sleep. Building a gentler week-4 routine would probably help too.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies behavioral pacing targets for CBT and lifestyle counseling.',
    },
  ],
  closingPrompt: {
    contextLabel:
      'Luteal-phase SSRI neurobiology education and dosing options',
    patientPushback:
      '"Wait—if I am only depressed six days a month, why are you suggesting an antidepressant like Sertraline? Don\'t SSRIs take six weeks to kick in, and won\'t it numb me out during my three good weeks?"',
    options: [
      {
        id: 'close34-therapeutic',
        text: '"That is a completely fair question, especially when you feel like yourself for three weeks out of the month. For these hormone-linked premenstrual mood shifts, low-dose sertraline works within days by supporting calming brain pathways—so you can take it only during those two premenstrual weeks if you prefer—alongside baseline labs and therapy."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Wait—you can actually take it just for the two weeks before my period and it works that fast? Knowing my chart proves this is real brain-hormone chemistry—and that I have options—makes me feel so hopeful."',
        feedback:
          'Delivering clear, jargon-free education on rapid neurosteroid modulation and luteal-phase SSRI dosing directly addresses her hesitation and honors shared decision-making.',
      },
      {
        id: 'close34-jargon',
        text: '"In luteal-phase affective cycling, SSRIs allosterically upregulate 3-alpha-HSD conversion of progesterone into allopregnanolone at GABA-A receptors within 24 to 48 hours, which differs pharmacodynamically from serotonergic BDNF transcription in chronic depression."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Uh... I work in marketing, not neurology—I still do not really understand if I am supposed to take it all month or not."',
        feedback:
          'Dense neurochemical terminology overwhelms the patient instead of clarifying practical dosing choices.',
      },
      {
        id: 'close34-acquiescent',
        text: '"You are right that taking an antidepressant sounds strange for six days a month—let\'s skip medication altogether and just try vitamin B6 and chamomile tea for another six months."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, I guess I will just keep bracing myself before every period." (Leaves severe, impairing premenstrual mood symptoms undertreated.)',
        feedback:
          'Abandoning first-line evidence-based treatment because of an unaddressed patient misconception leaves severe PMDD untreated.',
      },
    ],
  },
};
