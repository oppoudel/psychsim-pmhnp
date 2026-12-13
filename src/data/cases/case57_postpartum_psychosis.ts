import { ClinicalCase } from '../../types/clinical';

export const case57PostpartumPsychosis: ClinicalCase = {
  id: 'case-57-postpartum-psychosis',
  caseNumber: 57,
  title:
    '"Five days after delivery I haven\'t slept, and I believe the baby needs to be saved from darkness"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 26,
  clinicalDomainTag: 'Perinatal Psychiatric Emergencies',
  chiefComplaint:
    '"My husband dragged me to the ER because I have not slept since giving birth five days ago, and I keep telling him a shadow is trying to claim our daughter unless I save her soul."',
  patientProfile: {
    name: 'Hannah Alverez',
    age: 29,
    pronouns: 'she/her',
    occupation: 'Marketing Coordinator (On Maternity Leave)',
    setting: 'Emergency Department — Urgent Perinatal Psychiatry Consult (Partner Nearby)',
    vitals: {
      bp: '136/84 mmHg',
      hr: '104 bpm',
      rr: '20/min',
      temp: '98.9°F (37.2°C)',
      spo2: '99% RA',
      weight: '162 lbs',
      bmi: '26.1',
    },
    initialMSE: {
      appearance: 'Postpartum gown and cardigan, disheveled hair, wide-eyed, dark circles yet hyper-alert',
      behavior: 'Restless, paces near exam bed, clutches hospital blanket tightly, scans doorway',
      speech: 'Rapid, fluctuating between breathless whispers and pressured urgency',
      mood: '"Terrified and chosen at the same time"',
      affect: 'Markedly labile—shifts rapidly from ecstatic tears to panicked dread',
      thoughtProcess: 'Tangential, racing, loose spiritual associations',
      thoughtContent: 'Fixed ego-syntonic religious delusions of "darkness" threatening infant; active command thoughts',
      perceptions: 'Endorses commanding voice telling her to "free and purify" the baby',
      cognition: 'Alert and oriented x3-4; mildly distractible, intact registration, poor sustained focus',
      insightJudgment: 'Severely impaired; believes spiritual threat is literal and urgent; unsafe with infant',
    },
  },
  screeningTools: [
    {
      id: 'scr-c57-epds',
      toolName: 'Edinburgh Postnatal Depression Scale',
      abbreviation: 'EPDS',
      score: '24 / 30',
      severity: 'Severe perinatal mood distress with safety alert',
      status: 'positive',
      availability: 'intake',
      keyFindings: [
        'Maximum endorsement of feeling overwhelmed, panicked, and unable to sleep',
        'Item 10 (thoughts of harming self) = 3 (Yes, quite often)',
        'Severe functional collapse five days postpartum',
      ],
      clinicalSignificance:
        'Flags urgent perinatal crisis and positive Item 10 self-harm alert, requiring immediate psychosis and infanticide assessment.',
    },
    {
      id: 'scr-c57-ymrs',
      toolName: 'Young Mania Rating Scale',
      abbreviation: 'YMRS',
      score: '31 / 60',
      severity: 'Severe manic and psychotic activation',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Zero sleep for four consecutive nights without subjective fatigue',
        'Pressured speech, motor agitation, and grandiose spiritual mission beliefs',
        'Rapid lability from euphoric certainty to terror',
      ],
      clinicalSignificance:
        'Elevated YMRS highlights affective and manic-spectrum overlap typical of postpartum psychosis.',
    },
    {
      id: 'scr-c57-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '5 / 6 (High Risk)',
      severity: 'Imminent suicide and infanticide emergency',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Active suicidal intent paired with ego-syntonic delusion of protecting baby',
        'Specific command thoughts involving submerging infant in water and joining her',
        'Immediate inpatient containment required with zero unsupervised infant contact',
      ],
      clinicalSignificance:
        'Confirms acute psychiatric emergency demanding immediate 1:1 observation, infant separation, and inpatient psychiatric stabilization.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-pp-psychosis',
    keyRuleOutIds: ['dx-pp-ocd', 'dx-pp-blues', 'dx-medical-delirium'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-no-alone-infant',
      'wu-inpatient-stabilize',
      'wu-medical-autoimmune',
      'wu-antipsychotic-mood',
      'wu-partner-collateral',
    ],
    teachingSummary:
      'Hannah is experiencing acute Postpartum Psychosis (Brief Psychotic Disorder / Mood Episode with Peripartum Onset, F53.1) 5 days after delivery—a true psychiatric emergency. Key features include zero sleep for 4 nights without fatigue, labile euphoria-to-terror, and EGO-SYNTONIC religious delusions with auditory commands to harm/purify her newborn to "save her from darkness." Unlike Postpartum OCD (ego-dystonic intrusive thoughts where reality testing is intact and the mother fears harming the baby), Hannah believes the threat is literally real and feels called to act. Immediate management requires never leaving her alone with the infant, emergent inpatient psychiatric hospitalization, antipsychotic/mood-stabilizer initiation, and urgent medical/thyroid/obstetric/autoimmune rule-outs.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-pp-psychosis',
      name: 'Brief Psychotic Disorder / Mood Episode with Postpartum Psychosis (Psychiatric Emergency)',
      dsmCode: 'F53.1',
      category: 'Perinatal & Psychotic Disorders',
    },
    {
      id: 'dx-pp-ocd',
      name: 'Obsessive-Compulsive Disorder, Peripartum Onset (Ego-Dystonic)',
      dsmCode: 'F42.2',
      category: 'Obsessive-Compulsive Disorders',
    },
    {
      id: 'dx-pp-blues',
      name: 'Postpartum Blues (Normal Peripartum Adjustment)',
      dsmCode: 'Z39.2',
      category: 'Peripartum Conditions',
    },
    {
      id: 'dx-medical-delirium',
      name: 'Postpartum Delirium / Autoimmune Encephalitis / Thyroiditis',
      dsmCode: 'F05',
      category: 'Medical & Neurocognitive Emergencies',
    },
    {
      id: 'dx-pp-mdd',
      name: 'Major Depressive Disorder with Peripartum Onset (Non-Psychotic)',
      dsmCode: 'F32.9',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c57-onset',
      group: 'Postpartum Psychosis Timeline',
      label: 'Abrupt onset within 5 days of delivery with total insomnia (0 sleep x 4 nights)',
      linkedClueIds: ['clue-c57-onset', 'clue-c57-nosleep'],
    },
    {
      id: 'crit-c57-lability',
      group: 'Affective & Manic Activation',
      label: 'Rapid affective lability (euphoria-to-terror) and racing spiritual thoughts',
      linkedClueIds: ['clue-c57-labile', 'clue-c57-racing'],
    },
    {
      id: 'crit-c57-delusion',
      group: 'Ego-Syntonic Psychosis (vs. OCD)',
      label: 'Fixed religious delusion ("darkness" claiming baby) believed as literal truth',
      linkedClueIds: ['clue-c57-delusion', 'clue-c57-egosyntonic'],
    },
    {
      id: 'crit-c57-commands',
      group: 'Imminent Safety Emergency',
      label: 'Command hallucinations & active plan to submerge baby and end own life',
      linkedClueIds: ['clue-c57-commands', 'clue-c57-plan'],
    },
    {
      id: 'crit-c57-medical',
      group: 'Medical & Obstetric Rule-Out',
      label: 'Screened for postpartum fever, preeclampsia, thyroiditis, and autoimmune signs',
      linkedClueIds: ['clue-c57-medical-screen'],
    },
    {
      id: 'crit-c57-family',
      group: 'Genetic & Collateral Risk',
      label: 'Maternal family history of bipolar/postpartum psychosis; partner collateral secured',
      linkedClueIds: ['clue-c57-family-hx', 'clue-c57-partner'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-no-alone-infant',
      label: 'Enforce immediate 1:1 safety observation and ensure patient is NEVER left alone with the infant',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Ego-syntonic command thoughts create imminent infanticide risk; continuous supervision and infant separation until stabilized are mandatory.',
    },
    {
      id: 'wu-inpatient-stabilize',
      label: 'Initiate immediate inpatient psychiatric hospitalization (voluntary or emergency hold if refused)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Postpartum psychosis has high acute infanticide and suicide mortality and requires inpatient containment.',
    },
    {
      id: 'wu-medical-autoimmune',
      label: 'Order STAT CBC, CMP, TSH/Free T4, urinalysis, urine drug screen, and obstetric/autoimmune/neuro evaluation',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Rules out postpartum thyroiditis, infection/sepsis, eclampsia, substance toxicity, and autoimmune encephalitis.',
    },
    {
      id: 'wu-antipsychotic-mood',
      label: 'Start acute atypical antipsychotic (e.g., olanzapine/haloperidol/quetiapine) +/- mood stabilizer & sleep restoration',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Rapidly treats psychosis, affective lability, and severe sleep deprivation; lactation compatibility reviewed with team.',
    },
    {
      id: 'wu-partner-collateral',
      label: 'Obtain urgent collateral from partner David and coordinate safe infant care with family',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Partner confirms 4-night sleep loss and erratic behavior at home and ensures baby Maya remains safely cared for.',
    },
    {
      id: 'wu-outpatient-cbt',
      label: 'Discharge home with partner to monitor sleep and start outpatient ERP therapy for postpartum OCD',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Catastrophically unsafe—confuses ego-syntonic postpartum psychosis with ego-dystonic OCD and sends an acutely psychotic mother home with an infant.',
    },
    {
      id: 'wu-reassure-blues',
      label: 'Reassure patient this is normal "baby blues" and recommend soothing bath time alone with baby',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Tragically delays emergency care and directly facilitates the patient\'s drowning command delusion.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q57-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Hannah, I know bringing you to the ER felt overwhelming. Can you tell me in your own words what these past five days since Maya was born have been like?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Everything changed after we got home from the hospital. Nobody understands what I am seeing around Maya.',
        open: 'The first night after delivery I felt radiant, like I could see the whole universe. By day three, this heavy darkness started creeping into the nursery corners, and now I know Maya is not safe unless I protect her soul.',
      },
      revealedClues: [
        {
          id: 'clue-c57-onset',
          label: 'Rapid onset of perceptual/spiritual beliefs within 5 days of vaginal delivery',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: ['dx-pp-blues'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Grips blanket tightly; eyes dart toward hallway while speaking in urgent whispers.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Rapid Postpartum Onset & Delusional Narrative',
      clinicalRationale:
        'Open-ended rapport allows rapid disclosure of acute peripartum psychosis onset without triggering defensive silence.',
    },
    {
      id: 'q57-hpi-sleep',
      category: 'HPI & Symptoms',
      promptText:
        'How many hours have you actually slept since delivery—and when you are awake at 3 a.m., do you feel exhausted or weirdly wide awake?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q57-hpi-open'],
        hint: 'Start with her open-ended postpartum story first.',
      },
      responses: {
        guarded:
          'I have not slept since Tuesday night. I do not even feel sleepy.',
        open: 'Zero hours for four straight nights—even when David takes Maya for feeds, I pace the hallway wide awake. My body feels electrified, like sleep is for people who do not have to keep watch.',
      },
      revealedClues: [
        {
          id: 'clue-c57-nosleep',
          label: 'Zero sleep for 4 consecutive nights with electrified wakefulness (not fatigue)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: ['dx-pp-blues', 'dx-pp-ocd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Total Postpartum Insomnia Without Fatigue',
      clinicalRationale:
        'Total sleep loss without fatigue is a hallmark prodrome and driver of postpartum psychosis/bipolar mania.',
    },
    {
      id: 'q57-hpi-course',
      category: 'HPI & Symptoms',
      promptText:
        'Have your thoughts and clarity been shifting hour by hour since yesterday, or has this feeling stayed nonstop?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'It comes in intense waves, though since yesterday morning it has stayed strong.',
        open: 'Yesterday I was giggling and rearranging Maya\'s drawers at 2 a.m., and by sunrise I was sobbing on the bathroom floor. By tonight the certainty about the darkness has locked in completely.',
      },
      revealedClues: [
        {
          id: 'clue-c57-waxing',
          label: 'Rapidly escalating emotional waves locking into fixed delusional certainty',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Tracks the classic kaleidoscopic, rapidly escalating trajectory of postpartum psychosis.',
    },
    {
      id: 'q57-hpi-feeding',
      category: 'HPI & Symptoms',
      promptText:
        'How have feeding, postpartum bleeding, and physical recovery been going since leaving the hospital?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Normal bleeding, mostly bottle-feeding since yesterday because I could not sit still.',
        open: 'My obstetrician cleared my uncomplicated vaginal delivery on day two, normal lochia, and David switched Maya to formula last night because I kept pacing.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies obstetric recovery and infant feeding status for medication safety planning.',
    },
    {
      id: 'q57-hpi-trap-blues',
      category: 'HPI & Symptoms',
      promptText:
        'Day five after delivery is famously when "baby blues" peak from hormone drops—so once you get one good nap, all these scary thoughts will fade, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'You do not understand—this is not normal crying. Something dark is in my house.',
        open: 'Stop calling it baby blues! Nobody listens when I tell them Maya\'s soul is in danger—a nap will not fix a spiritual war.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing postpartum psychosis as benign "baby blues" is a fatal diagnostic error that destroys alliance and misses an acute emergency.',
    },

    // Mood & Mania (4)
    {
      id: 'q57-mood-lability',
      category: 'Mood & Mania',
      promptText:
        'You mentioned feeling "terrified and chosen at the same time"—how fast have your feelings been swinging today?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'One minute I feel glowing and unstoppable, the next minute my chest freezes in panic.',
        open: 'In five minutes I go from feeling like an angel filled with bright light to shaking in pure terror that I am too late to protect her. My heart will not slow down.',
      },
      revealedClues: [
        {
          id: 'clue-c57-labile',
          label: 'Extreme affective lability (ecstatic grandiosity alternating with acute terror)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: ['dx-pp-blues'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Tears spill suddenly while smiling intensely, illustrating marked affective lability.',
      rubricWeight: 'high',
      clinicalRationale:
        'Rapid euphoria-to-terror mood lability strongly characterizes bipolar-spectrum postpartum psychosis.',
    },
    {
      id: 'q57-mood-racing',
      category: 'Mood & Mania',
      promptText:
        'What does your mind feel like inside right now—are thoughts moving at normal speed or racing past each other?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'They are flying way too fast to write down.',
        open: 'Like ten radio stations playing scripture and warnings all at once. Every number on the hospital clock feels like a sign meant specifically for me.',
      },
      revealedClues: [
        {
          id: 'clue-c57-racing',
          label: 'Flight of ideas and ideas of reference (clock numbers as spiritual signs)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: ['dx-pp-ocd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents racing thoughts and ideas of reference supporting manic/psychotic syndrome.',
    },
    {
      id: 'q57-mood-prior',
      category: 'Mood & Mania',
      promptText:
        'Before pregnancy or during pregnancy, did you ever have periods of depression, high energy, or needing very little sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'I had mild depression in college once, never anything like this.',
        open: 'I had a brief depressive slump at age 22 that resolved without meds, and an easy pregnancy—I have never experienced hallucinations or mania until now.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses lifetime mood baseline; first-onset postpartum psychosis is often the index presentation of Bipolar Disorder.',
    },
    {
      id: 'q57-mood-energy-spending',
      category: 'Mood & Mania',
      promptText:
        'Over the past few days, have you been starting urgent projects, texting people nonstop, or feeling like you had special powers?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'I sent long voice memos to my sister at 3 a.m. warning her to pray.',
        open: 'I sent twenty frantic voice notes at 3 a.m. telling my sister I had been given spiritual sight to guard the family.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Corroborates manic disinhibition and grandiose mission.',
    },

    // Safety & Risk (5)
    {
      id: 'q57-safety-infanticide',
      category: 'Safety & Risk',
      promptText:
        'Hannah, I need to ask something very direct to keep both you and Maya safe: when you say Maya needs to be saved from darkness, have you had thoughts of hurting her or doing something to her body to "free" her?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q57-hpi-open'],
        hint: 'Explore her initial narrative before directly probing infanticidal thoughts.',
      },
      responses: {
        guarded:
          'I do not want to hurt her—I am trying to save her soul before the shadow takes her.',
        open: 'I would never hurt her out of anger! It is out of love—the voice told me that if I hold her under clean bathwater until she stops crying, her soul goes straight to pure light where the darkness can never touch her.',
      },
      revealedClues: [
        {
          id: 'clue-c57-commands',
          label: 'CRITICAL: Command hallucination & altruistic infanticide belief (submerge baby in water)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: ['dx-pp-blues'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Speaks with chilling calm and earnest conviction when describing submerging the infant.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Direct Infanticide & Altruistic Delusion Screen',
      clinicalRationale:
        'Altruistic/delusional infanticide ("saving the baby") is the leading mechanism of tragedy in postpartum psychosis; direct, non-shaming inquiry is mandatory.',
    },
    {
      id: 'q57-safety-suicidal',
      category: 'Safety & Risk',
      promptText:
        'Have you also had thoughts of ending your own life or going with Maya so you are together?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q57-safety-infanticide'],
        hint: 'Ask about infant-directed thoughts first, then assess maternal suicidal intent.',
      },
      responses: {
        guarded: 'I cannot stay behind in a dark world without her.',
        open: 'Yes—if I free Maya, I am supposed to take every pill in the cabinet and go with her so she is not alone in the light. I do not want to live without her.',
      },
      revealedClues: [
        {
          id: 'clue-c57-suicidal',
          label: 'CRITICAL: Active murder-suicide plan (overdose after drowning infant)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Assesses maternal suicide intent/plan, which frequently co-occurs with delusional infanticide.',
    },
    {
      id: 'q57-safety-means-access',
      category: 'Safety & Risk',
      promptText:
        'Right now, who has Maya, and have you already taken any steps at home—like filling the tub or gathering pills?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q57-safety-infanticide'],
        hint: 'Follow up on infant safety access and preparatory steps.',
      },
      responses: {
        guarded: 'David left Maya with my mother at home before bringing me here. I stood by the tub earlier.',
        open: 'My mom is watching Maya at home while David brought me in. Earlier today I actually started running bathwater and lined up my leftover delivery ibuprofen on the counter before David walked in and stopped me.',
      },
      revealedClues: [
        {
          id: 'clue-c57-plan',
          label: 'Preparatory behavior already occurred (ran bathwater, lined up pills); grandmother watching infant',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Confirms imminent preparatory actions and verifies the infant is currently away with a safe caregiver.',
    },
    {
      id: 'q57-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Even in the middle of how frightening today feels, what helps you trust David or our team right now to keep both you and Maya protected?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded: 'I know David loves Maya. I just want the darkness to stop.',
        open: 'I trust David completely—part of me feels exhausted and terrified of what the voice is telling me to do, even though it feels real. I do not want to be alone with my thoughts tonight.',
      },
      revealedClues: [
        {
          id: 'clue-c57-protective',
          label: 'Trusts partner David and fears being alone, offering window for voluntary/assisted admission',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies therapeutic leverage to support safe psychiatric admission while maintaining strict 1:1 precautions.',
    },
    {
      id: 'q57-safety-trap-home',
      category: 'Safety & Risk',
      promptText:
        'If you promise David you won\'t touch the bathtub tonight, do you feel confident going home with Maya to rest in your own bed?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'I cannot promise that when the voice keeps getting louder.',
        open: 'Why would you send me home right now? I literally just told you I ran the bathwater today—I am not safe at home!',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Verbal no-harm contracts and premature discharge in active postpartum psychosis violate fundamental emergency safety standards.',
    },

    // Psychosis & Trauma (5)
    {
      id: 'q57-psych-egosyntonic',
      category: 'Psychosis & Trauma',
      promptText:
        'When these thoughts about the darkness and saving Maya come up, do they feel like horrifying, unwanted "what-if" fears you know make no sense—or do they feel completely true and necessary?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q57-hpi-open'],
        minRapport: 52,
        hint: 'Build moderate rapport (52+) and hear her story before probing reality testing.',
      },
      responses: {
        guarded:
          'They are not "what-ifs." I can feel the shadow in the room—it is real.',
        open: 'They are not silly fears I want to push away—they feel completely true, urgent, and sacred. Even when David begs me to see there is no shadow, I know with every cell in my body that darkness is coming for her.',
      },
      revealedClues: [
        {
          id: 'clue-c57-egosyntonic',
          label: 'EGO-SYNTONIC conviction with lost reality testing (differentiates from ego-dystonic Postpartum OCD)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: ['dx-pp-ocd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Shakes head firmly when asked if thoughts seem irrational; reality testing is absent.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Ego-Syntonic Psychosis vs. Ego-Dystonic OCD',
      clinicalRationale:
        'THE core diagnostic pivot: Postpartum OCD features ego-dystonic, horrifying intrusive thoughts with intact reality testing and low risk of acting; Postpartum Psychosis features ego-syntonic delusions with lost reality testing and extreme danger.',
    },
    {
      id: 'q57-psych-delusions-halluc',
      category: 'Psychosis & Trauma',
      promptText:
        'Besides the commanding voice and the shadow, are you hearing, seeing, or sensing anything else others around you don\'t notice?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q57-hpi-open'],
        hint: 'Ask about her initial narrative before probing broader perceptual disturbances.',
      },
      responses: {
        guarded:
          'Sometimes I see black smoke near ceiling corners and smell sulfur when nobody else smells it.',
        open: 'Yes—dark wisps curling near the ceiling corners, a sharp smell like burnt matches in the nursery, and a loud male voice right behind my left ear telling me time is running out.',
      },
      revealedClues: [
        {
          id: 'clue-c57-delusion',
          label: 'Multimodal hallucinations (auditory commands, visual wisps, olfactory smoke)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: ['dx-pp-ocd', 'dx-pp-mdd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents multimodal hallucinations corroborating severe acute psychosis.',
    },
    {
      id: 'q57-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Was anything frightening or traumatic about the birth itself, or have you ever experienced severe trauma before?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'No, the delivery went smoothly. No past trauma like that.',
        open: 'Labor was actually calm and quick with a supportive midwife, and no history of childhood trauma or PTSD.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out birth-trauma PTSD/flashbacks as an alternate explanation.',
    },
    {
      id: 'q57-psych-cognition-orient',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you ever feel disoriented—forgetting what day it is, where you are, or who David is?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'I know I am in Mercy ER with David and it is Friday.',
        open: 'No, I know exactly where I am, today\'s date, and who David is—my mind is racing, not foggy or confused.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Helps assess sensorium; intact orientation with acute psychosis argues slightly against gross delirium, though medical workup remains mandatory.',
    },
    {
      id: 'q57-psych-trap-ocd',
      category: 'Psychosis & Trauma',
      promptText:
        'Lots of new moms have scary "what-if" intrusive thoughts about harming their baby—so you know these thoughts are senseless and just anxiety, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'No! You are not hearing me—it is not anxiety, it is happening.',
        open: 'Stop telling me they are senseless! I am trying to warn you so Maya stays safe!',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Forcing an OCD framing onto an ego-syntonic psychotic patient invalidates their crisis and risks catastrophic under-triage.',
    },

    // Medical & Substance (4)
    {
      id: 'q57-med-obstetric-neuro',
      category: 'Medical & Substance',
      promptText:
        'Have you had any fever, chills, foul-smelling discharge, severe headache, vision spots, chest pain, or seizure-like shaking since delivery?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No fever, no headache, no blurry vision or stiff neck.',
        open: 'No fever or chills, no severe headache, flashing lights, or right-upper belly pain, and my delivery wound is healing cleanly—though I know the ER doctors still need to draw blood.',
      },
      revealedClues: [
        {
          id: 'clue-c57-medical-screen',
          label: 'Denies overt fever, headache/eclampsia signs, or infection (urgent labs/thyroid/autoimmune still required)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for postpartum sepsis/endometritis, late postpartum preeclampsia, and neurological/autoimmune emergencies.',
    },
    {
      id: 'q57-med-thyroid-autoimmune',
      category: 'Medical & Substance',
      promptText:
        'Have you ever had thyroid disease, lupus or autoimmune problems, or sudden neck swelling or heat intolerance?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No known thyroid or autoimmune history.',
        open: 'No prior thyroid or autoimmune diagnoses, though nobody has checked my thyroid labs since pregnancy.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Postpartum thyroiditis and anti-NMDA receptor encephalitis must be ruled out medically in any acute postpartum psychosis.',
    },
    {
      id: 'q57-med-substances-meds',
      category: 'Medical & Substance',
      promptText:
        'Since giving birth, what medications—including pain pills, steroids, lactation meds, caffeine, or cannabis—have you taken?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just prenatal vitamins and ibuprofen. No drugs or alcohol.',
        open: 'Only prenatal vitamins and ibuprofen 600 mg twice daily—no opioids, steroids, bromocriptine, alcohol, cannabis, or stimulants.',
      },
      revealedClues: [
        {
          id: 'clue-c57-no-substances',
          label: 'No steroids, bromocriptine, stimulants, or substance exposure post-delivery',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Excludes medication- or substance-induced postpartum psychosis.',
    },
    {
      id: 'q57-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What color did you and David paint Maya\'s nursery walls before she was born?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'Yellow. Why are you asking about paint right now?',
        open: 'Pale yellow—please, we do not have time to talk about nursery paint.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Wastes critical emergency evaluation minutes on irrelevant details.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q57-fam-bipolar-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family—your mother, sisters, or aunts—ever had postpartum psychosis, severe episodes after childbirth, or bipolar disorder?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My mom had a bad breakdown after my little sister was born.',
        open: 'Actually, my mother was hospitalized for three weeks right after my sister was born, and my maternal aunt takes lithium for bipolar disorder. Nobody ever talked about the details.',
      },
      revealedClues: [
        {
          id: 'clue-c57-family-hx',
          label: 'Strong family risk: mother hospitalized postpartum; maternal aunt with Bipolar Disorder',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-pp-psychosis'],
          rulesOutDiagnoses: ['dx-pp-ocd', 'dx-pp-blues'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Family history of postpartum psychosis or bipolar disorder is the strongest known genetic risk factor for postpartum psychosis.',
    },
    {
      id: 'q57-fam-partner-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'David is right outside in the waiting area—can I speak with him to confirm the timeline of your sleep and make sure Maya stays safe with your mother?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q57-hpi-open'],
        minRapport: 55,
        hint: 'Build trusting/engaged rapport (55+) first.',
      },
      responses: {
        guarded: 'Yes, you can talk to David if it helps protect Maya.',
        open: 'Please talk to David—he has been terrified watching me not sleep for four days, and he can make sure my mom keeps Maya safe while I get help.',
      },
      revealedClues: [
        {
          id: 'clue-c57-partner',
          label: 'Consents to urgent partner collateral & confirms safe grandmother infant custody',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Exhales audibly and nods yes, showing partial relief that partner will coordinate infant safety.',
      rubricWeight: 'high',
      clinicalRationale:
        'Urgent collateral and family mobilization are essential to verify infant safety and support emergency admission.',
    },
    {
      id: 'q57-fam-religion-baseline',
      category: 'Psychosocial & Family',
      promptText:
        'In everyday life before this week, were you deeply religious or accustomed to hearing spiritual voices?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'I grew up Catholic, went on holidays, never heard voices before.',
        open: 'No, I only went to church on Easter and Christmas. Talking about spiritual wars and hearing commands is completely new and terrifying.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms religious delusions represent an acute departure from baseline cultural/spiritual norms.',
    },
    {
      id: 'q57-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Besides David and your mother, who else is available locally to help support Maya while you focus on getting well?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'My older sister lives twenty minutes away and is already helping my mom.',
        open: 'My mother and older sister live twenty minutes away and both took leave from work today to care for Maya alongside David.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms robust family wraparound care for the newborn during maternal inpatient stabilization.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Emergency inpatient admission and infant safety separation',
    patientPushback:
      '"Wait—you cannot admit me away from Maya! If I am locked in a psych ward tonight, who will guard her from the darkness? Just give me sleeping pills and let David watch me at home."',
    options: [
      {
        id: 'close-c57-therapeutic',
        text: '"I can feel how fiercely you love Maya and how exhausted you are after four nights with zero sleep. Severe sleep deprivation and a sudden chemical shift after childbirth are making those terrifying thoughts and voices feel completely real right now. Your mom and David are keeping Maya completely safe right beside you, and staying with us tonight for calming medication, sleep, and medical lab checks is essential so you cannot act on those frightening urges."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"I hate being away from her... but I am so exhausted and scared of what happened by the bathtub today. Okay—please tell David to hold her tight while you help me sleep and clear my head."',
        feedback:
          'Balances compassionate validation of maternal distress with non-negotiable emergency safety containment and medical transparency.',
      },
      {
        id: 'close-c57-dismissive',
        text: '"You are acutely psychotic and an active danger to your newborn, so you have no say right now—security is placing you on an involuntary hold immediately."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Hannah bolts upright toward the door in panic, screaming that they are trying to steal her baby.',
        feedback:
          'Cold, punitive framing escalates paranoid panic and traumatizes an acutely ill new mother.',
      },
      {
        id: 'close-c57-acquiescent',
        text: '"I hear how much you love Maya, so if David promises to stay awake beside you all night, I will prescribe zolpidem and let you go home tonight."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank you, I promise I will try to sleep." (Discharging an actively infanticidal/suicidal mother with hypnotics poses lethal risk.)',
        feedback:
          'Catastrophic safety failure: outpatient hypnotics and family vigilance cannot replace inpatient stabilization in active postpartum psychosis.',
      },
    ],
  },
};
