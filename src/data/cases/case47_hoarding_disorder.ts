import { ClinicalCase } from '../../types/clinical';

export const case47HoardingDisorder: ClinicalCase = {
  id: 'case-47-hoarding-disorder',
  caseNumber: 47,
  title: '"My landlord is threatening eviction over my boxes, but throwing things away makes me panic"',
  difficulty: 'Intermediate',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Obsessive-Compulsive & Related Disorders',
  chiefComplaint:
    '"My landlord gave me a 30-day eviction warning after the plumber saw my boxes, and everyone keeps telling me to just rent a dumpster—but even touching a bag makes my chest tighten."',
  patientProfile: {
    name: 'Martha Vance',
    age: 62,
    pronouns: 'she/her',
    occupation: 'Retired Public School Librarian',
    setting: 'Outpatient Behavioral Health Clinic — Housing Caseworker Referral',
    vitals: {
      bp: '134/82 mmHg',
      hr: '80 bpm',
      rr: '16/min',
      temp: '98.3°F (36.8°C)',
      spo2: '98% RA',
      weight: '168 lbs',
      bmi: '27.1',
    },
    initialMSE: {
      appearance: 'Neat cardigan, clean spectacles, slightly wrinkled slacks, carries a reusable tote stuffed with folded flyers and notebooks',
      behavior: 'Polite, articulate, clutches tote tightly when discussing her apartment, cooperative',
      speech: 'Measured, coherent, slightly defensive when asked about discarding items',
      mood: '"Overwhelmed and cornered"',
      affect: 'Anxious, mildly tearful when talking about eviction or her late husband',
      thoughtProcess: 'Linear, circumstantial around sentimental items and future utility of paper',
      thoughtContent: 'Strong emotional attachment and perceived utility toward newspapers, mail, and containers; denies obsessions of harm or paranoia',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; sharp recall of library cataloging systems and current events',
      insightJudgment: 'Fair insight: acknowledges unsafe clutter and eviction risk, but struggles with paralysis around discarding',
    },
  },
  screeningTools: [
    {
      id: 'scr-c47-sir',
      toolName: 'Saving Inventory-Revised',
      abbreviation: 'SI-R',
      score: '62 / 92',
      severity: 'Clinically significant hoarding severity (cutoff >= 41)',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Difficulty Discarding subscale = 24/28; Clutter subscale = 25/36; Acquisition = 13/28',
        'Living spaces (kitchen stove, bedroom, main hallway) severely obstructed',
        'Marked distress and panic when attempting to discard newspapers, mail, and containers',
      ],
      clinicalSignificance:
        'Validates clinically severe Hoarding Disorder across clutter, difficulty discarding, and excessive acquisition domains.',
    },
    {
      id: 'scr-c47-moca',
      toolName: 'Montreal Cognitive Assessment',
      abbreviation: 'MoCA',
      score: '28 / 30',
      severity: 'Normal global cognition',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Intact 5/5 delayed recall, visuospatial clock drawing, and executive trail-making',
        'Orientation 6/6 and fluent naming/abstraction',
      ],
      clinicalSignificance:
        'Rules out Major Neurocognitive Disorder or dementia-related domestic disorganization as the primary cause of clutter.',
    },
    {
      id: 'scr-c47-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '8 / 27',
      severity: 'Mild depressive symptoms without active suicidality',
      status: 'borderline',
      availability: 'intake',
      keyFindings: [
        'Mild sleep disruption and worry related to the 30-day eviction notice',
        'Item 9 (suicidal thoughts) = 0; preserves daily reading and contact with daughter',
      ],
      clinicalSignificance:
        'Shows situational distress rather than a severe Major Depressive Episode causing passive self-neglect.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-hoarding',
    keyRuleOutIds: ['dx-ocd', 'dx-ncd', 'dx-mdd', 'dx-gad'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-cbt-hoarding',
      'wu-harm-reduction',
      'wu-case-mgmt',
      'wu-ssri-consider',
      'wu-labs-medical',
    ],
    teachingSummary:
      'Martha meets DSM-5-TR criteria for Hoarding Disorder, With Fair Insight (F42.3). She experiences persistent difficulty parting with newspapers, mail, and containers due to perceived utility and sentimental grief, resulting in chest-high stacks blocking her stove, hallway, and bed (requiring her to sleep in a recliner). Crucially, her saving is NOT driven by OCD intrusive harm obsessions, dementia (MoCA 28/30), or depressive neglect. Management centers on immediate home fire/fall harm-reduction planning with housing case management, specialized CBT for Hoarding Disorder, and avoiding counterproductive forced cleanouts.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-hoarding',
      name: 'Hoarding Disorder, With Fair Insight',
      dsmCode: 'F42.3',
      category: 'Obsessive-Compulsive and Related Disorders',
    },
    {
      id: 'dx-ocd',
      name: 'Obsessive-Compulsive Disorder',
      dsmCode: 'F42.2',
      category: 'Obsessive-Compulsive and Related Disorders',
    },
    {
      id: 'dx-ncd',
      name: 'Major Neurocognitive Disorder (Alzheimer Type)',
      dsmCode: 'F02.80',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Mild',
      dsmCode: 'F32.0',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-discard',
      group: 'Hoarding Core Criteria',
      label: 'Persistent difficulty discarding possessions regardless of actual value',
      linkedClueIds: ['clue-discard-panic', 'clue-utility-attachment'],
    },
    {
      id: 'crit-clutter',
      group: 'Hoarding Core Criteria',
      label: 'Accumulation precludes intended use of stove, hallway, and bed (sleeps in recliner)',
      linkedClueIds: ['clue-room-obstruction'],
    },
    {
      id: 'crit-safety-hazard',
      group: 'Safety & Harm Reduction',
      label: 'Identified acute fire, blocked egress, and fall hazards in apartment',
      linkedClueIds: ['clue-fire-fall-hazard'],
    },
    {
      id: 'crit-ruleout-ocd',
      group: 'Differential Rule-Outs',
      label: 'Distinguished from OCD intrusive harm/contamination obsessions',
      linkedClueIds: ['clue-no-ocd-obsessions'],
    },
    {
      id: 'crit-ruleout-ncd',
      group: 'Differential Rule-Outs',
      label: 'Intact memory, orientation, and executive cognition (rules out dementia)',
      linkedClueIds: ['clue-intact-cognition'],
    },
    {
      id: 'crit-suicide-screen',
      group: 'Safety & Harm Reduction',
      label: 'Screened suicidal ideation amid eviction crisis and documented protective factors',
      linkedClueIds: ['clue-no-si', 'clue-daughter-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-harm-reduction',
      label: 'Create collaborative harm-reduction home safety plan (clearing stove perimeter, exit path, and trip hazards first)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Prioritizes immediate fire and fall safety without triggering panic from demands to discard everything at once.',
    },
    {
      id: 'wu-cbt-hoarding',
      label: 'Refer for specialized CBT for Hoarding Disorder (sorting, discarding, and acquiring reduction)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'CBT tailored specifically for hoarding is the gold-standard evidence-based treatment.',
    },
    {
      id: 'wu-case-mgmt',
      label: 'Coordinate with housing caseworker and landlord on phased safety-lane benchmarks to prevent eviction',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Clear fire-code pathway milestones preserve stable housing while therapy progresses.',
    },
    {
      id: 'wu-ssri-consider',
      label: 'Discuss adjunctive Venlafaxine XR or Sertraline if anxiety/grief blocks CBT participation',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Medications are adjunctive to CBT in hoarding disorder and can ease comorbid anxiety/depressive distress.',
    },
    {
      id: 'wu-labs-medical',
      label: 'Order baseline CBC, CMP, TSH, and Vitamin B12/Folate to complete older-adult medical screen',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Rules out reversible metabolic or nutritional contributors to fatigue or anxiety.',
    },
    {
      id: 'wu-forced-cleanout',
      label: 'Recommend an immediate surprise third-party dumpster cleanout without patient involvement',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: forced cleanouts cause severe trauma, rupture trust, and produce nearly 100% rapid re-accumulation.',
    },
    {
      id: 'wu-donepezil',
      label: 'Initiate Donepezil 5 mg daily for presumptive early Alzheimer dementia',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Cognition is intact (MoCA 28/30); cholinesterase inhibitors are unindicated.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thank you for coming in today, Ms. Vance. With the housing notice hanging over your head, what has this past week felt like for you?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'I have not slept properly since the landlord taped that 30-day letter to my door. I am not a filthy person—I just have too many archives.',
        open: 'I am terrified of losing my apartment of twenty-two years. When the plumber reported my hallways, my daughter offered to rent a dumpster, and just imagining strangers throwing away my things gave me a panic attack right in the kitchen.',
      },
      revealedClues: [
        {
          id: 'clue-discard-panic',
          label: 'Severe panic/distress at prospect of discarding items despite 30-day eviction threat',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Grips the handles of her canvas tote tightly as she mentions the eviction letter.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended Crisis Context & Distress at Discarding',
      clinicalRationale:
        'Validates housing stress without shaming clutter, unlocking honest discussion of her attachment to possessions.',
    },
    {
      id: 'q-hpi-rooms',
      category: 'HPI & Symptoms',
      promptText:
        'Help me picture your apartment right now—which rooms are you still able to use comfortably, and where are the boxes stacked?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Start with her open-ended account first.',
      },
      responses: {
        guarded:
          'The living room chair is clear, and I have a narrow path to the bathroom.',
        open: 'Honestly, newspapers, unread mail, washed yogurt containers, and old library books are stacked up to my chest in the bedroom and kitchen. I cannot reach my stove or get onto my bed, so I have slept in my living room recliner for two years.',
      },
      revealedClues: [
        {
          id: 'clue-room-obstruction',
          label: 'Chest-high stacks block stove, bedroom, and hallway; sleeps in recliner for 2 years',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Functional Room Compromise (Stove, Hallway, Bed)',
      clinicalRationale:
        'Establishes Criterion C (clutter precludes intended use of active living areas) and signals home safety risks.',
    },
    {
      id: 'q-hpi-why-save',
      category: 'HPI & Symptoms',
      promptText:
        'When you pick up an old newspaper or plastic container to decide whether to recycle it, what thoughts or feelings make you put it back in the pile?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore the apartment layout/context first.',
      },
      responses: {
        guarded:
          'I just feel like I might need the article later, or throwing out clean plastic feels wasteful.',
        open: 'Every article feels like a piece of history I might need for a puzzle or a clipping for my granddaughter, and tossing good containers feels physically painful—like abandoning something useful or erasing part of my life.',
      },
      revealedClues: [
        {
          id: 'clue-utility-attachment',
          label: 'Saving driven by perceived utility, waste aversion, and sentimental grief—not bizarre rules',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: ['dx-ocd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Expressions soften into quiet sadness when explaining sentimental value.',
      rubricWeight: 'high',
      clinicalRationale:
        'Elicits core cognitive beliefs in Hoarding Disorder (utility, responsibility against waste, sentimental identity).',
    },
    {
      id: 'q-hpi-acquiring',
      category: 'HPI & Symptoms',
      promptText:
        'Do you still find yourself bringing new papers, free flyers, or thrift items home each week even when space is tight?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Sometimes I pick up community newsletters or library discards.',
        open: 'Yes, I cannot resist free community bulletins, estate-sale books, and clearance containers—even though I know I have nowhere to put them.',
      },
      revealedClues: [
        {
          id: 'clue-excess-acquiring',
          label: 'Ongoing excessive acquisition of free papers, discarded books, and containers',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses the "With Excessive Acquisition" specifier important for CBT planning.',
    },
    {
      id: 'q-hpi-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'How far back does the difficulty letting go of things stretch—was this already starting earlier in adulthood, or did something specific accelerate it?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'I always kept things tidy enough when my husband was alive, though I saved a lot.',
        open: 'Even in my thirties I saved every greeting card and textbook, though my husband kept it to one spare room. After Arthur died six years ago and I retired three years back, the piles spilled into the whole apartment.',
      },
      revealedClues: [
        {
          id: 'clue-lifelong-course',
          label: 'Early-adulthood saving tendency exacerbated after husband\'s death 6 yrs ago & retirement',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: ['dx-ncd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Typical Hoarding Disorder onset in early adulthood worsening in later life/bereavement distinguishes it from late-life dementia.',
    },
    {
      id: 'q-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'If your daughter just came over Saturday with a crew and cleared everything out in four hours, wouldn\'t that solve your eviction problem overnight?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Absolutely not. If anyone touches my things without me, I will change the locks.',
        open: 'Last time my daughter bagged up two shelves, I could not breathe for three days and ended up bringing twice as many boxes back inside. That is not help, that is a nightmare.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Proposing forced cleanouts destroys alliance and ignores clinical evidence that involuntary cleanouts trigger trauma and rebound hoarding.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-ocd-check',
      category: 'Mood & Mania',
      promptText:
        'Do you ever worry that if you throw out a newspaper, something terrible—like a fire or harm to your daughter—will magically happen, or feel forced to count or wash things?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, nothing superstitious like that. I am a librarian, not superstitious.',
        open: 'No, not at all. I do not have intrusive thoughts about germs or bad luck—throwing things away just feels like losing a useful tool or a memory.',
      },
      revealedClues: [
        {
          id: 'clue-no-ocd-obsessions',
          label: 'Denies ego-dystonic harm, contamination, or magical obsessions (rules out primary OCD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: ['dx-ocd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Hoarding Disorder vs. OCD Rule-Out',
      clinicalRationale:
        'Crucial differential: OCD hoarding is driven by distressing ego-dystonic obsessions (e.g., contamination/harm), whereas primary Hoarding Disorder involves ego-syntonic attachment and distress at discarding.',
    },
    {
      id: 'q-mood-depression',
      category: 'Mood & Mania',
      promptText:
        'Outside of the eviction stress, have you been feeling persistently depressed, hopeless, or unable to enjoy reading and seeing your granddaughter?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'I worry about the apartment, but I still enjoy reading and FaceTiming my granddaughter.',
        open: 'I am anxious about losing my home, of course, but I still read two novels a week, cook microwave meals, and light up when my granddaughter calls. I am not lying in bed all day.',
      },
      revealedClues: [
        {
          id: 'clue-no-mde',
          label: 'Preserved pleasure in reading & family; active saving rather than depressive neglect',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates active saving in Hoarding Disorder from passive domestic neglect seen in severe MDD.',
    },
    {
      id: 'q-mood-insight',
      category: 'Mood & Mania',
      promptText:
        'Looking at the stacks in your kitchen and hallway objectively right now, how safe or unsafe do you feel your apartment is?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-rooms'],
        minRapport: 52,
        hint: 'Explore the room layout and build moderate rapport first.',
      },
      responses: {
        guarded: 'I know it is too narrow, and the landlord has a point about the hallway.',
        open: 'I can admit it has gotten unsafe—especially near the stove and front door. I want to fix the safety paths, I just freeze up when I try to decide piece by piece.',
      },
      revealedClues: [
        {
          id: 'clue-fair-insight',
          label: 'Fair insight: recognizes fire/hallway safety hazards and wants help despite paralysis',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents the "With Fair Insight" specifier, predicting better engagement with collaborative harm-reduction CBT.',
    },
    {
      id: 'q-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever gone through bursts of days needing little sleep while buying or collecting things nonstop with racing thoughts?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never. My collecting is quiet and steady over decades, never fast or hyper.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out bipolar-driven acquisition sprees.',
    },
    {
      id: 'q-mood-gad',
      category: 'Mood & Mania',
      promptText:
        'Before this landlord notice, did you spend most days worrying uncontrollably about health, finances, or everyday routines?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Not really—only when people press me to throw things out.',
        open: 'Before the notice, I was actually fairly calm as long as nobody tried to clear my shelves. My panic only shows up around discarding or losing my home.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out primary Generalized Anxiety Disorder.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-home-hazards',
      category: 'Safety & Risk',
      promptText:
        'Because your safety at home matters just as much as the lease, let us check the practical hazards: are papers touching the stove or heaters, are exits blocked, or have you had any falls?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-rooms'],
        hint: 'Ask which rooms are obstructed first.',
      },
      responses: {
        guarded:
          'I do not turn the stove on anymore, and I tripped once last winter near the hall.',
        open: 'I stopped using the stove because paper bags sit right on the burners, my front hallway is only about twelve inches wide so paramedics could not get a stretcher in, and I stumbled over a book stack walking to the bathroom last month.',
      },
      revealedClues: [
        {
          id: 'clue-fire-fall-hazard',
          label: 'Acute home hazards: combustibles on stove, 12-inch egress path, and recent fall over stacks',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Looks down briefly and nods with quiet concern when describing the narrow 12-inch hallway.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Home Fire, Egress & Fall Safety Assessment',
      clinicalRationale:
        'Critical safety domain in Hoarding Disorder: stove combustibles, blocked egress, and fall hazards drive immediate harm-reduction priorities.',
    },
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Facing an eviction notice on top of living alone can feel unbearable—have you had any thoughts of harming yourself or wishing you weren\'t here?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'No, nothing like that. I am stressed, not suicidal.',
        open: 'No, never. I get overwhelmed and tearful about the lease, but I value my life and want to stay here for my family.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, self-harm, or wish to die',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory direct suicide risk assessment during an acute housing crisis.',
    },
    {
      id: 'q-safety-intent-past',
      category: 'Safety & Risk',
      promptText:
        'Just to be thorough, have you ever had any past suicide attempts or access to firearms or unsafe medications at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for current suicidal ideation first.',
      },
      responses: {
        guarded: 'No past attempts and no firearms.',
        open: 'Never any past attempts, and no firearms in the apartment—just my blood pressure pill.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Completes lifetime risk and lethal means verification.',
    },
    {
      id: 'q-safety-utilities',
      category: 'Safety & Risk',
      promptText:
        'Are your electricity, running water, heat, and smoke detectors working right now, and is there any spoiled food or animal waste?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Utilities all work, and there is no rotten food or pets.',
        open: 'Water, heat, and lights all work, and I keep food strictly in the fridge—no pests or spoiled garbage, just dry paper, books, and rinsed containers. I have not tested the hallway smoke alarm recently, though.',
      },
      revealedClues: [
        {
          id: 'clue-dry-hoarding',
          label: 'Dry hoarding (no squalor/rotting food/pets); utilities intact; smoke detector untested',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes dry clutter from unsanitary squalor and checks smoke detector safety.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you going and gives you hope as we work on keeping you safely housed?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My daughter and granddaughter, and my volunteer book club.',
        open: 'My seven-year-old granddaughter—I read stories to her every Sunday—and my Thursday library volunteer group. I really want to keep my home safe so she can visit again.',
      },
      revealedClues: [
        {
          id: 'clue-daughter-protective',
          label: 'Strong protective motivation: granddaughter visits and library volunteer community',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Harnesses meaningful personal goals (granddaughter visiting safely) to motivate harm-reduction progress.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-cognition',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you noticed any trouble remembering appointments, getting lost in familiar places, or managing your bills or medications?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, my memory is sharp. I pay my rent online on the first of every month.',
        open: 'Not at all—I pay all my bills on time, manage my own prescriptions, and lead a monthly book discussion. My brain is sharp; it is letting go of objects that paralyzes me.',
      },
      revealedClues: [
        {
          id: 'clue-intact-cognition',
          label: 'Intact IADLs, bill payment, and memory (rules out dementia/neurocognitive hoarding)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: ['dx-ncd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens clinically for neurodegenerative cognitive decline in a 62-year-old.',
    },
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever felt like objects were speaking to you, or heard voices or seen things others did not?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, of course not. Objects do not talk to me—they just hold memories.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychotic hoarding driven by delusions or hallucinations.',
    },
    {
      id: 'q-psych-trauma-loss',
      category: 'Psychosis & Trauma',
      promptText:
        'You mentioned losing your husband Arthur six years ago—were there losses or scarcity in your life earlier on that shaped how you hold onto things?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-timeline'],
        hint: 'Explore her timeline and Arthur\'s passing first.',
      },
      responses: {
        guarded: 'We grew up pretty poor, so wasting anything felt wrong.',
        open: 'Growing up, my parents lost everything in a house fire when I was nine, and after Arthur passed I felt like throwing away anything tied to our life was losing him a second time.',
      },
      revealedClues: [
        {
          id: 'clue-childhood-loss',
          label: 'Childhood house-fire scarcity and spousal bereavement reinforced emotional saving',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-hoarding'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Tears up softly while speaking about the childhood fire and losing Arthur.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Deepens case formulation around loss/scarcity beliefs without misdiagnosing PTSD.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you forgetting to throw away trash because you are starting to get dementia?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'I am not senile! I was a librarian for thirty-four years.',
        open: 'That feels pretty insulting. I remember every box in that hallway—I am not forgetting, I am having trouble parting with them.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Bluntly labeling an intact older adult with "dementia" damages rapport and confuses hoarding with cognitive decline.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-conditions',
      category: 'Medical & Substance',
      promptText:
        'What medical conditions or regular medications do you take, and have you had recent routine bloodwork with your doctor?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just lisinopril for mild blood pressure. Physical was six months ago.',
        open: 'Only lisinopril 10 mg daily for mild hypertension and a multivitamin. My primary doctor checked routine labs six months ago and said my thyroid and blood counts looked good.',
      },
      revealedClues: [
        {
          id: 'clue-medically-stable',
          label: 'Takes lisinopril 10 mg; recent normal thyroid/CBC reported 6 months ago',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms medical stability and guides safe pharmacotherapy selection if needed.',
    },
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Do you drink alcohol, use cannabis, or take sleeping pills to cope with the stress?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Maybe a small glass of sherry on holidays. Nothing else.',
        open: 'Hardly ever—maybe half a glass of wine at Thanksgiving, one cup of tea in the morning, and no cannabis or sedatives.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out alcohol/sedative contribution to falls or disorganization.',
    },
    {
      id: 'q-med-sleep-apnea',
      category: 'Medical & Substance',
      promptText:
        'Sleeping in a recliner for two years sounds uncomfortable—how is your breathing, leg swelling, or sleep quality in that chair?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-rooms'],
        hint: 'Ask about her living setup first.',
      },
      responses: {
        guarded: 'My ankles ache a bit in the morning, no shortness of breath.',
        open: 'No chest pain or gasping, though my knees stiffen up from keeping my legs bent in the recliner. That is another reason I want to clear my bedroom.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks medical sequelae of sleeping upright in a recliner (edema/mobility) and reinforces motivation to clear the bed.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What brand of yogurt comes in the plastic containers you have been saving?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just plain Greek yogurt from the grocery store.',
        open: 'Just store-brand yogurt—I do not see what the brand has to do with my lease.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant detail wastes limited OSCE interview time.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-daughter',
      category: 'Psychosocial & Family',
      promptText:
        'How are things between you and your daughter right now—could she or your housing caseworker be part of a calm, step-by-step safety plan?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'She loves me, she just gets impatient and wants everything tossed.',
        open: 'My daughter Clara really wants to help, she just thinks tough love and a dumpster is the answer. If you explained that we are clearing safety paths at my pace, I think she would work with us.',
      },
      revealedClues: [
        {
          id: 'clue-daughter-ally',
          label: 'Daughter willing to support once educated against forced cleanout',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Visibly relaxes slightly when considering structured support with Clara.',
      rubricWeight: 'high',
      clinicalRationale:
        'Aligns family and caseworker around non-punitive harm reduction rather than adversarial cleanouts.',
    },
    {
      id: 'q-fam-social-isolation',
      category: 'Psychosocial & Family',
      promptText:
        'Do you ever invite neighbors or friends inside anymore, or has shame about the stacks kept people out?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Nobody has been inside except the plumber in five years.',
        open: 'Nobody comes inside—I meet my book club at the cafe so they never see the boxes. The plumber coming in was my worst nightmare coming true.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Highlights the role of shame and social isolation in maintaining hoarding.',
    },
    {
      id: 'q-fam-first-step',
      category: 'Psychosocial & Family',
      promptText:
        'If nobody threw anything away without your hands on it, which safety lane—the stove or the front hallway—would you be willing to start clearing first?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'The stove, I suppose—I know paper on burners is dangerous.',
        open: 'Starting with the stove and a clear three-foot path in the front hallway feels doable, as long as I get to sort what moves and nothing goes in a surprise dumpster.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses readiness for collaborative harm-reduction goal setting.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Harm-reduction safety plan vs. fear of forced cleanout',
    patientPushback:
      '"If I sign releases for my caseworker and daughter, are they going to show up on Friday with a dumpster and throw my whole life away?"',
    options: [
      {
        id: 'close-c47-therapeutic',
        text: '"I promise you that forced cleanouts backfire and I will not order anything behind your back. Instead, let us write a shared safety agreement right now focused only on clearing your stove and a three-foot hallway exit path first, while we pair that with specialized therapy where your hands stay in charge of every item."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Thank you for hearing me. If I stay in charge of my hands on each box and we focus on the stove and hallway first, I can actually breathe and start tonight."',
        feedback:
          'Balances autonomy and alliance with concrete fire/egress harm-reduction safety milestones.',
      },
      {
        id: 'close-c47-dismissive',
        text: '"Your landlord holds all the legal cards here, so you really cannot set conditions—if you want to stay housed, you have to let your daughter clear it out this weekend."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Ms. Vance clutches her tote to her chest, stops making eye contact, and refuses to sign the release.',
        feedback:
          'Coercive ultimatums replicate the trauma of forced cleanouts and drive treatment dropout.',
      },
      {
        id: 'close-c47-acquiescent',
        text: '"Okay, we will hold off on involving the caseworker or touching the stove and hallway for a few months until you feel completely relaxed about sorting."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Oh, good, I really needed more time." (Leaves imminent fire hazard and 30-day eviction risk unaddressed.)',
        feedback:
          'Deferring urgent fire and egress safety leaves the patient vulnerable to both eviction and apartment fire.',
      },
    ],
  },
};
