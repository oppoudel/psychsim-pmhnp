import { ClinicalCase } from '../../types/clinical';

export const case03MddVsAdhd: ClinicalCase = {
  id: 'case-03-mdd-vs-adhd',
  caseNumber: 3,
  title: '"I can\'t focus at work and everything feels pointless"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Mood vs. Neurodevelopmental Differential & Substance Comorbidity',
  chiefComplaint:
    '"I cannot concentrate on spreadsheets at work and everything feels pointless. My buddy says I probably have adult ADHD and should ask for Adderall."',
  patientProfile: {
    name: 'David Chen',
    age: 42,
    pronouns: 'he/him',
    occupation: 'Senior Financial Analyst',
    setting: 'Outpatient Behavioral Health Clinic — Diagnostic Consultation',
    vitals: {
      bp: '134/84 mmHg',
      hr: '82 bpm',
      rr: '16/min',
      temp: '98.3°F (36.8°C)',
      spo2: '99% RA',
      weight: '188 lbs',
      bmi: '26.2',
    },
    initialMSE: {
      appearance: 'Business-casual button-down, slightly wrinkled, tired eyes',
      behavior: 'Sits heavily, rubs temples, cooperative but guarded about drinking',
      speech: 'Slowed cadence, low volume, pauses before answering personal items',
      mood: '"Foggy, drained, and on edge"',
      affect: 'Constricted, dysphoric, mildly irritable when discussing work restructuring',
      thoughtProcess: 'Linear, mildly slowed, ruminative around job performance',
      thoughtContent: 'Preoccupied with feeling inadequate and letting family down; no delusions',
      perceptions: 'Denies hallucinations',
      cognition: 'Alert and oriented x4; reports impaired working memory and task persistence',
      insightJudgment: 'Partial; attributes cognitive slowing to ADHD and downplays evening alcohol use',
    },
  },
  screeningTools: [
    {
      id: 'scr-c03-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '18 / 27',
      severity: 'Moderately severe depression (range 15-19)',
      status: 'positive',
      keyFindings: [
        'Daily anhedonia, depressed mood, early morning awakening (4 a.m.), fatigue, and poor concentration',
        'Endorses feeling like a failure and "dead weight" to his family nearly every day',
        'Item 9 (thoughts of being better off dead) = 1 (several days): passive SI regarding life insurance',
      ],
      clinicalSignificance:
        'Confirms a moderately severe Major Depressive Episode driving his 4-month cognitive slowing and flags Item 9 suicidal ideation requiring formal safety stratification.',
    },
    {
      id: 'scr-c03-asrs',
      toolName: 'Adult ADHD Self-Report Scale (Part A)',
      abbreviation: 'ASRS v1.1',
      score: '4 / 6 shaded items',
      severity: 'Positive adult screen (cutoff >= 4), confounded by acute MDE onset',
      status: 'elevated',
      keyFindings: [
        'Endorses current adult difficulty wrapping up financial spreadsheets, sustaining attention, and organizing tasks',
        'Zero childhood symptoms prior to age 12: honor roll student, math team, and MBA with honors',
        'Executive dysfunction emerged subacutely 4 months ago alongside insomnia, anhedonia, and nightly alcohol',
      ],
      clinicalSignificance:
        'Illustrates how MDD and sleep deprivation produce false-positive adult ADHD scores; absence of childhood onset (<12 years) rules out ADHD and avoids inappropriate stimulant prescribing.',
    },
    {
      id: 'scr-c03-auditc',
      toolName: 'Alcohol Use Disorders Identification Test-Consumption',
      abbreviation: 'AUDIT-C',
      score: '8 / 12',
      severity: 'Positive hazardous drinking screen (men cutoff >= 4)',
      status: 'positive',
      keyFindings: [
        'Frequency: drinks almost daily (3-4 nights/week to nightly) over the past 3 months',
        'Quantity: 3-4 strong bourbons between 8 and 10 p.m. to self-medicate insomnia and racing thoughts',
        'Escalating tolerance and two failed attempts to cut back on weeknights without morning tremors',
      ],
      clinicalSignificance:
        'Identifies hazardous alcohol self-medication meeting mild-to-moderate Alcohol Use Disorder criteria, necessitating LFTs/GGT, withdrawal monitoring, and integrated relapse counseling alongside MDD treatment.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-mdd-anxious',
    keyRuleOutIds: ['dx-adult-adhd', 'dx-aud', 'dx-adjustment'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-labs-lft-tsh',
      'wu-phq-audit',
      'wu-ssri-cbt',
      'wu-alcohol-counsel',
      'wu-safety-plan',
    ],
    teachingSummary:
      'David meets DSM-5-TR criteria for Major Depressive Disorder, Moderate, with Anxious Distress (F32.1). Although he presents requesting an Adult ADHD evaluation for poor concentration, careful developmental history reveals zero childhood ADHD symptoms before age 12 (strong grades, organized until 4 months ago). His executive dysfunction, anhedonia, early morning awakening, guilt, and anxious tension emerged subacutely following a corporate restructuring—accompanied by escalating nightly bourbon (3–4 drinks/night) to self-medicate insomnia and passive suicidal ideation ("family would be better off with my life insurance") buffered by strong protective factors and no intent or plan. Prescribing a stimulant would miss MDD, worsen anxiety/insomnia, and risk misuse alongside heavy alcohol.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-mdd-anxious',
      name: 'Major Depressive Disorder, Moderate, with Anxious Distress',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-adult-adhd',
      name: 'Attention-Deficit/Hyperactivity Disorder, Adult Presentation',
      dsmCode: 'F90.2',
      category: 'Neurodevelopmental Disorders',
    },
    {
      id: 'dx-aud',
      name: 'Alcohol Use Disorder, Mild to Moderate',
      dsmCode: 'F10.20',
      category: 'Substance-Related Disorders',
    },
    {
      id: 'dx-adjustment',
      name: 'Adjustment Disorder with Mixed Anxiety and Depressed Mood',
      dsmCode: 'F43.23',
      category: 'Trauma- and Stressor-Related Disorders',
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
      id: 'crit-mdd-core',
      group: 'MDD with Anxious Distress (>= 2 wks)',
      label: '4-month depressed mood, pervasive anhedonia, and feeling "pointless"',
      linkedClueIds: ['clue-hpi-4mo', 'clue-anhedonia'],
    },
    {
      id: 'crit-mdd-neuroveg',
      group: 'MDD with Anxious Distress (>= 2 wks)',
      label: 'Early morning awakening (4 a.m.), fatigue, and worthless/burdensome thoughts',
      linkedClueIds: ['clue-sleep-ema', 'clue-guilt-burden'],
    },
    {
      id: 'crit-anxious-distress',
      group: 'MDD with Anxious Distress (>= 2 wks)',
      label: 'Anxious distress: keyed up, restless, fear of losing control/failing at work',
      linkedClueIds: ['clue-anxious-distress'],
    },
    {
      id: 'crit-adhd-childhood',
      group: 'Adult ADHD Rule-Out (Age < 12)',
      label: 'Zero childhood symptoms before age 12; high academic/career organization until 4 months ago',
      linkedClueIds: ['clue-no-childhood-adhd'],
    },
    {
      id: 'crit-etoh',
      group: 'Substance Comorbidity',
      label: 'Escalating nightly bourbon (3-4 drinks/night) with tolerance and unsuccessful cutback attempts',
      linkedClueIds: ['clue-etoh-escalation', 'clue-etoh-dependence-sx'],
    },
    {
      id: 'crit-safety-si',
      group: 'Structured Suicide Risk Assessment',
      label: 'Uncovered passive SI ("better off with life insurance"); no intent, plan, or firearms',
      linkedClueIds: ['clue-passive-si', 'clue-no-intent-means'],
    },
    {
      id: 'crit-safety-prot',
      group: 'Structured Suicide Risk Assessment',
      label: 'Identified strong protective factors (two young kids, supportive wife)',
      linkedClueIds: ['clue-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-labs-lft-tsh',
      label: 'Order CBC, CMP with LFTs/GGT, TSH with reflex Free T4, and Vitamin B12/Folate',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Screens for hepatic impact from nightly alcohol, rules out hypothyroidism/anemia, and establishes baseline labs prior to antidepressant therapy.',
    },
    {
      id: 'wu-phq-audit',
      label: 'Administer PHQ-9, GAD-7, and AUDIT-C/ASRS baseline scales',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Quantifies depression severity, anxious distress, and risky alcohol use for longitudinal tracking.',
    },
    {
      id: 'wu-ssri-cbt',
      label: 'Initiate first-line SSRI (e.g., Sertraline or Escitalopram) plus evidence-based CBT',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'First-line treatment for MDD with Anxious Distress; SSRIs safely target both mood and anxious rumination without abuse potential.',
    },
    {
      id: 'wu-alcohol-counsel',
      label: 'Provide brief motivational intervention for alcohol cessation and sleep hygiene',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Evening bourbon fragments REM sleep, worsens morning depression, and interacts negatively with psychiatric recovery.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete Stanley-Brown Safety Plan, engage spouse (with consent), and schedule 1-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Essential for Moderate risk (passive SI + burdensomeness + alcohol); close outpatient follow-up is safe without active intent/plan.',
    },
    {
      id: 'wu-prescribe-adderall',
      label: 'Prescribe Adderall XR 20 mg daily for Adult ADHD concentration complaints',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: patient fails DSM-5-TR Criterion B for ADHD (no onset <12); stimulants worsen anxious distress, insomnia, and interact dangerously with heavy alcohol.',
    },
    {
      id: 'wu-inpatient-admit',
      label: 'Initiate immediate involuntary psychiatric hospitalization',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Not indicated: patient has passive ideation only, zero intent/plan/firearms, strong protective anchors, and agrees to outpatient safety planning.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in, David. What has been weighing on you most over the past few months?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'My focus at work is shot. I stare at models I used to build in an hour and feel completely stuck.',
        open: 'Ever since my company restructured four months ago and doubled my workload, my brain feels like dial-up internet. I cannot focus, I am exhausted by noon, and honestly everything feels kind of pointless lately. A coworker with ADHD lent me an article and I wondered if that is what is wrong with me.',
      },
      revealedClues: [
        {
          id: 'clue-hpi-4mo',
          label: '4-month onset of cognitive slowing, exhaustion, and hopelessness post-restructuring',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-anxious', 'dx-adjustment'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Sighs deeply and rubs temples while describing his brain feeling like "dial-up internet."',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Onset Timeline',
      clinicalRationale:
        'Establishes the 4-month onset after corporate restructuring and captures his self-attribution to ADHD.',
    },
    {
      id: 'q-hpi-adhd-childhood',
      category: 'HPI & Symptoms',
      promptText:
        'Since you mentioned wondering about adult ADHD, take me back to elementary and middle school—did teachers say you couldn\'t sit still, lost assignments, or struggled to focus before age 12?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore his current concentration complaints first.',
      },
      responses: {
        guarded:
          'No, school was easy for me. I was always on the honor roll.',
        open: 'Not at all—I was actually hyper-organized as a kid. Straight A\'s, math team, never lost homework, finished an MBA with honors, and got promoted twice in finance. That is why this brain fog scares me so much; it only started four months ago.',
      },
      revealedClues: [
        {
          id: 'clue-no-childhood-adhd',
          label: 'Zero childhood ADHD symptoms <12; high executive functioning until 4 months ago',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-anxious'],
          rulesOutDiagnoses: ['dx-adult-adhd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Childhood ADHD Onset (<12 yrs) Rule-Out',
      clinicalRationale:
        'DSM-5-TR ADHD requires several symptoms present prior to age 12. Acute adult-onset executive dysfunction points toward depression, anxiety, substance use, or medical causes.',
    },
    {
      id: 'q-hpi-anhedonia',
      category: 'HPI & Symptoms',
      promptText:
        'Outside of work, what happens on weekends when you try to do things you used to enjoy, like hobbies or time with your kids?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I mostly sit on the couch watching TV without really paying attention. Nothing sounds fun.',
        open: 'I used to love woodworking in the garage and coaching my son\'s soccer team. Now I go through the motions on autopilot—none of it gives me any spark anymore. I feel numb.',
      },
      revealedClues: [
        {
          id: 'clue-anhedonia',
          label: 'Pervasive anhedonia across hobbies and family activities (distinguishes MDD from Adjustment/ADHD)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-anxious'],
          rulesOutDiagnoses: ['dx-adult-adhd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'True anhedonia outside work differentiates Major Depressive Disorder from situational work burnout or ADHD.',
    },
    {
      id: 'q-hpi-sleep-appetite',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through your sleep and appetite right now—how are mornings feeling for you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I wake up around 4 a.m. every day with my chest tight and cannot get back to sleep.',
        open: 'I pass out late at night, then snap awake at 4 a.m. staring at the ceiling worrying about spreadsheets. My stomach is in knots every morning so I skip breakfast and barely pick at lunch.',
      },
      revealedClues: [
        {
          id: 'clue-sleep-ema',
          label: 'Early morning awakening (4 a.m.) and appetite suppression',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-anxious'],
          rulesOutDiagnoses: ['dx-adult-adhd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Terminal insomnia (early morning awakening) and appetite loss are classic melancholic/neurovegetative MDD features.',
    },
    {
      id: 'q-hpi-guilt',
      category: 'HPI & Symptoms',
      promptText:
        'How are you talking to yourself internally when you struggle to finish a task at work or at home?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I feel like I am failing and letting everyone down.',
        open: 'Honestly, it is brutal. I keep thinking I am washed up, a bad husband, and dead weight to my family. Even when my wife tells me I am doing fine, I feel like a complete burden.',
      },
      revealedClues: [
        {
          id: 'clue-guilt-burden',
          label: 'Excessive guilt, worthlessness, and perceived burdensomeness ("dead weight")',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-anxious'],
          rulesOutDiagnoses: ['dx-adjustment'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Voice drops and eyes avert to the floor when calling himself "dead weight."',
      rubricWeight: 'high',
      clinicalRationale:
        'Pervasive worthlessness and guilt establish MDD severity over Adjustment Disorder and signal elevated suicide risk.',
    },
    {
      id: 'q-hpi-leading-adhd',
      category: 'HPI & Symptoms',
      promptText:
        'It sounds like classic adult ADHD—have you tried taking a friend\'s Adderall to see if it sharpens your spreadsheets?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'No, I haven\'t taken someone else\'s prescription. I came here to do this properly.',
        open: 'No, I would never take someone else\'s pills. Honestly, jumping straight to Adderall without looking at why I feel so empty feels off.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Leading the patient toward an unverified ADHD diagnosis and asking about illicit stimulant trials undermines clinical judgment and rapport.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-anxious-distress',
      category: 'Mood & Mania',
      promptText:
        'Along with feeling down, do you notice feeling keyed up, tense, or terrified that something awful is about to happen at work or home?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Yes, my chest stays tight all day like I am waiting for the other shoe to drop.',
        open: 'Constantly. I feel restless and keyed up in my shoulders, my mind spins on worst-case scenarios—getting fired, losing the house—and I feel like I am barely holding it together.',
      },
      revealedClues: [
        {
          id: 'clue-anxious-distress',
          label: 'Prominent Anxious Distress specifier (keyed up, tense, fear of awful outcome/losing control)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-mdd-anxious'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies DSM-5-TR "with Anxious Distress" specifier, which predicts slower antidepressant response and higher suicide risk.',
    },
    {
      id: 'q-mood-hypomania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had a period of several days where you felt unusually euphoric, talked super fast, or slept two hours a night with boundless energy?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never. I have always been steady and predictable until four months ago—never high-flying or impulsive.',
      },
      revealedClues: [
        {
          id: 'clue-no-mania',
          label: 'Denies lifetime mania or hypomania',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-mdd-anxious'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Mandatory bipolar screen before considering SSRI therapy for unipolar depression.',
    },
    {
      id: 'q-mood-diurnal',
      category: 'Mood & Mania',
      promptText:
        'Is there a time of day when the heaviness feels worst—mornings or evenings?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Mornings are definitely the hardest.',
        open: 'Mornings feel like staring up a cliff. By late afternoon it lifts just a fraction, though I still dread the next day.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Diurnal mood variation (worse in the morning) is characteristic of endogenous/moderate MDD.',
    },
    {
      id: 'q-mood-leading-dismiss',
      category: 'Mood & Mania',
      promptText:
        'Everyone gets stressed during a corporate restructuring—don\'t you think you are just having a normal reaction to a tough boss?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'If it were just my boss, I wouldn\'t feel completely numb with my kids.',
        open: 'I have handled tough bosses for fifteen years. Feeling completely empty and wishing I didn\'t wake up is not just normal office stress.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing depressive illness as normal work stress invalidates suffering and risks missing suicidal ideation.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When you feel that heavy sense of being a burden and everything feels pointless, have you had thoughts that you\'d be better off dead or thoughts of ending your life?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Build initial alliance with his HPI before conducting suicide screening.',
      },
      responses: {
        guarded:
          'Sometimes I think about just disappearing, not really acting on it.',
        open: 'To be completely honest... a few nights after everyone goes to bed, I have caught myself thinking my wife and kids might actually be better off collecting my life insurance than living with this shell of me.',
      },
      revealedClues: [
        {
          id: 'clue-passive-si',
          label: 'Passive suicidal ideation with perceived burdensomeness ("better off with life insurance")',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-mdd-anxious'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Pauses for several seconds, jaw tightens, eyes glisten as he admits thoughts about life insurance.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Structured Suicidal Ideation Screen',
      clinicalRationale:
        'CRITICAL safety assessment: uncovers passive SI paired with high-risk cognitive distortion (perceived burdensomeness).',
    },
    {
      id: 'q-safety-intent-plan',
      category: 'Safety & Risk',
      promptText:
        'Thank you for trusting me with something that heavy. Have you thought about how you might end your life, made any preparations, or felt an urge to act on those thoughts?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for suicidal ideation first.',
      },
      responses: {
        guarded: 'No plan, no urge to actually do it. Those thoughts scare me when they show up.',
        open: 'No, never a plan and I have zero intention of doing anything. When that thought pops up, it actually shocks me—I do not want to die, I just want the exhaustion and pressure to stop.',
      },
      revealedClues: [
        {
          id: 'clue-no-intent-plan',
          label: 'Denies active intent, specific plan, or preparatory steps',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Differentiates passive ideation from active suicidal intent or planning to guide outpatient vs. inpatient disposition.',
    },
    {
      id: 'q-safety-means-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever attempted suicide or self-harmed in the past, and do you keep any firearms or large medication supplies in your home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Assess lethal means after screening for SI.',
      },
      responses: {
        guarded: 'No past attempts, and no guns in the house.',
        open: 'Never any past attempts or self-harm. No firearms in our home—my wife and I agreed years ago never to keep guns around the kids.',
      },
      revealedClues: [
        {
          id: 'clue-no-intent-means',
          label: 'No lifetime suicide attempts; zero firearms or lethal means in home',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Assesses prior attempts and firearm access—essential for risk stratification, especially alongside evening alcohol use.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you from ever acting on those thoughts—what anchors you right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Explore protective factors after assessing ideation.',
      },
      responses: {
        guarded: 'My two kids and my wife. I could never do that to them.',
        open: 'My eight-year-old daughter and six-year-old son. Knowing what losing a parent would do to them stops me cold every time, and my wife Hannah is my best friend.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: two young children (ages 6 & 8) and close spouse',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents concrete protective anchors for Stanley-Brown safety planning.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'With the frustration at work, have you had any thoughts of harming your manager or anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, not at all. I blame myself way more than anyone at work.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard homicidal/violence risk screening.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'During these rough nights, have you ever heard voices, seen shadows or things that weren\'t there, or felt unusually suspicious of people?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'No, never. Just my own harsh thoughts replaying in my head.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out MDD with psychotic features.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you gone through any past trauma or life-threatening events that still show up as nightmares or flashbacks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'Fortunately no—stable childhood, no military or major trauma, and no nightmares or flashbacks.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for trauma-related intrusive symptoms mimicking poor concentration.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you believe the corporate restructuring was secretly orchestrated to target you personally?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'No, they laid off a whole division. That\'s not paranoia.',
        open: 'No—it was a standard private equity merger affecting four hundred people. Asking if I think it is a conspiracy feels dismissive.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing, ungrounded paranoia question damages therapeutic trust.',
    },

    // Medical & Substance (6) — Uncovers Alcohol Self-Medication
    {
      id: 'q-med-alcohol-screen',
      category: 'Medical & Substance',
      promptText:
        'Many people reach for something at night to quiet a racing mind and fall asleep—how has your alcohol use been over these past four months?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 52,
        hint: 'Build moderate rapport (52+) before probing evening alcohol self-medication.',
      },
      responses: {
        guarded:
          'I have a couple drinks most nights after the kids go to bed to unwind.',
        open: 'Honestly, it crept up on me. I used to only drink on weekends, but for the past three months I pour three or four strong bourbons almost every night between 8 and 10 p.m. just to shut my brain off enough to sleep.',
      },
      revealedClues: [
        {
          id: 'clue-etoh-escalation',
          label: 'Escalated to 3-4 strong bourbons nightly over 3 months to self-medicate insomnia/anxiety',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-aud', 'dx-mdd-anxious'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Shifts uncomfortably in chair and lowers voice when admitting nightly bourbon use.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Screen for Alcohol Self-Medication',
      clinicalRationale:
        'Non-judgmental normalizing inquiry uncovers heavy nightly alcohol use worsening depression, sleep architecture, and suicide risk.',
    },
    {
      id: 'q-med-alcohol-aud-criteria',
      category: 'Medical & Substance',
      promptText:
        'Have you needed more bourbon lately to get the same sleep effect, tried to cut back and struggled, or noticed shakiness or hangovers in the morning?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-med-alcohol-screen'],
        minRapport: 56,
        hint: 'Uncover nightly drinking and maintain engaged rapport (56+) before assessing AUD criteria.',
      },
      responses: {
        guarded:
          'I definitely need more than I used to, and mornings feel sluggish.',
        open: 'Yeah—two drinks stopped working so now it is three or four. I promised Hannah twice I would skip weeknights, lasted two days, and went right back. No morning shakes or seizures, just brutal brain fog.',
      },
      revealedClues: [
        {
          id: 'clue-etoh-dependence-sx',
          label: 'Alcohol tolerance and failed cutback attempts (meets mild-moderate AUD criteria, secondary to MDD)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-aud'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Evaluates DSM-5-TR AUD severity and withdrawal risk, while clarifying that mood symptoms preceded heavy drinking.',
    },
    {
      id: 'q-med-other-substances',
      category: 'Medical & Substance',
      promptText:
        'What about caffeine, cannabis, sleep aids, or any other drugs?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Two cups of coffee in the morning. No cannabis or other drugs.',
        open: 'Two coffees by 9 a.m., zero cannabis, no opioids, no stimulants, and no OTC sleeping pills.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes comprehensive substance screen and rules out sedative/cannabis/stimulant misuse.',
    },
    {
      id: 'q-med-medical-mimics',
      category: 'Medical & Substance',
      promptText:
        'Any recent physical changes like cold intolerance, constipation, dry skin, snoring with gasping at night, or recent primary care labs?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No cold intolerance or snoring. My annual physical last fall was completely normal.',
        open: 'My physical eight months ago had normal thyroid, blood counts, and cholesterol—though that was before I started drinking nightly. Hannah says I do not snore or gasp.',
      },
      revealedClues: [
        {
          id: 'clue-prior-labs-normal',
          label: 'Normal TSH/CBC 8 months ago; no sleep apnea witnessed (needs repeat LFTs/CMP/TSH)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Checks medical mimics (hypothyroidism, OSA) and identifies need to recheck LFTs/GGT given 3 months of heavy alcohol.',
    },
    {
      id: 'q-med-meds-allergies',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily medications or supplements right now, and have you ever tried an antidepressant before?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just lisinopril 10 mg for mild blood pressure. Never took psychiatric meds.',
        open: 'Only lisinopril 10 mg daily for borderline blood pressure—no supplements, no prior antidepressants, and no drug allergies.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks medication interactions (e.g., avoiding SNRIs/bupropion initially if blood pressure/alcohol withdrawal risk exist).',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Did you get all your childhood vaccines on schedule?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Yes, I assume so.',
        open: 'Yes—I am not sure how that connects to my focus or sleep right now.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant historical detail consumes OSCE time without informing differential or safety.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family experienced depression, anxiety, ADHD, or struggled with alcohol?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My dad drank heavily when I was young, and my sister takes Prozac for depression.',
        open: 'My sister has Major Depression and did really well on Prozac. My dad drank heavily to cope with job stress too—no ADHD or bipolar in the family that anyone knows of.',
      },
      revealedClues: [
        {
          id: 'clue-fam-mdd-aud',
          label: 'Family history positive for MDD (sister responsive to SSRI) and paternal alcohol misuse',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-mdd-anxious', 'dx-aud'],
          rulesOutDiagnoses: ['dx-adult-adhd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Familial loading for SSRI-responsive MDD and alcohol coping reinforces genetic vulnerability.',
    },
    {
      id: 'q-fam-marriage-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'What has Hannah noticed at home, and how open are you to looping her in as support while we get you feeling like yourself again?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded: 'She knows I have been off and pouring drinks at night. She wants me to get help.',
        open: 'Hannah actually pushed me to book this visit—she said she misses the guy who laughed with the kids. I am embarrassed about the drinking, but I\'d be willing to let her join part of a follow-up.',
      },
      revealedClues: [
        {
          id: 'clue-spouse-support',
          label: 'Supportive spouse Hannah aware of decline and willing to engage in recovery/safety plan',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Engages spouse for collateral, safety planning, and accountability around alcohol reduction.',
    },
    {
      id: 'q-fam-timeline-etoh-vs-mood',
      category: 'Psychosocial & Family',
      promptText:
        'To get the timeline clear: did the depressed mood and work brain fog start before the nightly bourbon picked up, or the other way around?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-med-alcohol-screen'],
        hint: 'Explore his evening alcohol use first.',
      },
      responses: {
        guarded: 'The low mood and 4 a.m. wakeups came first; the drinking started a month later.',
        open: 'The hopelessness and early waking came first for a good month after the restructuring. I started pouring extra bourbon around month two trying to force myself to sleep—though now I see it is probably making mornings worse.',
      },
      revealedClues: [
        {
          id: 'clue-mdd-preceded-etoh',
          label: 'MDD preceded heavy alcohol escalation by ~1 month (rules out pure alcohol-induced depression)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-mdd-anxious'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Timeline: Primary MDD vs. Alcohol Use',
      clinicalRationale:
        'Establishing temporal precedence (MDD preceded heavy drinking) distinguishes primary MDD from Substance-Induced Depressive Disorder.',
    },
    {
      id: 'q-fam-collab-plan',
      category: 'Psychosocial & Family',
      promptText:
        'Since your focus was razor-sharp until four months ago and your sleep, mood, and drinking shifted together, how would you feel about treating the underlying depression and sleep—rather than starting a stimulant that could worsen anxiety?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-adhd-childhood', 'q-med-alcohol-screen'],
        minRapport: 58,
        hint: 'Uncover childhood ADHD rule-out and alcohol use with trusting rapport (58+) before collaborative framing.',
      },
      responses: {
        guarded: 'Honestly, that makes a lot more sense than Adderall now that we talked through everything.',
        open: 'Hearing it laid out like that—that I didn\'t suddenly catch ADHD at 42 and that the bourbon is wrecking my sleep—actually takes a weight off. I just want my clarity and life back safely.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Collaborative psychoeducation aligns the patient around SSRI + CBT + alcohol reduction rather than inappropriate stimulant prescribing.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Shared decision-making on concentration complaints and alcohol use',
    patientPushback:
      '"Honestly, I just need to keep up with my spreadsheets before the next layoff review. Why not try a low dose of Adderall so I can actually focus at work while we sort out the sleep stuff?"',
    options: [
      {
        id: 'close-c03-therapeutic',
        text: '"I hear how much pressure you feel at work right now. Since your focus was sharp until four months ago, a stimulant could worsen your sleep and tension, so let us target your mood, sleep, and evening drinking safely first."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Hearing that a stimulant could actually wreck my sleep more makes sense. I want my focus back, and if fixing my sleep and mood gets me there safely, I am ready to try it."',
        feedback:
          'Validates work stress, explains clearly why subacute executive dysfunction with intact childhood history contraindicates stimulants (ruling out Adult ADHD in favor of MDD with Anxious Distress), and aligns care on SSRI, CBT, alcohol reduction, and safety planning.',
      },
      {
        id: 'close-c03-jargon',
        text: '"Absent childhood onset prior to age twelve, you do not meet Criterion B for neurodevelopmental executive dysfunction, and sympathomimetic dopamine agonists will exacerbate anxious distress and create pharmacokinetic risks alongside heavy nightly ethanol."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"That sounds like a textbook lecture—I do not care about Criterion B, I just need to know how I am going to get through Monday morning."',
        feedback:
          'Clinical diagnostic criteria and pharmacological jargon alienate the patient and fail to build collaborative buy-in.',
      },
      {
        id: 'close-c03-acquiescent',
        text: '"Since protecting your job during restructuring is your top priority right now, we can try a small morning dose of Adderall to get your spreadsheets done as long as you promise to cut back on the bourbon."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, thanks—I just really need to stay sharp at work right now." (Exposes patient with low mood, sleep disruption, and heavy evening drinking to stimulant worsening.)',
        feedback:
          'Prescribing Adderall for secondary concentration deficits in MDD with anxious distress and heavy alcohol use violates safety standards and worsens insomnia and anxiety.',
      },
    ],
  },
};
