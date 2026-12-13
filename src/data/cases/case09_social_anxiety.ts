import { ClinicalCase } from '../../types/clinical';

export const case09SocialAnxiety: ClinicalCase = {
  id: 'case-09-social-anxiety',
  caseNumber: 9,
  title: '"I get completely paralyzed before team presentations"',
  difficulty: 'Foundational',
  estimatedMinutes: 14,
  timeBudgetMinutes: 20,
  clinicalDomainTag: 'Anxiety Disorders — Social Anxiety vs. Panic/GAD',
  chiefComplaint:
    '"I get completely paralyzed before team presentations—my face burns red, my hands shake, and I just turned down a promotion because of it."',
  patientProfile: {
    name: 'Priya Nair',
    age: 23,
    pronouns: 'she/her',
    occupation: 'Junior Financial Analyst',
    setting: 'Outpatient Behavioral Health Clinic — New Intake',
    vitals: {
      bp: '118/72 mmHg',
      hr: '82 bpm',
      rr: '16/min',
      temp: '98.3°F (36.8°C)',
      spo2: '99% RA',
      weight: '126 lbs',
      bmi: '21.4',
    },
    initialMSE: {
      appearance: 'Well-groomed business-casual blazer and slacks, neat ponytail',
      behavior: 'Polite, slightly tense posture, avoids sustained eye contact initially, clasps hands tightly',
      speech: 'Soft, articulate, slightly rapid when describing workplace meetings',
      mood: '"Embarrassed and frustrated with myself"',
      affect: 'Anxious, constricted initially, warms appropriately with reassurance',
      thoughtProcess: 'Linear, logical, goal-directed',
      thoughtContent: 'Preoccupied with fear of blushing, shaking, or looking incompetent in front of peers; no delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact attention and recall',
      insightJudgment: 'Good; recognizes fear is excessive compared to actual threat and actively seeks care',
    },
  },
  screeningTools: [
    {
      id: 'scr-c09-spin',
      toolName: 'Social Phobia Inventory',
      abbreviation: 'SPIN',
      score: '46 / 68',
      severity: 'Severe social anxiety (cutoff >= 19)',
      status: 'positive',
      keyFindings: [
        'High fear and avoidance ratings for team presentations, speaking with supervisors, and eating in the office breakroom',
        'Maximal autonomic distress endorsement: facial/neck blushing, trembling hands, sweating, and voice quivering when scrutinized',
        'Occupational impairment directly evidenced by declining a recent promotion to avoid public briefings',
      ],
      clinicalSignificance:
        'Quantifies severe Social Anxiety Disorder driven by fear of visible somatic anxiety and negative evaluation, guiding CBT exposure and SSRI or PRN propranolol consideration.',
    },
    {
      id: 'scr-c09-lsas',
      toolName: 'Liebowitz Social Anxiety Scale',
      abbreviation: 'LSAS',
      score: '84 / 144',
      severity: 'Severe generalized social anxiety (Fear 44, Avoidance 40)',
      status: 'positive',
      keyFindings: [
        'Marked fear and avoidance across performance domains (presentations, speaking in meetings, being observed typing)',
        'Elevated avoidance of workplace social interactions (networking mixers, breakroom dining) paired with covert safety behaviors',
        'Comfortable on crowded commuter trains when anonymous and warm with close friends, separating SAD from Agoraphobia and Avoidant PD',
      ],
      clinicalSignificance:
        'Distinguishes generalized performance and interactional avoidance from Agoraphobia or GAD and establishes a detailed fear-and-avoidance hierarchy for CBT exposure.',
    },
    {
      id: 'scr-c09-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '6 / 27',
      severity: 'Mild secondary depressive symptoms',
      status: 'borderline',
      keyFindings: [
        'Endorses mild situational frustration, tearfulness after turning down the promotion, and pre-presentation sleep disruption',
        'Preserves hedonic capacity for weekend runs, baking, roommates, and partner with normal baseline sleep and appetite',
        'Item 9 (suicidal ideation) = 0; denies lifetime self-harm or hopelessness',
      ],
      clinicalSignificance:
        'Confirms mild situational demoralization below the Major Depressive Episode threshold, keeping primary diagnostic and therapeutic focus on Social Anxiety Disorder.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-sad',
    keyRuleOutIds: ['dx-panic-agora', 'dx-gad', 'dx-avpd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-lsas-screen',
      'wu-cbt-exposure',
      'wu-ssri-firstline',
      'wu-propranolol-prn',
      'wu-psychoed-followup',
    ],
    teachingSummary:
      'Priya meets DSM-5-TR criteria for Social Anxiety Disorder (F40.10): >4 years of intense, disproportionate fear of negative evaluation and humiliation during social/performance situations (presentations, speaking up in meetings, eating/signing in front of others), accompanied by prominent autonomic arousal (blushing, trembling) and avoidance severe enough to decline a promotion. Warm, reciprocal close friendships and comfort in crowded spaces when unobserved rule out Avoidant Personality Disorder and Agoraphobia, while lack of unprovoked out-of-the-blue panic attacks and lack of pervasive non-social worry rule out Panic Disorder and GAD.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-sad',
      name: 'Social Anxiety Disorder (Social Phobia)',
      dsmCode: 'F40.10',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-panic-agora',
      name: 'Panic Disorder with Agoraphobia',
      dsmCode: 'F41.0 / F40.00',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-avpd',
      name: 'Avoidant Personality Disorder',
      dsmCode: 'F60.6',
      category: 'Personality Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Mild',
      dsmCode: 'F32.0',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-sad-fear',
      group: 'Social Anxiety Criteria (DSM-5-TR)',
      label: 'Marked fear of scrutiny and humiliation in meetings/presentations (>= 6 months; 4+ years)',
      linkedClueIds: ['clue-4yr-timeline', 'clue-fear-scrutiny'],
    },
    {
      id: 'crit-sad-autonomic',
      group: 'Social Anxiety Criteria (DSM-5-TR)',
      label: 'Feared blushing, trembling, and voice shaking when observed by others',
      linkedClueIds: ['clue-blushing-tremor'],
    },
    {
      id: 'crit-sad-avoid',
      group: 'Social Anxiety Criteria (DSM-5-TR)',
      label: 'Avoidance causing occupational impairment (turned down promotion)',
      linkedClueIds: ['clue-declined-promo'],
    },
    {
      id: 'crit-ro-panic',
      group: 'Differential Rule-Outs',
      label: 'No uncued panic attacks; comfortable in crowded stores when unobserved (rules out Panic/Agoraphobia)',
      linkedClueIds: ['clue-no-uncued-panic'],
    },
    {
      id: 'crit-ro-gad',
      group: 'Differential Rule-Outs',
      label: 'Calm when working independently; worry restricted to social evaluation (rules out GAD)',
      linkedClueIds: ['clue-non-social-calm'],
    },
    {
      id: 'crit-ro-avpd',
      group: 'Differential Rule-Outs',
      label: 'Maintains warm close friendships and dates (rules out pervasive AvPD)',
      linkedClueIds: ['clue-close-friends'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Medical',
      label: 'Denies SI/intent; recent normal TSH; no alcohol dependence',
      linkedClueIds: ['clue-no-si', 'clue-normal-thyroid'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-lsas-screen',
      label: 'Administer Liebowitz Social Anxiety Scale (LSAS) and GAD-7/PHQ-9 baseline ratings',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Measures baseline fear vs. avoidance across performance and social interaction domains and monitors treatment response.',
    },
    {
      id: 'wu-cbt-exposure',
      label: 'Refer for Cognitive Behavioral Therapy (CBT) focused on graduated social exposure and cognitive restructuring',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'First-line psychotherapy for Social Anxiety Disorder; targets safety behaviors, post-event rumination, and fear of blushing/scrutiny.',
    },
    {
      id: 'wu-ssri-firstline',
      label: 'Discuss initiating first-line SSRI (e.g., Sertraline or Escitalopram) for generalized social anxiety',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'SSRIs are FDA-approved first-line pharmacotherapy for Social Anxiety Disorder when avoidance impairs career functioning.',
    },
    {
      id: 'wu-propranolol-prn',
      label: 'Consider low-dose PRN Propranolol (10–20 mg) prior to scheduled presentations after screening for asthma/bradycardia',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Beta-blockers blunt peripheral autonomic symptoms (tremor, tachycardia, voice quiver) during discrete performance anxiety.',
    },
    {
      id: 'wu-psychoed-followup',
      label: 'Provide psychoeducation on the anxiety-avoidance loop and schedule 3-to-4-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Frames how avoidance temporarily lowers anxiety while strengthening long-term fear, supporting engagement in CBT and follow-up.',
    },
    {
      id: 'wu-benzo-scheduled',
      label: 'Start scheduled Clonazepam 1 mg twice daily indefinitely to eliminate all meeting anxiety',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Scheduled benzodiazepine monotherapy risks physiological dependence, cognitive blunting at work, and interferes with CBT extinction learning.',
    },
    {
      id: 'wu-permanent-excuse',
      label: 'Write an indefinite workplace accommodation excusing her from all verbal meetings permanently',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Permanent total avoidance reinforces social anxiety and cements occupational disability rather than supporting graduated exposure.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Welcome, Priya. Tell me what has been happening around these presentations and what brought you in now.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'I just freeze up whenever I have to speak in meetings. Last week I turned down a promotion because it requires weekly client briefings.',
        open: 'Honestly, turning down that promotion last week was my breaking point. I worked so hard for my finance degree, yet whenever all eyes turn to me in a team meeting my mind goes blank, my face catches fire, and I look completely incompetent.',
      },
      revealedClues: [
        {
          id: 'clue-declined-promo',
          label: 'Turned down career promotion specifically to avoid team/client presentations',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Cheeks flush slightly and fingers twist her badge lanyard as she mentions the promotion.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Career Impact',
      clinicalRationale:
        'Establishes chief complaint, personal meaning, and clinically significant occupational impairment.',
    },
    {
      id: 'q-hpi-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'How far back does this go—when did you first notice feeling this way in front of groups?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Since college, so at least four or five years. It got worse when I started my corporate job.',
        open: 'At least four or five years. In college seminars I used to drop classes if the syllabus listed group presentations, or sit in the back hoping nobody called on me. Starting this analyst job a year ago just put me under a spotlight.',
      },
      revealedClues: [
        {
          id: 'clue-4yr-timeline',
          label: '4–5 year chronic course beginning in college (far exceeds 6-month threshold)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes chronicity (>=6 months required for SAD) and typical late-adolescence/early-adult trajectory.',
    },
    {
      id: 'q-hpi-somatic',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through what happens in your body right before and during a meeting when it is your turn to speak.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Ask her open-ended story first.',
      },
      responses: {
        guarded:
          'My heart pounds, my face turns bright red, and my hands shake if I hold papers.',
        open: 'Two days before a briefing my stomach is in knots. Once I start talking, my neck and cheeks flush hot red, my hands tremble so badly I cannot hold my laser pointer, and my voice cracks—which makes me panic that everyone can see me sweating.',
      },
      revealedClues: [
        {
          id: 'clue-blushing-tremor',
          label: 'Marked autonomic performance symptoms: blushing, hand tremor, voice quiver',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies visible autonomic signs (blushing, trembling) that drive fear of negative evaluation and inform PRN beta-blocker considerations.',
    },
    {
      id: 'q-hpi-other-social',
      category: 'HPI & Symptoms',
      promptText:
        'Is it only formal presentations, or do everyday situations—like eating in the breakroom, making small talk, or signing your name while someone watches—trigger that too?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Breakroom lunches and networking mixers are tough too—I mostly eat at my desk.',
        open: 'It is broader than just slideshows. I avoid the office breakroom because I hate eating while coworkers watch me, I skip networking mixers, and even typing in front of my manager makes my fingers freeze up.',
      },
      revealedClues: [
        {
          id: 'clue-generalized-social',
          label: 'Fear extends across presentations, breakroom dining, and being observed working',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes generalized Social Anxiety Disorder (multiple social/observation domains) from performance-only specifier.',
    },
    {
      id: 'q-hpi-leading-panic',
      category: 'HPI & Symptoms',
      promptText:
        'Those physical rushes sound like random panic attacks—so do these attacks hit you out of nowhere even when you are alone at home?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded:
          'No, I do not really get them at home alone.',
        open: 'No, you are misunderstanding—I am completely fine in my apartment. It only happens when people are watching or judging me.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Leading the patient toward uncued Panic Disorder misinterprets cued social anxiety and signals poor listening.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-non-social-worry',
      category: 'Mood & Mania',
      promptText:
        'When you are working independently on spreadsheets at your desk with headphones on, or spending a quiet weekend at home, how anxious do you feel?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Honestly, I feel totally calm when nobody is watching me work.',
        open: 'I actually love crunching numbers alone with headphones on—zero anxiety. I do not worry constantly about money, health, or world news like my sister does; my anxiety is 100% about being watched or judged.',
      },
      revealedClues: [
        {
          id: 'clue-non-social-calm',
          label: 'Calm during independent work; worry restricted to social evaluation (rules out GAD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Differential: Social Fear vs. Pervasive GAD',
      clinicalRationale:
        'Key differential pivot: in GAD, worry is pervasive across multiple domains; in SAD, anxiety is confined to social/performance scrutiny.',
    },
    {
      id: 'q-mood-depression-screen',
      category: 'Mood & Mania',
      promptText:
        'Since turning down the promotion, have you felt persistently down, hopeless, or lost interest in things you enjoy outside work?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Just disappointed in myself about work, not depressed overall.',
        open: 'I felt really frustrated and cried after turning down the role, sure, but I still love weekend runs, baking, and laughing with my roommates. My sleep and appetite are normal unless I have a presentation the next day.',
      },
      revealedClues: [
        {
          id: 'clue-no-mde',
          label: 'Situational frustration without pervasive anhedonia or neurovegetative MDE',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out comorbid Major Depressive Disorder as the primary driver of avoidance.',
    },
    {
      id: 'q-mood-rumination',
      category: 'Mood & Mania',
      promptText:
        'After a meeting ends, what goes through your mind later that evening?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I beat myself up over every awkward pause or mistake I made.',
        open: 'I replay the whole twenty minutes in my head like a cringe reel—convinced my VP noticed my hands shaking and now thinks I do not belong on the team.',
      },
      revealedClues: [
        {
          id: 'clue-post-event-rumination',
          label: 'Intense post-event rumination over perceived social flaws',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles ruefully and nods rapidly when describing post-meeting mental replays.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies post-event processing, a core cognitive maintenance factor targeted in CBT for social anxiety.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had multi-day stretches of feeling unusually wired, needing almost no sleep, or talking non-stop without feeling anxious?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'Never. Even on high-energy weekends I sleep seven to eight hours normally.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out bipolar spectrum illness prior to initiating an SSRI.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When the embarrassment or career frustration gets overwhelming, have you ever had thoughts of hurting yourself or wishing you weren\'t here?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never—I feel mad at myself for holding my career back, not hopeless about living. I definitely want to stay around and build a life.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies lifetime suicidal ideation, self-harm, or hopelessness',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Baseline Suicide & Self-Harm Screen',
      clinicalRationale:
        'Mandatory safety assessment in every psychiatric intake, even in routine outpatient anxiety presentations.',
    },
    {
      id: 'q-safety-intent-means',
      category: 'Safety & Risk',
      promptText:
        'Just to be thorough, have you ever had any past self-harm urges or access to firearms or unsafe medications at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Complete the initial suicidal ideation screen first.',
      },
      responses: {
        guarded: 'No past self-harm and no firearms.',
        open: 'Never any self-harm or attempts, and nothing dangerous at my apartment—just ordinary kitchen items and allergy pills.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of historical self-harm and lethal means access.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded and feeling hopeful about moving forward right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My sister and my close friends, plus I genuinely enjoy my actual analytical work.',
        open: 'My sister lives nearby, my two college roommates are super supportive, and I am genuinely proud of my analytical skills—I just want my voice back so my work can speak for itself.',
      },
      revealedClues: [
        {
          id: 'clue-protective-factors',
          label: 'Strong protective factors: supportive sister, roommates, high career motivation',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents protective factors and confirms low acute risk appropriate for routine outpatient care.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you ever felt urges to hurt anyone else when feeling cornered or humiliated?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never. I just want to disappear into my chair, not hurt anybody.',
        open: 'No, not at all. My instinct when anxious is to shrink away quietly, never lash out.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard violence/homicidal ideation screening.',
    },

    // Psychosis & Trauma (5)
    {
      id: 'q-psych-core-fear',
      category: 'Psychosis & Trauma',
      promptText:
        'When you feel all eyes on you in a room, what is the specific catastrophe you are afraid will happen—and do you feel like people are actively plotting against you, or just judging you?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore her presenting complaint first.',
      },
      responses: {
        guarded:
          'Not plotting at all—I just worry they will notice me blushing and think I am weak or unqualified.',
        open: 'Oh, nobody is plotting against me—I know my coworkers are actually pretty nice. My fear is purely that they will see me turn red and shake, judge me as awkward or unqualified, and feel secondhand embarrassment for me.',
      },
      revealedClues: [
        {
          id: 'clue-fear-scrutiny',
          label: 'Ego-dystonic fear of negative evaluation/humiliation with intact reality testing',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Core Fear of Negative Evaluation',
      clinicalRationale:
        'Confirms DSM-5-TR Criterion A/B for SAD (fear of scrutiny/showing anxiety symptoms that will be negatively evaluated) and rules out paranoid ideation.',
    },
    {
      id: 'q-psych-agoraphobia-diff',
      category: 'Psychosis & Trauma',
      promptText:
        'How do you feel in crowded public places like the subway, a packed grocery store, or a movie theater when nobody knows you or expects you to talk?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Crowded grocery stores and subways are fine—nobody is paying attention to me there.',
        open: 'Completely fine! I ride the crowded train to work and shop on Saturdays with zero issue because I blend into the crowd. It is only when I am spotlighted or expected to interact that I freeze.',
      },
      revealedClues: [
        {
          id: 'clue-no-uncued-panic',
          label: 'Comfortable in crowded trains/stores when anonymous; no uncued panic (rules out Panic/Agoraphobia)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: ['dx-panic-agora'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Rule Out Panic Disorder & Agoraphobia',
      clinicalRationale:
        'Differentiates Social Anxiety Disorder (fear of scrutiny) from Agoraphobia (fear of being unable to escape crowded/enclosed places).',
    },
    {
      id: 'q-psych-trauma-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'Did any humiliating event or trauma trigger this—like a bad speech or bullying—and do you ever get nightmares or flashbacks about it?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Kids teased me when I froze during an eighth-grade science fair, though no nightmares or trauma.',
        open: 'In eighth grade I blanked during a class speech and kids laughed, which definitely stung—but I do not get nightmares, flashbacks, or PTSD symptoms about it. It just taught me to dread being put on the spot.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Explores conditioning event while ruling out PTSD.',
    },
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever heard voices or felt like strangers can literally read your mind when you walk into a meeting?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No, nothing like mind-reading or hallucinations. I just worry they can read my red face!',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out thought broadcasting or perceptual disturbances.',
    },
    {
      id: 'q-psych-dismissive-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Honestly, everyone gets stage fright—have you tried just picturing the executives in their underwear and pushing through it?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Yeah, people tell me that all the time. It is not very helpful.',
        open: 'If it were ordinary stage fright I would not have walked away from a $15,000 raise. Hearing "just get over it" is why I waited four years to see someone.',
      },
      revealedClues: [],
      mseUpdate: 'Crosses arms tightly and pulls back slightly in chair with a flat, guarded expression.',
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Trivializing Social Anxiety Disorder as ordinary shyness/stage fright alienates the patient and reinforces shame.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Do you ever use alcohol, caffeine, cannabis, or medication to steady your nerves before social events or presentations?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        minRapport: 50,
        hint: 'Build comfortable rapport (50+) before asking about coping substance use.',
      },
      responses: {
        guarded:
          'No alcohol at work—maybe one glass of wine at parties so I am less stiff.',
        open: 'Never anything before work—I actually quit morning coffee on presentation days because caffeine makes my hands shake worse. At weekend parties I might nurse one glass of wine to loosen up, no cannabis or drugs.',
      },
      revealedClues: [
        {
          id: 'clue-no-substance-use',
          label: 'Avoids caffeine on presentation days; minimal social alcohol, no substance misuse',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for secondary Alcohol Use Disorder (common comorbidity in SAD) and caffeine exacerbation of tremor.',
    },
    {
      id: 'q-med-medical-mimics',
      category: 'Medical & Substance',
      promptText:
        'Have you noticed resting hand tremors, racing heart at rest, heat intolerance, or had recent thyroid labs or asthma history?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No asthma and no tremor at rest. My doctor checked my thyroid last month and it was normal.',
        open: 'My primary care doctor ran a full physical and thyroid panel last month—TSH was totally normal. My hands are rock-steady when I am relaxed, and I have no history of asthma, wheezing, or low blood pressure.',
      },
      revealedClues: [
        {
          id: 'clue-normal-thyroid',
          label: 'Recent normal TSH; no resting tremor; no asthma/contraindication to beta-blocker',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out hyperthyroidism/essential tremor and screens for asthma/bronchospasm before considering PRN propranolol.',
    },
    {
      id: 'q-med-meds-supplements',
      category: 'Medical & Substance',
      promptText:
        'Are you currently taking any prescription medications, allergy pills, or herbal supplements?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just daily loratadine in spring and an oral contraceptive.',
        open: 'Just an oral birth control pill and occasional Claritin for seasonal allergies. I have never tried therapy or anxiety meds before.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents medication history and checks for sympathomimetic decongestants (e.g., pseudoephedrine) or drug interactions.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Which exact Excel formulas and financial modeling software does your team use at work?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just standard Excel and PowerBI... why?',
        open: 'Excel and Tableau, though honestly the software is the easy part—standing up in front of people is what scares me.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant occupational minutiae wastes OSCE time without aiding diagnosis.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-close-relationships',
      category: 'Psychosocial & Family',
      promptText:
        'Outside of work and large groups, what are your close friendships or dating life like—do you feel comfortable once you know people well?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate rapport (52+) to explore intimacy and close friendships.',
      },
      responses: {
        guarded:
          'Yes, I am really close with my two roommates and my sister.',
        open: 'Oh, once I trust someone, I am totally myself—funny, chatty, relaxed. I have two best friends from college I live with, a supportive boyfriend I have been seeing for eight months, and I feel completely valued by them.',
      },
      revealedClues: [
        {
          id: 'clue-close-friends',
          label: 'Warm, relaxed close friendships and 8-month relationship (rules out Avoidant PD)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: ['dx-avpd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Shoulders drop and she smiles warmly while talking about her roommates and boyfriend.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Key differential vs. Avoidant Personality Disorder: AvPD involves pervasive inadequacy and avoidance even in intimate relationships, whereas Priya is warm and secure with trusted people.',
    },
    {
      id: 'q-fam-childhood-family',
      category: 'Psychosocial & Family',
      promptText:
        'Were you naturally shy as a kid, and does anyone in your family have similar social anxiety or mood struggles?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I was quiet as a child, and my mom hates speaking in public too.',
        open: 'My parents always joked I hid behind my mom\'s skirt until I warmed up to strangers—classic shy kid. My mom still gets nervous at big dinner parties, though she never sought treatment.',
      },
      revealedClues: [
        {
          id: 'clue-childhood-temperament',
          label: 'Childhood behavioral inhibition and maternal trait social anxiety',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Childhood behavioral inhibition and familial anxiety are well-established risk factors for Social Anxiety Disorder.',
    },
    {
      id: 'q-fam-safety-behaviors',
      category: 'Psychosocial & Family',
      promptText:
        'When you do have to attend a meeting, what little tricks do you use to get through it without anyone noticing?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I wear turtlenecks so nobody sees my neck blush and keep my script memorized word-for-word.',
        open: 'I wear high collars or blazers to hide neck blushing, keep my hands under the table so nobody sees them shake, and memorize every word—which backfires the second someone interrupts with a question.',
      },
      revealedClues: [
        {
          id: 'clue-safety-behaviors',
          label: 'Relies on covert safety behaviors (high collars, hiding hands, over-rehearsal)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-sad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifying covert safety behaviors is vital for designing effective CBT exposure hierarchies.',
    },
    {
      id: 'q-fam-treatment-prefs',
      category: 'Psychosocial & Family',
      promptText:
        'What are your hopes for treatment today—how open are you to structured therapy exercises, medication, or both?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        minRapport: 55,
        hint: 'Build trusting rapport (55+) before collaborative treatment planning.',
      },
      responses: {
        guarded:
          'I mostly wanted a quick pill for meetings, though I am open to hearing what actually works.',
        open: 'I came hoping there was a magic pill just for presentations, honestly—but if daily medication or structured CBT exposure can actually retrain how my brain reacts so I can take the next promotion, I want to do it right.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies patient expectations (PRN fix vs. durable CBT + SSRI) for shared decision-making.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Balancing short-term performance support with durable confidence building',
    patientPushback:
      '"I honestly just came hoping for a quick calming pill I could take right before client briefings so I do not blush or shake. Do I really need weekly therapy exercises or daily medication if I only freeze up when people watch me?"',
    options: [
      {
        id: 'close-c09-therapeutic',
        text: '"Turning down a promotion you worked hard for is frustrating, and wanting immediate steadiness makes sense. We can screen for a targeted pre-meeting pill to calm shaking, while gradual speaking practice and optional daily support help retrain your confidence long-term."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Knowing we can calm the physical shaking for big briefings while actually building real confidence for the next promotion feels like the exact balance I needed."',
        feedback:
          'Validates her career disappointment, bridges her desire for somatic relief (PRN propranolol after medical screening) with CBT graduated exposure and optional SSRI for Social Anxiety Disorder.',
      },
      {
        id: 'close-c09-dismissive',
        text: '"Relying on a quick pill just teaches your brain you cannot handle meetings on your own, so I am not giving you anything for presentations unless you commit to daily medication and weekly speaking practice first."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Priya looks down and clasps her hands tightly: "I already feel embarrassed enough about freezing up—I did not mean I wanted a shortcut, I was just scared."',
        feedback:
          'Dismissive rigidity increases shame in a patient already fearful of negative evaluation and undermines engagement in CBT exposure.',
      },
      {
        id: 'close-c09-acquiescent',
        text: '"Since you feel fine outside of presentations and just want to get through briefings smoothly, we can start scheduled clonazepam twice a day and write a permanent work note excusing you from all verbal meetings."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Oh, skipping meetings permanently and taking something twice a day would take a huge weight off." (Reinforces avoidance disability and scheduled benzodiazepine dependence.)',
        feedback:
          'Scheduled benzodiazepines and permanent meeting excuses cement avoidance disability, cause cognitive blunting at work, and block extinction learning.',
      },
    ],
  },
};
