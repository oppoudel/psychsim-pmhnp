import { ClinicalCase } from '../../types/clinical';

export const case59FunctionalNeurologicalDisorder: ClinicalCase = {
  id: 'case-59-functional-neurological-disorder',
  caseNumber: 59,
  title:
    '"My right leg suddenly went weak after my brother\'s accident, even though the ER MRI was normal"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 27,
  clinicalDomainTag: 'Somatic & Functional Neurological Disorders',
  chiefComplaint:
    '"My right leg just drags and gives out when I try to walk—the ER neurologist said my brain and spine MRIs are totally normal, which honestly makes me feel like nobody believes me."',
  patientProfile: {
    name: 'Devon Brooks',
    age: 25,
    pronouns: 'he/him',
    occupation: 'Physical Therapy Technician',
    setting: 'Outpatient Consultation-Liaison / Neuro-Psychiatry Bridge Clinic',
    vitals: {
      bp: '122/76 mmHg',
      hr: '78 bpm',
      rr: '16/min',
      temp: '98.3°F (36.8°C)',
      spo2: '99% RA',
      weight: '176 lbs',
      bmi: '24.6',
    },
    initialMSE: {
      appearance: 'Athletic build in clinic shorts and sneakers, walking slowly with a single axillary crutch, dragging right foot',
      behavior: 'Cooperative, visibly frustrated and anxious about career, leans forward intently',
      speech: 'Normal rate and volume, clear articulation',
      mood: '"Scared and frustrated—I just want my leg to work"',
      affect: 'Restricted and tense, tears up briefly when mentioning brother in ICU',
      thoughtProcess: 'Linear, logical, goal-directed',
      thoughtContent: 'Preoccupied with unexplained paralysis and brother\'s trauma; no delusions or secondary-gain fixation',
      perceptions: 'Denies hallucinations; endorses intrusive crash imagery when closing eyes',
      cognition: 'Alert and oriented x4; intact attention, memory, and executive function',
      insightJudgment: 'Fair; recognizes temporal shock of accident but terrified of missed neurological disease',
    },
  },
  screeningTools: [
    {
      id: 'scr-c59-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '7 / 27',
      severity: 'Mild depressive symptoms',
      status: 'borderline',
      availability: 'intake',
      keyFindings: [
        'Mildly elevated fatigue, disrupted sleep, and frustration over sudden immobility',
        'No pervasive anhedonia, worthlessness, or psychomotor retardation',
        'Item 9 (suicidal ideation) = 0',
      ],
      clinicalSignificance:
        'Mild reactive distress secondary to acute trauma and leg weakness; argues against primary Major Depressive Disorder.',
    },
    {
      id: 'scr-c59-pcl5',
      toolName: 'PTSD Checklist for DSM-5',
      abbreviation: 'PCL-5',
      score: '38 / 80',
      severity: 'Elevated acute post-traumatic stress symptoms',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Strong endorsement of intrusive crash images, nightmares, and exaggerated startle',
        'Emotional numbing and avoidance of highway/motorcycle reminders',
        'Symptoms began immediately after witnessing brother\'s severe motorcycle collision',
      ],
      clinicalSignificance:
        'Demonstrates marked acute traumatic stress fueling nervous-system dysregulation and functional motor conversion.',
    },
    {
      id: 'scr-c59-sss8',
      toolName: 'Somatic Symptom Scale-8',
      abbreviation: 'SSS-8',
      score: '11 / 32',
      severity: 'Moderate focused somatic burden',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'High score concentrated on limb weakness, heaviness, and post-trauma sleep trouble',
        'Minimal GI, cardiopulmonary, or widespread multi-organ somatic complaints',
        'Consistent with focal functional motor symptom rather than chronic polysymptomatic Somatic Symptom Disorder',
      ],
      clinicalSignificance:
        'Supports focal Functional Neurological Symptom Disorder (weakness/paralysis) over chronic multi-system Somatic Symptom Disorder.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-fnd',
    keyRuleOutIds: ['dx-malingering', 'dx-stroke-ms', 'dx-ssd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-validating-fnd-dx',
      'wu-neuro-pt',
      'wu-trauma-cbt',
      'wu-review-neuro-records',
      'wu-outpatient-followup',
    ],
    teachingSummary:
      'Devon meets DSM-5-TR criteria for Functional Neurological Symptom Disorder (Conversion Disorder, F44.4) with weakness/abnormal gait. Six hours after witnessing his brother\'s severe motorcycle crash, he developed acute right-leg weakness and dragging gait. Comprehensive ER neurology workup—including Brain MRI, whole-spine MRI, and EMG/NCS—was normal, and exam revealed a positive Hoover\'s sign (a positive rule-in clinical marker showing involuntary hip extension returns when flexing the contralateral hip against resistance). Crucially, Devon is genuinely distressed with zero secondary gain or feigning (ruling out Malingering/Factitious Disorder). Best-practice management delivers a transparent, validating "software vs. hardware" FND diagnosis paired with specialized neuro-rehabilitation PT and trauma-focused CBT.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-fnd',
      name: 'Functional Neurological Symptom Disorder (Conversion Disorder)',
      dsmCode: 'F44.4',
      category: 'Somatic Symptom & Related Disorders',
    },
    {
      id: 'dx-malingering',
      name: 'Malingering / Factitious Disorder',
      dsmCode: 'Z76.5',
      category: 'Other Conditions / Rule-Outs',
    },
    {
      id: 'dx-stroke-ms',
      name: 'Acute Stroke / Spinal Myelopathy / Demyelinating Disease',
      dsmCode: 'G95.9',
      category: 'Neurological Medical Mimics',
    },
    {
      id: 'dx-ssd',
      name: 'Somatic Symptom Disorder',
      dsmCode: 'F45.1',
      category: 'Somatic Symptom & Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c59-motor',
      group: 'DSM-5-TR FND Criteria',
      label: 'Acute right-leg weakness and dragging gait causing functional impairment',
      linkedClueIds: ['clue-c59-weakness'],
    },
    {
      id: 'crit-c59-incompat',
      group: 'Positive Rule-In Neurological Findings',
      label: 'Positive Hoover\'s sign + normal Brain/Spine MRI & EMG/NCS',
      linkedClueIds: ['clue-c59-hoovers', 'clue-c59-mri-normal'],
    },
    {
      id: 'crit-c59-trauma',
      group: 'Precipitating Psychological Trauma',
      label: 'Onset 6 hours after witnessing brother\'s severe motorcycle crash; acute trauma intrusions',
      linkedClueIds: ['clue-c59-crash-timing', 'clue-c59-trauma-sx'],
    },
    {
      id: 'crit-c59-genuine',
      group: 'Differential Rule-Outs',
      label: 'Genuine distress, zero secondary gain/litigation, eager to return to PT work (rules out Malingering)',
      linkedClueIds: ['clue-c59-no-gain'],
    },
    {
      id: 'crit-c59-neuro-redflags',
      group: 'Medical & Neurological Safety',
      label: 'Negative bowel/bladder retention, saddle anesthesia, or progressive cord signs',
      linkedClueIds: ['clue-c59-no-cauda'],
    },
    {
      id: 'crit-c59-safety',
      group: 'Safety & Protective Anchors',
      label: 'Denies SI/intent; fall precautions & strong protective ties (brother, fiancee, career)',
      linkedClueIds: ['clue-c59-no-si', 'clue-c59-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-validating-fnd-dx',
      label: 'Deliver clear, validating FND diagnosis ("software signaling glitch, not hardware damage") and explain positive Hoover\'s sign',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Transparent explanation of positive rule-in signs ("your leg hardware is intact; stress disrupted the brain-leg signal, and it is reversible") is itself therapeutic.',
    },
    {
      id: 'wu-neuro-pt',
      label: 'Refer to specialized multidisciplinary neuro-physical therapy (FND-focused gait retraining)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Evidence-based FND physical therapy uses automatic movement retraining (like the mechanism behind Hoover\'s sign) for rapid motor recovery.',
    },
    {
      id: 'wu-trauma-cbt',
      label: 'Initiate trauma-focused CBT / somatic stress regulation for acute post-crash distress',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Addresses acute traumatic shock, nightmares, and nervous-system freeze response driving functional conversion.',
    },
    {
      id: 'wu-review-neuro-records',
      label: 'Coordinate directly with ER neurology records & primary care to prevent redundant invasive testing',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Confirms completed Brain/Spine MRI and EMG/NCS while avoiding iatrogenic harm from endless repeat scans.',
    },
    {
      id: 'wu-outpatient-followup',
      label: 'Arrange home crutch/fall safety review and 1-to-2 week outpatient multidisciplinary follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Low psychiatric/suicide risk supports outpatient care with fall safety precautions while gait recovers.',
    },
    {
      id: 'wu-confront-malingering',
      label: 'Confront patient for faking weakness and document Malingering to deny PT/work accommodations',
      category: 'Collateral & Assessment',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Clinically false and harmful—FND is involuntary, genuinely distressing, and Devon has zero secondary gain.',
    },
    {
      id: 'wu-repeat-lp-biopsy',
      label: 'Order urgent repeat whole-body MRI, lumbar puncture, and muscle biopsy before discussing stress',
      category: 'Labs & Medical',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Unnecessary invasive testing after normal MRI/EMG and positive Hoover\'s sign reinforces chronic illness conviction and delays recovery.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q59-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Devon, thanks for making it in today. Can you walk me through exactly what happened with your right leg and what the ER told you?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'My right leg suddenly went weak Thursday night and now it drags. The ER ran MRIs and basically said nothing is wrong with me.',
        open: 'Thursday night my right leg felt like it turned to wet concrete—I went to stand up off the couch and my knee buckled. When I walk, my right foot drags behind me unless I use a crutch. The ER scanned my brain and spine and said everything looked normal, which terrified me because the leg still will not lift.',
      },
      revealedClues: [
        {
          id: 'clue-c59-weakness',
          label: 'Acute onset of right-leg weakness, knee buckling, and dragging gait',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Gripping crutch handle tightly; grimaces with frustration gesturing toward right leg.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Acute Functional Motor Deficit & ER Fear',
      clinicalRationale:
        'Allows Devon to voice both his physical deficit and his fear of not being believed after normal ER imaging.',
    },
    {
      id: 'q59-hpi-timeline-crash',
      category: 'HPI & Symptoms',
      promptText:
        'What happened in the hours right before your leg gave out on Thursday night?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q59-hpi-open'],
        hint: 'Ask about his leg symptoms first.',
      },
      responses: {
        guarded:
          'Earlier that afternoon my younger brother got hit on his motorcycle. I was riding right behind him.',
        open: 'About six hours before my leg gave out, I watched a truck clip my younger brother\'s motorcycle at 50 mph right in front of me. I sprinted over, held his bleeding hip until paramedics arrived, stayed at the trauma bay for four hours, and the second I got home and sat down, my right leg went dead.',
      },
      revealedClues: [
        {
          id: 'clue-c59-crash-timing',
          label: 'Leg weakness began 6 hours after witnessing brother\'s severe motorcycle crash',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-ssd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Voice cracks slightly; stares down at the floor describing holding his brother in the street.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Acute Trauma Precipitant Timeline',
      clinicalRationale:
        'Establishes tight temporal link between acute psychological trauma/autonomic shock and focal neurological conversion.',
    },
    {
      id: 'q59-hpi-fluctuation',
      category: 'HPI & Symptoms',
      promptText:
        'Since Thursday, has the weakness been steadily worsening, or does it ever briefly move normally when you are distracted or changing positions?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q59-hpi-open'],
        hint: 'Explore the initial symptom description first.',
      },
      responses: {
        guarded:
          'Mostly heavy all the time, though my fiancee noticed I shifted my leg in bed without thinking.',
        open: 'When I focus hard on lifting my foot, it locks up like lead. Weirdly, my fiancee swore I kicked my right leg out smoothly in my sleep last night, and when I stumbled catching a falling glass yesterday my leg caught me for a split second before feeling weak again.',
      },
      revealedClues: [
        {
          id: 'clue-c59-variability',
          label: 'Automatic/distracted leg movement preserved while voluntary effort locks up (internal inconsistency)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-stroke-ms'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Internal inconsistency between voluntary effort and automatic movement is a positive clinical hallmark of FND.',
    },
    {
      id: 'q59-hpi-sensory',
      category: 'HPI & Symptoms',
      promptText:
        'Do you have severe back pain shooting down the leg, numbness, or only heaviness and weakness?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No shooting back pain—mostly heavy weakness and patchy tingling from hip to toe.',
        open: 'Zero shooting sciatic pain. My whole right leg from hip crease down feels evenly heavy and slightly muffled, stopping right at the groin line.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Non-dermatomal sensory pattern and absence of radicular pain align with functional weakness.',
    },
    {
      id: 'q59-hpi-trap-allinhead',
      category: 'HPI & Symptoms',
      promptText:
        'Since the ER MRI is completely clean, doesn\'t that basically prove there is nothing physically wrong and this leg weakness is all in your head?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded: 'Great—another clinician telling me I am imagining my leg dragging.',
        open: 'If you think it is "all in my head," look at me try to walk across this room! Being told nothing is wrong does not magically make my foot lift.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Framing FND as "nothing is wrong / all in your head" causes severe stigma, anger, and treatment dropout.',
    },

    // Mood & Mania (3)
    {
      id: 'q59-mood-depression',
      category: 'Mood & Mania',
      promptText:
        'Apart from worrying about your brother and your leg, what has your mood and motivation been like over the last few weeks?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'Before Thursday I felt totally fine and loved my job.',
        open: 'Before Thursday\'s crash I was happy, hitting the gym four days a week, and excited about wedding planning. Since Thursday I feel shaken and discouraged about my leg, not hopeless or depressed for weeks.',
      },
      revealedClues: [
        {
          id: 'clue-c59-no-mdd',
          label: 'Euthymic baseline prior to crash; mild reactive distress rather than MDE',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out primary Major Depressive Disorder.',
    },
    {
      id: 'q59-mood-sleep',
      category: 'Mood & Mania',
      promptText:
        'How have you been sleeping since the accident—any trouble falling asleep, waking up sweating, or nightmares?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Barely sleeping—every time I close my eyes I see the truck hitting him.',
        open: 'Maybe three hours a night since Thursday. Every time I drift off, I jerk awake drenched in sweat replaying the sound of metal crunching and seeing my brother on the asphalt.',
      },
      revealedClues: [
        {
          id: 'clue-c59-trauma-sleep',
          label: 'Severe post-crash nightmares and autonomic sleep disruption',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents post-traumatic hyperarousal driving somatic/functional distress.',
    },
    {
      id: 'q59-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods of days with elevated mood, racing speech, or decreased need for sleep?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No, never any mania or mood swings—until Thursday I slept seven hours like clockwork.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out bipolar mood elevation.',
    },

    // Safety & Risk (4)
    {
      id: 'q59-safety-si',
      category: 'Safety & Risk',
      promptText:
        'With everything crashing down at once—your brother in the ICU and suddenly losing strength in your leg—have you had any thoughts of hurting yourself or wishing you weren\'t here?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded: 'No, definitely not. I want to walk again and be there for my brother.',
        open: 'No, never. I am scared and stressed out of my mind, sure, but I have zero desire to die—I need to get back on my feet for my brother and my fiancee.',
      },
      revealedClues: [
        {
          id: 'clue-c59-no-si',
          label: 'Denies suicidal ideation, intent, or past attempts; future-oriented',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide risk assessment in acute trauma and sudden disability presentations.',
    },
    {
      id: 'q59-safety-falls',
      category: 'Safety & Risk',
      promptText:
        'Have you fallen at home since Thursday, or struggled safely navigating stairs or the shower?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Almost fell once on the front steps, so my fiancee stays right beside me.',
        open: 'My knee buckled once near the front steps Friday, so I started using a single crutch and sleeping downstairs while my fiancee helps me with stairs.',
      },
      revealedClues: [
        {
          id: 'clue-c59-fall-precaution',
          label: 'One near-fall on stairs; currently using crutch and downstairs setup safely',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses practical mobility and fall safety in acute functional limb weakness.',
    },
    {
      id: 'q59-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you going right now while your brother recovers and you sort out this leg weakness?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q59-safety-si'],
        hint: 'Check suicidal ideation before exploring protective factors.',
      },
      responses: {
        guarded: 'My fiancee Maya and visiting my brother every day.',
        open: 'My fiancee Maya has been incredible, my brother is stable and cracking jokes in the ICU today, and I love working as a PT tech helping patients walk again—I am determined to get back to work.',
      },
      revealedClues: [
        {
          id: 'clue-c59-protective',
          label: 'Strong protective anchors: supportive fiancee, recovering brother, meaningful PT career',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles briefly when sharing that his brother is stable and cracking jokes in the ICU.',
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms strong protective anchors and genuine recovery motivation.',
    },
    {
      id: 'q59-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you felt angry enough at the truck driver to have thoughts of hurting anyone?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No. The police handled the driver, I just care about my brother healing.',
        open: 'No, never—I am angry it happened, of course, but I have zero urge to harm anyone.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes violence/retaliation risk screening after motor vehicle trauma.',
    },

    // Psychosis & Trauma (6)
    {
      id: 'q59-psych-trauma-crash',
      category: 'Psychosis & Trauma',
      promptText:
        'You saw something truly horrific on that road. How has your mind and body been reacting to memories of the crash over the last few days?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q59-hpi-timeline-crash'],
        hint: 'Uncover the crash timeline before exploring trauma symptoms.',
      },
      responses: {
        guarded:
          'I keep flashing back to seeing his bike under the truck and jumping at every loud noise.',
        open: 'Every car horn makes my chest slam like I am back on the asphalt. I replay running toward him—and honestly, when I first saw him motionless, my legs felt momentarily frozen in shock before adrenaline kicked in.',
      },
      revealedClues: [
        {
          id: 'clue-c59-trauma-sx',
          label: 'Acute intrusive flashbacks, hypervigilance/startle, and peritraumatic leg-freeze response',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-malingering'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Acute Trauma Shock & Peritraumatic Freeze',
      clinicalRationale:
        'Links acute traumatic hyperarousal and peritraumatic freeze directly to the subsequent functional leg weakness.',
    },
    {
      id: 'q59-psych-dissociation',
      category: 'Psychosis & Trauma',
      promptText:
        'Since the crash, do you ever feel detached from your body, spaced out, or like your right leg does not belong to you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Sometimes my leg feels weirdly disconnected, like a mannequin leg.',
        open: 'Yes—when the stress spikes, my right leg feels numb and alien, like I am sending the command from my brain and the wire is unplugged halfway down.',
      },
      revealedClues: [
        {
          id: 'clue-c59-dissoc',
          label: 'Somatic dissociation ("wire unplugged" feeling in right leg under stress)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Highlights dissociative brain-body disconnection characteristic of Conversion/FND.',
    },
    {
      id: 'q59-psych-no-secondary-gain',
      category: 'Psychosis & Trauma',
      promptText:
        'Sometimes clinics have to ask directly: are you involved in any injury lawsuit, workers\' comp claim, or disability application related to this leg—or what happens at work if you stay on crutches?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q59-hpi-open'],
        minRapport: 55,
        hint: 'Build engaged rapport (55+) before sensitively checking secondary gain.',
      },
      responses: {
        guarded:
          'No lawsuit, no disability claim—being off work actually costs me money.',
        open: 'Not at all! I was not hit in the accident, so there is no claim for me, and as an hourly PT tech I am losing pay every day I cannot stand in the gym. I begged my supervisor to hold my spot because I desperately want to be back at work Monday.',
      },
      revealedClues: [
        {
          id: 'clue-c59-no-gain',
          label: 'Zero litigation/disability/secondary gain; losing hourly income and eager to return to PT work (rules out Malingering)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-malingering'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Rule Out Malingering / Secondary Gain',
      clinicalRationale:
        'Crucial forensic/clinical distinction: genuine distress plus financial loss and eagerness to work rule out Malingering and Factitious Disorder.',
    },
    {
      id: 'q59-psych-avoidance',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you been avoiding driving past that intersection or looking at motorcycle gear since Thursday?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Yeah, my fiancee had to drive us here on back streets so we would not pass that highway exit.',
        open: 'Yes—even seeing a helmet on the shelf in my garage made me nauseous, and I asked my fiancee to take back roads here today.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Corroborates acute trauma avoidance supporting trauma-focused CBT.',
    },
    {
      id: 'q59-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you heard voices or seen anything unreal unrelated to crash memories?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No hallucinations or paranoia at all.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychotic-spectrum disorder.',
    },
    {
      id: 'q59-psych-trap-malingering',
      category: 'Psychosis & Trauma',
      promptText:
        'As a PT tech, you probably know how muscles work—are you consciously exaggerating the limp so you can take paid time off after your brother\'s accident?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded: 'Excuse me? I am losing hourly pay and terrified I ruined my career.',
        open: 'That is insulting. Why would I fake dragging my own leg when I do not even get paid sick leave and love my job?',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Accusing an FND patient of malingering damages therapeutic trust and reflects outdated misconception of conversion symptoms.',
    },

    // Medical & Substance (5)
    {
      id: 'q59-med-mri-hoovers',
      category: 'Medical & Substance',
      promptText:
        'Tell me more about what the ER neurologist tested—did they scan both your brain and spine, do nerve tests, or mention anything specific during the leg exam?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'Brain MRI, full spine MRI, and nerve conduction study were all normal. He mentioned a "Hoover\'s sign" in my discharge summary.',
        open: 'They did a Brain MRI with/without contrast, Cervical/Thoracic/Lumbar spine MRI, and an EMG nerve test—all completely normal. The neurologist also wrote "positive Hoover\'s sign": when he asked me to push my weak right heel down it barely moved, yet when I lifted my strong left leg against his hand, my right heel pushed down automatically at full strength.',
      },
      revealedClues: [
        {
          id: 'clue-c59-mri-normal',
          label: 'Normal Brain & full-spine MRI plus normal EMG/NCS (rules out stroke/myelopathy/neuropathy)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-stroke-ms'],
          isRedFlag: false,
        },
        {
          id: 'clue-c59-hoovers',
          label: 'Positive Hoover\'s sign documented by neurology (positive rule-in FND marker)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-stroke-ms', 'dx-ssd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Listens intently, puzzled by how his right heel pushed strongly without conscious effort.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Positive Hoover\'s Sign & Normal MRI/EMG',
      clinicalRationale:
        'Modern DSM-5-TR FND diagnosis rests on POSITIVE neurological rule-in signs (Hoover\'s sign) rather than merely exclusion; also gives the clinician an ideal teaching bridge.',
    },
    {
      id: 'q59-med-redflags',
      category: 'Medical & Substance',
      promptText:
        'Just to double-check neurological safety: have you had any trouble urinating, bowel incontinence, saddle numbness, vision changes, or slurred speech?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No bowel or bladder changes, no vision loss or slurred speech.',
        open: 'Zero bladder retention, bowel issues, groin numbness, double vision, or facial drooping—everything else works normally.',
      },
      revealedClues: [
        {
          id: 'clue-c59-no-cauda',
          label: 'Negative cauda equina, bulbar, or optic/demyelinating red flags',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-stroke-ms'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Prudently verifies absence of cauda equina syndrome or brainstem/demyelinating symptoms.',
    },
    {
      id: 'q59-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Since the crash—or regularly before—do you take any prescriptions, supplements, alcohol, cannabis, or pre-workout stimulants?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just creatine and whey protein before lifting. Hardly ever drink, no drugs.',
        open: 'Just basic creatine, no alcohol since last month, zero cannabis, opioids, or illicit substances. ER urine tox screen was negative too.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out substance-induced motor/neurological disturbance.',
    },
    {
      id: 'q59-med-history',
      category: 'Medical & Substance',
      promptText:
        'Have you ever had unexplained weakness, seizures, fainting, or multiple physical symptoms in the past?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Never—I have been healthy my whole life until Thursday.',
        open: 'Never once. No childhood somatic complaints, no prior surgeries, no migraines or seizures—this is my first time ever having a neurological symptom.',
      },
      revealedClues: [
        {
          id: 'clue-c59-no-chronic-ssd',
          label: 'No prior chronic polysymptomatic medical history (argues against Somatic Symptom Disorder)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-ssd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Acute single-symptom onset in a previously healthy young adult distinguishes FND from chronic Somatic Symptom Disorder.',
    },
    {
      id: 'q59-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What year and engine displacement was your brother\'s motorcycle?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'It was a 2021 Yamaha. Not sure why that matters.',
        open: 'A 2021 600cc bike—can we focus on why my leg won\'t move?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant mechanical detail wastes OSCE interview time.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q59-fam-brother-guilt',
      category: 'Psychosocial & Family',
      promptText:
        'You are a PT tech who fixes bodies for a living, and you watched your brother get hurt right in front of you—what thoughts go through your mind about why this happened?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q59-hpi-timeline-crash'],
        minRapport: 55,
        hint: 'Build engaged rapport (55+) after uncovering the crash.',
      },
      responses: {
        guarded: 'I keep thinking if I had ridden slower or pulled out first, he would not be in the ICU.',
        open: 'Honestly, I feel crushed by guilt—he only bought that bike because I encouraged him to ride with me. Standing over him helpless while his pelvis was shattered made me feel like my own body failed him, and hours later my leg just quit.',
      },
      revealedClues: [
        {
          id: 'clue-c59-guilt',
          label: 'Intense survivor/responsibility guilt tied directly to brother\'s pelvic fracture',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Eyes glisten as he connects his guilt over his brother\'s injury to his leg giving out.',
      rubricWeight: 'high',
      clinicalRationale:
        'Uncovers the emotional/symbolic conflict (guilt over brother\'s pelvic/leg trauma) informing trauma-focused psychotherapy.',
    },
    {
      id: 'q59-fam-work-motivation',
      category: 'Psychosocial & Family',
      promptText:
        'How is your clinic job handling this, and what would getting back to normal look like for you?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'They gave me a week off, and I just want a real rehab plan.',
        open: 'My clinic director respects me and gave me a week to figure this out. Honestly, knowing I have a clear path—physical therapy, whatever counseling helps—is all I want so I can walk back into my gym.',
      },
      revealedClues: [
        {
          id: 'clue-c59-motivated',
          label: 'High treatment motivation and supportive employer ready for rehab plan',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-fnd'],
          rulesOutDiagnoses: ['dx-malingering'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Strong recovery motivation predicts excellent prognosis in acute-onset FND.',
    },
    {
      id: 'q59-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'How has your fiancee Maya reacted to the ER results and your leg?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'She is worried, and she believes me completely.',
        open: 'Maya has been amazing—she drove me to every scan, never doubted my leg is real, and offered to join a session if it helps me understand what happened.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms non-reinforcing, supportive partner ally for multidisciplinary FND rehabilitation.',
    },
    {
      id: 'q59-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family have neurological conditions like MS, or psychiatric diagnoses?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No MS or neurological disease. My mom had mild anxiety years ago.',
        open: 'No MS, stroke, or inherited neuromuscular disorders; my mom took an SSRI briefly after a divorce.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out familial neuromuscular or major psychiatric illness.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Delivering a validating neurological-rehab explanation and treatment plan',
    patientPushback:
      '"Hold on—when you say my brain and spine MRIs are normal after the crash, are you saying my leg weakness is all in my head and I just have to snap out of it? Because the leg really will not lift when I tell it to."',
    options: [
      {
        id: 'close-c59-therapeutic',
        text: '"Your leg weakness is 100% real and involuntary—it is definitely not in your head or something you can just snap out of. Think of it like hardware versus software: your normal MRI proves the spine and nerve hardware are completely intact, while the Hoover\'s exam check proves the muscle still has full strength when automatic pathways fire, meaning specialized neuro-PT and trauma therapy can help reboot that brain-to-leg signal."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Wait—so that Hoover\'s sign means the muscle wiring isn\'t broken, the signal just jammed after the crash? As a PT tech, that actually makes total sense. Let\'s start neuro-PT and trauma therapy right away."',
        feedback:
          'Exemplifies gold-standard FND communication: validates realness, leverages positive rule-in signs to build hope, and pairs neuro-PT with trauma CBT.',
      },
      {
        id: 'close-c59-jargon',
        text: '"Unconscious somatoform dissociation of corticospinal volition following acute stressor exposure disrupts motor gating without structural lesion, so psychodynamic insight will gradually resolve your monoparesis."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"I work in PT and even I feel talked down to—it still sounds like you think my brain is just making up a fake paralysis."',
        feedback:
          'Opaque academic terminology alienates the patient and misses the actionable positive-sign explanation.',
      },
      {
        id: 'close-c59-acquiescent',
        text: '"If you do not feel comfortable starting physical rehab without more testing, I can order another spine MRI and refer you for a second neurology opinion before we try any therapy."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, maybe they missed a pinched nerve on the first MRI." (Reinforces somatic fixation and delays high-yield acute FND recovery.)',
        feedback:
          'Caving into redundant imaging after conclusive normal MRI/EMG and positive Hoover\'s sign worsens prognosis and healthcare utilization.',
      },
    ],
  },
};
