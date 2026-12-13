import { ClinicalCase } from '../../types/clinical';

export const case54LewyBodyDementia: ClinicalCase = {
  id: 'case-54-lewy-body-dementia',
  caseNumber: 54,
  title:
    '"My dad sees quiet children in the living room, acts out his dreams, and gets stiff on new meds"',
  difficulty: 'Complex',
  estimatedMinutes: 17,
  timeBudgetMinutes: 26,
  clinicalDomainTag: 'Neurocognitive Disorders & Neuroleptic Sensitivity',
  chiefComplaint:
    '"My dad sees quiet children sitting in his living room, punches the air in his sleep acting out dreams, zones in and out all day, and nearly froze solid after one haloperidol pill." (With daughter Claire)',
  patientProfile: {
    name: 'Arthur Pendelton',
    age: 72,
    pronouns: 'he/him',
    occupation: 'Retired Master Cabinetmaker',
    setting: 'Outpatient Geriatric Psychiatry Clinic — Evaluation with Daughter',
    vitals: {
      bp: '108/68 mmHg (orthostatic drop to 88/58 on standing)',
      hr: '72 bpm',
      rr: '16/min',
      temp: '98.2°F (36.8°C)',
      spo2: '98% RA',
      weight: '162 lbs',
      bmi: '23.9',
    },
    initialMSE: {
      appearance: 'Neatly dressed in flannel shirt, mild masked facial expression (hypomimia), stooped posture',
      behavior: 'Mild bradykinesia; subtle bilateral cogwheel rigidity on wrist extension; shuffling short-stepped gait',
      speech: 'Soft (hypophonic), slightly slow cadence, polite and coherent when alert',
      mood: '"A little tired, mostly okay"',
      affect: 'Restricted/blunted range (hypomimia), pleasant, mildly perplexed when losing train of thought',
      thoughtProcess: 'Slowed but mostly linear; occasionally pauses mid-sentence and stares blankly for 10 seconds',
      thoughtContent: 'Describes seeing children calmly without paranoid elaboration; denies suicidal ideation',
      perceptions: 'Recurrent well-formed visual hallucinations of quiet children in vintage clothes',
      cognition: 'Alert now, oriented to person/place, misses date; visuospatial and attention deficits noted',
      insightJudgment: 'Partial; recognizes "my eyes play tricks on me" sometimes, unaware of driving/fall danger',
    },
  },
  screeningTools: [
    {
      id: 'scr-c54-moca',
      toolName: 'Montreal Cognitive Assessment',
      abbreviation: 'MoCA',
      score: '17 / 30',
      severity: 'Moderate neurocognitive impairment (visuospatial/executive predominant)',
      status: 'positive',
      availability: 'orderable',
      keyFindings: [
        'Markedly impaired visuospatial and executive tasks (distorted clock hands/contour, fragmented 3D cube copy, failed Trails B)',
        'Impaired serial 7s attention and delayed free recall (2/5), but improved to 4/5 with category cues',
        'Preserved naming and basic orientation, classic cortical-subcortical Lewy Body profile rather than pure Alzheimer amnestic profile',
      ],
      clinicalSignificance:
        'Demonstrates prominent visuospatial, executive, and attentional deficits typical of Dementia with Lewy Bodies (DLB) rather than primary Alzheimer disease.',
    },
    {
      id: 'scr-c54-cam',
      toolName: 'Confusion Assessment Method',
      abbreviation: 'CAM',
      score: 'Negative (Chronic 14-month fluctuating course)',
      severity: 'Chronic fluctuating neurocognitive disorder rather than acute delirium',
      status: 'negative',
      availability: 'orderable',
      keyFindings: [
        'Fluctuating daytime alertness and staring spells have persisted gradually over 14 months without acute medical illness',
        'No acute fever, urinary infection, hypoxia, or sudden overnight onset',
        'Spontaneous parkinsonism, REM sleep behavior disorder, and well-formed visual hallucinations confirm chronic Lewy Body pathology',
      ],
      clinicalSignificance:
        'Prevents misattributing chronic DLB fluctuations to acute delirium and guards against prescribing antipsychotics.',
    },
    {
      id: 'scr-c54-gds15',
      toolName: 'Geriatric Depression Scale-15',
      abbreviation: 'GDS-15',
      score: '3 / 15',
      severity: 'Normal mood (no clinically significant geriatric depression)',
      status: 'negative',
      availability: 'orderable',
      keyFindings: [
        'Denies pervasive sadness, hopelessness, helplessness, or worthlessness',
        'Facial hypomimia and slowed voice reflect parkinsonian motor slowing rather than depressive affect',
        'Endorses mild frustration over losing woodworking precision and feeling sleepy in afternoons',
      ],
      clinicalSignificance:
        'Rules out depressive pseudodementia as the primary explanation for Arthur\'s cognitive slowing and apathy.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-lewy-body',
    keyRuleOutIds: ['dx-alzheimers', 'dx-delirium', 'dx-late-psychosis'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-avoid-d2-antipsychotics',
      'wu-cholinesterase-inhibitor',
      'wu-rbd-melatonin-safety',
      'wu-dementia-labs-mri',
      'wu-fall-driving-ot-pt',
    ],
    teachingSummary:
      'Arthur meets McKeith/DSM-5-TR criteria for Major Neurocognitive Disorder with Lewy Bodies (DLB, G31.83). Over 14 months, he has developed progressive cognitive decline (prominent visuospatial/executive and attentional deficits) plus ALL FOUR core clinical features: (1) pronounced fluctuating cognition/alertness, (2) recurrent well-formed, detailed visual hallucinations of quiet children, (3) REM Sleep Behavior Disorder (RBD: yelling/punching in sleep, acting out dreams for 2+ years), and (4) spontaneous parkinsonism (cogwheel rigidity, bradykinesia, hypomimia, shuffling gait, 3 recent falls) emerging concurrently with/after cognitive decline (distinguishing DLB from Parkinson\'s Disease Dementia under the 1-year rule). Crucially, he also demonstrated severe neuroleptic sensitivity (3 days of profound rigidity and mutism after a single 2 mg haloperidol dose). Management: STRICTLY AVOID typical and high-potency D2 antipsychotics (haloperidol, risperidone, etc.)—add allergy/black-box chart flag! Start a cholinesterase inhibitor (rivastigmine or donepezil), which improves BOTH cognition and visual hallucinations in DLB; use melatonin (first-line) for RBD + bed safety; evaluate orthostatic hypotension, fall/driving safety, and standard reversible dementia labs/MRI.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-lewy-body',
      name: 'Major Neurocognitive Disorder with Lewy Bodies',
      dsmCode: 'G31.83',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-alzheimers',
      name: 'Major Neurocognitive Disorder Due to Alzheimer\'s Disease',
      dsmCode: 'G30.9',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-delirium',
      name: 'Acute Delirium (Hyperactive or Fluctuating)',
      dsmCode: 'F05',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-late-psychosis',
      name: 'Late-Onset Schizophrenia / Delusional Disorder',
      dsmCode: 'F20.9',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-pdd',
      name: 'Major Neurocognitive Disorder Due to Parkinson\'s Disease',
      dsmCode: 'G20',
      category: 'Neurocognitive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-cognitive-fluctuation',
      group: 'DLB Core Features (>= 2 Core Features + Cognitive Decline)',
      label: '14-month progressive cognitive decline with dramatic daytime fluctuations in alertness/attention',
      linkedClueIds: ['clue-14mo-fluctuation'],
    },
    {
      id: 'crit-visual-hallucinations',
      group: 'DLB Core Features (>= 2 Core Features + Cognitive Decline)',
      label: 'Recurrent, well-formed visual hallucinations of quiet children in living room',
      linkedClueIds: ['clue-visual-children'],
    },
    {
      id: 'crit-rbd',
      group: 'DLB Core Features (>= 2 Core Features + Cognitive Decline)',
      label: 'REM Sleep Behavior Disorder (acting out dreams, punching/yelling, falling out of bed)',
      linkedClueIds: ['clue-rbd-dreams'],
    },
    {
      id: 'crit-parkinsonism',
      group: 'DLB Core Features (>= 2 Core Features + Cognitive Decline)',
      label: 'Spontaneous parkinsonism (cogwheel rigidity, hypomimia, shuffling gait, 3 falls) after cognitive onset',
      linkedClueIds: ['clue-spontaneous-parkinsonism'],
    },
    {
      id: 'crit-neuroleptic-sensitivity',
      group: 'Supportive Red Flag & Contraindication',
      label: 'Severe neuroleptic sensitivity: 3-day rigid/mute reaction after a single 2 mg dose of Haloperidol',
      linkedClueIds: ['clue-haldol-sensitivity'],
    },
    {
      id: 'crit-safety-falls-driving',
      group: 'Safety & Risk Assessment',
      label: 'Assessed falls, orthostasis, RBD bed injury, driving safety, and suicidal ideation (negative)',
      linkedClueIds: ['clue-driving-fall-risk', 'clue-no-si'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-avoid-d2-antipsychotics',
      label: 'STRICTLY AVOID typical & high-potency D2 antipsychotics (haloperidol, risperidone) and place EHR Severe Neuroleptic Sensitivity alert',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Up to 50% of DLB patients suffer severe, potentially fatal neuroleptic sensitivity reactions (profound rigidity, autonomic collapse, accelerated mortality).',
    },
    {
      id: 'wu-cholinesterase-inhibitor',
      label: 'Initiate Cholinesterase Inhibitor (e.g., Rivastigmine or Donepezil) as first-line treatment for cognition and visual hallucinations',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'DLB exhibits severe cholinergic deficit; cholinesterase inhibitors improve attention/fluctuations and often reduce visual hallucinations safely without D2 blockade.',
    },
    {
      id: 'wu-rbd-melatonin-safety',
      label: 'Treat REM Sleep Behavior Disorder with Melatonin (3–12 mg HS) and bedroom safety modifications (padded rails/lowered mattress)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Melatonin effectively suppresses dream-enactment without worsening daytime sedation, confusion, or falls (preferred first-line over clonazepam in older fall-prone adults).',
    },
    {
      id: 'wu-dementia-labs-mri',
      label: 'Order reversible dementia workup (TSH, Vitamin B12, CBC, CMP, UA) and Brain MRI (plus DaTscan if diagnostic ambiguity persists)',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Excludes metabolic/infectious mimics and structural lesions; MRI in DLB typically shows relative preservation of medial temporal lobes compared with Alzheimer\'s.',
    },
    {
      id: 'wu-fall-driving-ot-pt',
      label: 'Initiate physical/occupational therapy fall-prevention, orthostatic blood pressure management, and driving cessation evaluation',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Addresses high risk of hip fracture/subdural hematoma from parkinsonian falls, orthostatic syncope (88/58 standing), and fluctuating attention while driving.',
    },
    {
      id: 'wu-start-haloperidol-risperidone',
      label: 'Prescribe oral haloperidol 1 mg HS or risperidone 1 mg daily to eliminate the visual hallucinations of children',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Patient already suffered severe neuroleptic sensitivity to haloperidol; D2 antipsychotics are dangerous and unnecessary for non-distressing visual hallucinations.',
    },
    {
      id: 'wu-start-benztropine-anticholinergic',
      label: 'Start benztropine (Cogentin) or diphenhydramine for stiffness and sleep',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Anticholinergics severely worsen DLB cholinergic deficiency, precipitating acute delirium, hallucinations, and urinary retention.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open-daughter',
      category: 'HPI & Symptoms',
      promptText:
        'Thank you both for coming in today. Arthur and Claire, in your own words, what changes have you been noticing over the past year or so?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Claire: "Over the past year Dad has been zoning out, seeing kids in the house, and having bad falls." Arthur: "Mostly my legs feel stiff and my eyes play tricks."',
        open: 'Claire: "About fourteen months ago Dad started having strange swings—sharp as a tack at breakfast, then staring blankly and totally lost by 2 p.m., then back again. He sees quiet children sitting in the living room, punches in his sleep, and got super stiff after an urgent care med."',
      },
      revealedClues: [
        {
          id: 'clue-14mo-fluctuation',
          label: '14-month progressive cognitive decline with marked daytime alertness fluctuations',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: ['dx-delirium'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Arthur nods slowly with masked facial expression; briefly stares blankly before refocusing.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: '14-Month Fluctuating Course & Core Triad Onset',
      clinicalRationale:
        'Establishes subacute-chronic 14-month progression with pronounced cognitive fluctuations, immediately pointing toward DLB over acute delirium.',
    },
    {
      id: 'q-hpi-timeline-motor-vs-cog',
      category: 'HPI & Symptoms',
      promptText:
        'Which came first—the memory and attention fluctuations, or the slow walking and stiffness—and how close together did they start?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-daughter'],
        hint: 'Ask for their open-ended story first.',
      },
      responses: {
        guarded:
          'Claire: "The zoning out and losing track of his carpentry plans came first, then the shuffling started maybe eight months later."',
        open: 'Claire: "First his attention and woodworking measurements started slipping fourteen months ago along with the visual hallucinations. The stooped, shuffling walk and arm stiffness did not show up until about six months ago—well after the cognitive changes."',
      },
      revealedClues: [
        {
          id: 'clue-cog-before-motor',
          label: 'Cognitive/fluctuating deficits preceded parkinsonism by ~8 months (meets DLB vs. PDD 1-year rule)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: ['dx-pdd', 'dx-alzheimers'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Applies the diagnostic "1-year rule": cognitive impairment preceding or occurring within 1 year of parkinsonism defines DLB rather than Parkinson\'s Disease Dementia.',
    },
    {
      id: 'q-hpi-parkinsonism-exam',
      category: 'HPI & Symptoms',
      promptText:
        'Arthur, let me gently move your wrists and watch you take a few steps across the room. Have you noticed stiffness, slowness, or shaking?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Arthur: "My knees and shoulders feel heavy and stiff—my fingers sometimes jitter when resting in my lap." (Mild wrist cogwheeling noted.)',
        open: 'Arthur: "Everything feels like moving in slow motion lately. (Exam: mild bilateral cogwheel rigidity at wrists, facial hypomimia, stooped posture, short shuffling steps with reduced arm swing and slow turns.)"',
      },
      revealedClues: [
        {
          id: 'clue-spontaneous-parkinsonism',
          label: 'Spontaneous parkinsonism: cogwheel rigidity, bradykinesia, hypomimia, shuffling gait',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: ['dx-alzheimers', 'dx-late-psychosis'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Demonstrates bilateral wrist cogwheel rigidity, reduced arm swing, and shuffling gait.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Confirms spontaneous parkinsonism (core DLB feature) distinct from drug-induced EPS.',
    },
    {
      id: 'q-hpi-rbd-sleep',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me more about what happens at night when he is dreaming—how long has he been punching or yelling in his sleep?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-daughter'],
        hint: 'Ask the opening story first.',
      },
      responses: {
        guarded:
          'Claire: "For two years he has been kicking and yelling during nightmares, and fell out of bed twice."',
        open: 'Claire: "Actually for more than two years—even before his daytime memory slipped—he started thrashing, punching the air, and shouting as if fighting someone in a vivid dream. When you wake him up, he remembers the exact dream and apologizes! He bruised his ribs falling out of bed twice."',
      },
      revealedClues: [
        {
          id: 'clue-rbd-dreams',
          label: 'REM Sleep Behavior Disorder (>2 yrs of dream-enactment punching/yelling, fell out of bed twice)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: ['dx-alzheimers', 'dx-delirium'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'REM Sleep Behavior Disorder (Synucleinopathy Marker)',
      clinicalRationale:
        'REM Sleep Behavior Disorder (loss of normal REM muscle atonia causing dream-enactment) is a core DLB feature and strongly specific for alpha-synucleinopathy.',
    },
    {
      id: 'q-hpi-memory-type',
      category: 'HPI & Symptoms',
      promptText:
        'What specific thinking tasks give Arthur the most trouble day to day—is it mostly forgetting recent conversations, or getting lost with maps, clocks, and tools?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Arthur: "I cannot figure out my tape measure or blueprint angles anymore, even though I remember my grandchildren\'s birthdays."',
        open: 'Arthur: "I remember what we ate for breakfast and my family\'s names fine when prompted, yet last month I stared at a simple cabinet hinge and could not picture how the pieces fit in 3D space. Checking the wall clock confuses me too."',
      },
      revealedClues: [
        {
          id: 'clue-visuospatial-predominant',
          label: 'Early visuospatial/executive breakdown with relatively spared cued episodic memory',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: ['dx-alzheimers'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes DLB\'s early visuospatial/executive/attentional profile from Alzheimer\'s classic early hippocampal amnestic profile.',
    },
    {
      id: 'q-hpi-leading-alzheimers-trap',
      category: 'HPI & Symptoms',
      promptText:
        'At age 72 with memory trouble, this sounds like typical Alzheimer\'s disease—so do we really need to worry about those weird dreams or stiffness?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Claire: "Wait—my mom\'s friend had Alzheimer\'s and she never saw quiet children or froze up from a pill like Dad did."',
        open: 'Claire: "Please do not just lump him into typical Alzheimer\'s—the dream punching, seeing children, and that terrifying freeze after haloperidol are why we drove two hours to see a specialist!"',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Prematurely anchoring on Alzheimer\'s disease misses DLB and leaves the patient vulnerable to lethal antipsychotic sensitivity.',
    },

    // Mood & Mania (3)
    {
      id: 'q-mood-depression-apathy',
      category: 'Mood & Mania',
      promptText:
        'Arthur, how have your spirits and mood felt lately—do you feel deeply sad or hopeless, or more physically slowed down and tired?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'Arthur: "I do not feel sad really—mostly frustrated that my hands and brain run slow in the afternoon."',
        open: 'Arthur: "Honestly I still enjoy having my grandkids visit and watching baseball—I do not feel depressed or hopeless. My face just looks serious because my muscles feel tight, and my energy dips hard mid-day."',
      },
      revealedClues: [
        {
          id: 'clue-euthymic-hypomimia',
          label: 'Mood euthymic (facial flatness reflects parkinsonian hypomimia, not primary depression)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Warmly smiles slightly with eyes when mentioning grandchildren despite reduced facial mobility.',
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates parkinsonian hypomimia and daytime apathy/fluctuations from Major Depressive Disorder (depressive pseudodementia).',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods of days with racing thoughts, grand plans, or needing almost no sleep with tons of daytime energy?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Arthur: "No, never in my life."',
        open: 'Arthur: "Never—even when I am thrashing in my sleep at night, I am dead asleep dreaming, and tired the next day."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out late-life bipolar mania or hypomania.',
    },
    {
      id: 'q-mood-anxiety-sundowning',
      category: 'Mood & Mania',
      promptText:
        'Does he get noticeably more anxious, fearful, or agitated in the evenings compared with mornings?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Claire: "His alertness swings unpredictably—sometimes foggy at 11 a.m. and totally sharp at 8 p.m."',
        open: 'Claire: "It is not classic evening sundowning—he can be sharp as a tack at 7 p.m. and zoned out at 10 a.m. It really shifts in waves."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'True DLB cognitive fluctuations occur unpredictably throughout the day, distinguishing them from typical Alzheimer\'s evening sundowning.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si-screen',
      category: 'Safety & Risk',
      promptText:
        'With all these frustrating changes in your sleep, balance, and vision, have you ever felt so overwhelmed that you wished you were dead or had thoughts of ending your life?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Arthur: "Oh no, never—I want to stay around as long as I can for my family."',
        open: 'Arthur: "No, doctor, never. I love my daughter and my three grandkids too much. I get annoyed when my legs shuffle, sure, but I have zero wish to die or hurt myself."',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, intent, plan, or self-harm history',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide risk screening in neurocognitive disorders (newly diagnosed dementia carries elevated suicide risk).',
    },
    {
      id: 'q-safety-falls-orthostasis-driving',
      category: 'Safety & Risk',
      promptText:
        'Let\'s talk safety at home and on the road: how many times has he fallen recently, does he get dizzy standing up, and is he still driving?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      responses: {
        guarded:
          'Claire: "He fell three times in the past six months, blacks out briefly when standing fast, and still insists on driving to the hardware store."',
        open: 'Claire: "He has fallen three times since spring—once hitting his shoulder on the bathtub—and when he stands up too fast his blood pressure drops and he grabs the wall. Honestly, he still has his car keys and drove to the hardware store last week before getting confused at a four-way stop."',
      },
      revealedClues: [
        {
          id: 'clue-driving-fall-risk',
          label: '3 recent falls, symptomatic orthostatic hypotension (88/58 standing), and unsafe active driving',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Falls, Autonomic Orthostasis & Driving Safety Risk',
      clinicalRationale:
        'Autonomic dysfunction (orthostatic hypotension), parkinsonian falls, and visuospatial/fluctuating impairment make active driving and unassisted stairs acute high-risk safety hazards.',
    },
    {
      id: 'q-safety-rbd-bed-injury',
      category: 'Safety & Risk',
      promptText:
        'When he acts out dreams at night, does anyone share the bed with him, or are there sharp nightstands or weapons within reach?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-rbd-sleep'],
        hint: 'Uncover his REM Sleep Behavior Disorder history first.',
      },
      responses: {
        guarded:
          'Claire: "He is widowed so he sleeps alone, thank goodness, though he bruised himself hitting his oak nightstand and fell out of bed."',
        open: 'Claire: "Mom passed five years ago so nobody gets punched beside him, but he keeps hitting his oak nightstand and fell onto the hardwood floor twice. There are no firearms in the house—we sold his old hunting rifles years ago."',
      },
      revealedClues: [
        {
          id: 'clue-rbd-injury-no-guns',
          label: 'No bed partner at risk and no firearms in home, but high risk of nocturnal fall/fracture injury',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Evaluates nocturnal injury risk from RBD and checks firearm safety (lethal means).',
    },
    {
      id: 'q-safety-protective-factors',
      category: 'Safety & Risk',
      promptText:
        'What keeps Arthur safe and supported day-to-day right now—who checks on him, and what brings him joy?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'Claire: "I live ten minutes away and visit daily, and his grandkids come over every Sunday."',
        open: 'Claire: "I live ten minutes away, handle his bills now, and stop by every morning and evening. Watching his grandkids\' soccer games and carving small birdhouses with safe hand tools still lights him up."',
      },
      revealedClues: [
        {
          id: 'clue-protective-daughter',
          label: 'Strong protective network: devoted daughter 10 min away checking daily, engaged with grandchildren',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents protective factors and caregiver capacity for home safety interventions.',
    },
    {
      id: 'q-safety-wandering-stove',
      category: 'Safety & Risk',
      promptText:
        'Has he ever wandered outside confused, left the stove on, or had trouble swallowing food?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Claire: "No wandering outside, though he forgot a kettle once; no choking on food yet."',
        open: 'Claire: "No wandering out at night, though last month he left a teakettle boiling dry during one of his blank spells, so we switched him to an auto-shutoff electric kettle. No coughing on food or liquids yet."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks household safety (appliances, wandering) and dysphagia (late DLB complication).',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-visual-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Arthur, can you describe those children you see in the living room? Are they clear and detailed, do they speak to you, and do they scare you?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Arthur: "They are just two quiet little kids in old-fashioned sweaters sitting on my sofa. They never talk or bother me."',
        open: 'Arthur: "I see a boy and a girl—clear as day, wearing 1950s wool sweaters—sitting quietly on my couch reading books. They never say a word and do not scare me; honestly, once I even set out two cookies before Claire reminded me nobody was there."',
      },
      revealedClues: [
        {
          id: 'clue-visual-children',
          label: 'Recurrent, well-formed, non-bizarre visual hallucinations of quiet children (no auditory hallucinations or paranoia)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: ['dx-late-psychosis', 'dx-alzheimers'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Calmly describes vivid well-formed visual hallucinations of children without distress or paranoia.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Characterize Well-Formed Visual Hallucinations',
      clinicalRationale:
        'Well-formed, detailed, often non-distressing visual hallucinations of people/animals early in dementia are a classic core DLB feature and rarely require antipsychotics.',
    },
    {
      id: 'q-psych-auditory-paranoia',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you ever hear voices speaking when nobody is around, or feel like neighbors or family are plotting against you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Arthur: "No voices at all, and I trust Claire and my neighbors completely."',
        open: 'Arthur: "Never any voices, and no paranoia—I know my neighbors and my daughter are good people looking out for me."',
      },
      revealedClues: [
        {
          id: 'clue-no-auditory-paranoia',
          label: 'Zero auditory hallucinations or persecutory delusions (rules out primary Schizophrenia)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: ['dx-late-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes visual-predominant synucleinopathy hallucinations from auditory/paranoid primary psychotic disorders.',
    },
    {
      id: 'q-psych-leading-antipsychotic-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Seeing children on your couch is an active hallucination—should we prescribe haloperidol or risperidone right away to shut those visions off?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded:
          'Claire: "No!! Did you not hear me say haloperidol nearly paralyzed him two months ago?!"',
        open: 'Claire: "Absolutely not! When an urgent care gave him one pill of haloperidol, he went rigid as a board for three days and could not talk! Besides, the children do not even scare him—why would you risk killing him with another antipsychotic?!"',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'CRITICAL SAFETY ERROR: Typical/high-potency D2 antipsychotics are strictly contraindicated in DLB due to severe neuroleptic sensitivity and excess mortality.',
    },
    {
      id: 'q-psych-trauma-lowyield',
      category: 'Psychosis & Trauma',
      promptText:
        'Did you have any childhood nightmares about school classmates that might symbolize those children on your couch?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -4,
      responses: {
        guarded:
          'Arthur: "No, nothing like that—they do not look like anyone from my childhood."',
        open: 'Claire: "Those visions are not psychological trauma symbols—they started right alongside his memory drops and stiffness."',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Psychodynamic interpretation of organic Lewy body visual hallucinations wastes OSCE time and misses neurobiology.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-haloperidol-sensitivity',
      category: 'Medical & Substance',
      promptText:
        'Claire, you mentioned he got stiff on a new medication—tell me the exact medication, dose, and what happened to Arthur when he took it.',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-daughter'],
        hint: 'Ask the opening history first.',
      },
      responses: {
        guarded:
          'Claire: "Two months ago an urgent care gave him one 2 mg haloperidol pill when he seemed confused, and he locked up stiff and mute for three days."',
        open: 'Claire: "Two months ago he had a foggy afternoon, so an urgent care doctor gave him ONE single 2 mg pill of haloperidol. Within six hours he could barely move his limbs, stopped speaking, spiked a mild fever, and needed three days in the hospital to wear off!"',
      },
      revealedClues: [
        {
          id: 'clue-haldol-sensitivity',
          label: 'Severe neuroleptic sensitivity: 3-day hospitalization for rigidity/mutism after single 2 mg Haloperidol dose',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: ['dx-alzheimers', 'dx-late-psychosis'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Severe Neuroleptic Sensitivity (Haloperidol Challenge)',
      clinicalRationale:
        'Severe adverse reaction to minimal-dose D2 blockade is a hallmark supportive diagnostic feature of DLB and a strict lifelong prescribing warning.',
    },
    {
      id: 'q-med-current-meds-otc',
      category: 'Medical & Substance',
      promptText:
        'What prescription pills, sleep aids like Benadryl/Tylenol PM, or over-the-counter supplements is Arthur taking right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Claire: "Just lisinopril 10 mg and a baby aspirin. Wait—he did take Benadryl sometimes when he could not sleep."',
        open: 'Claire: "Daily lisinopril 10 mg, atorvastatin 20 mg, and aspirin 81 mg. Sometimes when he gets restless at night he takes OTC diphenhydramine (Benadryl), which seems to make the children hallucinations way worse the next morning!"',
      },
      revealedClues: [
        {
          id: 'clue-anticholinergic-worsening',
          label: 'Occasional OTC diphenhydramine (anticholinergic) acutely worsens DLB hallucinations/confusion',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies anticholinergic medication (diphenhydramine) exacerbating cholinergic deficit in DLB, plus antihypertensive potentially contributing to orthostasis.',
    },
    {
      id: 'q-med-delirium-infection-screen',
      category: 'Medical & Substance',
      promptText:
        'Has he had any recent fever, painful urination, new cough, constipation, or acute illness in the last week that could cause acute delirium?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Claire: "No fever, no burning when urinating, no cough. He had normal bloodwork and a clean urine test at his primary doctor two weeks ago."',
        open: 'Claire: "No acute infection at all—no fever, cough, or urinary symptoms, and his PCP ran CBC, CMP, TSH, B12, and urinalysis two weeks ago, all completely normal. Yet the fluctuations have kept going steadily for 14 months."',
      },
      revealedClues: [
        {
          id: 'clue-no-acute-delirium-trigger',
          label: 'Recent PCP labs (CBC/CMP/TSH/B12/UA) normal; 14-mo steady course rules out acute delirium',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: ['dx-delirium'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clinically excludes acute infectious/metabolic delirium while recognizing neuroimaging/repeat labs remain part of comprehensive workup.',
    },
    {
      id: 'q-med-alcohol-substances',
      category: 'Medical & Substance',
      promptText:
        'Does Arthur drink alcohol, use cannabis, or take any benzodiazepines or narcotic pain medications?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Arthur: "Maybe half a beer at Thanksgiving. No drugs or sleeping pills."',
        open: 'Arthur: "Hardly a drop of alcohol in ten years, zero cannabis, zero prescription sleep or pain pills."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out alcohol/sedative-induced cognitive fluctuations or withdrawal.',
    },
    {
      id: 'q-med-anosmia-constipation',
      category: 'Medical & Substance',
      promptText:
        'Has he also noticed losing his sense of smell or having stubborn chronic constipation over the last few years?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate rapport (52+) before asking prodromal autonomic/olfactory DLB markers.',
      },
      responses: {
        guarded:
          'Arthur: "Yes, actually—I barely smell coffee anymore and have needed daily Miralax for three years."',
        open: 'Arthur: "Funny you ask—my sense of smell faded five years ago, and chronic constipation plus feeling dizzy when standing started right around the same time as the vivid dreams."',
      },
      revealedClues: [
        {
          id: 'clue-autonomic-anosmia',
          label: 'Prodromal anosmia, chronic constipation, and orthostatic hypotension (supportive autonomic DLB features)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-lewy-body'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Supportive clinical features of alpha-synucleinopathy (hyposmia and autonomic dysfunction) strengthen diagnostic confidence.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-caregiver-burden',
      category: 'Psychosocial & Family',
      promptText:
        'Claire, managing all these ups and downs for your dad on top of your own life sounds exhausting. How are you coping as his main caregiver?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 9,
      responses: {
        guarded:
          'Claire: "I am tired, mostly scared of giving him the wrong medicine again after that hospital scare."',
        open: 'Claire: "Thank you for asking. After the haloperidol nightmare I feel terrified to trust any new pill, and watching him lose his woodworking skills breaks my heart. Knowing what is actually going on would help so much."',
      },
      revealedClues: [],
      mseUpdate: 'Claire tears up briefly; Arthur reaches over and pats her hand gently.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses caregiver burnout and validates trauma from prior iatrogenic neuroleptic sensitivity.',
    },
    {
      id: 'q-fam-neuro-family-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone else in your family had Parkinson\'s disease, dementia, or similar sleep-acting-out symptoms?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        minRapport: 55,
        hint: 'Build rapport (55+) before exploring family neurodegenerative history.',
      },
      responses: {
        guarded:
          'Claire: "His older brother had mild tremor in his seventies, no schizophrenia or early dementia."',
        open: 'Claire: "Dad\'s older brother developed Parkinson-like stiffness in his late seventies, though no early-onset dementia or psychiatric hospitalizations in the family."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents familial neurodegenerative background without suggesting primary psychotic illness.',
    },
    {
      id: 'q-fam-driving-transition',
      category: 'Psychosocial & Family',
      promptText:
        'Arthur, since your alertness can dip unexpectedly and your vision sometimes tricks you, how would you feel about letting Claire handle driving while we work on your treatment?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-falls-orthostasis-driving'],
        minRapport: 58,
        hint: 'Assess driving/fall risks and build trusting rapport (58+) first.',
      },
      responses: {
        guarded:
          'Arthur: "I hate losing my independence, though that four-way stop last week did rattle me."',
        open: 'Arthur: "To be honest, getting confused at that stop sign scared me—I would never forgive myself if I hurt my grandkids or a neighbor. If Claire can drive me to the woodshop club, I will hand her the keys today."',
      },
      revealedClues: [
        {
          id: 'clue-agrees-stop-driving',
          label: 'Patient agrees to hand car keys to daughter immediately for safety',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Demonstrates dignified, collaborative driving-cessation counseling preserving autonomy via alternative rides.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Neurocognitive treatment planning, antipsychotic warning & safety',
    patientPushback:
      'Claire: "Seeing how badly he froze up after that hospital shot, I am terrified of two things: will you put him on another antipsychotic for those children he sees, and is there anything that actually helps him without freezing his muscles?"',
    options: [
      {
        id: 'close-c54-therapeutic',
        text: '"Your fear makes complete sense after what happened in the hospital, and I promise you that medications like haloperidol and Benadryl are strictly off-limits with a permanent alert in his chart. Instead, a gentle memory-supporting medication like rivastigmine often sharpens alertness and quiets those visual scenes safely, paired with melatonin for dream-acting and physical therapy for his balance."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          'Claire: "Oh thank goodness—knowing there is a safe medicine that helps both his thinking and the visions without risking another freeze is the first relief we have felt in months."',
        feedback:
          'Directly honors the critical antipsychotic contraindication, explains cholinesterase inhibitor rationale clearly, and integrates RBD/fall safety.',
      },
      {
        id: 'close-c54-jargon',
        text: '"This progressive cortical-subcortical cholinergic and dopaminergic pathology causes severe nigrostriatal D2 hypersensitivity and basal forebrain depletion, so acetylcholinesterase inhibition is indicated prior to any atypical 5-HT2A inverse agonist."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          'Claire: "Wait—does that mean yes or no on antipsychotics? Please speak English so my dad and I can understand."',
        feedback:
          'Neurochemical jargon leaves family anxious and unclear on absolute medication safety warnings.',
      },
      {
        id: 'close-c54-acquiescent',
        text: '"Since haloperidol was too strong, we can try a tiny dose of risperidone tonight for the hallucinations and add Benadryl for his dream-acting so you both get sleep."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          'Claire: "Wait—risperidone is still an antipsychotic, isn\'t it? And Benadryl made him worse before!"',
        feedback:
          'Unsafe prescribing: risperidone (high D2 affinity) and diphenhydramine (anticholinergic) both carry severe toxicity risk in DLB.',
      },
    ],
  },
};
