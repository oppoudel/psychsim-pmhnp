import { ClinicalCase } from '../../types/clinical';

export const case48AutismAdultCamouflage: ClinicalCase = {
  id: 'case-48-autism-adult-camouflage',
  caseNumber: 48,
  title: '"Masking at my office job leaves me completely burnt out and shutting down every weekend"',
  difficulty: 'Intermediate',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Neurodevelopmental Disorders',
  chiefComplaint:
    '"Two clinics called this Social Anxiety and Borderline traits, and Zoloft did nothing—by Friday night I am so drained from faking normal office banter that I go completely mute all weekend."',
  patientProfile: {
    name: 'Jordan Chen',
    age: 27,
    pronouns: 'they/them',
    occupation: 'Software Quality Assurance Analyst',
    setting: 'Outpatient Behavioral Health Clinic — Adult Diagnostic Consultation',
    vitals: {
      bp: '112/72 mmHg',
      hr: '72 bpm',
      rr: '14/min',
      temp: '98.2°F (36.8°C)',
      spo2: '99% RA',
      weight: '136 lbs',
      bmi: '21.3',
    },
    initialMSE: {
      appearance: 'Soft tagless cotton hoodie over plain t-shirt, neat dark hair, subtle tinted glasses; holds smooth metal fidget key in left hand',
      behavior: 'Calm, poised, maintains rhythmic eye contact lasting exactly a few seconds before looking slightly left of clinician; fidgets quietly when office AC hums',
      speech: 'Articulate, precise vocabulary, even prosody, slightly formal cadence',
      mood: '"Depleted and overstimulated by the workweek"',
      affect: 'Restricted range externally, brightens noticeably when describing transit systems and QA logic',
      thoughtProcess: 'Linear, concrete, detail-oriented, logical',
      thoughtContent: 'Preoccupied with exhaustion from workplace social camouflaging and sensory load; denies suicidal ideation, paranoia, or identity emptiness',
      perceptions: 'Reports marked auditory and visual sensory hypersensitivity (fluorescent flicker, overlapping chatter); denies hallucinations',
      cognition: 'Alert and oriented x4; strong analytical memory and focus',
      insightJudgment: 'Good insight into personal triggers and coping patterns; seeks accurate diagnostic clarity',
    },
  },
  screeningTools: [
    {
      id: 'scr-c48-aq10',
      toolName: 'Autism Spectrum Quotient-10 (Adult)',
      abbreviation: 'AQ-10',
      score: '9 / 10',
      severity: 'Positive adult autism spectrum screen (cutoff >= 6)',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Endorses difficulty reading unstated social intentions and office small talk',
        'Strong preference for predictable routines, deep focused interests, and sensory sensitivity',
        'High camouflaging effort compensating for lifelong social communication differences',
      ],
      clinicalSignificance:
        'Strongly supports Autism Spectrum Disorder, Level 1 in an adult who masks social differences at work and warrants developmental history verification.',
    },
    {
      id: 'scr-c48-spin',
      toolName: 'Social Phobia Inventory',
      abbreviation: 'SPIN',
      score: '34 / 68',
      severity: 'Moderate social distress driven by masking fatigue',
      status: 'elevated',
      availability: 'intake',
      keyFindings: [
        'Elevated scores on avoiding unstructured group mingling and office parties',
        'Low fear of negative evaluation during structured technical presentations or 1-on-1 talks',
      ],
      clinicalSignificance:
        'Illustrates why elevated SPIN scores in camouflaging autistic adults frequently lead to misdiagnosis as primary Social Anxiety Disorder.',
    },
    {
      id: 'scr-c48-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '7 / 27',
      severity: 'Mild fatigue and sleep overlap without primary MDE',
      status: 'borderline',
      availability: 'intake',
      keyFindings: [
        'Endorses weekend exhaustion and sensory burnout rather than pervasive anhedonia',
        'Item 9 (suicidal thoughts) = 0',
      ],
      clinicalSignificance:
        'Helps rule out primary Major Depressive Disorder as the cause of weekend shutdowns.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-asd',
    keyRuleOutIds: ['dx-social-anxiety', 'dx-bpd', 'dx-adhd', 'dx-mdd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-asd-eval',
      'wu-workplace-accom',
      'wu-neuroaffirming-cbt',
      'wu-collateral-parent',
      'wu-taper-ineffective',
    ],
    teachingSummary:
      'Jordan meets DSM-5-TR criteria for Autism Spectrum Disorder, Level 1 ("requiring support", F84.0). Previously misdiagnosed with Social Anxiety Disorder and Borderline Personality traits, Jordan demonstrates lifelong social-communication differences (scripting small talk, tracking eye contact, literal interpretation of office sarcasm) paired with restricted/repetitive features (intense lifelong special interests, rigid routine reliance, fluorescent/auditory sensory overload) present since early childhood (lining up toy trains at age 5, solitary encyclopedia reading). Weekend mutism represents autistic burnout from chronic workplace camouflaging—not BPD splitting or MDE. Care centers on developmental collateral, ADA sensory/communication accommodations, and neurodiversity-affirming support.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-asd',
      name: 'Autism Spectrum Disorder, Level 1',
      dsmCode: 'F84.0',
      category: 'Neurodevelopmental Disorders',
    },
    {
      id: 'dx-social-anxiety',
      name: 'Social Anxiety Disorder',
      dsmCode: 'F40.10',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-bpd',
      name: 'Borderline Personality Disorder',
      dsmCode: 'F60.3',
      category: 'Personality Disorders',
    },
    {
      id: 'dx-adhd',
      name: 'Attention-Deficit/Hyperactivity Disorder, Combined Presentation',
      dsmCode: 'F90.2',
      category: 'Neurodevelopmental Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Recurrent, Mild',
      dsmCode: 'F33.0',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-social-comm',
      group: 'ASD Criterion A (Social Communication)',
      label: 'Exhaustive camouflaging, scripted small talk, literal decoding, & timed eye contact',
      linkedClueIds: ['clue-masking-scripts', 'clue-literal-comm'],
    },
    {
      id: 'crit-rrb-sensory',
      group: 'ASD Criterion B (Restricted/Repetitive & Sensory)',
      label: 'Fluorescent/auditory sensory overload, strict routine need, & lifelong special interests',
      linkedClueIds: ['clue-sensory-overload', 'clue-special-interests'],
    },
    {
      id: 'crit-childhood',
      group: 'ASD Criterion C (Early Developmental Period)',
      label: 'Childhood peer/reciprocity differences since age 5 (lining up trains, formal speech)',
      linkedClueIds: ['clue-childhood-age5'],
    },
    {
      id: 'crit-ruleout-bpd-sad',
      group: 'Differential Rule-Outs',
      label: 'Distinguished weekend shutdowns from BPD abandonment panic & Social Anxiety',
      linkedClueIds: ['clue-no-bpd-traits', 'clue-not-sad'],
    },
    {
      id: 'crit-ruleout-adhd-mdd',
      group: 'Differential Rule-Outs',
      label: 'Ruled out primary ADHD and MDE (intact quiet QA focus & weekend hedonic recovery)',
      linkedClueIds: ['clue-no-adhd', 'clue-burnout-recovery'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Risk',
      label: 'Confirmed zero suicidal ideation/NSSI and strong protective anchors',
      linkedClueIds: ['clue-no-si', 'clue-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-asd-eval',
      label: 'Refer for comprehensive adult ASD diagnostic evaluation (structured developmental/ADOS-2 assessment)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Provides formal diagnostic confirmation for workplace ADA accommodations and lifelong clarity.',
    },
    {
      id: 'wu-collateral-parent',
      label: 'Obtain release for early developmental collateral history from mother (milestones, peer play at ages 3-7)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'DSM-5-TR ASD Criterion C requires confirming symptoms were present in the early developmental period.',
    },
    {
      id: 'wu-workplace-accom',
      label: 'Support ADA workplace accommodations (noise-canceling headphones, written agendas, quiet/hybrid desk away from fluorescents)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Reducing sensory load and ambiguous verbal expectations directly prevents autistic burnout and weekend shutdowns.',
    },
    {
      id: 'wu-neuroaffirming-cbt',
      label: 'Refer to neurodiversity-affirming therapy focused on unmasking, energy pacing, and sensory regulation',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Traditional CBT pushing "more eye contact and exposure" worsens masking exhaustion; neuroaffirming care builds sustainable pacing.',
    },
    {
      id: 'wu-taper-ineffective',
      label: 'Reconcile prior ineffective SSRI trials and avoid unnecessary polypharmacy for core ASD traits',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'SSRIs do not treat core social-communication differences or sensory overload in ASD.',
    },
    {
      id: 'wu-bpd-antipsychotic',
      label: 'Initiate Quetiapine and Lamotrigine immediately for presumed Borderline Personality Disorder',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: mislabeling autistic shutdowns as BPD leads to unnecessary mood stabilizer/antipsychotic side effects and diagnostic invalidation.',
    },
    {
      id: 'wu-stimulant',
      label: 'Prescribe mixed amphetamine salts for open-office focus difficulty',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Concentration is intact during structured QA work; open-office distraction is auditory sensory overload rather than primary ADHD.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in, Jordan. You mentioned feeling burnt out from masking at work—can you walk me through what a typical week and weekend look like for you?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Monday through Friday I hold it together at my QA job, then by Friday evening I basically crash in my apartment until Sunday.',
        open: 'All week in the open office I run a mental spreadsheet just to seem normal—I track three-second eye contact intervals, force my face to smile at water-cooler jokes, and rehearse morning greetings in my car. By Friday at 6 p.m., my brain hits a wall and I literally cannot form spoken sentences until Sunday afternoon.',
      },
      revealedClues: [
        {
          id: 'clue-masking-scripts',
          label: 'Active workplace camouflaging (timed eye contact, rehearsed scripts) causing weekend shutdowns',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Demonstrates rhythmic, deliberate eye contact breaks while describing tracking three-second intervals.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Camouflaging Effort & Weekend Autistic Burnout',
      clinicalRationale:
        'Uncovers the hallmark adult masking-to-shutdown cycle that is frequently mistaken for depression or social anxiety.',
    },
    {
      id: 'q-hpi-literal',
      category: 'HPI & Symptoms',
      promptText:
        'When coworkers use sarcasm, hints, or vague "read between the lines" feedback in meetings, how does that land for you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Start with their open-ended weekly experience first.',
      },
      responses: {
        guarded:
          'I prefer direct written instructions. Office hints throw me off.',
        open: 'I take things literally unless I already memorized that specific idiom. Last week my manager said "Let us not boil the ocean on this ticket" and smiled, and I spent twenty minutes wondering what metaphor she meant instead of fixing the bug.',
      },
      revealedClues: [
        {
          id: 'clue-literal-comm',
          label: 'Literal interpretation of idioms/hints; thrives with explicit written rules',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents pragmatic/literal social communication differences under Criterion A.',
    },
    {
      id: 'q-hpi-sensory',
      category: 'HPI & Symptoms',
      promptText:
        'What about the physical environment at work—lights, background noise, clothing textures, or smells—how does your body react to those?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'The office is loud and bright, which gives me headaches.',
        open: 'The overhead fluorescent tubes buzz and flicker in my peripheral vision like strobe lights, and in the open office I hear four conversations plus the printer equally loudly—I cannot filter them out. I cut tags out of every shirt and wear tinted glasses just to survive an eight-hour shift.',
      },
      revealedClues: [
        {
          id: 'clue-sensory-overload',
          label: 'Marked auditory, visual (fluorescent flicker), and tactile (tag) sensory hypersensitivity',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-social-anxiety', 'dx-bpd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Rubs smooth metal fidget key rhythmically between thumb and forefinger when describing office noise.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Sensory Processing Profile (Criterion B4)',
      clinicalRationale:
        'Sensory hyper-reactivity is a core Criterion B feature of ASD that neither Social Anxiety nor BPD explains.',
    },
    {
      id: 'q-hpi-interests-routine',
      category: 'HPI & Symptoms',
      promptText:
        'When you are off the clock and feeling like yourself, what topics or routines recharge you, and what happens if a daily routine suddenly changes?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I like transit maps and mechanical keyboards, and I hate last-minute schedule changes.',
        open: 'I have spent twelve years cataloging regional subway signal histories and building custom mechanical keyboards—researching switch acoustics calms my whole nervous system down. On the flip side, if my manager moves our 10 a.m. standup without notice, my chest locks up and I lose my ability to speak cleanly for an hour.',
      },
      revealedClues: [
        {
          id: 'clue-special-interests',
          label: 'Deep regulating special interests (transit signals/keyboards) & distress at sudden routine shifts',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-adhd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Posture animates and voice warms noticeably when discussing subway signal histories.',
      rubricWeight: 'high',
      clinicalRationale:
        'Demonstrates Criterion B2 (insistence on sameness) and B3 (intense, regulating special interests).',
    },
    {
      id: 'q-hpi-prior-dx',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned clinics previously gave you Social Anxiety and Borderline labels and prescribed Zoloft—what felt off about those diagnoses?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Zoloft made me feel numb without making conversations any less exhausting.',
        open: 'Zoloft and Lexapro did nothing because I am not terrified of people judging my competence—I actually love presenting QA test results one-on-one. And the BPD label came just because I shut down and stopped talking when an ex-partner yelled or changed plans last minute.',
      },
      revealedClues: [
        {
          id: 'clue-not-sad',
          label: 'Comfortable in structured 1-on-1 technical talks; SSRIs failed to ease social decoding fatigue',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-social-anxiety'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies how structured social competence and SSRI non-response distinguish ASD masking from Social Anxiety Disorder.',
    },
    {
      id: 'q-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Since you hold down a full-time tech job and are making eye contact with me right now, isn\'t autism pretty unlikely?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Every time a doctor says that, I realize why it took me until 27 to get answers.',
        open: 'I am making eye contact right now because I literally practiced looking at the bridge of your nose every four seconds so you would take me seriously. Having a job does not mean I am not drowning in sensory overload.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing adult ASD based on employment or learned eye-contact masking reflects outdated stereotypes and ruptures alliance.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-bpd-diff',
      category: 'Mood & Mania',
      promptText:
        'Since Borderline traits came up in a past chart, I want to check directly: do you experience frantic fears of abandonment, unstable swings from idealizing to hating people, or chronic feelings of inner emptiness?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-prior-dx'],
        minRapport: 54,
        hint: 'Explore prior diagnostic labels and build moderate rapport first.',
      },
      responses: {
        guarded: 'No, I actually have steady, loyal friendships—I just need alone time.',
        open: 'Not at all. I have had the same two close friends since high school, I know exactly who I am and what I value, and when I go quiet it is sensory overload—never because I think someone is abandoning me or because I am splitting on them.',
      },
      revealedClues: [
        {
          id: 'clue-no-bpd-traits',
          label: 'Stable identity and long-term friendships; zero abandonment panic or splitting (rules out BPD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-bpd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Autistic Shutdown vs. Borderline Personality Disorder',
      clinicalRationale:
        'Essential differential in adult camouflaging ASD (especially AFAB/non-binary/late-diagnosed adults frequently mislabeled with BPD).',
    },
    {
      id: 'q-mood-depression',
      category: 'Mood & Mania',
      promptText:
        'During those quiet weekends, do you feel hopeless or worthless, or is it more like recharging a drained battery so you can function again?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'More like recharging a dead battery. By Sunday evening I feel okay again.',
        open: 'Definitely recharging a dead battery. Once I sit in a dark quiet room with my headphones and build keyboards, I actually feel peaceful and genuinely happy by Sunday night—until Monday morning noise hits.',
      },
      revealedClues: [
        {
          id: 'clue-burnout-recovery',
          label: 'Weekend recovery restores enjoyment & peace in quiet environment (autistic burnout vs MDE)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Preserved hedonic capacity once sensory/social demands pause distinguishes autistic burnout from Major Depressive Disorder.',
    },
    {
      id: 'q-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had multi-day stretches of sleeping two hours a night feeling euphoric, grandiosely unstoppable, or making reckless decisions?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never. I guard my eight hours of sleep.',
        open: 'No, never. If I lose sleep, I feel terrible and sluggish—and I am extremely cautious with money and routines.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out bipolar mood episodes.',
    },
    {
      id: 'q-mood-adhd-focus',
      category: 'Mood & Mania',
      promptText:
        'Outside of noisy open-office settings, do you struggle with chronic forgetfulness, losing keys, or unfinished tasks at home or in QA testing?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, I am actually known at work for catching tiny bugs nobody else notices.',
        open: 'Not really—in a quiet room I can test software code for four hours straight with zero careless mistakes. My desk is organized by color, and I never miss deadlines.',
      },
      revealedClues: [
        {
          id: 'clue-no-adhd',
          label: 'Sustained meticulous attention in quiet settings (rules out primary ADHD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-adhd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates sensory-induced distraction in an open office from primary ADHD.',
    },
    {
      id: 'q-mood-panic',
      category: 'Mood & Mania',
      promptText:
        'Do you get sudden out-of-the-blue panic attacks when sitting quietly at home, or only when sensory input or routine changes pile up?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Only when noise, lights, or sudden changes pile up.',
        open: 'Only when overstimulated—never out of nowhere in my quiet apartment.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes sensory meltdowns from uncued Panic Disorder.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When weekend burnout hits hard or after being mislabeled in past clinics, have you ever had thoughts of hurting yourself or wishing you were not alive?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded: 'No, never suicidal. Just exhausted.',
        open: 'No, I have never wanted to end my life. Being misunderstood by doctors has been frustrating, but I like my life when my environment fits me.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies current or lifetime suicidal ideation',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide risk screen, especially critical given elevated suicidality among late-diagnosed autistic adults.',
    },
    {
      id: 'q-safety-nssi',
      category: 'Safety & Risk',
      promptText:
        'Have you ever cut, burned, or intentionally harmed yourself during an emotional meltdown or sensory shutdown?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for suicidal ideation first.',
      },
      responses: {
        guarded: 'No, never.',
        open: 'No, never—when overloaded I pull a weighted blanket over my head and sit in the dark, never self-harm.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates sensory self-regulation from BPD-associated non-suicidal self-injury.',
    },
    {
      id: 'q-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Just to confirm baseline safety, are there any firearms or unsafe stockpiled medications in your apartment?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Ask after suicidal ideation screening.',
      },
      responses: {
        guarded: 'No firearms and no stockpiled meds.',
        open: 'No firearms, and just basic ibuprofen and multivitamins.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard lethal means verification.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Who and what keep you anchored when a workweek leaves you depleted?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My mom, my two close friends, and my hobbies.',
        open: 'My mom calls every Sunday night, my two old college friends play online co-op games with me where nobody forces small talk, and I genuinely enjoy my QA work when I can work quietly.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective network: supportive mother, low-demand friendships, stable career skill',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents protective factors supporting low acute risk.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'When overloaded at work, have you ever felt impulses to harm anyone else or act aggressively?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never. I go quiet, not aggressive.',
        open: 'Never—my response to overload is always shutting down internally and leaving the room.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes violence/safety screen.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-childhood',
      category: 'Psychosis & Trauma',
      promptText:
        'Let us look back to early childhood—around ages four to eight: what did your mom or teachers notice about how you played, talked, and handled noisy rooms?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 52,
        hint: 'Build initial rapport with their current story before diving into early childhood.',
      },
      responses: {
        guarded: 'I was a quiet kid who liked lining up trains and reading encyclopedias alone.',
        open: 'My mom still laughs about it: at age five I spent hours lining up toy trains by serial number instead of pretending they talked, spoke like a tiny professor, had huge meltdowns under grocery-store lights, and preferred reading transit encyclopedias alone at recess.',
      },
      revealedClues: [
        {
          id: 'clue-childhood-age5',
          label: 'Early developmental onset (age 5): lining up trains by serial #, formal speech, sensory meltdowns',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-bpd', 'dx-social-anxiety'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Smiles gently while recounting childhood train serial-number sorting.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Early Childhood Developmental History (Criterion C)',
      clinicalRationale:
        'Establishes presence of ASD traits in early childhood (Criterion C), separating lifelong neurodevelopment from adult-onset conditions.',
    },
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'You mentioned fluorescent lights buzzing—do you ever hear actual voices speaking when nobody is there, or feel like coworkers are secretly conspiring against you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No voices, no conspiracy—just literal electrical ballast hum.',
        open: 'No hallucinations or paranoia at all. It is just real fluorescent transformer hum that other people tune out automatically.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes genuine auditory sensory acuity/overload from auditory hallucinations or paranoia.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Did you experience any bullying, social trauma, or frightening events growing up that still cause nightmares or flashbacks?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'Kids called me robotic in middle school, which taught me to start copying people.',
        open: 'No severe trauma or flashbacks, though getting mocked in middle school for being "weird and robotic" is literally when I started studying classmates\' body language and building my masking rules.',
      },
      revealedClues: [
        {
          id: 'clue-masking-origin',
          label: 'Middle-school peer rejection prompted intentional social camouflaging rules',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Explains developmental origin of camouflaging strategies without conflating it with PTSD.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'If you go completely mute on weekends, are you having catatonic psychotic episodes?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'No, I am completely aware—I just do not have the energy to talk.',
        open: 'Calling quiet sensory recovery "psychotic catatonia" makes me feel completely unheard.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Misinterpreting autistic speech shutdown as psychotic catatonia alienates the patient.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Do you use alcohol, cannabis, caffeine, or nicotine to help get through the workweek or unwind on weekends?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No alcohol or cannabis. One cup of green tea in the morning.',
        open: 'I avoid alcohol and cannabis because they feel unpredictably foggy—just one cup of green tea at 8 a.m. and plenty of water.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out substance-induced mood, anxiety, or fatigue symptoms.',
    },
    {
      id: 'q-med-meds-sleep',
      category: 'Medical & Substance',
      promptText:
        'Are you currently taking any prescriptions or supplements, and do you have any medical conditions like thyroid disease, migraines, or hearing issues?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Stopped Zoloft six months ago. No medical issues except tension headaches from office lights.',
        open: 'No current prescriptions—I tapered off sertraline six months ago with my PCP because it did nothing. Normal annual physical labs last fall, just light-triggered headaches at work.',
      },
      revealedClues: [
        {
          id: 'clue-medically-clear',
          label: 'Currently medication-free; normal recent physical labs; light-triggered office headaches',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms medical baseline and documents prior SSRI non-response.',
    },
    {
      id: 'q-med-diet-gi',
      category: 'Medical & Substance',
      promptText:
        'Do food textures or routines affect your eating, or is your weight and appetite steady?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'I eat the same five safe foods every week, weight is totally steady.',
        open: 'Yes, I eat the exact same five predictable meals because slimy textures gag me, but my weight and nutrition have been completely stable.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Notes sensory food selectivity consistent with ASD while ruling out eating disorder pathology.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What specific color switches are installed in your custom mechanical keyboards?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Silent tactile switches—wait, is that part of the medical exam?',
        open: 'Boba U4 silent tactiles, though I am not sure how that helps my evaluation.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Over-focusing on hobby trivia uses limited OSCE time without adding diagnostic data.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Would your mother be willing to speak briefly with an evaluator—or share old report cards—about what you were like at age four or five?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-psych-childhood'],
        hint: 'Ask about childhood developmental history first.',
      },
      responses: {
        guarded: 'Yes, she actually saved all my elementary school report cards.',
        open: 'Definitely—she actually still has my kindergarten report cards saying "Jordan knows every train route in North America but prefers playing beside peers rather than with them."',
      },
      revealedClues: [
        {
          id: 'clue-collateral-ready',
          label: 'Mother & preserved kindergarten records available to corroborate childhood ASD traits',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Secures gold-standard developmental collateral for adult ASD diagnosis.',
    },
    {
      id: 'q-fam-genetics',
      category: 'Psychosocial & Family',
      promptText:
        'Do you see similar traits—intense niche interests, sensory sensitivity, or social literalness—in anyone else in your family?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My dad was an electrical engineer who collected train timetables too.',
        open: 'Now that I think about it, my dad is an electrical engineer who eats the exact same breakfast every day, hates loud parties, and has two rooms full of vintage radio schematics.',
      },
      revealedClues: [
        {
          id: 'clue-family-broader-phenotype',
          label: 'Paternal broader autism phenotype (rigid routines, sensory avoidance, deep technical niche)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'ASD shows high heritability; broader phenotype traits in first-degree relatives reinforce diagnostic confidence.',
    },
    {
      id: 'q-fam-workplace',
      category: 'Psychosocial & Family',
      promptText:
        'What specific changes at your QA job would let you finish a workweek without shutting down every Friday?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'Hybrid work or noise-canceling headphones and written meeting agendas.',
        open: 'Working remotely three days a week, wearing noise-canceling headphones on office days, sitting away from flickering fluorescents, and getting clear written sprint notes instead of vague verbal hints.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies practical, actionable ADA workplace accommodations.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Diagnostic reframing and avoiding unnecessary medication',
    patientPushback:
      '"So if these sensory issues and social exhaustion are not Borderline or Social Anxiety, does that mean my brain is broken—or are you going to put me on heavy mood stabilizers like the last clinic suggested?"',
    options: [
      {
        id: 'close-c48-therapeutic',
        text: '"Your brain is not broken at all, and you do not need heavy mood stabilizers for weekend shutdowns. Your lifelong sensory sensitivity and the exhausting effort of masking all week at work explain this burnout, so let us partner on a formal developmental evaluation, talk with your mom about early childhood, and set up practical workplace accommodations like quiet lighting and written agendas."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Wait—you mean I might actually just need quiet lighting, written agendas, and permission to stop forcing eye contact instead of another pill? That is the biggest relief I have felt in years."',
        feedback:
          'Provides validating, neurodiversity-affirming psychoeducation and targets environmental/supportive interventions rather than unindicated pharmacotherapy.',
      },
      {
        id: 'close-c48-jargon',
        text: '"A lifelong neurodevelopmental profile involving differences in social-emotional reciprocity and sensory gating is pharmacoresistant to SSRI serotonergic modulation and requires targeted behavioral accommodation rather than affective stabilization."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Hearing my brain described as a list of deficits feels pretty clinical and cold, honestly."',
        feedback:
          'Deficit-heavy textbook jargon creates stigma and misses an opportunity for affirming shared planning.',
      },
      {
        id: 'close-c48-dismissive',
        text: '"Honestly, adult neurodevelopmental evaluations have long waitlists, so let us just try a low-dose atypical antipsychotic for your weekend shutdowns in the meantime."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          '"I came here specifically because meds made me numb without helping. I do not think this clinic gets it."',
        feedback:
          'Prescribing unnecessary antipsychotics for non-psychotic autistic burnout is inappropriate and repeats prior clinical harm.',
      },
    ],
  },
};
