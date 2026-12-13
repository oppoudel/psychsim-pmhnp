import { ClinicalCase } from '../../types/clinical';

export const case32SeparationAnxietyChild: ClinicalCase = {
  id: 'case-32-separation-anxiety-child',
  caseNumber: 32,
  title:
    '"My stomach hurts every school morning and I\'m scared something bad will happen to Mom"',
  difficulty: 'Foundational',
  estimatedMinutes: 16,
  timeBudgetMinutes: 24,
  clinicalDomainTag: 'Pediatric Anxiety & School Refusal',
  chiefComplaint:
    '"My tummy hurts so bad every Monday through Friday morning that I throw up, and I can\'t go to school because what if Mom gets sick again while I\'m gone?"',
  patientProfile: {
    name: 'Leo Bennett',
    age: 10,
    pronouns: 'he/him',
    occupation: '5th-Grade Elementary Student',
    setting:
      'Outpatient Pediatric Behavioral Health Clinic — Dyadic Evaluation (with Mother, Sarah Bennett)',
    vitals: {
      bp: '100/64 mmHg',
      hr: '88 bpm',
      rr: '18/min',
      temp: '98.2°F (36.8°C)',
      spo2: '99% RA',
      weight: '72 lbs (stable)',
      bmi: '17.4',
    },
    initialMSE: {
      appearance:
        '10yo boy in oversized soccer jersey, clean, sitting pressed tightly against mother\'s side',
      behavior:
        'Holds mother\'s forearm with both hands; polite, glances at mom before answering',
      speech: 'Normal rate, soft/hesitant tone initially, brightens when discussing Lego/soccer',
      mood: '"Worried about Mom and my stomach"',
      affect: 'Anxious, clinging, congruent; warms noticeably when reassured Mom is safe',
      thoughtProcess: 'Linear, concrete, developmentally appropriate',
      thoughtContent:
        'Preoccupied with catastrophic separation fears (mother collapsing or going to hospital); denies SI/HI',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact age-appropriate attention',
      insightJudgment:
        'Developmentally limited; recognizes fear feels awful, believes staying home keeps Mom safe',
    },
  },
  screeningTools: [
    {
      id: 'scr-c32-scared',
      toolName: 'Screen for Child Anxiety Related Disorders (Child/Parent Combined)',
      abbreviation: 'SCARED',
      availability: 'intake',
      score: '34 / 82',
      severity: 'Positive anxiety screen driven markedly by Separation Anxiety subscale',
      status: 'positive',
      keyFindings: [
        'Separation Anxiety subscale = 13 / 16 (clinical cutoff >= 5): extreme distress separating from mother, sleeping alone, and morning school refusal',
        'Generalized Anxiety subscale = 6 / 18 (below cutoff of 9): minimal worry outside separation themes',
        'Social Anxiety subscale = 4 / 14 (below cutoff of 8): comfortable with peers when mother is nearby',
      ],
      clinicalSignificance:
        'Total score >= 25 confirms clinically significant pediatric anxiety, with the subscale profile localizing sharply to Separation Anxiety Disorder rather than GAD or Social Anxiety.',
    },
    {
      id: 'scr-c32-phqa',
      toolName: 'Patient Health Questionnaire-9 Modified for Adolescents/Youth',
      abbreviation: 'PHQ-A',
      availability: 'intake',
      score: '4 / 27',
      severity: 'Minimal depressive symptoms',
      status: 'negative',
      keyFindings: [
        'Low mood, worthlessness, and anhedonia items = 0; enjoys soccer and building Lego on weekends',
        'Mild score on tired/restless sleep due to getting up to check on mother at night',
        'Item 9 (suicidal thoughts or self-harm) = 0',
      ],
      clinicalSignificance:
        'Rules out a primary Major Depressive Episode as the cause of school refusal.',
    },
    {
      id: 'scr-c32-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Pediatric Screener)',
      abbreviation: 'C-SSRS',
      availability: 'orderable',
      turnCost: 1,
      score: '0 / 6 (Low Risk)',
      severity: 'No suicidal ideation or self-harm behavior',
      status: 'negative',
      keyFindings: [
        'Items 1-6 all negative: denies wish to die, suicidal thoughts, intent, plan, or NSSI',
        'Strong attachment to mother, father, and family dog',
      ],
      clinicalSignificance:
        'Confirms low acute safety risk and appropriateness of outpatient family-based CBT.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-c32-sep-anx',
    keyRuleOutIds: ['dx-c32-gad', 'dx-c32-social-anx', 'dx-c32-gi-medical'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu32-cbt-exposure',
      'wu32-parent-coaching',
      'wu32-school-reentry',
      'wu32-peds-records-review',
      'wu32-sleep-ritual',
    ],
    teachingSummary:
      'Leo meets DSM-5-TR criteria for Separation Anxiety Disorder (F93.0): 6 weeks (>= 4 wks required in youth) of developmentally excessive distress upon separation from his mother, triggered 7 weeks ago when his mother had a brief overnight hospitalization for acute gallstones. Symptoms include Monday-Friday morning somatic stomachaches/nausea that vanish on weekends, refusal to attend school (11 absences), clinging/shadowing at home, sleeping beside Mom, and recurrent nightmares of losing her. Normal pediatric GI labs and strict weekend symptom remission rule out Functional Abdominal Pain; SCARED subscales and intact peer enjoyment rule out GAD and Social Anxiety Disorder. First-line care is CBT with graded separation exposure plus parent coaching (halting avoidance reinforcement) and gradual school re-entry coordination—avoiding medical homeschooling excuses or benzodiazepines.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-c32-sep-anx',
      name: 'Separation Anxiety Disorder',
      dsmCode: 'F93.0',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-c32-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-c32-social-anx',
      name: 'Social Anxiety Disorder (Social Phobia)',
      dsmCode: 'F40.10',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-c32-gi-medical',
      name: 'Functional Abdominal Pain / Pediatric Gastritis',
      dsmCode: 'R10.84',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-c32-mdd-child',
      name: 'Major Depressive Disorder, Pediatric',
      dsmCode: 'F32.0',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit32-duration-trigger',
      group: 'Separation Anxiety Core (>= 4 wks in Youth)',
      label: '6-week onset following mother\'s overnight ER/hospital stay for gallstones',
      linkedClueIds: ['clue32-er-trigger-6wk'],
    },
    {
      id: 'crit32-somatic-weekday',
      group: 'Separation Anxiety Core (>= 4 wks in Youth)',
      label: 'Monday-Friday morning stomachaches & vomiting that resolve completely on weekends',
      linkedClueIds: ['clue32-weekday-somatic'],
    },
    {
      id: 'crit32-harm-worry',
      group: 'Separation Anxiety Core (>= 4 wks in Youth)',
      label: 'Persistent worry of catastrophe/illness befalling mother while at school',
      linkedClueIds: ['clue32-harm-mom-worry'],
    },
    {
      id: 'crit32-sleep-nightmares',
      group: 'Separation Anxiety Core (>= 4 wks in Youth)',
      label: 'Refusal to sleep alone, home shadowing, & recurrent separation nightmares',
      linkedClueIds: ['clue32-sleep-nightmares'],
    },
    {
      id: 'crit32-medical-ruleout',
      group: 'Differential Rule-Outs',
      label: 'Pediatrician GI workup (CBC, CMP, celiac, UA) normal; no weekend GI symptoms',
      linkedClueIds: ['clue32-gi-workup-normal'],
    },
    {
      id: 'crit32-social-gad-ruleout',
      group: 'Differential Rule-Outs',
      label: 'Enjoys friends/soccer when Mom nearby; no bullying or diffuse non-separation worry',
      linkedClueIds: ['clue32-no-social-bullying', 'clue32-no-diffuse-gad'],
    },
    {
      id: 'crit32-safety-check',
      group: 'Safety & Protective Anchors',
      label: 'Denies SI/self-harm; strong supportive parents and coping interests',
      linkedClueIds: ['clue32-no-si-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu32-cbt-exposure',
      label: 'Start child-focused CBT (Coping Cat / graded separation exposure & cognitive coping thoughts)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'First-line evidence-based treatment for pediatric Separation Anxiety Disorder; systematic desensitization breaks the fear-avoidance cycle.',
    },
    {
      id: 'wu32-parent-coaching',
      label: 'Deliver parent management coaching (stop reinforcing morning avoidance, calm brief goodbye, praise brave steps)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Parent accommodation (letting the child stay home or sleep in parents\' bed) inadvertently maintains separation anxiety.',
    },
    {
      id: 'wu32-school-reentry',
      label: 'Coordinate immediate graduated school re-entry plan with 5th-grade teacher and school nurse (no mid-day parent pickups)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Rapid return to school with brief nurse check-in prevents chronic school phobia and academic regression.',
    },
    {
      id: 'wu32-sleep-ritual',
      label: 'Implement stepped return-to-own-bed behavioral reward plan (graduated parent distance)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Targets nighttime separation distress while empowering Leo with tangible mastery steps.',
    },
    {
      id: 'wu32-peds-records-review',
      label: 'Obtain pediatrician GI lab summary to document medical clearance for school team',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Prevents redundant GI testing and reassures family/school that somatic stomachaches are safe to manage behaviorally.',
    },
    {
      id: 'wu32-homeschool-excuse',
      label: 'Sign a medical excuse for indefinite remote/homeschooling until anxiety resolves completely',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Homeschooling/excused absence reinforces avoidance and rapidly entrenches severe chronic school refusal.',
    },
    {
      id: 'wu32-benzo-daily',
      label: 'Prescribe Lorazepam 0.5 mg every school morning before the bus',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Benzodiazepines carry sedation, cognitive/disinhibition risks in children and block extinction learning during CBT exposure.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q32-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Hi Leo, I am really glad you and your mom came in today. Can you tell me in your own words what mornings have been like for you lately?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'My stomach hurts really bad before school so I cannot get on the bus.',
        open: 'Every school morning when Mom starts making breakfast, my tummy twists into a giant knot and feels like I am going to throw up. When she lets me stay home with her, it slowly goes away and I feel way safer.',
      },
      revealedClues: [
        {
          id: 'clue32-weekday-somatic',
          label: 'Monday-Friday morning stomachaches/nausea resolving once allowed to stay with Mom',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: ['dx-c32-gi-medical'],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Clutches mother\'s forearm tightly while describing morning nausea; speaks softly.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Child HPI & Morning Somatic Pattern',
      clinicalRationale:
        'Addressing the 10-year-old directly builds child alliance and identifies classic weekday anticipatory somatic symptoms.',
    },
    {
      id: 'q32-hpi-trigger-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'When did these stomachaches and worries start—did something scary happen right before they began?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q32-hpi-open'],
        hint: 'Ask Leo about his morning symptoms first.',
      },
      responses: {
        guarded:
          'About six weeks ago, right after Mom had to go to the emergency room.',
        open: 'Seven weeks ago Mom woke up screaming in pain from gallstones and Dad had to rush her to the ER overnight. I thought she was going to die! She came home the next day totally fine, but ever since then—six weeks straight—Leo has refused school eleven days. (Mom adds gently)',
      },
      revealedClues: [
        {
          id: 'clue32-er-trigger-6wk',
          label: '6-week duration triggered immediately after mother\'s brief overnight ER stay for gallstones',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Precipitating Separation Event & 6-Week Duration',
      clinicalRationale:
        'Establishes DSM-5-TR >= 4-week duration in children and identifies the acute medical scare that sensitized separation fear.',
    },
    {
      id: 'q32-hpi-feared-thought',
      category: 'HPI & Symptoms',
      promptText:
        'Leo, when you think about sitting in your 5th-grade classroom, what is the biggest scary thought that pops into your head?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q32-hpi-open'],
        hint: 'Explore his morning experience first.',
      },
      responses: {
        guarded:
          'That something bad is going to happen to Mom and nobody will tell me.',
        open: 'I keep picturing Mom passing out on the kitchen floor while I am stuck in math class and nobody finding her in time. Even when she promises her phone is on, my brain keeps saying, "What if the ambulance comes while you are gone?"',
      },
      revealedClues: [
        {
          id: 'clue32-harm-mom-worry',
          label: 'Catastrophic fear of harm/medical emergency befalling mother while separated',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: ['dx-c32-social-anx'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Eyes widen slightly as he describes picturing an ambulance at home.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Core Separation Fear Cognition',
      clinicalRationale:
        'Confirms the anxiety target is harm to the primary attachment figure rather than fear of peer embarrassment or schoolwork.',
    },
    {
      id: 'q32-hpi-weekend-pattern',
      category: 'HPI & Symptoms',
      promptText:
        'What about Saturdays and Sundays—does your tummy hurt on weekend mornings too?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No, weekends are fine because Mom is home.',
        open: 'Hardly ever! On Saturday morning I wake up hungry, eat two waffles, play soccer, and build Lego sets all afternoon—as long as Mom is in the house or watching from the sidelines.',
      },
      revealedClues: [
        {
          id: 'clue32-weekend-remission',
          label: 'Completely symptom-free on weekends when mother is physically present',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: ['dx-c32-gi-medical', 'dx-c32-mdd-child'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Weekend remission sharply distinguishes Separation Anxiety from primary GI pathology and MDD.',
    },
    {
      id: 'q32-hpi-sleep-nightmares',
      category: 'HPI & Symptoms',
      promptText:
        'How does bedtime go right now—are you sleeping in your own bed, and have you been having any bad dreams?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I sleep in Mom\'s room because I get bad dreams when I am alone.',
        open: 'He refuses to fall asleep in his own bedroom and brings his pillow onto a sleeping bag beside my bed—or wakes up screaming from nightmares that he is lost at a mall or that I disappeared. (Mom shares; Leo nods quietly)',
      },
      revealedClues: [
        {
          id: 'clue32-sleep-nightmares',
          label: 'Refuses to sleep alone; recurrent nightmares of losing mother or getting separated',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents two additional DSM-5-TR Separation Anxiety criteria: reluctance/refusal to sleep away from attachment figure and repeated separation nightmares.',
    },
    {
      id: 'q32-hpi-leading-faking-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Leo, since your stomach feels totally fine on Saturdays, are you maybe making up the stomachaches just so you can stay home and play video games?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'No! I am not lying! My stomach really hurts!',
        open: 'That is not fair—I threw up twice on Tuesday and missed my favorite science lab! Mom, tell them I am not faking!',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Accusing an anxious child of malingering damages therapeutic trust; somatic pain from autonomic anxiety is real and involuntary.',
    },

    // Mood & Mania (4)
    {
      id: 'q32-mood-enjoyment',
      category: 'Mood & Mania',
      promptText:
        'When Mom is right nearby on weekends, are you still able to laugh, enjoy soccer, and have fun with your favorite games?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Yeah, I love soccer and building Star Wars Lego sets.',
        open: 'Totally! I scored two goals last Saturday when Mom was cheering on the bleachers, and I am building a giant Millennium Falcon with my dad. I just get sad and panicked on school mornings.',
      },
      revealedClues: [
        {
          id: 'clue32-intact-hedonia',
          label: 'Intact enjoyment/mood when mother is present (rules out pediatric MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: ['dx-c32-mdd-child'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles brightly and momentarily lets go of Mom\'s arm while describing scoring two goals.',
      rubricWeight: 'high',
      clinicalRationale:
        'Intact reactivity and weekend pleasure rule out Major Depressive Disorder.',
    },
    {
      id: 'q32-mood-gad-diffuse',
      category: 'Mood & Mania',
      promptText:
        'Aside from worrying about Mom, do you worry a lot about your grades, making mistakes, world news, or random everyday things?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Not really, schoolwork is actually pretty easy for me.',
        open: 'No, I do not worry about tests or grades or weather storms—my teacher says I am a great reader. Literally the only time my brain goes crazy is when I have to be away from Mom.',
      },
      revealedClues: [
        {
          id: 'clue32-no-diffuse-gad',
          label: 'Worry strictly tethered to separation from mother; no diffuse GAD worries',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: ['dx-c32-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates Separation Anxiety Disorder (focused fear) from Generalized Anxiety Disorder (pervasive multi-domain worry).',
    },
    {
      id: 'q32-mood-social-peers',
      category: 'Mood & Mania',
      promptText:
        'How do you feel around kids your age—like in class, at birthday parties, or on your soccer team?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'I like my friends a lot; I miss seeing them at recess.',
        open: 'I have three best friends in 5th grade and I am fine talking in class or playing at recess—as long as I know Mom is safe. Last weekend I went to Noah\'s birthday party at the bowling alley only because Mom stayed at the snack table.',
      },
      revealedClues: [
        {
          id: 'clue32-no-social-bullying',
          label: 'Enjoys friends/peer activities when Mom nearby; no social phobia or embarrassment fear',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: ['dx-c32-social-anx'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Social Anxiety Disorder (social phobia) as the driver of school avoidance.',
    },
    {
      id: 'q32-mood-hypomania-irritability',
      category: 'Mood & Mania',
      promptText:
        'Does Leo ever have periods of extreme hyperactivity, racing speech, or needing far less sleep without getting tired?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'Never—he is normally an easygoing, sweet kid with steady energy and sleeps 9 to 10 hours fine whenever he feels safe. (Mom confirms)',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out pediatric mood elevation or ADHD hyperarousal.',
    },

    // Safety & Risk (5)
    {
      id: 'q32-safety-si-selfharm',
      category: 'Safety & Risk',
      promptText:
        'Leo, sometimes kids who feel super stressed have scary thoughts about hurting themselves or wishing they weren\'t alive. Have you ever had any thoughts like that?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded: 'No, never. I just want to stay safe with Mom.',
        open: 'No, never! I do not want to get hurt—I am mostly scared of anyone in my family getting hurt or sick. Mom and Dad and my dog Sparky are my favorite things.',
      },
      revealedClues: [
        {
          id: 'clue32-no-si-protective',
          label: 'Denies suicidal ideation, self-harm, or wish to die; strong family protective bond',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Pediatric Safety & Suicidal Ideation Screen',
      clinicalRationale:
        'Mandatory safety assessment using developmentally clear, gentle language; establishes Low risk.',
    },
    {
      id: 'q32-safety-bullying-school',
      category: 'Safety & Risk',
      promptText:
        'Is anyone picking on you, threatening you, or making you feel unsafe on the school bus or in the hallway?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, everyone is nice to me. Even my teacher Mr. Ortiz is cool.',
        open: 'No, nobody bullies me. My teacher Mr. Ortiz even sent me a funny get-well card when I missed last week. I actually like school once I am there—except I still check the clock worrying about Mom.',
      },
      revealedClues: [
        {
          id: 'clue32-no-bullying',
          label: 'Denies school bullying or unsafe peer/teacher environment',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Critical rule-out in pediatric school refusal: ensures avoidance is not driven by bullying, abuse, or school violence.',
    },
    {
      id: 'q32-safety-home-abuse',
      category: 'Safety & Risk',
      promptText:
        'What happens at home when mornings get really hard—is everyone safe, and how do Mom and Dad handle those stressful mornings?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Mom just hugs me and lets me stay home. Nobody hits or anything.',
        open: 'We never yell or use physical punishment—honestly, I usually end up crying with him because seeing him throw up breaks my heart, so I cave and call him in sick. (Mom admits gently)',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out domestic violence/maltreatment while uncovering caregiver accommodation patterns.',
    },
    {
      id: 'q32-safety-elopement',
      category: 'Safety & Risk',
      promptText:
        'When you do go to school, have you ever tried to run out of the building or walk home by yourself?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, I just go to the nurse\'s office and ask her to call Mom.',
        open: 'No, he never leaves campus—he goes straight to the school nurse crying with a stomachache, and twice I drove over to pick him up early. (Mom notes)',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses elopement risk and reveals the nurse-pickup reinforcement loop.',
    },
    {
      id: 'q32-safety-aggressive-trap',
      category: 'Safety & Risk',
      promptText:
        'Mom, if you keep giving in and letting him stay home, aren\'t you basically teaching him that throwing tantrums gets him out of school?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'I am doing the best I can when my kid is vomiting at 7 a.m. That feels pretty harsh.',
        open: 'Look, I came here for help, not to be blamed while my son is sobbing and throwing up. If I knew how to fix this, we would not be sitting here.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Blaming parents for anxious accommodation creates shame and defensiveness instead of collaborative parent coaching.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q32-psych-trauma-er',
      category: 'Psychosis & Trauma',
      promptText:
        'That night Mom went to the ER must have felt really scary—Leo, what did you actually see, and do you get daytime flashbacks about the hospital?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q32-hpi-trigger-timeline'],
        hint: 'Ask about the trigger event first.',
      },
      responses: {
        guarded: 'I saw Mom crying in pain and Dad driving fast. No flashbacks during the day.',
        open: 'I saw Mom doubled over on the couch before Dad drove her to the ER, and Grandma came to watch me. I do not get daytime flashbacks or startle at sirens—I just get scared it could happen again when I am at school.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes Separation Anxiety triggered by a caregiver medical event from PTSD.',
    },
    {
      id: 'q32-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you ever hear voices talking when nobody is around, or see things that Mom or Dad can\'t see?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, never—just my own scared thoughts in my head.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out pediatric perceptual disturbances.',
    },
    {
      id: 'q32-psych-ocd-rituals',
      category: 'Psychosis & Trauma',
      promptText:
        'At home, does Leo have to repeat things a certain number of times—like washing hands or checking locks—before feeling okay?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No counting or hand-washing rituals—he just follows me from room to room.',
        open: 'No repetitive rituals or contamination fears at all—he just shadows me into the kitchen or laundry room to keep me in eyesight, and hugs me goodbye five times if I run to the mailbox. (Mom explains)',
      },
      revealedClues: [
        {
          id: 'clue32-shadowing-no-ocd',
          label: 'Home shadowing & clinging to mother; no OCD checking/washing compulsions',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms home shadowing behavior of Separation Anxiety while ruling out OCD.',
    },
    {
      id: 'q32-psych-lowyield-tv',
      category: 'Psychosis & Trauma',
      promptText:
        'What exact medical TV shows or cartoons has Leo watched over the past year?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just regular kids cartoons and soccer highlights.',
        open: 'Just Pokémon and Lego shows—we do not watch medical dramas around him.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield question consumes interview time without influencing differential diagnosis.',
    },

    // Medical & Substance (4)
    {
      id: 'q32-med-gi-workup',
      category: 'Medical & Substance',
      promptText:
        'Has Leo\'s pediatrician already checked his stomach, bloodwork, or allergies to make sure nothing physical is causing the morning nausea?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Yes, Dr. Alvarez ran labs two weeks ago and everything came back completely normal.',
        open: 'Yes—Dr. Alvarez examined him twice and ran a CBC, CMP, celiac panel, stool test, and urinalysis two weeks ago. Everything was normal, and that is why she referred us here to behavioral health. (Mom explains)',
      },
      revealedClues: [
        {
          id: 'clue32-gi-workup-normal',
          label: 'Pediatrician GI workup (CBC, CMP, celiac, UA) completely normal 2 wks ago',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: ['dx-c32-gi-medical'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms medical clearance of pediatric abdominal pain before initiating behavioral treatment.',
    },
    {
      id: 'q32-med-mom-health',
      category: 'Medical & Substance',
      promptText:
        'Mom, how is your own health right now after that ER visit—and does Leo know you are healthy now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q32-hpi-trigger-timeline'],
        hint: 'Ask about the ER trigger first.',
      },
      responses: {
        guarded:
          'I had my gallbladder removed laparoscopically and recovered 100%, though Leo still worries.',
        open: 'My gallbladder came out smoothly and my surgeon cleared me completely five weeks ago! I feel great now—I just realize we never really sat Leo down and had his doctor show him Mom is healthy again.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies current caregiver health stability so reassurance can be integrated into cognitive therapy.',
    },
    {
      id: 'q32-med-meds-caffeine',
      category: 'Medical & Substance',
      promptText:
        'Does Leo take any daily medications, asthma inhalers, supplements, or have any caffeine or allergies?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No daily meds, no caffeine, no allergies.',
        open: 'No prescription meds, no steroids or albuterol, no soda/caffeine, and no drug allergies.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out medication-induced anxiety (e.g., sympathomimetics, steroids, caffeine).',
    },
    {
      id: 'q32-med-development',
      category: 'Medical & Substance',
      promptText:
        'Any past speech, learning, or developmental delays, or chronic ear/strep infections recently?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No delays and no recent strep or infections.',
        open: 'Met all milestones on time, no strep throat or fever recently—normal healthy 10-year-old.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out developmental factors and PANDAS/acute post-infectious presentations.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q32-fam-morning-routine',
      category: 'Psychosocial & Family',
      promptText:
        'Walk me through a typical Tuesday morning from 7:00 to 8:30 a.m.—how do you and Dad respond when Leo cries and his stomach hurts?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q32-hpi-open'],
        minRapport: 52,
        hint: 'Build rapport (52+) and explore Leo\'s morning symptoms first.',
      },
      responses: {
        guarded:
          'We try to coax him for an hour, then I usually let him stay home with me.',
        open: 'It turns into a 90-minute negotiation where I rub his back, call the school nurse, and finally let him lie on my bed while I work from home. Then by 10 a.m. he feels completely better and sits next to me reading.',
      },
      revealedClues: [
        {
          id: 'clue32-parent-accommodation',
          label: 'Caregiver accommodation cycle: allowing school absence leads to rapid 10 a.m. symptom relief',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies negative reinforcement loop (avoidance -> immediate relief -> stronger anxiety next morning) critical for parent coaching.',
    },
    {
      id: 'q32-fam-dad-support',
      category: 'Psychosocial & Family',
      promptText:
        'Can Leo separate comfortably with his dad, or is Dad able to help with morning school drop-offs?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'He is a bit better with Dad, though he still asks where Mom is every ten minutes.',
        open: 'Dad is very supportive and leaves for work at 7:45, which is right past Leo\'s school! Leo actually does slightly better when Dad drops him off, though he still asks Dad to text Mom at recess.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies paternal resource for graded school drop-off exposure.',
    },
    {
      id: 'q32-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone else in the family struggled with anxiety, panic, or school fears growing up?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'I had mild anxiety as a kid too, honestly.',
        open: 'Actually, I had terrible separation anxiety in third grade after my grandma passed away, and I still tend to worry a lot. No bipolar disorder or depression in the family. (Mom shares)',
      },
      revealedClues: [
        {
          id: 'clue32-fam-anxiety-hx',
          label: 'Maternal history of childhood separation anxiety',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-c32-sep-anx'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Highlights strong familial/temperamental contribution to childhood Separation Anxiety Disorder.',
    },
    {
      id: 'q32-fam-leo-goals',
      category: 'Psychosocial & Family',
      promptText:
        'Leo, if we had a step-by-step bravery plan where Mom is totally safe and you earned points toward something cool for going to school, what would feel like a fair first step?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q32-hpi-feared-thought'],
        minRapport: 56,
        hint: 'Explore Leo\'s fears and build rapport (56+) before introducing graded bravery steps.',
      },
      responses: {
        guarded:
          'Maybe if Dad drops me off with Mr. Ortiz waiting, and I get to know Mom\'s phone is charged?',
        open: 'Maybe if Dad walks me to Mr. Ortiz\'s classroom door with my favorite Lego keychain, and Mom leaves one cheerful note in my lunchbox instead of picking me up! I do miss my friends at recess.',
      },
      revealedClues: [],
      mseUpdate: 'Nods thoughtfully and smiles slightly at the idea of a lunchbox note.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Engages child collaboratively in graded exposure hierarchy design.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Parent accommodation, school avoidance, and CBT re-entry alignment',
    patientPushback:
      '"Can\'t you just sign a medical note for temporary homeschooling for the rest of the semester until Leo\'s stomach heals and he feels ready to go back?" (Mom asks, while Leo looks up hopefully)',
    options: [
      {
        id: 'close32-therapeutic',
        text: '"I completely understand how hard it is to see Leo hurting every morning and wanting to protect him at home. His medical tests show his stomach is healthy, and keeping him out of class accidentally teaches his alarm system that school is unsafe—so let\'s build a gentle, step-by-step morning re-entry plan with therapy and the school nurse starting tomorrow."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Oh... I never thought about how keeping him home proves to his brain that he is in danger. Okay, Leo and I can try a step-by-step morning plan if the school nurse is on board."',
        feedback:
          'Validates caregiver empathy while clearly explaining the avoidance-reinforcement cycle and partnering on evidence-based graded exposure.',
      },
      {
        id: 'close32-jargon',
        text: '"Per pediatric behavioral guidelines, homeschooling causes negative reinforcement of avoidant operant conditioning and worsens long-term separation-distress prognosis, so prolonged school removal is clinically contraindicated."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          'Mom blinks confusedly ("operant conditioning?"), and Leo whispers, "Mom, they don\'t understand my stomach."',
        feedback:
          'Overly technical behaviorist jargon alienates both parent and child instead of building practical confidence.',
      },
      {
        id: 'close32-acquiescent',
        text: '"If you think homeschooling for a couple months will calm his stomach down, I can write a medical excuse note today and we can revisit school in the fall."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank goodness, let\'s do that!" (Reinforces school avoidance and worsens chronic morning distress.)',
        feedback:
          'Acquiescing to prolonged school removal entrenches avoidance and markedly worsens long-term functional prognosis.',
      },
    ],
  },
};
