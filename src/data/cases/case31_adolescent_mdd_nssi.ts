import { ClinicalCase } from '../../types/clinical';

export const case31AdolescentMddNssi: ClinicalCase = {
  id: 'case-31-adolescent-mdd-nssi',
  caseNumber: 31,
  title:
    '"I hate school, I\'m irritable all the time, and I just want everyone to leave me alone"',
  difficulty: 'Foundational',
  estimatedMinutes: 16,
  timeBudgetMinutes: 24,
  clinicalDomainTag: 'Adolescent Mood Disorders, NSSI & Minor Confidentiality',
  chiefComplaint:
    '"My mom dragged me here because my grades tanked and I snap at everyone. I just feel irritated, exhausted, and want people to stop nagging me."',
  patientProfile: {
    name: 'Maya Lin',
    age: 16,
    pronouns: 'she/her',
    occupation: '11th-Grade High School Junior',
    setting:
      'Outpatient Child & Adolescent Behavioral Health Clinic — Initial Evaluation (Mother in waiting room; adolescent interviewed individually)',
    vitals: {
      bp: '108/68 mmHg',
      hr: '78 bpm',
      rr: '16/min',
      temp: '98.3°F (36.8°C)',
      spo2: '99% RA',
      weight: '118 lbs (down 4 lbs in 2 mos)',
      bmi: '20.2',
    },
    initialMSE: {
      appearance:
        '16yo female wearing an oversized dark hoodie with sleeves pulled past wrists despite warm clinic room; neat hygiene',
      behavior:
        'Arms crossed tightly, avoids sustained eye contact initially, taps sneaker impatiently',
      speech: 'Normal rate, terse early answers, slightly louder/clipped when discussing parents',
      mood: '"Annoyed and tired"',
      affect: 'Irritable, constricted, transiently tearful when school and self-criticism arise',
      thoughtProcess: 'Linear, coherent, goal-directed',
      thoughtContent:
        'Worthlessness and guilt over declining grades; discloses NSSI; denies active suicidal intent or plan',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; reports difficulty focusing in AP classes',
      insightJudgment:
        'Fair; recognizes mood and cutting are getting out of hand, hesitant about parental involvement',
    },
  },
  screeningTools: [
    {
      id: 'scr-c31-phqa',
      toolName: 'Patient Health Questionnaire-9 Modified for Adolescents',
      abbreviation: 'PHQ-A',
      availability: 'intake',
      score: '16 / 27',
      severity: 'Moderately severe adolescent depression',
      status: 'positive',
      keyFindings: [
        'Endorses daily irritable/down mood, anhedonia, initial insomnia, fatigue, and worthlessness for 8 weeks',
        'Item 9 (thoughts of dying or hurting self) = 1 (several days: passive wish to disappear; NSSI endorsed)',
        'Significant academic and social impairment (grades dropped from As/Bs to Ds/Fs; quit soccer)',
      ],
      clinicalSignificance:
        'Quantifies moderate-to-severe adolescent Major Depressive Episode; positive Item 9 requires structured suicide risk stratification (C-SSRS) to distinguish NSSI from active suicidal intent.',
    },
    {
      id: 'scr-c31-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      availability: 'orderable',
      turnCost: 1,
      score: '1 / 6 (Moderate Risk - NSSI Present)',
      severity: 'Passive wish to disappear plus non-suicidal self-injury without suicidal intent',
      status: 'elevated',
      keyFindings: [
        'Item 1 positive: occasional wish to fall asleep and disappear for a few days when overwhelmed',
        'Items 2-5 negative: denies active suicidal ideation, intent to die, lethal method, or suicide plan',
        'Item 6 / NSSI item positive: superficial left forearm scratching/cutting x4 weeks for emotional relief, without lethal intent',
      ],
      clinicalSignificance:
        'Differentiates non-suicidal self-injury (affect regulation) from acute suicidal attempt risk, guiding outpatient safety planning, means restriction, and close weekly monitoring.',
    },
    {
      id: 'scr-c31-scared',
      toolName: 'Screen for Child Anxiety Related Disorders (Child Version)',
      abbreviation: 'SCARED',
      availability: 'intake',
      score: '21 / 82',
      severity: 'Below clinical threshold for primary anxiety disorder',
      status: 'borderline',
      keyFindings: [
        'Total score below clinical cutoff of 25',
        'Mild endorsement on school avoidance and generalized self-consciousness items secondary to falling behind in class',
        'Subthreshold on panic, separation, and social phobia subscales',
      ],
      clinicalSignificance:
        'Indicates mild secondary school stress rather than a primary anxiety disorder driving the 8-week functional decline.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-c31-mdd-adol',
    keyRuleOutIds: ['dx-c31-dmdd', 'dx-c31-bipolar2', 'dx-c31-gad'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu31-psychotherapy-cbt',
      'wu31-fluoxetine-blackbox',
      'wu31-safety-plan-means',
      'wu31-parent-collab-limits',
      'wu31-baseline-labs',
    ],
    teachingSummary:
      'Maya meets DSM-5-TR criteria for Major Depressive Disorder, Adolescent, Single Episode, Moderate (F32.1). In youth, pervasive irritable mood substitutes for adult sadness alongside anhedonia, declining grades, insomnia, fatigue, and worthlessness for 8 weeks. Episodic 8-week onset after previously strong functioning rules out DMDD (which requires chronic severe outbursts before age 10), negative DIGFAST history rules out Bipolar II, and SCARED < 25 rules out primary GAD. Superficial forearm NSSI is used for affect regulation without suicidal intent or plan (Moderate Risk). Management pairs CBT/IPT-A with Fluoxetine (first-line FDA-approved SSRI in adolescents) plus explicit FDA Black-Box Warning counseling, collaborative parent involvement for sharps/medication safety, and weekly follow-up.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-c31-mdd-adol',
      name: 'Major Depressive Disorder, Single Episode, Moderate (Adolescent)',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-c31-dmdd',
      name: 'Disruptive Mood Dysregulation Disorder',
      dsmCode: 'F34.81',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-c31-bipolar2',
      name: 'Bipolar II Disorder, Current Episode Depressed',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-c31-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-c31-bpd-traits',
      name: 'Borderline Personality Disorder / Emerging Personality Pathology',
      dsmCode: 'F60.3',
      category: 'Personality Disorders',
    },
    {
      id: 'dx-c31-hypothyroid',
      name: 'Depressive Disorder Due to Hypothyroidism',
      dsmCode: 'F06.32',
      category: 'Medical Mimics',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit31-irritability',
      group: 'Adolescent MDE Core Symptoms (>= 2 wks)',
      label: 'Persistent irritable mood (pediatric MDD mood equivalent) x8 weeks',
      linkedClueIds: ['clue31-irritable-onset'],
    },
    {
      id: 'crit31-anhedonia',
      group: 'Adolescent MDE Core Symptoms (>= 2 wks)',
      label: 'Marked anhedonia & functional decline (quit varsity soccer/art; grades fell to Ds/Fs)',
      linkedClueIds: ['clue31-anhedonia-grades'],
    },
    {
      id: 'crit31-neuroveg',
      group: 'Adolescent MDE Core Symptoms (>= 2 wks)',
      label: 'Initial insomnia, daytime exhaustion, reduced appetite (4-lb loss), & worthlessness',
      linkedClueIds: ['clue31-sleep-appetite', 'clue31-worthlessness'],
    },
    {
      id: 'crit31-nssi',
      group: 'NSSI & Suicide Risk Stratification',
      label: 'Secretive superficial forearm NSSI for tension relief; passive wish to disappear without intent/plan',
      linkedClueIds: ['clue31-nssi-forearm', 'clue31-no-si-intent'],
    },
    {
      id: 'crit31-dmdd-ruleout',
      group: 'Differential Rule-Outs',
      label: 'Previously cheerful & high-achieving until 8 wks ago (rules out childhood-onset DMDD)',
      linkedClueIds: ['clue31-no-childhood-dmdd'],
    },
    {
      id: 'crit31-bipolar-ruleout',
      group: 'Differential Rule-Outs',
      label: 'No prior decreased need for sleep, grandiosity, or hypomania (rules out Bipolar II)',
      linkedClueIds: ['clue31-no-hypomania'],
    },
    {
      id: 'crit31-confidentiality',
      group: 'Minor Confidentiality & Safety Plan',
      label: 'Clarified confidentiality limits, assessed home sharps/meds, & identified protective anchors',
      linkedClueIds: ['clue31-confidentiality-bond', 'clue31-means-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu31-psychotherapy-cbt',
      label: 'Initiate evidence-based adolescent psychotherapy (CBT or IPT-A) targeting emotion regulation and NSSI alternatives',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Combined CBT/IPT-A plus SSRI yields the highest remission rates in moderate-to-severe adolescent MDD and builds distress-tolerance skills to replace cutting.',
    },
    {
      id: 'wu31-fluoxetine-blackbox',
      label: 'Offer Fluoxetine 10 mg daily (first-line FDA-approved youth SSRI) with explicit FDA Black-Box Warning counseling & 1-week follow-up',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Fluoxetine has the strongest pediatric efficacy/safety database; mandatory black-box counseling reviews rare early emergence of suicidal ideation and schedules close monitoring.',
    },
    {
      id: 'wu31-safety-plan-means',
      label: 'Develop a written youth Safety Plan (distress coping skills, crisis lines) and secure razor blades, scissors, and household medications',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Addresses NSSI and passive ideation proactively while keeping treatment safely in the outpatient setting.',
    },
    {
      id: 'wu31-parent-collab-limits',
      label: 'Collaborate transparently with Maya to share essential safety needs with her mother while preserving therapy privacy',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Respects adolescent autonomy while fulfilling legal/ethical duty to involve parents in lethal means restriction and medication supervision.',
    },
    {
      id: 'wu31-baseline-labs',
      label: 'Order baseline TSH, CBC with differential, and CMP (iron/anemia & thyroid screen)',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Excludes hypothyroidism or iron-deficiency anemia contributing to adolescent fatigue and mood irritability.',
    },
    {
      id: 'wu31-paroxetine-solo',
      label: 'Start Paroxetine 20 mg daily without involving her mother or discussing suicide warnings',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Paroxetine has poor pediatric efficacy, high discontinuation/activation risk, and omitting FDA black-box counseling and parental safety planning violates standard of care.',
    },
    {
      id: 'wu31-inpatient-immediate',
      label: 'Order immediate involuntary inpatient psychiatric hospitalization solely for superficial NSSI',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Superficial NSSI without active suicidal intent, plan, or medical instability is best managed in outpatient care with structured safety planning and family support.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q31-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Maya, thanks for talking with me today. Now that it is just the two of us, how have things actually been feeling for you lately?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Honestly, I am just over everyone breathing down my neck about grades and calling me moody.',
        open: 'Honestly, everything just ticks me off lately. For the past two months I wake up already annoyed, snap at my mom over nothing, and feel totally drained by third period. I do not even recognize myself anymore.',
      },
      revealedClues: [
        {
          id: 'clue31-irritable-onset',
          label: '8-week onset of pervasive irritability and exhaustion (adolescent MDD equivalent)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: ['dx-c31-dmdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Uncrosses arms slightly and makes brief eye contact once speaking privately.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Private Adolescent HPI & Irritability Equivalent',
      clinicalRationale:
        'Interviewing the teen individually with a non-judgmental opening establishes alliance and reveals that persistent irritability began 8 weeks ago as an adolescent MDD mood equivalent.',
    },
    {
      id: 'q31-hpi-confidentiality',
      category: 'HPI & Symptoms',
      promptText:
        'Before we go further, I want to explain privacy here: what you share stays between us unless I am worried you might seriously hurt yourself, hurt someone else, or someone is hurting you. Does that feel fair?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 10,
      responses: {
        guarded:
          'Wait, so you are not going to repeat every word I say to my mom right after this?',
        open: 'Okay... yeah, that actually helps. I was terrified you were going to go straight to the waiting room and tell my mom I am crazy or ruined everything.',
      },
      revealedClues: [
        {
          id: 'clue31-confidentiality-bond',
          label: 'Understands minor confidentiality and mandatory safety exceptions; visibly relieved',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Shoulders visibly drop as confidentiality boundaries are clarified.',
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Minor Confidentiality & Limits Counseling',
      clinicalRationale:
        'Explicitly defining minor confidentiality and its safety exceptions is essential clinical practice in adolescent psychiatry and unlocks honest disclosure of NSSI.',
    },
    {
      id: 'q31-hpi-anhedonia-school',
      category: 'HPI & Symptoms',
      promptText:
        'Your mom mentioned your grades dropped—what happened with soccer, your friends, and the stuff you used to care about?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q31-hpi-open'],
        hint: 'Start with her private open-ended story first.',
      },
      responses: {
        guarded:
          'I quit soccer last month and stopped doing art. Nothing really sounds fun anymore.',
        open: 'I quit varsity soccer halfway through the season and have not opened my drawing tablet in six weeks. My grades went from As and Bs to Ds and Fs because I stare at my homework for two hours and my brain feels like static.',
      },
      revealedClues: [
        {
          id: 'clue31-anhedonia-grades',
          label: 'Quit soccer/digital art (anhedonia); grades fell As/Bs to Ds/Fs over 8 wks',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents marked anhedonia, concentration impairment, and acute academic/social decline over 8 weeks.',
    },
    {
      id: 'q31-hpi-sleep-appetite',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through your sleep and eating lately—what time do you actually fall asleep, and how is your energy in the morning?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I stay up late because I cannot turn my brain off, then I can barely get out of bed.',
        open: 'I lie in bed from 10:30 until 2 a.m. staring at the ceiling or scrolling just to distract myself, then drag out of bed at 6:45 feeling wrecked. I skip lunch at school because food feels gross, and I lost about four pounds.',
      },
      revealedClues: [
        {
          id: 'clue31-sleep-appetite',
          label: 'Initial insomnia (sleep onset ~2 a.m.), morning exhaustion, anorexia (4-lb weight loss)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Captures neurovegetative SIGECAPS symptoms (sleep disruption, fatigue, appetite/weight change).',
    },
    {
      id: 'q31-hpi-irritability-trigger',
      category: 'HPI & Symptoms',
      promptText:
        'When you snap at your mom or teachers, what does it feel like inside right before you lose your patience?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q31-hpi-open'],
        hint: 'Explore her HPI first.',
      },
      responses: {
        guarded:
          'Like everyone expects me to be fine when I feel completely empty and under water.',
        open: 'It is not even that I am mad at them—it feels like I am carrying a 100-pound backpack of sadness and failure, so one tiny question like "did you clean your room" makes me explode just to get space.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies the internal depressive dysphoria driving outward adolescent irritability.',
    },
    {
      id: 'q31-hpi-leading-teen-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Junior year is stressful for every teenager—do you think this is mostly normal teenage attitude and staying up too late on your phone?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Sure, whatever. That is exactly what my dad says too, so I guess we are done here.',
        open: 'No—losing all my friends, failing AP Bio, and feeling dead inside for two months is not just "teen attitude." Saying that makes me wish I had not come.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing clinical adolescent MDD symptoms as "normal teen attitude" invalidates distress and drives disengagement.',
    },

    // Mood & Mania (4)
    {
      id: 'q31-mood-worthlessness',
      category: 'Mood & Mania',
      promptText:
        'How have you been talking to yourself in your own head lately—like when you look in the mirror or think about your future?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Mostly that I am lazy and screwing everything up for my family.',
        open: 'I keep thinking I am broken and a total disappointment. My parents work so hard and I cannot even get out of bed or pass Pre-Calc anymore. Half the time I feel completely numb, like nothing matters.',
      },
      revealedClues: [
        {
          id: 'clue31-worthlessness',
          label: 'Pervasive guilt, worthlessness ("broken and a disappointment"), and emotional numbness',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Voice cracks softly and looks down at her sleeves when saying "I am broken."',
      rubricWeight: 'high',
      clinicalRationale:
        'Elicits cognitive symptoms of MDD (excessive guilt, worthlessness) in developmental language.',
    },
    {
      id: 'q31-mood-dmdd-timeline',
      category: 'Mood & Mania',
      promptText:
        'Before two months ago—say back in elementary or middle school—did you have frequent big meltdowns or anger problems most days?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No, I was actually the quiet kid who got straight As until this fall.',
        open: 'Not at all. Back in elementary and middle school, and even freshman and sophomore year, I was upbeat, had a tight friend group, and never got in trouble or screamed at home. This started out of nowhere about eight weeks ago.',
      },
      revealedClues: [
        {
          id: 'clue31-no-childhood-dmdd',
          label: 'Euthymic, high-functioning baseline prior to 8 wks ago; no pre-age-10 severe outbursts',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: ['dx-c31-dmdd', 'dx-c31-bpd-traits'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Longitudinal Baseline (MDD vs. DMDD)',
      clinicalRationale:
        'Rules out Disruptive Mood Dysregulation Disorder (requires chronic irritability and >=3 severe temper outbursts/wk starting before age 10) and Borderline Personality traits.',
    },
    {
      id: 'q31-mood-digfast',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had a stretch of several days where you felt super wired, talked a mile a minute, or barely slept yet felt totally energized?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never. When I stay up late it is just staring at the ceiling feeling exhausted, never energized or racing around.',
      },
      revealedClues: [
        {
          id: 'clue31-no-hypomania',
          label: 'Denies lifetime hypomanic/manic symptoms or decreased need for sleep',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: ['dx-c31-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Mandatory bipolar spectrum screen before considering SSRI therapy.',
    },
    {
      id: 'q31-mood-prior-sad',
      category: 'Mood & Mania',
      promptText:
        'Have you ever gone through a stretch like this before—maybe during middle school or last winter?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, this is the first time it has ever gotten like this.',
        open: 'Never like this. I got stressed before finals last year for a couple days, but nothing that lingered for weeks or made me quit soccer.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes first lifetime Major Depressive Episode (Single Episode specifier).',
    },

    // Safety & Risk (6)
    {
      id: 'q31-safety-si-screen',
      category: 'Safety & Risk',
      promptText:
        'When everything feels heavy and numb like this, have you had thoughts about wishing you weren\'t here, or thoughts of ending your life?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'Sometimes I wish I could just go to sleep and pause everything for a week, but I do not want to die.',
        open: 'Some nights I wish I could just disappear for a few days so I would not have to wake up and disappoint everyone. I have never actually wanted to die or kill myself, though.',
      },
      revealedClues: [
        {
          id: 'clue31-passive-wish',
          label: 'Passive wish to disappear/pause life without active suicidal desire',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Direct Suicidal Ideation Inquiry',
      clinicalRationale:
        'Non-judgmental direct inquiry is mandatory for every adolescent depressive evaluation.',
    },
    {
      id: 'q31-safety-nssi-sleeves',
      category: 'Safety & Risk',
      promptText:
        'I noticed you have been keeping your sleeves pulled over your hands even though it is warm in here. Sometimes teens hurt themselves on purpose—like cutting or burning—just to let pressure out. Has anything like that been going on for you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q31-hpi-confidentiality'],
        minRapport: 54,
        hint: 'Clarify confidentiality boundaries and build rapport (54+) before gently asking about NSSI.',
      },
      responses: {
        guarded:
          '...I scratched my arm a couple times, that is all. Please do not look at it.',
        open: '...Okay, yeah. For the past month I have been cutting lines on my left forearm with a small eyebrow razor when I feel completely numb or overwhelmed. That is why I always wear hoodies. I wash them and put bandages on, and I never go deep.',
      },
      revealedClues: [
        {
          id: 'clue31-nssi-forearm',
          label: 'Secretive superficial left forearm cutting x1 month with eyebrow razor for affect relief',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate:
        'Hesitates, slowly pushes left sleeve up 3 inches revealing shallow healing linear scratches, eyes tearful.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Non-Suicidal Self-Injury (NSSI) Disclosure',
      clinicalRationale:
        'Gentle observation of long sleeves combined with normalizing affect-regulation framing enables safe NSSI disclosure.',
    },
    {
      id: 'q31-safety-nssi-intent',
      category: 'Safety & Risk',
      promptText:
        'Thank you for trusting me with that, Maya. When you cut your arm, are you trying to end your life, or is it more about trying to feel relief—and have you ever made a suicide plan or attempt?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q31-safety-nssi-sleeves'],
        hint: 'Explore NSSI disclosure first.',
      },
      responses: {
        guarded:
          'No, I am definitely not trying to kill myself. It just stops my chest from feeling so tight.',
        open: 'No, never to die—I swear. It is like my head gets so loud and numb at the same time that the sting resets me for twenty minutes. I have never had a suicide plan, never stood on a bridge or gathered pills, and never tried to end my life.',
      },
      revealedClues: [
        {
          id: 'clue31-no-si-intent',
          label: 'Explicitly denies active suicidal intent, specific plan, or lifetime suicide attempts',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Crucial C-SSRS distinction: differentiating non-suicidal self-injury (emotion regulation) from suicidal behavior guides disposition (outpatient vs inpatient).',
    },
    {
      id: 'q31-safety-means-protective',
      category: 'Safety & Risk',
      promptText:
        'What sharp items or medications are easy to reach in your bedroom or bathroom at home, and what things or people still keep you grounded right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q31-safety-si-screen'],
        hint: 'Screen for ideation and self-harm first.',
      },
      responses: {
        guarded:
          'Just eyebrow razors in my bathroom drawer and ibuprofen downstairs. My dog and my little brother keep me going.',
        open: 'There are no guns in our house—my parents do not believe in them. I have that eyebrow razor in my bathroom makeup bag and normal Tylenol in the kitchen cabinet. Honestly, my 8-year-old brother Leo looks up to me, and my golden retriever sleeps on my bed every night—I would never want to hurt them.',
      },
      revealedClues: [
        {
          id: 'clue31-means-protective',
          label: 'No firearms; razor/OTC access at home; strong protective ties to 8yo brother & dog',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies specific lethal/self-harm means to secure with family and documents meaningful protective anchors.',
    },
    {
      id: 'q31-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Even when you feel really irritable at school or home, have you had any thoughts of physically hurting anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never. I just snap verbally and go lock my door.',
        open: 'No, never. I hate yelling even when I do it—I mostly turn everything inward on myself.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes violence/homicidal ideation screening.',
    },
    {
      id: 'q31-safety-abrupt-nssi-trap',
      category: 'Safety & Risk',
      promptText:
        'A lot of teens post cutting photos on TikTok for attention—is that why you are scratching your arm?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      unlockConditions: {
        requiredQuestionIds: ['q31-safety-nssi-sleeves'],
        hint: 'Only applicable if NSSI has been disclosed.',
      },
      responses: {
        guarded:
          'Wow. Forget I showed you anything. I hide it under hoodies, I do not post it anywhere.',
        open: 'Are you serious? I literally wear sweaters in 80-degree heat so nobody ever sees it. Calling it attention-seeking is exactly why teens do not tell adults.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Shaming or labeling secretive NSSI as "attention-seeking" destroys therapeutic trust and worsens concealment.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q31-psych-trauma-bullying',
      category: 'Psychosis & Trauma',
      promptText:
        'Has anything scary, abusive, or seriously upsetting happened to you—at school, online, or with anyone in your life—over the past few months?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'No abuse or anything like that. Just normal high school drama.',
        open: 'No one is hurting or abusing me at home or school, and no assault or bullying. Some friends got annoyed when I kept bailing on weekend plans, so I drifted back, which makes me feel lonelier.',
      },
      revealedClues: [
        {
          id: 'clue31-no-trauma-abuse',
          label: 'Denies physical/sexual abuse, bullying, or acute interpersonal trauma',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Mandatory screening for maltreatment, cyberbullying, and trauma (also informs mandatory reporting requirements).',
    },
    {
      id: 'q31-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'When you are exhausted late at night, have you ever heard voices talking to you or seen things others couldn\'t see?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No, nothing like that—just my own negative thoughts looping over and over.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychotic features in adolescent depression.',
    },
    {
      id: 'q31-psych-anxiety-panic',
      category: 'Psychosis & Trauma',
      promptText:
        'Besides feeling down and irritable, do you get sudden panic attacks, or overwhelming worries across lots of areas of life?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I get stressed thinking about my AP grades right now, but not really panic attacks.',
        open: 'I get a tight knot in my stomach walking into AP Chemistry because I am failing it, not out-of-the-blue panic attacks. Before two months ago I was not an anxious person at all.',
      },
      revealedClues: [
        {
          id: 'clue31-no-primary-gad',
          label: 'Anxiety limited to failing classes after mood onset; no panic attacks or lifelong GAD',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: ['dx-c31-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Corroborates borderline SCARED result showing situational school stress rather than primary GAD.',
    },
    {
      id: 'q31-psych-social-media-lowyield',
      category: 'Psychosis & Trauma',
      promptText:
        'Which specific video game streamers or music playlists do you listen to when you are scrolling at night?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just random lo-fi and indie stuff. Why does that matter?',
        open: 'Mostly indie music and random study vlogs—nothing dark or weird, if that is what you are wondering.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential media questioning consumes OSCE time without advancing safety or diagnosis.',
    },

    // Medical & Substance (4)
    {
      id: 'q31-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Lots of high schoolers get offered vapes, weed, or alcohol—without any judgment, have you been using nicotine, cannabis, alcohol, or anything else?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q31-hpi-confidentiality'],
        hint: 'Clarify confidentiality first so she feels safe answering substance questions.',
      },
      responses: {
        guarded:
          'No drugs or alcohol. I tried a friend\'s vape once last summer and hated it.',
        open: 'Honestly, zero cannabis, zero alcohol, no pills or vapes. I hate how out of control people look at parties, and I am scared of getting kicked off honor roll permanently.',
      },
      revealedClues: [
        {
          id: 'clue31-no-substances',
          label: 'Denies nicotine vaping, cannabis, alcohol, or non-prescribed substances',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out substance-induced mood/irritability symptoms (especially cannabis/nicotine in adolescents).',
    },
    {
      id: 'q31-med-thyroid-menses',
      category: 'Medical & Substance',
      promptText:
        'Physically, have your periods been regular, or have you noticed dizziness, feeling freezing all the time, or heavy fatigue even before this slump?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Periods are regular every month, no freezing or dizziness, and no labs recently.',
        open: 'My cycles are pretty regular—maybe a tiny bit crankier the day before, not severe—and no cold intolerance or hair loss. I have not had bloodwork since my sports physical a year ago.',
      },
      revealedClues: [
        {
          id: 'clue31-no-medical-sx',
          label: 'Regular menses; no overt hypothyroid symptoms (needs baseline TSH/CBC/CMP)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-c31-hypothyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses medical mimics (anemia, thyroid, PMDD) and identifies need for baseline labs.',
    },
    {
      id: 'q31-med-meds-allergies',
      category: 'Medical & Substance',
      promptText:
        'Do you take any daily medications, vitamins, or acne prescriptions right now, and do you have any medication allergies?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No daily meds, no allergies.',
        open: 'No prescriptions, no birth control, no herbal supplements, and no known drug allergies.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms medication/allergy history prior to discussing Fluoxetine.',
    },
    {
      id: 'q31-med-caffeine',
      category: 'Medical & Substance',
      promptText:
        'How much coffee, matcha, or energy drinks do you usually have to get through school?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'One iced coffee in the morning before first period.',
        open: 'Just one small iced coffee around 7:30 a.m. No Monster or energy drinks.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out excessive evening caffeine/energy drinks driving initial insomnia.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q31-fam-parent-collab',
      category: 'Psychosocial & Family',
      promptText:
        'Because keeping you safe matters most, we will need to loop your mom in on removing the razor and supporting a safety plan—how can we talk to her together so it feels respectful to you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q31-safety-nssi-sleeves'],
        minRapport: 56,
        hint: 'Build trusting rapport (56+) after NSSI disclosure before planning parental involvement.',
      },
      responses: {
        guarded:
          'I do not want her freaking out and yelling at me, or reading my whole diary.',
        open: 'If you can explain that I am not trying to die and ask her not to yell or lecture me on the car ride home, I can handle telling her with you in the room. Honestly, hiding the sleeves all the time is exhausting.',
      },
      revealedClues: [
        {
          id: 'clue31-collab-parent-plan',
          label: 'Agrees to clinician-facilitated disclosure of NSSI/safety plan to mother',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods slowly with visible relief when offered mediated parental conversation.',
      rubricWeight: 'high',
      clinicalRationale:
        'Models adolescent-centered safety disclosure: preserving autonomy where possible while engaging parents for means restriction and support.',
    },
    {
      id: 'q31-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Do you know if anyone in your family—like your mom, dad, or relatives—has ever dealt with depression, anxiety, or bipolar disorder?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'My mom took something for depression after my brother was born, I think.',
        open: 'My mom had depression in her late twenties and did really well on Prozac and therapy, though she gets stressed talking about feelings. No bipolar disorder or suicide history in the family.',
      },
      revealedClues: [
        {
          id: 'clue31-family-mdd',
          label: 'Mother had MDD with positive Fluoxetine response; no family bipolar disorder',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-c31-mdd-adol'],
          rulesOutDiagnoses: ['dx-c31-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Positive family history of MDD and favorable SSRI response supports diagnosis and guides pharmacotherapy.',
    },
    {
      id: 'q31-fam-school-support',
      category: 'Psychosocial & Family',
      promptText:
        'Is there a counselor, coach, or teacher at school who knows you well and could help take some academic pressure off while we get you feeling better?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'My art teacher Ms. Patel asked if I was okay last week, and my guidance counselor is nice.',
        open: 'My digital art teacher Ms. Patel actually noticed I stopped submitting work and said her door is always open. I think she would understand if I needed deadline extensions.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies school-based protective adult and accommodation pathway.',
    },
  ],
  closingPrompt: {
    contextLabel:
      'Minor confidentiality, parental safety involvement, and SSRI black-box counseling',
    patientPushback:
      '"Wait—if we bring my mom in right now and you suggest medication, I am scared she is going to ground me for the razor, and I saw on TikTok that antidepressants make teens suicidal or turn them into zombies."',
    options: [
      {
        id: 'close31-therapeutic',
        text: '"I hear how scary it feels to bring your mom in and think about medication when you have seen alarming videos online. You and I can walk through the safety plan together—focusing on keeping sharps and medications locked up rather than sharing every private detail—and talk plainly about how fluoxetine paired with therapy works alongside weekly check-ins and careful safety monitoring."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay... hearing it explained like that makes me feel way less trapped. Can you be the one to tell my mom about the razor part while I sit next to you?"',
        feedback:
          'Demonstrates gold-standard adolescent PMHNP care: preserving trust during safety disclosure, clear plain-language FDA black-box education, and shared decision-making.',
      },
      {
        id: 'close31-dismissive',
        text: '"Because you are sixteen, I am legally required to inform your mother of everything right now, and medication is standard regardless of what you saw on TikTok."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Maya pulls her hoodie sleeves back over her fists, glares at the floor, and refuses to speak when her mother enters.',
        feedback:
          'Overstating mandatory disclosure rules and dismissing adolescent fears about SSRI safety fractures rapport and undermines treatment adherence.',
      },
      {
        id: 'close31-acquiescent',
        text: '"Alright, since you are worried about your mom getting mad and about medication, I will keep the cutting completely secret and just let you try handling it on your own for a month."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thanks, I promise I will throw the razor away myself." (Leaves unmonitored access to sharps and untreated moderate depression.)',
        feedback:
          'Failing to engage caregivers around active self-harm means restriction and close follow-up compromises adolescent safety.',
      },
    ],
  },
};
