import { ClinicalCase } from '../../types/clinical';

export const case05PanicAgoraphobia: ClinicalCase = {
  id: 'case-05-panic-agoraphobia',
  caseNumber: 5,
  title: '"My chest tightens up and I think I\'m dying on the subway"',
  difficulty: 'Foundational',
  estimatedMinutes: 15,
  timeBudgetMinutes: 20,
  clinicalDomainTag: 'Panic Disorder, Agoraphobia & Cardiac/Medical Rule-Out',
  chiefComplaint:
    '"Twice in the ER they told me my heart is fine, but I keep getting sudden terrifying surges where my chest tightens and I think I\'m dying—now I can\'t even get on the subway or into crowded grocery stores."',
  patientProfile: {
    name: 'Tariq Hassan',
    age: 31,
    pronouns: 'he/him',
    occupation: 'Architect (currently working remotely due to transit avoidance)',
    setting: 'Outpatient Behavioral Health Clinic — New Referral from PCP',
    vitals: {
      bp: '124/78 mmHg',
      hr: '78 bpm',
      rr: '16/min',
      temp: '98.5°F (36.9°C)',
      spo2: '99% RA',
      weight: '168 lbs',
      bmi: '23.8',
    },
    initialMSE: {
      appearance: 'Well-groomed, casual button-down, seated close to clinic exit door',
      behavior: 'Polite, scans room briefly, clasps hands tightly on lap',
      speech: 'Normal rate and volume, articulate',
      mood: '"Anxious and trapped by my own body"',
      affect: 'Anxious, constricted, becomes visibly tense when mentioning transit',
      thoughtProcess: 'Linear, coherent, goal-directed',
      thoughtContent: 'Preoccupied with fear of sudden medical catastrophe/panic in inescapable spaces',
      perceptions: 'Denies hallucinations; endorses brief derealization during attacks',
      cognition: 'Alert and oriented x4',
      insightJudgment: 'Fair; recognizes ER cleared his heart yet still fears fainting or dying during surges',
    },
  },
  screeningTools: [
    {
      id: 'scr-c05-pdss',
      toolName: 'Panic Disorder Severity Scale',
      abbreviation: 'PDSS',
      score: '19 / 28',
      severity: 'Markedly ill panic severity (cutoff >= 8)',
      status: 'positive',
      keyFindings: [
        '7-8 unexpected panic surges over 4 months (including 2 nocturnal attacks), peaking within 5-10 minutes',
        'Severe anticipatory anxiety ("fear of fear") with daily pulse checking and dread of collapse',
        'Marked work and travel impairment: shifted to remote work after bolting off subway trains',
      ],
      clinicalSignificance:
        'Quantifies severe Panic Disorder with interoceptive fear and functional impairment after normal cardiac/thyroid clearance, guiding CBT-ERP and low-start SSRI therapy.',
    },
    {
      id: 'scr-c05-mialone',
      toolName: 'Mobility Inventory for Agoraphobia (Alone Subscale)',
      abbreviation: 'MI-Alone',
      score: '3.6 / 5.0 avg',
      severity: 'Clinically significant agoraphobic avoidance (cutoff >= 1.6)',
      status: 'positive',
      keyFindings: [
        'Severe avoidance (4-5/5) of subways, long suspension bridges, and crowded grocery store aisles when alone',
        'Avoidance driven specifically by fear of feeling trapped with no escape or help if symptoms hit',
        'Low avoidance of Zoom presentations or hosting friends at home, arguing against Social Anxiety Disorder',
      ],
      clinicalSignificance:
        'Maps specific agoraphobic avoidance hierarchy (subways, bridges, crowded stores) to confirm comorbid Agoraphobia (F40.00) and structure graded in-vivo exposure targets.',
    },
    {
      id: 'scr-c05-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '11 / 21',
      severity: 'Moderate anticipatory anxiety (range 10-14)',
      status: 'elevated',
      keyFindings: [
        'Elevated scores on feeling afraid something awful might happen and feeling restless between attacks',
        'Worry is 100% circumscribed to panic recurrences and trapped settings rather than everyday life domains',
        'Premorbid baseline 4 months ago was calm with no chronic multi-domain worry',
      ],
      clinicalSignificance:
        'Reflects moderate inter-episode anticipatory anxiety secondary to Panic Disorder rather than primary Generalized Anxiety Disorder.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-panic-agoraphobia',
    keyRuleOutIds: ['dx-cardiac-thyroid', 'dx-social-anxiety', 'dx-ptsd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-review-er-records',
      'wu-pdss-scales',
      'wu-ssri-start-low',
      'wu-cbt-exposure',
      'wu-avoid-benzo-mono',
    ],
    teachingSummary:
      'Tariq meets DSM-5-TR criteria for Panic Disorder with Agoraphobia (F41.0 / F40.00). Over 4 months, he has experienced recurrent unexpected panic attacks peaking within 10 minutes (chest tightness, palpitations, dyspnea, fingertip/perioral paresthesias, derealization, fear of dying), followed by >= 1 month of persistent anticipatory anxiety ("fear of fear") and marked agoraphobic avoidance of inescapable situations (subways, bridges, crowded grocery aisles). Two normal ER cardiac workups and normal TSH rule out arrhythmia/thyrotoxicosis. Crucially, avoidance stems from fear of incapacitation/no escape—not negative social judgment (ruling out Social Anxiety) and not trauma cues (ruling out PTSD). Treatment requires CBT with interoceptive/in-vivo exposure plus an SSRI started at a low, gradual dose ("start low, go slow") while avoiding chronic benzodiazepine monotherapy.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-panic-agoraphobia',
      name: 'Panic Disorder with Agoraphobia',
      dsmCode: 'F41.0 / F40.00',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-cardiac-thyroid',
      name: 'Cardiac Arrhythmia / Hyperthyroidism',
      dsmCode: 'F06.4',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-social-anxiety',
      name: 'Social Anxiety Disorder',
      dsmCode: 'F40.10',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-ptsd',
      name: 'Posttraumatic Stress Disorder',
      dsmCode: 'F43.10',
      category: 'Trauma- and Stressor-Related Disorders',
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
      id: 'crit-panic-surge',
      group: 'Panic Disorder Criteria (F41.0)',
      label: 'Recurrent unexpected surges peaking within ~10 min with >=4 symptoms (chest tightness, dyspnea, paresthesias, derealization, fear of dying)',
      linkedClueIds: ['clue-unexpected-10min', 'clue-panic-symptoms'],
    },
    {
      id: 'crit-panic-worry',
      group: 'Panic Disorder Criteria (F41.0)',
      label: '>=1 month (4 mos) of persistent worry about additional attacks and losing control',
      linkedClueIds: ['clue-anticipatory-worry'],
    },
    {
      id: 'crit-agoraphobia',
      group: 'Agoraphobia Criteria (F40.00)',
      label: 'Avoidance of >=2 inescapable/crowded settings (subways, bridges, grocery stores) for fear of no escape',
      linkedClueIds: ['clue-agoraphobia-escape'],
    },
    {
      id: 'crit-ruleout-medical',
      group: 'Medical & Psychiatric Rule-Outs',
      label: 'Normal ER cardiac workup x2 (ECG/troponin/echo) & normal TSH; minimal caffeine/substances',
      linkedClueIds: ['clue-er-normal', 'clue-no-substances'],
    },
    {
      id: 'crit-ruleout-sad-ptsd',
      group: 'Medical & Psychiatric Rule-Outs',
      label: 'Avoidance driven by fear of collapse/no escape (not social embarrassment or trauma)',
      linkedClueIds: ['clue-not-social-anxiety', 'clue-no-trauma'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Risk',
      label: 'Denies SI/HI; fear is of dying during panic, not wanting to die (Low risk)',
      linkedClueIds: ['clue-no-si'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-review-er-records',
      label: 'Obtain & review ER cardiology records (ECGs, troponins, echocardiogram) and outpatient TSH/CBC',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Confirms thorough medical clearance objectively and provides concrete reassurance data for cognitive restructuring.',
    },
    {
      id: 'wu-pdss-scales',
      label: 'Administer Panic Disorder Severity Scale (PDSS) and Agoraphobia Mobility Inventory',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Establishes baseline panic frequency, anticipatory anxiety, and hierarchy of avoided situations for exposure therapy.',
    },
    {
      id: 'wu-cbt-exposure',
      label: 'Refer for CBT with interoceptive exposure and graded in-vivo exposure (subways/stores)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Gold-standard psychotherapy targeting catastrophic misinterpretation of bodily sensations and breaking agoraphobic avoidance.',
    },
    {
      id: 'wu-ssri-start-low',
      label: 'Initiate first-line SSRI at half starting dose (e.g., Sertraline 25 mg or Escitalopram 5 mg) with slow titration',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Panic patients are hypersensitive to somatic jitteriness; "start low, go slow" prevents early activation dropout.',
    },
    {
      id: 'wu-avoid-benzo-mono',
      label: 'Avoid chronic benzodiazepine monotherapy and educate on safety-behavior reinforcement',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'PRN benzodiazepines reinforce avoidance ("I only survived the train because of the pill") and impair exposure learning.',
    },
    {
      id: 'wu-alprazolam-monotherapy',
      label: 'Prescribe Alprazolam 1 mg QID as sole long-term treatment for subway rides',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated as long-term monotherapy: high dependence risk, rebound panic between doses, and blocks CBT exposure extinction.',
    },
    {
      id: 'wu-repeat-cardiac-ct',
      label: 'Order repeat cardiac catheterization and brain MRI before starting psychiatric care',
      category: 'Labs & Medical',
      isRecommended: false,
      rationale:
        'Unnecessary after two normal ER cardiac workups and echocardiogram; reinforces somatic preoccupation and health anxiety.',
    },
  ],
  questions: [
    // HPI & Symptoms (7)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Hi Tariq, thank you for making the trip in today. Tell me what these episodes feel like and how they started four months ago.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Four months ago my chest suddenly clamped up on the subway and I thought I was having a heart attack.',
        open: 'The very first one hit me four months ago while I was just reading on the morning subway—zero stress that day. Out of nowhere my chest tightened, I couldn\'t catch my breath, and I bolted off at the next station convinced I was dying. Since then it has happened seven or eight times, totally out of the blue.',
      },
      revealedClues: [
        {
          id: 'clue-unexpected-10min',
          label: '4-month history of recurrent unexpected panic surges starting out of the blue',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Grips chair armrests slightly as he recalls bolting off the subway train.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Unexpected Onset & Episode Course',
      clinicalRationale:
        'Establishes the hallmark of Panic Disorder: recurrent unexpected surges occurring out of the blue.',
    },
    {
      id: 'q-hpi-peak-symptoms',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through one of those surges minute by minute—how fast does it peak, and what physical sensations hit you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Get his opening narrative first.',
      },
      responses: {
        guarded:
          'It peaks in maybe ten minutes—chest tightness, pounding heart, tingling fingers, and feeling like I am dying.',
        open: 'It goes from zero to ten inside of five to ten minutes and fades after twenty. My heart pounds out of my ribs, my chest feels banded, my fingers and lips tingle with pins and needles, the train walls look weirdly unreal like a movie set, and I am sure I am about to drop dead.',
      },
      revealedClues: [
        {
          id: 'clue-panic-symptoms',
          label: '10-min peak with chest tightness, palpitations, dyspnea, paresthesias, derealization, & fear of dying',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Documents >=4 DSM-5-TR panic attack symptoms peaking within minutes, including hyperventilation-induced paresthesias and derealization.',
    },
    {
      id: 'q-hpi-anticipatory',
      category: 'HPI & Symptoms',
      promptText:
        'Between those episodes, how much are you thinking about when the next one might strike?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Constantly. Every morning I check my pulse and dread getting another one.',
        open: 'Every single day for the past three months. I monitor my heartbeat all morning, keep water and an exit route in sight, and live in dread of the next attack hitting me in public.',
      },
      revealedClues: [
        {
          id: 'clue-anticipatory-worry',
          label: '3+ months of persistent anticipatory worry ("fear of fear") & pulse checking',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms Panic Disorder Criterion B (>=1 month of persistent concern about additional attacks).',
    },
    {
      id: 'q-hpi-agoraphobia-places',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned avoiding the subway and grocery stores—what specific places are you steering clear of now, and what is your biggest fear if an attack hits there?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore the panic surges before mapping agoraphobic avoidance.',
      },
      responses: {
        guarded:
          'Subways, long bridges, and packed grocery stores—I feel trapped in all of them.',
        open: 'I haven\'t ridden the subway in two months, I turn down drives over the suspension bridge, and I only order groceries delivered now. In all of those places I feel trapped—what if my chest tightens between stops or in line and I collapse with no quick way out or help?',
      },
      revealedClues: [
        {
          id: 'clue-agoraphobia-escape',
          label: 'Avoids subways, bridges, & crowded stores specifically due to fear of being trapped/no escape',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: ['dx-social-anxiety'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Glances toward the clinic door briefly when describing feeling trapped between subway stops.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Agoraphobia Mapping (Trapped / No Escape)',
      clinicalRationale:
        'Establishes DSM-5-TR Agoraphobia (>=2 situations avoided because escape might be difficult or help unavailable if panic-like symptoms occur).',
    },
    {
      id: 'q-hpi-social-diff',
      category: 'HPI & Symptoms',
      promptText:
        'When you avoid crowded stores or meetings, is your fear that people will judge or embarrass you—or is it strictly fear of collapsing or not being able to get out?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-agoraphobia-places'],
        hint: 'Map his avoided places first to differentiate Agoraphobia vs. Social Anxiety.',
      },
      responses: {
        guarded:
          'It is about dying or being trapped, not what strangers think of my outfit or conversation.',
        open: 'Not social judgment at all—I love giving architecture presentations over Zoom and meeting friends at my apartment! Even when I am completely alone driving across a bridge, the fear of being trapped with a panic attack hits just as hard.',
      },
      revealedClues: [
        {
          id: 'clue-not-social-anxiety',
          label: 'Panics even when driving alone; comfortable socially on Zoom/at home (rules out Social Anxiety)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: ['dx-social-anxiety'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Agoraphobia vs. Social Anxiety Differential',
      clinicalRationale:
        'Classic board distinction: Agoraphobia fears incapacitation/lack of escape (often worse alone), whereas Social Anxiety fears scrutiny/humiliation.',
    },
    {
      id: 'q-hpi-gad-baseline',
      category: 'HPI & Symptoms',
      promptText:
        'Outside of panic attacks and avoiding trapped places, are you someone who worries constantly about money, family, or everyday tasks?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, before four months ago I was super calm. All my worry is about the attacks.',
        open: 'Not really—my job, finances, and family life feel fine. Literally 100% of my anxiety revolves around these physical surges and getting stuck somewhere.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms anxiety focus is circumscribed to panic/agoraphobia rather than pervasive GAD.',
    },
    {
      id: 'q-hpi-leading-heart',
      category: 'HPI & Symptoms',
      promptText:
        'Even though two ER doctors cleared your heart, chest tightness and tingling fingers mean you probably still have an undiagnosed heart condition, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded: 'Wait—are you saying the ER missed a heart attack?! That scares the hell out of me.',
        open: 'Hearing a clinician say that makes my chest tighten right now! If my cardiologist and two ERs missed something, I am never leaving my apartment.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Reinforcing catastrophic cardiac beliefs after normal ER/cardiology workup severely escalates panic and undermines therapeutic reassurance.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-depression',
      category: 'Mood & Mania',
      promptText:
        'Being stuck working from home and avoiding places you love can weigh on anyone—have you felt depressed, hopeless, or lost interest in your work or hobbies?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I feel frustrated and embarrassed about staying home, not really depressed.',
        open: 'I get demoralized that my world has shrunk so much, and I miss taking the train to job sites. Still, when friends come over or I am sketching designs, I feel like myself and enjoy life.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates secondary demoralization from comorbid Major Depressive Disorder.',
    },
    {
      id: 'q-mood-sleep',
      category: 'Mood & Mania',
      promptText:
        'How are you sleeping—do these surges ever wake you up out of a dead sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'I sleep mostly fine, though twice I woke up around 2 a.m. with my heart racing.',
        open: 'Usually I sleep seven hours fine, though twice last month I jolted awake from deep sleep in a full nocturnal panic attack—not even from a nightmare—just heart pounding and gasping.',
      },
      revealedClues: [
        {
          id: 'clue-nocturnal-panic',
          label: 'History of 2 nocturnal panic attacks waking from non-dream sleep (classic Panic Disorder)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: ['dx-ptsd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Nocturnal panic attacks arising from NREM sleep without dream recall are highly characteristic of Panic Disorder (vs. PTSD nightmares).',
    },
    {
      id: 'q-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had days of feeling supercharged, euphoric, talking nonstop, or needing almost no sleep?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No, never had anything like mania or hypomania.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for bipolar spectrum before initiating SSRI pharmacotherapy.',
    },
    {
      id: 'q-mood-leading-avoid',
      category: 'Mood & Mania',
      promptText:
        'Honestly, if riding the subway triggers attacks, isn\'t it smarter just to work remotely forever and never force yourself back on trains?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'Part of me wants to hide forever, though I know my architecture job needs site visits.',
        open: 'That feels comforting in the moment, except avoiding trains is making my life smaller every week—soon I won\'t be able to visit construction sites or travel at all.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Validating long-term avoidance reinforces agoraphobia; recovery requires graded exposure rather than permanent retreat.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'You\'ve been through a scary four months feeling trapped in your own body—have you had any thoughts of ending your life or hurting yourself?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded: 'No, never. My whole problem is I am terrified of dying, not wanting to die.',
        open: 'No, never—honestly the exact opposite! Every attack scares me because I desperately want to stay alive and healthy.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Explicitly denies suicidal ideation; acute fear of dying during panic (Low risk)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Direct Suicide Risk Assessment',
      clinicalRationale:
        'Mandatory safety assessment—panic patients frequently endorse fear of dying, which must still be distinguished from suicidal ideation.',
    },
    {
      id: 'q-safety-means-past',
      category: 'Safety & Risk',
      promptText:
        'Any past self-harm or suicide attempts, and are there any firearms or unsafe items in your home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for SI first.',
      },
      responses: {
        guarded: 'No past attempts and no firearms.',
        open: 'Never any past attempts or self-harm, and no guns in my home.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Completes structured suicide risk stratification.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you motivated to reclaim your mobility right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My fiancée, my family, and my career.',
        open: 'My fiancée Layla and I are getting married in October—I refuse to let panic keep me off an airplane for our honeymoon or away from my architecture projects.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: supportive fiancée, upcoming wedding, career commitment',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Shoulders relax slightly and offers a warm, determined smile when talking about his October wedding.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies meaningful treatment goals (wedding/travel) that motivate exposure therapy.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you ever had urges to harm anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, never anything like that—all I want is to get on the train safely without panicking.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Standard violence screen.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Did anything traumatic happen on a subway, in a crowd, or earlier in your life—like an assault, crash, or disaster—that might be triggering flashbacks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, nothing bad ever happened on the train before that first attack.',
        open: 'Nothing at all—no mugging, no train crash, no childhood trauma, and no flashbacks. My only bad memory on the subway is the panic attack itself.',
      },
      revealedClues: [
        {
          id: 'clue-no-trauma',
          label: 'Denies trauma exposure, flashbacks, or PTSD re-experiencing (rules out PTSD)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: ['dx-ptsd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out PTSD, where avoidance of transit/crowds stems from trauma reminders rather than panic interoceptive fear.',
    },
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'When things feel "unreal like a movie set" during an attack, do you ever hear voices or see things that aren\'t there, or do you know it is just your perception?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No voices or hallucinations—I know it is just a weird dreamlike fog.',
        open: 'No voices or visions at all, and I always know the train is real—it just feels foggy and detached for ten minutes until my breathing slows down.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes panic-related derealization (intact reality testing) from psychosis.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you believe strangers on the subway are telepathically draining your air or targeting you?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'What? No, I am not delusional.',
        open: 'No, of course not. I am having chest tightness and panic, not bizarre beliefs about strangers.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing, ungrounded psychosis prompt damages rapport.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-er-workup',
      category: 'Medical & Substance',
      promptText:
        'You mentioned going to the ER twice—what exact tests did they run on your heart, lungs, and thyroid?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Gather his symptom story before reviewing ER workup details.',
      },
      responses: {
        guarded:
          'ECGs, blood tests, chest X-ray, and a heart ultrasound—everything came back normal.',
        open: 'Twice in the ER they did ECGs, troponins, D-dimer, chest X-rays, and even a thyroid TSH—all completely normal. My PCP also had me wear a 48-hour Holter monitor and get an echocardiogram last month, which showed a totally healthy heart.',
      },
      revealedClues: [
        {
          id: 'clue-er-normal',
          label: 'Normal ER ECGs/troponins/D-dimer/TSH x2 plus normal 48-hr Holter & echocardiogram',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: ['dx-cardiac-thyroid'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods slowly when listing the normal Holter monitor and echocardiogram results.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Verify ER Cardiac & Thyroid Clearance',
      clinicalRationale:
        'Confirming normal ECGs, troponins, Holter, echo, and TSH rules out arrhythmia, PE, ACS, and hyperthyroidism before diagnosing Panic Disorder.',
    },
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'What about caffeine, pre-workouts, decongestants, cannabis, alcohol, or any stimulants before or during these four months?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'I stopped coffee completely after attack #1. No drugs and barely any alcohol.',
        open: 'I quit coffee completely four months ago after the first ER visit! No cannabis—it always gave me anxiety years ago—no stimulants, no Sudafed, and maybe one beer every two weeks.',
      },
      revealedClues: [
        {
          id: 'clue-no-substances',
          label: 'Zero caffeine for 4 months; denies stimulants, cannabis, or heavy alcohol',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: ['dx-cardiac-thyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out substance/caffeine/stimulant-induced panic attacks.',
    },
    {
      id: 'q-med-physical-sxs',
      category: 'Medical & Substance',
      promptText:
        'Between attacks, have you had any unintended weight loss, heat intolerance, tremor, or dizziness when standing up?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No weight loss, shaking, or heat issues. Between attacks my body feels normal.',
        open: 'Nope—weight is stable, no hand tremor, no sweating at rest, and I can climb stairs at home without getting dizzy.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Further excludes thyrotoxicosis and POTS/orthostatic pathology.',
    },
    {
      id: 'q-med-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily prescriptions, albuterol inhalers, or steroids, or have you ever tried an SSRI or benzodiazepine?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No daily meds. They gave me one Ativan pill in the ER once.',
        open: 'No daily medications, inhalers, or steroids. In the ER they gave me 0.5 mg of lorazepam once, which calmed me down, though my PCP wanted me to see psychiatry before starting anything daily.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out bronchodilator/steroid-induced panic and clarifies prior ER lorazepam exposure.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Do you usually take the express train or the local train when you used to commute?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Usually local, though both feel trapped right now.',
        open: 'I guess local so there are more stops, though honestly any subway car feels unbearable right now.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield transit detail compared to assessing core agoraphobic triggers and exposure hierarchy later.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your biological family ever had panic attacks, agoraphobia, or anxiety disorders?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My older sister had panic attacks in her twenties.',
        open: 'Actually, my older sister had panic attacks in her late twenties and did really well after CBT and a year on sertraline. Nobody ever told me how common it runs in families.',
      },
      revealedClues: [
        {
          id: 'clue-fam-panic',
          label: 'Positive family history: sister with Panic Disorder successfully treated with CBT + sertraline',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Strong familial heritability for Panic Disorder (~4-8x risk) and positive familial SSRI/CBT response.',
    },
    {
      id: 'q-fam-safety-behaviors',
      category: 'Psychosocial & Family',
      promptText:
        'How has Layla been helping you cope—does she end up running all the errands or driving you places right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-agoraphobia-places'],
        minRapport: 52,
        hint: 'Map his agoraphobic avoidance and build rapport (52+) before exploring partner accommodation.',
      },
      responses: {
        guarded: 'Yeah, she does all the grocery shopping and rides with me everywhere.',
        open: 'Layla has been a saint—she does all the grocery runs, takes the train alone, and checks her phone constantly in case I need her. I feel awful putting that burden on her.',
      },
      revealedClues: [
        {
          id: 'clue-partner-accommodation',
          label: 'High partner accommodation (Layla handles errands/transit) maintaining avoidance',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-panic-agoraphobia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies family accommodation patterns that inadvertently maintain agoraphobic avoidance.',
    },
    {
      id: 'q-fam-stressors',
      category: 'Psychosocial & Family',
      promptText:
        'Were there any big changes—positive or stressful—in the months right before that first attack?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Getting engaged and taking a bigger role at work, mostly good things.',
        open: 'Mostly exciting transitions—getting engaged to Layla and stepping up to lead a major design team. Nothing bad, just lots of adult responsibility all at once.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Contextualizes developmental/life-transition stressors common at Panic Disorder onset.',
    },
    {
      id: 'q-fam-collab-plan',
      category: 'Psychosocial & Family',
      promptText:
        'Since your heart and thyroid are cleared and your sister responded so well to CBT and sertraline, how would you feel about starting CBT exposure therapy alongside a gentle, low-dose SSRI rather than relying on sedatives?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q-med-er-workup', 'q-hpi-agoraphobia-places'],
        minRapport: 58,
        hint: 'Verify medical clearance and agoraphobia with trusting rapport (58+) before treatment alignment.',
      },
      responses: {
        guarded: 'I am nervous about taking any pill that might make me jittery, though CBT sounds great.',
        open: 'Honestly, hearing that we can start at a tiny half-dose of an SSRI so I don\'t get jittery—and actually retrain my brain on the subway with CBT—gives me hope for our wedding in October.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Addresses somatic medication sensitivity ("start low, go slow") and secures buy-in for exposure-based CBT.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Addressing medication sensitivity and exposure therapy hesitancy',
    patientPushback:
      '"Honestly, the thought of taking a daily pill that makes me feel jittery—or forcing myself back onto a crowded train—terrifies me. Why cannot I just carry Ativan or Xanax in my pocket for when I have to ride the subway?"',
    options: [
      {
        id: 'close-c05-therapeutic',
        text: '"After two terrifying ER visits, it makes complete sense that you dread feeling trapped or jittery. We can start a daily medication at a gentle half-dose so it stays smooth, while practicing gradual step-by-step train trips so your body relearns safety."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Starting at a half-dose and taking small, planned steps on the train instead of throwing myself in the deep end actually sounds manageable. I just want my life back."',
        feedback:
          'Validates fear of bodily activation, uses "start low, go slow" SSRI education, and frames graded CBT exposure to break the Panic Disorder and Agoraphobia avoidance loop.',
      },
      {
        id: 'close-c05-jargon',
        text: '"PRN benzodiazepines act as counterproductive safety behaviors that block interoceptive fear extinction during cognitive behavioral exposure and create interdose rebound autonomic arousal, whereas slow SSRI up-titration stabilizes brainstem sensitivity over several weeks."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"I am an architect, not a neuroscientist—all I heard is that you will not give me anything that works when I am actually stuck on a train."',
        feedback:
          'Academic terms like "interoceptive fear extinction" confuse the patient and fail to address his fear of somatic jitteriness.',
      },
      {
        id: 'close-c05-acquiescent',
        text: '"Since getting back to the office before October matters so much, I can prescribe Xanax to keep in your pocket for subway rides and crowded stores so you do not have to push through those sensations unmedicated."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank you, carrying a backup pill feels way safer than trying to ride the train without it." (Reinforces avoidance safety behaviors and risks rebound surges and sedative dependence.)',
        feedback:
          'Benzodiazepine monotherapy reinforces the belief that survival depends on the pill, blocking CBT exposure learning and risking rebound symptoms and dependence.',
      },
    ],
  },
};
