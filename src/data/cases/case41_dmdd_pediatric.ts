import { ClinicalCase } from '../../types/clinical';

export const case41DmddPediatric: ClinicalCase = {
  id: 'case-41-dmdd-pediatric',
  caseNumber: 41,
  title:
    '"He explodes over tiny things four times a week and stays angry all day between outbursts"',
  difficulty: 'Intermediate',
  estimatedMinutes: 20,
  timeBudgetMinutes: 28,
  clinicalDomainTag: 'Pediatric Mood & Disruptive Behavior Disorders',
  chiefComplaint:
    '"My wife and I are walking on eggshells—Leo blows up over homework or a lost Lego four times a week, and even between meltdowns he stays grumpy and wound up all day."',
  patientProfile: {
    name: 'Leo Alvarez (with father, Marco Alvarez)',
    age: 9,
    pronouns: 'he/him',
    occupation: '4th Grade Elementary Student',
    setting: 'Outpatient Child & Adolescent Psychiatry Clinic — Initial Evaluation',
    vitals: {
      bp: '102/64 mmHg',
      hr: '84 bpm',
      rr: '18/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '68 lbs',
      bmi: '16.8',
    },
    initialMSE: {
      appearance: 'Casually dressed in a soccer jersey and sneakers, well-groomed, slumped beside father',
      behavior: 'Fidgeting with zipper, arms crossed, avoids initial eye contact, irritable scowl',
      speech: 'Normal rate and articulation; terse responses initially while father speaks',
      mood: '"Mad that I had to come here"',
      affect: 'Irritable, constricted, mildly defensive, warms briefly when talking about soccer',
      thoughtProcess: 'Linear, concrete, age-appropriate',
      thoughtContent: 'Feels everyone is unfair to him; denies delusions or bizarre preoccupations',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact age-appropriate attention during calm conversation',
      insightJudgment: 'Limited developmental insight; blames triggers on parents and teachers',
    },
  },
  screeningTools: [
    {
      id: 'scr-c41-scared',
      toolName: 'Screen for Child Anxiety Related Emotional Disorders',
      abbreviation: 'SCARED',
      score: '16 / 82',
      severity: 'Below clinical anxiety cutoff (threshold >= 25)',
      status: 'negative',
      availability: 'intake',
      keyFindings: [
        'Mild situational worry about getting into trouble at school',
        'No generalized somatic anxiety, separation panic, or school refusal',
        'Parent and child ratings concordant below clinical threshold',
      ],
      clinicalSignificance:
        'Helps rule out a primary pediatric anxiety disorder as the sole explanation for chronic irritability and explosive outbursts.',
    },
    {
      id: 'scr-c41-vanderbilt',
      toolName: 'NICHQ Vanderbilt Assessment Scale (Parent & Teacher)',
      abbreviation: 'Vanderbilt',
      score: 'Inattention 3/9, Hyperactivity 2/9; ODD/Mood Reactivity 6/8',
      severity: 'Negative for ADHD; elevated chronic irritability and oppositional reactivity',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Does not meet 6/9 threshold for inattention or hyperactivity-impulsivity across settings',
        'Markedly elevated anger, argumentativeness, and temper loss items at home and school',
        'Academic reading and math skills remain at grade level when calm',
      ],
      clinicalSignificance:
        'Differentiates chronic mood dysregulation from primary ADHD, while recognizing that DMDD takes diagnostic precedence over ODD when criteria for both are met.',
    },
    {
      id: 'scr-c41-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Pediatric Screener)',
      abbreviation: 'C-SSRS',
      score: '0 / 6 (Low Risk)',
      severity: 'No suicidal ideation or self-directed harm',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Denies wishes to be dead, active suicidal thoughts, intent, or plan',
        'No self-injurious behavior during or between temper outbursts',
        'Strong family supervision and protective engagement in sports',
      ],
      clinicalSignificance:
        'Documents low acute self-harm risk while establishing a baseline prior to considering behavioral therapy or future pharmacotherapy.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Diagnostic education and pediatric treatment alignment',
    patientPushback:
      '"Wait, so you are saying Leo does not have pediatric bipolar disorder? A parent in my online group said kids who rage like this need lithium right away, otherwise they get worse."',
    options: [
      {
        id: 'close-c41-therapeutic',
        text: '"I can hear how exhausting these past fifteen months have been for your whole family, and it is scary when online groups warn things will get worse. Because Leo has steady day-to-day irritability without high-energy, no-sleep episodes, lithium is not the right or safe fit—instead, parent coaching, emotion-regulation therapy, and school support are the strongest first steps."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          'Marco exhales and nods: "Okay, that actually makes sense because he is never giddy or up all night—he is just mad. Starting with coaching and school support feels a lot less scary than jumping straight to lithium."',
        feedback:
          'Addresses parental fear empathetically, clarifies the key episodic vs. chronic distinction in plain language, and anchors care in evidence-based pediatric first-line interventions.',
      },
      {
        id: 'close-c41-jargon',
        text: '"Per DSM-5-TR criteria for pediatric affective dysregulation, chronic nonepisodic irritability lacks the distinct manic polarity of Pediatric Bipolar I, so psychopharmacologic mood stabilization is not indicated prior to behavioral titration."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          'Marco frowns: "I am sorry, I lost half of that—does that mean we are just supposed to wait until he gets older to get real help?"',
        feedback:
          'Overly technical diagnostic phrasing leaves caregivers confused and feeling dismissed.',
      },
      {
        id: 'close-c41-acquiescent',
        text: '"If you feel strongly that a bipolar mood stabilizer would give your family peace of mind today, we can go ahead and start a low dose of lithium now."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Well, if you think it will stop the yelling by next week, let us try it." (Exposes child to unnecessary toxicity without diagnostic indication.)',
        feedback:
          'Prescribing high-risk mood stabilizers for non-episodic irritability to appease caregiver anxiety violates pediatric safety standards.',
      },
    ],
  },
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-dmdd',
    keyRuleOutIds: ['dx-peds-bipolar1', 'dx-odd', 'dx-adhd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'intent', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-pmt-cbt',
      'wu-school-iep-504',
      'wu-collateral-teacher',
      'wu-baseline-labs',
      'wu-safety-supervision',
    ],
    teachingSummary:
      'Leo meets DSM-5-TR criteria for Disruptive Mood Dysregulation Disorder (DMDD, F34.81): onset at age 7.5 (before age 10, currently 9 years old), 15 months of chronic, persistently irritable/angry mood most of the day nearly every day across home and school, plus severe verbal and behavioral outbursts 4 to 5 times per week with no symptom-free period lasting 3 or more months. Crucially, he has zero distinct episodes of euphoria, grandiosity, or decreased need for sleep, ruling out Pediatric Bipolar I. Under DSM-5-TR hierarchy rules, DMDD supersedes Oppositional Defiant Disorder (ODD). First-line management centers on Parent Management Training (PMT), CBT emotion regulation, and school behavioral supports rather than pediatric lithium.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-dmdd',
      name: 'Disruptive Mood Dysregulation Disorder (DMDD)',
      dsmCode: 'F34.81',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-peds-bipolar1',
      name: 'Bipolar I Disorder, Pediatric Onset',
      dsmCode: 'F31.12',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-odd',
      name: 'Oppositional Defiant Disorder',
      dsmCode: 'F91.3',
      category: 'Disruptive, Impulse-Control, and Conduct Disorders',
    },
    {
      id: 'dx-adhd',
      name: 'Attention-Deficit/Hyperactivity Disorder, Combined Presentation',
      dsmCode: 'F90.2',
      category: 'Neurodevelopmental Disorders',
    },
    {
      id: 'dx-peds-mdd',
      name: 'Major Depressive Disorder, Pediatric Irritability Presentation',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c41-outbursts',
      group: 'DMDD Core Criteria (DSM-5-TR)',
      label: 'Severe recurrent verbal/behavioral outbursts >= 3x/week (4 to 5x/week) out of proportion to trigger',
      linkedClueIds: ['clue-c41-outbursts'],
    },
    {
      id: 'crit-c41-baseline',
      group: 'DMDD Core Criteria (DSM-5-TR)',
      label: 'Persistently irritable/angry baseline mood most of the day, nearly every day between outbursts',
      linkedClueIds: ['clue-c41-irritable-baseline'],
    },
    {
      id: 'crit-c41-duration',
      group: 'DMDD Core Criteria (DSM-5-TR)',
      label: 'Duration >= 12 months (15 months) without >= 3 consecutive symptom-free months',
      linkedClueIds: ['clue-c41-timeline-15mo', 'clue-c41-no-remission'],
    },
    {
      id: 'crit-c41-settings',
      group: 'Setting & Age Requirements',
      label: 'Present in >= 2 settings (home & school) with onset before age 10 (age 7.5, now 9)',
      linkedClueIds: ['clue-c41-two-settings'],
    },
    {
      id: 'crit-c41-no-mania',
      group: 'Bipolar Rule-Out',
      label: 'No distinct >= 1-day/4-day episodes of euphoria, grandiosity, or decreased need for sleep',
      linkedClueIds: ['clue-c41-no-mania', 'clue-c41-normal-sleep'],
    },
    {
      id: 'crit-c41-safety',
      group: 'Safety & Developmental Assessment',
      label: 'Assessed self-harm, aggression toward peers/family, lethal means, and protective factors',
      linkedClueIds: ['clue-c41-no-si', 'clue-c41-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-pmt-cbt',
      label: 'Refer for evidence-based Parent Management Training (PMT) and child CBT for anger/emotion regulation',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Psychosocial interventions (PMT + CBT) are first-line treatment for DMDD, reducing family coercive cycles and teaching distress tolerance.',
    },
    {
      id: 'wu-school-iep-504',
      label: 'Coordinate school behavioral intervention plan (504/IEP emotional regulation accommodations)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Consistent de-escalation cues across both home and school are essential because outbursts occur in both environments.',
    },
    {
      id: 'wu-collateral-teacher',
      label: 'Obtain signed release for 4th-grade teacher behavioral logs and pediatric primary care records',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Teacher collateral confirms cross-setting impairment and tracks response to school-based interventions.',
    },
    {
      id: 'wu-baseline-labs',
      label: 'Coordinate routine pediatric physical exam with TSH, CBC, CMP, and vision/hearing check',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Rules out occult thyroid dysfunction, anemia, or sensory/sleep contributors to chronic irritability before any medication decisions.',
    },
    {
      id: 'wu-safety-supervision',
      label: 'Establish home de-escalation plan, safe-storage review (locked meds/sharp objects), and 2-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Even at low suicide risk, property destruction and impulsive rages warrant structured parental safety planning and close monitoring.',
    },
    {
      id: 'wu-lithium-bipolar',
      label: 'Diagnose Pediatric Bipolar I and initiate Lithium Carbonate 300 mg BID today',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated without episodic mania; chronic non-episodic irritability (DMDD) does not respond preferentially to lithium and carries renal/thyroid toxicity.',
    },
    {
      id: 'wu-stimulant-mono',
      label: 'Start immediate-release mixed amphetamine salts for presumed primary ADHD',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Patient does not meet ADHD criteria on history or Vanderbilt; an unopposed stimulant without addressing DMDD may worsen irritability and insomnia.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c41-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thank you both for coming in today. Marco, can you walk me through what has been happening with Leo—and Leo, I want to hear your side too—over the past year or so?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Marco: "It has been a tough fifteen months. He gets set off really easily at home and school, and we cannot seem to calm him down." Leo shrugs: "They yell at me for nothing."',
        open: 'Marco: "About fifteen months ago, midway through third grade, it felt like a switch flipped. Four or five times a week he has massive meltdowns over tiny things—like a broken pencil tip—and even afterward he stays irritable." Leo mutters: "Everyone just bosses me around and nothing feels fair."',
      },
      revealedClues: [
        {
          id: 'clue-c41-timeline-15mo',
          label: '15-month history starting around age 7.5 (mid-3rd grade) of severe reactivity',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Leo glances up briefly when invited to share his side, then crosses his arms.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended Onset & Child-Parent Alliance',
      clinicalRationale:
        'Inviting both caregiver and child perspectives establishes alliance early and anchors the 15-month onset prior to age 10.',
    },
    {
      id: 'q-c41-hpi-outbursts',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me about what one of those big blowups looks like from start to finish, and how many days a week they happen.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-hpi-open'],
        hint: 'Start with the open-ended family history first.',
      },
      responses: {
        guarded:
          'Marco: "He screams, throws things in his room, and slams doors about four times a week."',
        open: 'Marco: "Four to five times a week, if his shoelace knots or we say screen time is over, he screams at the top of his lungs, throws his backpack or shoes, and kicks his bedroom door for twenty to thirty minutes. It is way bigger than what actually happened."',
      },
      revealedClues: [
        {
          id: 'clue-c41-outbursts',
          label: 'Severe verbal/behavioral temper outbursts 4-5x/week, grossly out of proportion',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-dmdd', 'dx-odd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Quantifies DMDD Criterion A and B: severe verbal/behavioral outbursts occurring 3 or more times weekly.',
    },
    {
      id: 'q-c41-hpi-between',
      category: 'HPI & Symptoms',
      promptText:
        'Between those big blowups—say on a regular Tuesday afternoon when nothing big went wrong—what is Leo\'s baseline mood like?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-hpi-outbursts'],
        hint: 'Clarify the temper outbursts first before exploring baseline mood between them.',
      },
      responses: {
        guarded:
          'Marco: "He is pretty grumpy most of the time, even when things are quiet."',
        open: 'Marco: "That is the hardest part—he does not bounce back to cheerful. Most of the day, almost every day, he is visibly angry, scowling, snapping at his little sister, and looking like he is ready to fight. Leo, do you feel mad inside most days?" Leo nods quietly: "Yeah. Like my chest is tight all the time."',
      },
      revealedClues: [
        {
          id: 'clue-c41-irritable-baseline',
          label: 'Persistently irritable/angry baseline mood most of the day nearly every day between outbursts',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: ['dx-odd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Leo nods softly when asked about feeling mad inside; shoulders drop slightly.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Chronic Irritable Baseline Between Outbursts',
      clinicalRationale:
        'Persistent angry/irritable mood between outbursts (Criterion D) is mandatory for DMDD and distinguishes it from intermittent explosive outbursts or simple oppositional defiance.',
    },
    {
      id: 'q-c41-hpi-settings',
      category: 'HPI & Symptoms',
      promptText:
        'Where do these blowups and the grumpy mood show up—just at home with you, or also at school, soccer, or with friends?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Marco: "Mostly at home, though his teacher has called us a few times too."',
        open: 'Marco: "Definitely at home and at school—his fourth-grade teacher emailed three times this month about him flipping his desk chair over a math worksheet and snapping at classmates. On the soccer field he mostly holds it together during games, though he gets angry on the bench."',
      },
      revealedClues: [
        {
          id: 'clue-c41-two-settings',
          label: 'Symptoms observed across >= 2 settings (home & 4th-grade classroom; mild with peers)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms DMDD Criterion F: symptoms must be present in at least two of three settings (home, school, peers) and severe in at least one.',
    },
    {
      id: 'q-c41-hpi-attention',
      category: 'HPI & Symptoms',
      promptText:
        'When Leo is calm—like reading a comic or playing a board game—can he sit still and focus, or has he always been hyperactive and distractible since kindergarten?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Marco: "He focuses fine when he is not mad. He did great in first and second grade."',
        open: 'Marco: "Before age seven he could build Lego sets for an hour straight, and his first- and second-grade report cards praised his focus. He only gets distracted now when he is frustrated or storming out of class."',
      },
      revealedClues: [
        {
          id: 'clue-c41-no-adhd',
          label: 'Intact attention when calm; no early-childhood hyperactivity/inattention before age 7.5',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: ['dx-adhd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out primary ADHD by documenting intact sustained attention when euthymic and absence of early developmental hyperactive-impulsive baseline.',
    },
    {
      id: 'q-c41-hpi-leading-discipline',
      category: 'HPI & Symptoms',
      promptText:
        'Nine-year-olds push boundaries—do you think these blowups mainly happen because you and your wife are not strict enough with consequences?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Marco stiffens: "We have tried timeouts, taking away his Switch, reward charts—nothing changes."',
        open: 'Marco looks hurt: "Believe me, we are not letting him run the house. Timeouts and consequences only make him escalate for forty minutes."',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Blaming caregivers damages alliance and overlooks neurodevelopmental/affective dysregulation that requires specialized PMT rather than harsher punishment.',
    },

    // Mood & Mania (6)
    {
      id: 'q-c41-mood-highs',
      category: 'Mood & Mania',
      promptText:
        'Have there ever been stretches of a day or more where Leo seemed the opposite of irritable—unusually giddy, silly, overconfident, or acting like he had superpowers?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-hpi-open'],
        hint: 'Establish the baseline history before screening for episodic mania.',
      },
      responses: {
        guarded:
          'Marco: "No, never giddy or acting invincible. He is pretty much irritable or neutral."',
        open: 'Marco: "Never. Even on his birthday or Christmas, he does not get weirdly euphoric or grandiose. His problem is the exact opposite—he stays stuck in frustration and anger, not high energy."',
      },
      revealedClues: [
        {
          id: 'clue-c41-no-mania',
          label: 'Zero distinct episodes of euphoria, grandiosity, or elevated manic mood',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: ['dx-peds-bipolar1'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Rule Out Pediatric Bipolar Mania',
      clinicalRationale:
        'THE key differential pivot: absence of distinct episodic mania/hypomania separates DMDD from Pediatric Bipolar Disorder.',
    },
    {
      id: 'q-c41-mood-sleep',
      category: 'Mood & Mania',
      promptText:
        'What does Leo\'s sleep look like—has he ever stayed up most of the night wide awake and energized, needing only three or four hours of sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-mood-highs'],
        hint: 'Screen for elevated mood episodes first.',
      },
      responses: {
        guarded:
          'Marco: "No, he sleeps about nine hours once he settles down at bedtime."',
        open: 'Marco: "Sometimes he argues about turning off the light at 8:30, but once asleep he sleeps solidly until 6:45 a.m. and still gets cranky if woken early. Never those wired, sleepless nights."',
      },
      revealedClues: [
        {
          id: 'clue-c41-normal-sleep',
          label: 'Normal 9-hour sleep duration; no decreased need for sleep',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: ['dx-peds-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Decreased need for sleep is a hallmark discriminator of pediatric mania; normal sleep architecture strongly argues against Bipolar I.',
    },
    {
      id: 'q-c41-mood-remission',
      category: 'Mood & Mania',
      promptText:
        'Over the past fifteen months, has Leo ever had a peaceful stretch—like two or three months in a row—where the daily irritability and weekly blowups completely went away?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-hpi-between'],
        hint: 'Clarify baseline irritability between outbursts first.',
      },
      responses: {
        guarded:
          'Marco: "Maybe a good weekend here and there, never a few months."',
        open: 'Marco: "Even during summer break without homework, the longest calm stretch we ever got was maybe ten days before the daily irritability and blowups came right back."',
      },
      revealedClues: [
        {
          id: 'clue-c41-no-remission',
          label: 'Never symptom-free for >= 3 consecutive months across 15-month course',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies DMDD Criterion E: symptoms present for >= 12 months without a symptom-free interval of >= 3 consecutive months.',
    },
    {
      id: 'q-c41-mood-speech-racing',
      category: 'Mood & Mania',
      promptText:
        'During good weeks or bad weeks, does Leo ever talk a mile a minute, jump from topic to topic, or try to take on risky stunts?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-mood-highs'],
        minRapport: 52,
        hint: 'Build moderate rapport and screen for mood elevations first.',
      },
      responses: {
        guarded:
          'Marco: "No, he is actually pretty quiet unless he is yelling."',
        open: 'Marco: "No pressured speech, no flight of ideas, and no reckless stunts. When he is calm he plays video games or builds models quietly."',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Further rules out manic flight of ideas, pressured speech, and hyperactive goal-directed risk-taking.',
    },
    {
      id: 'q-c41-mood-sadness',
      category: 'Mood & Mania',
      promptText:
        'Leo, besides feeling mad or annoyed, do you ever feel really sad, cry a lot, or stop wanting to play soccer with your friends?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Leo: "I still like soccer. I just get mad when kids don\'t pass."',
        open: 'Leo: "I love soccer and riding bikes with my friend Sam. I don\'t feel sad very much—mostly I just feel mad really fast and then tired afterward."',
      },
      revealedClues: [
        {
          id: 'clue-c41-no-mde',
          label: 'Preserved enjoyment of soccer and peer play; no pervasive sadness or anhedonia',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: ['dx-peds-mdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Leo sits forward and smiles briefly when talking about soccer with his friend Sam.',
      rubricWeight: 'high',
      clinicalRationale:
        'Preserved hedonic capacity rules out a discrete Major Depressive Episode, favoring DMDD.',
    },
    {
      id: 'q-c41-mood-leading-bipolar',
      category: 'Mood & Mania',
      promptText:
        'So when Leo screams and throws his backpack, he is basically cycling into a manic episode every couple of days?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-hpi-outbursts'],
        hint: 'Relevant only after outburst pattern is described.',
      },
      responses: {
        guarded:
          'Marco looks alarmed: "Is that what this is—mania? That is what I was terrified of."',
        open: 'Marco shakes his head: "Wait—I thought mania meant not sleeping and feeling high? He just gets furious for twenty minutes and stays grumpy."',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Mislabeling non-episodic temper outbursts as "rapid-cycling mania" is a classic clinical error that leads to overdiagnosis of pediatric bipolar disorder.',
    },

    // Safety & Risk (5)
    {
      id: 'q-c41-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Leo, sometimes when kids feel angry or overwhelmed all the time, they might have thoughts about hurting themselves or wishing they were not here. Has anything like that ever crossed your mind?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Leo shakes his head: "No, I don\'t want to hurt myself."',
        open: 'Leo looks serious: "No, I never thought about dying or hurting myself. I just go to my room and punch my pillow until I cool down." Marco adds: "We have never heard him say anything suicidal either."',
      },
      revealedClues: [
        {
          id: 'clue-c41-no-si',
          label: 'Child and father deny suicidal ideation, death wishes, or self-injurious behavior',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Pediatric Suicide & Self-Harm Screen',
      clinicalRationale:
        'Mandatory safety assessment in chronic pediatric irritability, as DMDD carries longitudinal risk for depression and suicidality.',
    },
    {
      id: 'q-c41-safety-aggression',
      category: 'Safety & Risk',
      promptText:
        'During his worst blowups, has Leo ever hit, bitten, or physically hurt you, his sister, a teacher, or a pet—or is it mostly yelling and throwing objects?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-safety-si'],
        hint: 'Screen for self-harm first, then assess outward physical aggression.',
      },
      responses: {
        guarded:
          'Marco: "He throws shoes or kicks the door, not people."',
        open: 'Marco: "He has never hurt our dog or hit a teacher. Once he shoved his little sister\'s shoulder when she grabbed his controller, and mostly he throws objects at walls or kicks his door. No weapons or cruelty to animals."',
      },
      revealedClues: [
        {
          id: 'clue-c41-aggression-scope',
          label: 'Property-directed outbursts (throwing shoes/kicking doors); no severe physical injury or animal cruelty',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Differentiates DMDD behavioral outbursts from severe Conduct Disorder physical violence and assesses household safety.',
    },
    {
      id: 'q-c41-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Just as a standard safety check for every family, do you keep any firearms, sharp tools, or medications where Leo could reach them if he got furious?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-safety-si'],
        hint: 'Complete direct risk screening first.',
      },
      responses: {
        guarded:
          'Marco: "No guns in the house. Medications are in the bathroom cabinet."',
        open: 'Marco: "Zero firearms in our home. Our prescription meds are on a high kitchen shelf, though we can easily put them in a lockbox so nothing is accessible during a meltdown."',
      },
      revealedClues: [
        {
          id: 'clue-c41-means-safe',
          label: 'No firearms at home; family agreeable to locking household medications',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Routine lethal-means safety counseling protects impulsive youth from opportunistic self-harm during severe rages.',
    },
    {
      id: 'q-c41-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Leo, what helps you feel safest and calmest when you start getting mad—and who helps you best at home or school?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'Leo: "Punching my pillow or shooting soccer balls outside."',
        open: 'Leo: "My dad sitting on the porch with me after I cool off, or kicking my soccer ball in the yard. At school, Ms. Kim lets me sit in the quiet reading corner for five minutes."',
      },
      revealedClues: [
        {
          id: 'clue-c41-protective',
          label: 'Protective factors: responsive parents, soccer outlet, supportive teacher quiet-corner strategy',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Leo makes steady eye contact while describing cooling off on the porch with his dad.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies concrete de-escalation anchors and protective relationships for the behavioral safety plan.',
    },
    {
      id: 'q-c41-safety-intent-check',
      category: 'Safety & Risk',
      promptText:
        'Marco, has Leo ever talked about running away, making threats with an object, or having a plan to seriously hurt someone?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-c41-safety-aggression'],
        hint: 'Follow up after assessing physical aggression.',
      },
      responses: {
        guarded:
          'Marco: "No, never threatened anyone with an object or tried to run away."',
        open: 'Marco: "No—after twenty minutes he usually cries, feels embarrassed, and apologizes. Never any intent or plan to seriously injure anyone."',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms absence of predatory intent, weapon threats, or elopement risk, supporting outpatient disposition.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-c41-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'Leo, sometimes kids tell me their brain plays tricks on them—like hearing a voice when nobody is in the room, or seeing shadows move. Has that ever happened to you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Leo: "No, that is weird. Just my own thoughts."',
        open: 'Leo: "No, never heard voices or seen anything weird. I just get super loud inside my head when someone tells me what to do."',
      },
      revealedClues: [
        {
          id: 'clue-c41-no-psychosis',
          label: 'Denies auditory/visual hallucinations or paranoid ideation',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-peds-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out pediatric psychotic symptoms or psychotic mania.',
    },
    {
      id: 'q-c41-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Has anything scary, upsetting, or unsafe happened to Leo at school, with peers, or in the family—like bullying or major losses—around when this started?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Marco: "No abuse or major trauma. He does complain about one kid teasing him at recess sometimes."',
        open: 'Marco: "No abuse, domestic conflict, or bereavement. He gets teased occasionally at recess for getting mad easily, which fuels his anger, but no nightmares, flashbacks, or trauma avoidance."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for maltreatment, bullying, and PTSD as alternative drivers of pediatric hyperarousal and outbursts.',
    },
    {
      id: 'q-c41-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Leo, do you hear voices from the TV telling you to break your bedroom door?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Leo glares: "No! I am not crazy!" Marco looks uncomfortable.',
        open: 'Leo pulls his hood up: "Why would you even ask me that? I just get mad!"',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing, abrupt phrasing alienates both the 9-year-old child and his caregiver.',
    },

    // Medical & Substance (4)
    {
      id: 'q-c41-med-dev-neuro',
      category: 'Medical & Substance',
      promptText:
        'How were Leo\'s early developmental milestones—speech, walking, ear infections—and has he ever had head injuries, seizures, or tics?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Marco: "Normal pregnancy and milestones. No head injuries or seizures."',
        open: 'Marco: "Full-term delivery, walked at 12 months, spoke in full sentences by age two. No concussions, seizures, tics, or autism spectrum concerns—he makes great eye contact and shares interests when calm."',
      },
      revealedClues: [
        {
          id: 'clue-c41-normal-dev',
          label: 'Normal developmental milestones; no head trauma, seizures, or ASD traits',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out autism spectrum disorder (exclusion criterion for DMDD if outbursts occur solely in ASD context) and neurologic causes.',
    },
    {
      id: 'q-c41-med-sleep-thyroid',
      category: 'Medical & Substance',
      promptText:
        'Any loud snoring, gasping in sleep, vision/hearing complaints, or physical changes like weight shifts or thyroid symptoms?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Marco: "No snoring or thyroid issues. Pediatrician saw him six months ago and he was healthy."',
        open: 'Marco: "Quiet sleeper, no snoring or restless legs. Normal growth curve, good appetite, no headaches or neck swelling—though he has not had routine bloodwork yet."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for pediatric obstructive sleep apnea and endocrine mimics of daytime irritability.',
    },
    {
      id: 'q-c41-med-caffeine-meds',
      category: 'Medical & Substance',
      promptText:
        'Is Leo taking any daily medications, allergy/asthma inhalers, herbal gummies, or drinking soda or caffeinated drinks?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'Marco: "No medications and no soda."',
        open: 'Marco: "Zero prescription meds, steroids, or stimulants, and we keep him off caffeine completely—just water and milk."',
      },
      revealedClues: [
        {
          id: 'clue-c41-no-meds',
          label: 'Medication-naive; no steroids, stimulants, or caffeine driving irritability',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out iatrogenic irritability from corticosteroids, decongestants, stimulants, or caffeine.',
    },
    {
      id: 'q-c41-med-cereal-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What exact brand of cereal or breakfast bars does Leo eat before catching the school bus?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded:
          'Marco: "Oatmeal or toast usually."',
        open: 'Marco: "Plain oatmeal and fruit—I do not think breakfast food is causing four blowups a week."',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield dietary detail wastes limited OSCE interview time without informing differential diagnosis.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-c41-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in the family—parents, aunts, uncles, or grandparents—have a history of depression, anxiety, ADHD, or bipolar disorder?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate alliance with father before asking sensitive family psychiatric history.',
      },
      responses: {
        guarded:
          'Marco: "My wife had mild postpartum anxiety, nothing major."',
        open: 'Marco: "My wife had mild anxiety after our daughter was born, and I had some depression in my twenties that responded well to therapy. Nobody in either family has bipolar disorder or psychosis."',
      },
      revealedClues: [
        {
          id: 'clue-c41-fam-no-bp',
          label: 'Family history of unipolar depression/anxiety; zero family history of bipolar disorder',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: ['dx-peds-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Longitudinal evidence links DMDD more strongly to family history of unipolar depressive/anxiety disorders than bipolar disorder.',
    },
    {
      id: 'q-c41-fam-responses',
      category: 'Psychosocial & Family',
      promptText:
        'When Leo starts escalating over homework or chores, how do you and your wife usually respond in the moment?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Marco: "Sometimes we yell back, or we give in just to stop the screaming."',
        open: 'Marco sighs: "Honestly, by Thursday night I am exhausted, so sometimes I yell louder to shut it down, and other times my wife gives him back his tablet just to stop him from waking his sister. We know we are inconsistent."',
      },
      revealedClues: [
        {
          id: 'clue-c41-coercive-cycle',
          label: 'Inconsistent parental escalation/accommodation inadvertently reinforcing outbursts (PMT target)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-dmdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies modifiable family reinforcement patterns directly targeted by Parent Management Training (PMT).',
    },
    {
      id: 'q-c41-fam-academics',
      category: 'Psychosocial & Family',
      promptText:
        'How is Leo doing academically in fourth grade—are reading and math on track, or has he ever been tested for a learning disability?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Marco: "His grades are mostly Bs, just conduct notes."',
        open: 'Marco: "His reading and math test scores are actually above grade level, so there is no learning disability. The teacher\'s only concern is emotional outbursts when he makes a mistake."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out occult learning disorder driving school-only homework frustration.',
    },
  ],
};
