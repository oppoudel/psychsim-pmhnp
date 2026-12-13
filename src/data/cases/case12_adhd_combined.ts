import { ClinicalCase } from '../../types/clinical';

export const case12AdhdCombined: ClinicalCase = {
  id: 'case-12-adhd-combined',
  caseNumber: 12,
  title: '"I\'ve been disorganized my whole life and now I\'m failing clinicals"',
  difficulty: 'Foundational',
  estimatedMinutes: 15,
  timeBudgetMinutes: 20,
  clinicalDomainTag: 'Neurodevelopmental Disorders — Adult ADHD Assessment',
  chiefComplaint:
    '"I\'ve been disorganized my whole life and now I\'m failing nursing clinicals—I cannot keep track of med pass steps or sit still in post-conference."',
  patientProfile: {
    name: 'Jordan Alvarez',
    age: 24,
    pronouns: 'they/them',
    occupation: 'Senior Nursing Student & Part-Time Pharmacy Technician',
    setting: 'Outpatient Behavioral Health Clinic — New Intake',
    vitals: {
      bp: '116/72 mmHg',
      hr: '74 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '148 lbs',
      bmi: '22.5',
    },
    initialMSE: {
      appearance: 'Casual hoodie and scrubs pants, slightly mismatched socks, backpack overflowing with loose papers',
      behavior: 'Friendly, cooperative, bouncing left leg rapidly throughout interview, taps pen rhythmically',
      speech: 'Normal rate, mildly animated, occasionally interrupts own sentence to add a tangential thought before returning',
      mood: '"Frustrated and scattered"',
      affect: 'Expressive, anxious about clinical probation, brightens easily when engaged',
      thoughtProcess: 'Slightly circumstantial with self-correction ("sorry, back to the point"), no loosening of associations',
      thoughtContent: 'Preoccupied with failing nursing clinicals and lifelong disorganization; no delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact long-term recall, noticeable distractibility to hallway footsteps',
      insightJudgment: 'Good; recognizes lifelong pattern and seeks formal diagnostic evaluation',
    },
  },
  screeningTools: [
    {
      id: 'scr-c12-asrs',
      toolName: 'Adult ADHD Self-Report Scale',
      abbreviation: 'ASRS v1.1',
      score: '6 / 6 Part A (15 / 18 total items)',
      severity: 'Positive adult ADHD screen (Part A cutoff >= 4)',
      status: 'positive',
      keyFindings: [
        'Endorses all 6 Part A screener items: careless charting omissions, misplacing stethoscope/keys, task avoidance, and motor restlessness',
        'Part B confirms combined hyperactive-impulsive presentation: leg bouncing in post-conference, internal motor, blurting answers, and interrupting preceptors',
        'Functional impairment across 3 settings: nursing clinicals, pharmacy technician work, and home bills/cooking',
      ],
      clinicalSignificance:
        'Strongly supports Adult ADHD, Combined Presentation and guides collateral review of childhood records alongside pre-stimulant cardiovascular and substance screening.',
    },
    {
      id: 'scr-c12-wurs25',
      toolName: 'Wender Utah Rating Scale-25',
      abbreviation: 'WURS-25',
      score: '58 / 100',
      severity: 'Positive childhood ADHD screen (cutoff >= 46)',
      status: 'positive',
      keyFindings: [
        'Elevated retrospective elementary-school ratings for daydreaming, losing worksheets in a messy desk, and blurting out in class',
        'Directly corroborated by saved second-grade report cards from age 7 and positive family ADHD history in brother and father',
        'Confirms chronic neurodevelopmental onset prior to age 12 rather than adult-onset burnout or anxiety',
      ],
      clinicalSignificance:
        'Verifies DSM-5-TR childhood onset before age 12 and differentiates lifelong ADHD from secondary academic stress, GAD, or MDD.',
    },
    {
      id: 'scr-c12-mdq',
      toolName: 'Mood Disorder Questionnaire',
      abbreviation: 'MDQ',
      score: '3 / 13 endorsed',
      severity: 'Negative bipolar spectrum screen (cutoff >= 7)',
      status: 'negative',
      keyFindings: [
        'Endorses only lifelong trait talkativeness, fast mental tempo, and distractibility rather than distinct episodic mood shifts',
        'Denies decreased need for sleep (consistently sleeps 7 to 8 hours nightly), euphoria, grandiosity, or spending sprees',
        'No co-occurring episodic clustering or hypomanic functional impairment',
      ],
      clinicalSignificance:
        'Rules out Bipolar II hypomania as the cause of animated speech and restlessness, supporting safe initiation of extended-release stimulant therapy.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-adhd-combined',
    keyRuleOutIds: ['dx-bipolar2', 'dx-gad', 'dx-mdd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-asrs-collateral',
      'wu-medical-cardiac',
      'wu-cbt-coaching',
      'wu-stimulant-discuss',
      'wu-followup-monitoring',
    ],
    teachingSummary:
      'Jordan meets DSM-5-TR criteria for Attention-Deficit/Hyperactivity Disorder, Combined Presentation (F90.2): >=5 adult symptoms of both inattention (losing items, careless charting errors, difficulty sustaining attention, disorganization) and hyperactivity-impulsivity (restless leg fidgeting, interrupting preceptors, feeling driven by an internal motor, blurting answers), documented childhood onset before age 12 (elementary report cards at age 7: "bright but daydreams/blurts out"), and impairment across three settings (nursing school, home, part-time pharmacy job). Lifelong non-episodic course with normal 7–8 hour sleep rules out Bipolar II hypomania; anxiety is secondary to missed deadlines rather than pervasive GAD; and preserved pleasure/energy rules out MDE. Pre-stimulant screening confirms negative cardiac/sudden-death history and no substance misuse.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-adhd-combined',
      name: 'Attention-Deficit/Hyperactivity Disorder, Combined Presentation',
      dsmCode: 'F90.2',
      category: 'Neurodevelopmental Disorders',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder, Current Episode Hypomanic',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Mild',
      dsmCode: 'F32.0',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-sud-stimulant',
      name: 'Stimulant Use Disorder, Mild',
      dsmCode: 'F15.10',
      category: 'Substance-Related and Addictive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-adhd-inatt',
      group: 'ADHD Combined Criteria (DSM-5-TR)',
      label: 'Adult inattention (>=5): loses stethoscope/keys, careless charting omissions, disorganization, task avoidance',
      linkedClueIds: ['clue-inattention'],
    },
    {
      id: 'crit-adhd-hyper',
      group: 'ADHD Combined Criteria (DSM-5-TR)',
      label: 'Adult hyperactivity-impulsivity (>=5): leg bouncing, interrupting preceptors, internal motor, blurting out',
      linkedClueIds: ['clue-hyper-impulsive'],
    },
    {
      id: 'crit-adhd-onset',
      group: 'ADHD Combined Criteria (DSM-5-TR)',
      label: 'Symptoms present before age 12 (report cards since age 7: "daydreams/blurts out")',
      linkedClueIds: ['clue-childhood-onset'],
    },
    {
      id: 'crit-adhd-settings',
      group: 'ADHD Combined Criteria (DSM-5-TR)',
      label: 'Impairment across >=2 settings: nursing clinicals, home bills/chores, and pharmacy tech job',
      linkedClueIds: ['clue-multi-setting'],
    },
    {
      id: 'crit-ro-bipolar-gad',
      group: 'Differential Rule-Outs',
      label: 'Non-episodic lifelong trait with normal 7–8 hr sleep (rules out Bipolar II) and secondary deadline anxiety (rules out GAD)',
      linkedClueIds: ['clue-no-hypomania', 'clue-no-primary-gad'],
    },
    {
      id: 'crit-prestimulant',
      group: 'Pre-Stimulant Medical & Safety Screen',
      label: 'Negative cardiac/sudden-death history and negative substance misuse; denies SI',
      linkedClueIds: ['clue-cardiac-clear', 'clue-substance-clear', 'clue-no-si'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-asrs-collateral',
      label: 'Administer Adult ADHD Self-Report Scale (ASRS v1.1), review childhood report cards, and obtain parent/partner collateral',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Verifies childhood onset before age 12 and cross-setting functional impairment rather than relying on self-report alone.',
    },
    {
      id: 'wu-medical-cardiac',
      label: 'Perform cardiovascular screen/auscultation (BP 116/72, HR 74; negative family sudden death) and baseline TSH, CBC, and UDS',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Mandatory safety clearance before stimulant prescribing; rules out thyroid/anemia mimics and substance misuse.',
    },
    {
      id: 'wu-cbt-coaching',
      label: 'Refer for adult ADHD executive-function CBT/coaching and academic clinical accommodations',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Combines external organizational scaffolding and cognitive skills with pharmacotherapy for optimal clinical performance.',
    },
    {
      id: 'wu-stimulant-discuss',
      label: 'Initiate first-line extended-release stimulant (e.g., Lisdexamfetamine or Methylphenidate ER) with diversion/vitals counseling',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Long-acting ER stimulants have lower misuse/diversion liability than IR formulations and highest effect size in adult ADHD.',
    },
    {
      id: 'wu-followup-monitoring',
      label: 'Schedule 2-to-4-week follow-up to recheck BP/HR, weight, sleep, and clinical performance',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Ensures safe hemodynamic tolerance and structured dose titration.',
    },
    {
      id: 'wu-immediate-ir-adderall',
      label: 'Prescribe high-dose immediate-release Adderall 30 mg BID today without cardiac screening, UDS, or childhood verification',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: skipping cardiac/substance screening and starting high-dose IR stimulant violates prescribing safety standards.',
    },
    {
      id: 'wu-start-benzo',
      label: 'Prescribe Lorazepam 1 mg PRN for classroom fidgeting and restlessness',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: benzodiazepines worsen attention, impair clinical psychomotor safety, and fail to treat ADHD.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Welcome, Jordan. Tell me in your own words what has been happening in nursing school and what brought you in now.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'I got put on clinical probation last week for missing steps during med pass and charting late. I have always been scattered, and now it is catching up with me.',
        open: 'Getting put on clinical warning last week was my wake-up call. In lecture I always scraped by cramming last minute, but on the hospital floor—juggling four patients, IV timers, and med pass checklists—my brain keeps dropping balls, losing my stethoscope, and interrupting my preceptor.',
      },
      revealedClues: [
        {
          id: 'clue-inattention',
          label: 'Pervasive adult inattention: losing stethoscope/items, missing charting/med-pass steps, distractibility',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-adhd-combined'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Left leg bounces briskly; briefly glances toward a ringing phone in the hallway before refocusing.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Clinical Impairment',
      clinicalRationale:
        'Captures why compensated lifelong ADHD often unmasks in high-executive-load environments like nursing clinicals.',
    },
    {
      id: 'q-hpi-hyper-impulsive',
      category: 'HPI & Symptoms',
      promptText:
        'I notice your leg moving and your pen tapping—do you feel restless like that inside your body, or catch yourself interrupting or blurting things out?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Ask for their open-ended story first.',
      },
      responses: {
        guarded:
          'Yeah, I fidget constantly and my preceptor told me I talk over people in post-conference.',
        open: 'All the time! In two-hour post-conference I feel like an engine is humming under my skin—I bounce my leg, doodle, and blurt out answers before my instructor finishes the question. Last week I interrupted a charge nurse twice without meaning to.',
      },
      revealedClues: [
        {
          id: 'clue-hyper-impulsive',
          label: 'Hyperactive-impulsive cluster: restless leg, internal motor, blurting answers, interrupting preceptors',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-adhd-combined'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Establishes the hyperactive-impulsive symptom cluster distinguishing Combined Presentation (F90.2) from Predominantly Inattentive.',
    },
    {
      id: 'q-hpi-childhood',
      category: 'HPI & Symptoms',
      promptText:
        'How far back does this go—what were you like in elementary school around ages seven to ten, and what did your old report cards say?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'Since I was a little kid. Teachers always wrote that I was smart if I would just focus.',
        open: 'Since first grade! My mom actually saved my report cards from age seven and eight—every single one says, "Jordan is bright and creative, but daydreams out the window, loses worksheets in a messy desk, and blurts out without raising a hand." Nobody tested me because my test scores were high.',
      },
      revealedClues: [
        {
          id: 'clue-childhood-onset',
          label: 'Documented onset by age 7: report cards state "bright but daydreams/blurts out"',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-adhd-combined'],
          rulesOutDiagnoses: ['dx-bipolar2', 'dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Childhood Onset Verification (< Age 12)',
      clinicalRationale:
        'DSM-5-TR Criterion B requires several inattentive or hyperactive-impulsive symptoms present prior to age 12.',
    },
    {
      id: 'q-hpi-settings',
      category: 'HPI & Symptoms',
      promptText:
        'Outside of nursing school, how do these focus and restlessness issues show up at home or at your part-time job?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'My apartment is chaotic, I forget to pay bills on time, and I make small mistakes at the pharmacy counter.',
        open: 'Oh, it is everywhere. At my part-time pharmacy tech job I misplace prescription baskets unless I follow strict trays, and at home I got my electricity shut off twice—not from lack of money, just forgetting to open the emails—plus I have burned two pots boiling pasta because I wandered off.',
      },
      revealedClues: [
        {
          id: 'clue-multi-setting',
          label: 'Cross-setting impairment: nursing clinicals, pharmacy tech job, and home bills/cooking',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-adhd-combined'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms DSM-5-TR Criterion C/D (symptoms present in >=2 settings and clearly interfering with functioning).',
    },
    {
      id: 'q-hpi-task-patterns',
      category: 'HPI & Symptoms',
      promptText:
        'Are there certain activities where you actually focus intensely, versus tasks where your attention completely evaporates?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I focus great during high-energy ER simulations, but crash on long care-plan paperwork.',
        open: 'Yes! During an urgent code-blue simulation I am locked in and calm—everyone thinks I am amazing. Give me a ten-page APA nursing care plan or quiet reading, and I read the same paragraph five times while checking four browser tabs.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Illustrates classic interest/novelty-based attention regulation (hyperfocus vs. executive paralysis) typical of ADHD.',
    },
    {
      id: 'q-hpi-leading-recent',
      category: 'HPI & Symptoms',
      promptText:
        'So your focus problems basically started out of nowhere this semester just because nursing school is harder than undergrad?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded:
          'No, like I said, I have dealt with this since elementary school.',
        open: 'No, definitely not out of nowhere—if you read my second-grade report cards, it is the exact same brain, just finally hitting a wall where cramming cannot save me.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Assuming adult-onset situational stress overlooks lifelong neurodevelopmental trajectory.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-hypomania-diff',
      category: 'Mood & Mania',
      promptText:
        'Sometimes high energy, fast talking, and restlessness can look like mood highs—do these traits come in distinct four-day bursts where you barely sleep, or have you always been this wired baseline?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'No bursts at all—it is just how my brain has run every single day since childhood.',
        open: 'Always baseline, zero episodic highs. I do not get four-day stretches where I sleep three hours and feel euphoric or grandiose. Honestly, once I finally get into bed I sleep a solid seven to eight hours—my mind just runs fast all day, every year.',
      },
      revealedClues: [
        {
          id: 'clue-no-hypomania',
          label: 'Chronic non-episodic trait with normal 7–8 hr sleep; no decreased need for sleep/grandiosity (rules out Bipolar II)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-adhd-combined'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Differential: ADHD vs. Bipolar II Hypomania',
      clinicalRationale:
        'Essential differential: ADHD is chronic and trait-like from childhood with normal sleep need; Bipolar II hypomania is episodic (>=4 days) with decreased need for sleep and mood elevation.',
    },
    {
      id: 'q-mood-gad-diff',
      category: 'Mood & Mania',
      promptText:
        'Do you feel anxious and worried all day about everything, or does your anxiety show up mainly because you forgot deadlines or lost track of things?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Mostly I only stress out after realizing I missed a deadline or misplaced something.',
        open: 'That is the funny thing—I am not a natural worrier at all! I only panic when I check my planner and realize a clinical reflection was due two hours ago. When my schedule is clear, I feel totally relaxed.',
      },
      revealedClues: [
        {
          id: 'clue-no-primary-gad',
          label: 'Anxiety is strictly secondary to missed deadlines/forgetting (rules out primary GAD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-adhd-combined'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes secondary organizational anxiety in ADHD from pervasive uncontrollable worry in GAD.',
    },
    {
      id: 'q-mood-depression-diff',
      category: 'Mood & Mania',
      promptText:
        'Aside from feeling frustrated about clinical probation, have you felt persistently depressed, hopeless, or lost joy in hobbies and friends?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No, I am discouraged about school, not depressed overall.',
        open: 'I had a good cry after my clinical warning meeting, sure, but I still love hanging out with my partner Sam, playing intramural soccer, and cooking tacos on Sundays. My appetite and energy are totally normal.',
      },
      revealedClues: [
        {
          id: 'clue-no-mdd',
          label: 'Preserved joy, appetite, and energy; no Major Depressive Episode (rules out MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-adhd-combined'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Major Depressive Disorder causing secondary poor concentration.',
    },
    {
      id: 'q-mood-rejection',
      category: 'Mood & Mania',
      promptText:
        'How hard do you take criticism from clinical preceptors—does one correction knock you off balance emotionally?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'It stings way more than it should because I feel like I am letting everyone down again.',
        open: 'Ugh, yes—when my instructor pointed out a missing signature, I felt a sudden wave of shame because I have been hearing "you have so much potential if you just tried harder" since I was seven.',
      },
      revealedClues: [],
      mseUpdate: 'Expression softens with visible relief when lifelong shame over "potential" is validated.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Validates cumulative emotional toll of unrecognized ADHD without misdiagnosing mood disorder.',
    },
    {
      id: 'q-mood-dismissive-trap',
      category: 'Mood & Mania',
      promptText:
        'Nursing school is hard for everyone—maybe you just lack self-discipline and need to try harder with a paper planner before asking for medication?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Yeah, I have heard "just buy a planner" my whole life. I own six empty ones.',
        open: 'Honestly, hearing "just try harder" from a clinician hurts—I stayed up till midnight color-coding three planners that I lost by Wednesday. I am not lazy; I am trying twice as hard just to stay afloat.',
      },
      revealedClues: [],
      mseUpdate: 'Stops bouncing leg briefly, crosses arms, and looks deflated and guarded.',
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Moralizing executive dysfunction as laziness reinforces stigma and breaks therapeutic rapport.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Feeling like you are failing something you worked so hard for can be crushing—have you had any thoughts of hurting yourself or wishing you weren\'t here?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never—not at all. Even on my worst clinical day, I just feel frustrated and determined to figure out how my brain works, never suicidal.',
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
      pivotTitle: 'Suicide & Self-Harm Risk Screen',
      clinicalRationale:
        'Mandatory safety assessment in every psychiatric evaluation, especially during acute academic failure/probation.',
    },
    {
      id: 'q-safety-impulsivity',
      category: 'Safety & Risk',
      promptText:
        'Has impulsivity or distraction ever put you in physical danger—like driving accidents, speeding tickets, or unsafe risks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Just two minor parking lot bumper scrapes from getting distracted, nothing dangerous.',
        open: 'No reckless stunts or substance risks, thankfully—though I have bumped two parked cars backing out while mentally rehearsing a grocery list, and I get impatient in traffic.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Evaluates real-world impulsive/inattentive safety risks such as distracted driving.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you motivated and supported while sorting this out?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'My partner Sam, my mom, and wanting to be a great nurse.',
        open: 'My partner Sam is super patient and reminds me of my strengths, my mom checks on me constantly, and I genuinely love taking care of patients—I just need the right tools.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms strong protective factors and outpatient safety.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you had any past self-harm, access to firearms, or thoughts of harming anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for suicidal ideation first.',
      },
      responses: {
        guarded: 'No to all of those.',
        open: 'No past self-harm, no firearms at home, and never any thoughts of hurting anyone.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes lethal means and violence screening.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever been through traumatic events that cause nightmares, flashbacks, or zoning out from feeling overwhelmed?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No trauma or flashbacks. My mind just jumps to other topics.',
        open: 'No trauma history, nightmares, or dissociation—when I zone out in class, it is not from fear, it is just my brain chasing a random tangent about weekend groceries.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out PTSD-related hyperarousal and dissociative inattention mimicking ADHD.',
    },
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever heard voices, seen things others could not see, or felt like people were controlling your thoughts?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No, never anything like that. Just my own noisy inner monologue.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychotic processes interfering with attention and speech.',
    },
    {
      id: 'q-psych-ocd-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'When you double-check med carts or lose track of tasks, is it driven by intrusive obsessive fears or rituals, or pure forgetfulness?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Pure forgetfulness—no rituals or obsessive fears.',
        open: 'Pure forgetfulness! I wish I had neat checking rituals—instead I forget whether I grabbed alcohol swabs ten seconds after walking out of the med room.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates working-memory lapses in ADHD from compulsive checking in OCD.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-cardiac-screen',
      category: 'Medical & Substance',
      promptText:
        'If we ever consider ADHD medications down the road, safety comes first: have you ever had fainting spells, chest pain with exercise, heart palpitations, a murmur, or anyone in your family die suddenly young?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      responses: {
        guarded:
          'No fainting, chest pain, or heart issues, and nobody in my family died young.',
        open: 'No chest pain, fainting, palpitations, or heart murmurs—I run three miles twice a week with zero trouble. Nobody in my family has congenital heart issues, arrhythmias, or sudden unexplained death.',
      },
      revealedClues: [
        {
          id: 'clue-cardiac-clear',
          label: 'Negative personal/family cardiac history (no syncope, exertional chest pain, or sudden death <50)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Pre-Stimulant Cardiac Safety Screen',
      clinicalRationale:
        'AHA/AAP/APA guidelines require personal and family sudden-cardiac-death screening before considering stimulant pharmacotherapy.',
    },
    {
      id: 'q-med-substance-screen',
      category: 'Medical & Substance',
      promptText:
        'Have you ever tried someone else\'s Adderall or Ritalin to study, or used cannabis, cocaine, alcohol, or heavy caffeine?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      unlockConditions: {
        minRapport: 50,
        hint: 'Build solid rapport (50+) for honest disclosure about study drugs and substances.',
      },
      responses: {
        guarded:
          'Never took anyone else\'s pills. Just coffee and maybe one drink a month.',
        open: 'Honestly, people offered me Adderall during anatomy finals and I always said no—especially as a nursing student, I would never risk my license. I drink two cups of iced coffee in the morning, maybe one beer a month, and zero cannabis or street drugs.',
      },
      revealedClues: [
        {
          id: 'clue-substance-clear',
          label: 'Denies non-prescribed stimulant misuse, cannabis, or heavy alcohol (rules out Stimulant Use Disorder)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-adhd-combined'],
          rulesOutDiagnoses: ['dx-sud-stimulant'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Screens for substance-induced inattention and stimulant diversion/misuse risk before diagnosing ADHD or prescribing controlled medications.',
    },
    {
      id: 'q-med-medical-mimics',
      category: 'Medical & Substance',
      promptText:
        'How is your physical health—any loud snoring or daytime sleep apnea symptoms, thyroid issues, anemia, or past concussions?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No snoring, concussions, or thyroid problems; normal physical four months ago.',
        open: 'My nursing school physical four months ago had normal CBC and thyroid labs. Sam says I sleep quietly without snoring or gasping, and I have never had a concussion.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out sleep-disordered breathing, iron-deficiency anemia, hypothyroidism, and TBI.',
    },
    {
      id: 'q-med-medications',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily prescriptions, allergy meds, or workout supplements?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No daily prescriptions—just a multivitamin when I remember to take it.',
        open: 'None—just a gummy multivitamin sitting by my toothbrush, which I forget half the week anyway.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out medication-induced cognitive fog (e.g., sedating antihistamines) or interactions.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What brand of stethoscope and scrub top color does your nursing program require?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Navy scrubs and a Littmann... why?',
        open: 'Navy scrubs, though honestly losing my Littmann three times this semester has nothing to do with the color.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant school-uniform trivia wastes clinical evaluation time.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-genetics',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family—parents or siblings—have ADHD, learning differences, or similar lifelong restlessness?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My older brother was diagnosed with ADHD in fourth grade.',
        open: 'Yes! My older brother got diagnosed with hyperactive ADHD at age nine because he could not sit in his desk—since I was quiet in class and daydreamed, nobody caught mine. My dad paces on phone calls and loses his keys daily too.',
      },
      revealedClues: [
        {
          id: 'clue-family-adhd',
          label: 'Strong family history: brother diagnosed with childhood ADHD; father with hyperactive traits',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-adhd-combined'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'ADHD has ~70–80% heritability; missed childhood diagnosis in quieter/bright learners is classic when sibling had overt hyperactivity.',
    },
    {
      id: 'q-fam-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Would your mom or partner Sam be willing to fill out a brief symptom form—and can you bring in those saved elementary report cards?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-childhood'],
        hint: 'Ask about childhood report cards first.',
      },
      responses: {
        guarded: 'Sure, my mom has the folder in her attic and Sam would definitely help.',
        open: 'Absolutely—my mom actually texted me a photo of my second-grade report card yesterday when I told her I was coming here, and Sam can fill out a collateral checklist tonight.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Secures objective collateral documentation to corroborate childhood onset and adult cross-setting impairment.',
    },
    {
      id: 'q-fam-nursing-accommodations',
      category: 'Psychosocial & Family',
      promptText:
        'What has your clinical advisor said about your probation timeline—what supports might help you succeed safely on the unit?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'She gave me four weeks to show improvement with med-pass organization and care plans.',
        open: 'My advisor actually cares—she gave me four weeks on a remediation plan and said if I have a formal diagnosis, disability services can give me quiet exam rooms and structured clinical check-off sheets.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies academic accommodation pathways alongside clinical care.',
    },
    {
      id: 'q-fam-treatment-goals',
      category: 'Psychosocial & Family',
      promptText:
        'What are your thoughts on treatment options—like executive-function coaching, non-stimulants, or extended-release medication if the full evaluation confirms ADHD?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        minRapport: 54,
        hint: 'Build solid rapport (54+) before collaborative treatment planning.',
      },
      responses: {
        guarded:
          'I just want whatever is safe and effective so I do not drop out of nursing school.',
        open: 'I want to do this thoroughly—bring my report cards, get coaching on systems that stick, and if medication is appropriate, learn about safe long-acting options without affecting my nursing license or heart.',
      },
      revealedClues: [],
      mseUpdate: 'Nods eagerly and jots a reminder note on their hand with a relieved smile.',
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes collaborative expectations around multimodal ADHD management and safety monitoring.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Diagnostic verification, pre-treatment safety screening, and multimodal planning',
    patientPushback:
      '"I am on clinical probation right now and could get dismissed if I mess up another med pass. Can we just skip digging up old elementary report cards and start a fast-acting focus pill today?"',
    options: [
      {
        id: 'close-c12-therapeutic',
        text: '"I hear how urgent clinical probation feels right now, Jordan, and I want to help you succeed safely. Reviewing your childhood school records, checking baseline heart and substance screens, and pairing an extended-release option with executive coaching gives us the safest, strongest long-term plan."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay, that makes sense, especially since I know cardiac checks matter before starting stimulants. I actually still have my second-grade report cards at home and I am ready to try coaching too."',
        feedback:
          'Empathizes with acute academic pressure while upholding DSM-5-TR childhood-onset verification, mandatory pre-stimulant cardiac/UDS screening, and multimodal care (extended-release stimulant + executive-function CBT/coaching).',
      },
      {
        id: 'close-c12-jargon',
        text: '"Strict diagnostic guidelines mandate documented symptom onset prior to age twelve across two functional settings before initiating catecholaminergic pharmacotherapy, alongside mandatory hemodynamic clearance and toxicology screening to exclude structural cardiac vulnerability and short-acting diversion liability."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Uh, okay, I guess that sounds like standard policy, though it feels like you are mainly worried I am trying to misuse pills."',
        feedback:
          'Overly technical phrasing sounds defensive and suspicious rather than partnering with the student around safe, thorough evaluation.',
      },
      {
        id: 'close-c12-acquiescent',
        text: '"Since your nursing probation deadline is this close and you clearly know medications as a pharmacy tech, we can skip the school records and baseline screening today and start a high-dose immediate-release focus pill so you can get through clinicals."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank you so much, I will pick that up after clinic." (Bypasses essential ADHD onset verification, cardiac/UDS safety clearance, and diversion safeguards.)',
        feedback:
          'Prescribing high-dose immediate-release stimulants without childhood onset verification, cardiovascular screening, or UDS violates safe prescribing standards for adult ADHD.',
      },
    ],
  },
};
