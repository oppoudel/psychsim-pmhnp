import { ClinicalCase } from '../../types/clinical';

export const case45StimulantUseDisorder: ClinicalCase = {
  id: 'case-45-stimulant-use-disorder',
  caseNumber: 45,
  title:
    '"I\'ve been using street Adderall to pull doubles, and now I crash for two days straight"',
  difficulty: 'Intermediate',
  estimatedMinutes: 19,
  timeBudgetMinutes: 27,
  clinicalDomainTag: 'Stimulant Use Disorder & Crash Risk Assessment',
  chiefComplaint:
    '"I started buying Adderall off a buddy nine months ago to survive double shifts, and now I run three-day streaks followed by two-day crashes where I barely get out of bed."',
  patientProfile: {
    name: 'Devon Brooks',
    age: 31,
    pronouns: 'he/him',
    occupation: 'Rideshare & Same-Day Logistics Driver',
    setting: 'Outpatient Behavioral Health & Primary Care Integrated Clinic',
    vitals: {
      bp: '146/90 mmHg',
      hr: '104 bpm',
      rr: '18/min',
      temp: '98.7°F (37.1°C)',
      spo2: '99% RA',
      weight: '156 lbs (down 14 lbs in 9 months)',
      bmi: '21.8',
    },
    initialMSE: {
      appearance: 'Hoodie and jeans, noticeably thin with gaunt cheeks, tired eyes, picking at dry lips',
      behavior: 'Mildly fidgety, tapping sneaker, polite but initially guarded about pill source',
      speech: 'Slightly rapid when explaining work stress, normal volume, coherent',
      mood: '"Wiped out and jittery at the same time"',
      affect: 'Anxious, mildly dysphoric, self-critical when discussing crashes',
      thoughtProcess: 'Linear, goal-directed',
      thoughtContent: 'Preoccupied with debt and work hours; denies fixed delusions outside of binge tail-ends',
      perceptions: 'Denies current hallucinations today; endorses transient binge-linked paranoia',
      cognition: 'Alert and oriented x4; intact orientation, mildly slowed recall on fatigue',
      insightJudgment: 'Fair; recognizes binge-crash cycle is spiraling, though hopes for prescription Adderall',
    },
  },
  screeningTools: [
    {
      id: 'scr-c45-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '15 / 27',
      severity: 'Moderately severe depressive symptoms during post-binge crashes',
      status: 'positive',
      availability: 'intake',
      keyFindings: [
        'High endorsement of hypersomnia, severe fatigue, anhedonia, and worthlessness during 2-day crashes',
        'Item 9 (thoughts of being better off dead) = 1 (during crash days)',
      ],
      clinicalSignificance:
        'Captures dangerous catecholamine-depletion crash depression and flags crash-phase suicidal ideation rather than autonomous unipolar MDD.',
    },
    {
      id: 'scr-c45-dast10',
      toolName: 'Drug Abuse Screening Test-10',
      abbreviation: 'DAST-10',
      score: '8 / 10',
      severity: 'Severe drug-related problems (Stimulant Use Disorder, Severe)',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Escalating daily pressed pill use with tolerance, 3-day binges, and inability to cut down',
        'Financial strain, hazardous driving while sleep-deprived, and blackouts/paranoia',
        'Withdrawal crashes causing marked occupational and emotional impairment',
      ],
      clinicalSignificance:
        'Confirms Severe Stimulant Use Disorder (F15.20) and supports contingency management, CBT, and fentanyl harm reduction.',
    },
    {
      id: 'scr-c45-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale',
      abbreviation: 'C-SSRS',
      score: '2 / 6 (Moderate Risk)',
      severity: 'Crash-associated suicidal ideation without active plan or intent',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Endorses active thoughts of wishing to die during intense post-binge crashes',
        'Denies specific plan, preparatory actions, or active intent today',
        'Strong protective ties to mother and younger sister',
      ],
      clinicalSignificance:
        'Stimulant withdrawal crashes carry heightened impulsive suicide risk, necessitating structured safety planning and close outpatient follow-up.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Harm reduction, cardiovascular safety, and stimulant prescribing boundary',
    patientPushback:
      '"Look, I only buy street pills because I cannot afford to lose driving shifts. If you just write me a clean prescription for real Adderall today, I will not have to buy off the street anymore."',
    options: [
      {
        id: 'close-c45-therapeutic',
        text: '"I hear how much financial pressure you are under to keep your driving shifts without losing income. With your blood pressure at 146 over 90, racing heart, and chest tightness, prescribing Adderall today would put your heart at real risk—so let\'s check an ECG and labs, set you up with fentanyl test strips and naloxone, plan for crashes, and connect you with recovery support."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          'Devon slumps back slightly and nods: "I hear you—my chest has been pounding hard lately and I did not think about fake pills having fentanyl. If you can help me get through the crashes and keep my heart safe, I am willing to try the program."',
        feedback:
          'Demonstrates non-judgmental motivational interviewing, maintains safe prescribing boundaries, and connects the patient to evidence-based SUD and cardiac care.',
      },
      {
        id: 'close-c45-dismissive',
        text: '"Writing Adderall to someone abusing street meth is illegal drug-seeking enablement, and you need to stop driving immediately before you kill somebody."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Devon zips his hoodie and stands up: "Alright, forget I came in—I am not sitting here getting lectured like a criminal."',
        feedback:
          'Shaming and confrontational language triggers immediate disengagement and blocks life-saving harm reduction.',
      },
      {
        id: 'close-c45-acquiescent',
        text: '"If getting a clean prescription stops you from buying pressed pills on the street, I can write a 30-day supply of Adderall XR 30 mg today as harm reduction."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Awesome, thanks—that takes a huge load off." (Exposes patient with hypertension/tachycardia and escalating stimulant misuse to acute cardiovascular and overdose risk.)',
        feedback:
          'Prescribing high-dose stimulants during active severe stimulant use disorder and hypertensive tachycardia is medically unsafe and contraindicated.',
      },
    ],
  },
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-stimulant-ud',
    keyRuleOutIds: ['dx-bipolar1', 'dx-mdd', 'dx-substance-psychosis'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-ecg-cardiac-labs',
      'wu-uds-fentanyl-hr',
      'wu-cm-cbt-mi',
      'wu-safety-plan-crash',
      'wu-avoid-rx-stimulant',
    ],
    teachingSummary:
      'Devon meets DSM-5-TR criteria for Stimulant Use Disorder, Severe (F15.20) driven by counterfeit pressed "Adderall" (illicit methamphetamine/amphetamine) escalating over 9 months: tolerance, failed cutbacks, cravings, financial/weight-loss toll (14 lbs), hazardous sleep-deprived driving, 3-day binges, and 2-day depressive/hypersomnic withdrawal crashes. Transient binge-end paranoia resolves after sleep, ruling out primary schizophrenia or autonomous Bipolar I mania. Priority management includes screening cardiovascular toxicity (BP 146/90, HR 104, palpitations -> STAT ECG, CMP, troponin if chest pain), crash-phase suicide safety planning, UDS + fentanyl test strip/naloxone harm reduction (counterfeit pressed pills carry high fentanyl risk), and evidence-based Contingency Management + CBT—never prescribing outpatient Adderall today.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-stimulant-ud',
      name: 'Stimulant Use Disorder, Severe',
      dsmCode: 'F15.20',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-bipolar1',
      name: 'Bipolar I Disorder, Rapid Cycling',
      dsmCode: 'F31.9',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Recurrent',
      dsmCode: 'F33.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-substance-psychosis',
      name: 'Primary Schizophrenia / Delusional Disorder',
      dsmCode: 'F20.9',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-adhd',
      name: 'Attention-Deficit/Hyperactivity Disorder, Adult',
      dsmCode: 'F90.2',
      category: 'Neurodevelopmental Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c45-pattern',
      group: 'Stimulant Use Disorder Criteria (6+ = Severe)',
      label: 'Escalating use (1 -> 4-5 pressed pills/day), tolerance, cravings, and failed attempts to cut down over 9 months',
      linkedClueIds: ['clue-c45-escalation-9mo', 'clue-c45-tolerance-cutback'],
    },
    {
      id: 'crit-c45-impairment',
      group: 'Functional & Physical Toll',
      label: '14-lb weight loss, rent debt, 3-day binges, and hazardous driving while severely sleep-deprived',
      linkedClueIds: ['clue-c45-binge-crash', 'clue-c45-hazardous-driving'],
    },
    {
      id: 'crit-c45-withdrawal',
      group: 'Stimulant Withdrawal Crash',
      label: '2-day post-binge crashes with hypersomnia, hyperphagia, severe anhedonia, and dark mood',
      linkedClueIds: ['clue-c45-crash-depression'],
    },
    {
      id: 'crit-c45-ruleouts',
      group: 'Differential Rule-Outs',
      label: 'Highs and paranoia strictly binge-locked (rules out Bipolar I mania & primary psychosis); no childhood ADHD',
      linkedClueIds: ['clue-c45-no-bipolar-adhd', 'clue-c45-transient-paranoia'],
    },
    {
      id: 'crit-c45-cardiac',
      group: 'Medical & Overdose Risk',
      label: 'Screened cardiac red flags (BP 146/90, HR 104, binge palpitations/chest tightness) & counterfeit fentanyl risk',
      linkedClueIds: ['clue-c45-cardiac-sx', 'clue-c45-pressed-meth'],
    },
    {
      id: 'crit-c45-safety',
      group: 'Crash-Phase Suicide Safety',
      label: 'Assessed crash-associated suicidal ideation, intent/plan, means, and protective family anchors',
      linkedClueIds: ['clue-c45-crash-si', 'clue-c45-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-ecg-cardiac-labs',
      label: 'Order STAT 12-lead ECG, CMP, CBC, TSH, and cardiac troponin/CK if exertional chest tightness persists',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Sympathomimetic hypertension (146/90), tachycardia (104), and binge chest tightness warrant immediate screening for stimulant-induced arrhythmia, ischemia, or cardiomyopathy.',
    },
    {
      id: 'wu-uds-fentanyl-hr',
      label: 'Obtain Urine Drug Screen (with expanded fentanyl/methamphetamine) and provide naloxone + fentanyl test strips',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Counterfeit pressed "Adderall 30s" frequently contain methamphetamine and lethal fentanyl cross-contamination; harm reduction saves lives.',
    },
    {
      id: 'wu-cm-cbt-mi',
      label: 'Initiate Contingency Management (CM) + CBT/Motivational Interviewing intensive outpatient SUD referral',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Contingency Management combined with CBT is the strongest evidence-based first-line treatment for Stimulant Use Disorder.',
    },
    {
      id: 'wu-safety-plan-crash',
      label: 'Complete Stanley-Brown Safety Plan targeting post-binge crash hours, advise against unsafe driving, and schedule 1-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Targets the highest-risk suicidal window (48-hour catecholamine-depletion crash) and addresses road-safety liability.',
    },
    {
      id: 'wu-avoid-rx-stimulant',
      label: 'Defer outpatient stimulant prescription (no Adderall today) and coordinate primary care BP monitoring',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Maintains safe medical boundaries given severe active stimulant misuse, tachycardia, and uncontrolled hypertension.',
    },
    {
      id: 'wu-prescribe-adderall',
      label: 'Prescribe Adderall XR 30 mg daily today as clean "replacement therapy" for driving shifts',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: prescribing scheduled amphetamines to a patient in active severe stimulant misuse with BP 146/90 and HR 104 risks hypertensive crisis, arrhythmia, and diversion.',
    },
    {
      id: 'wu-antipsychotic-depot',
      label: 'Initiate long-acting injectable paliperidone for primary schizophrenia',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Paranoia occurred strictly during multi-day stimulant binges and resolved completely with sleep; does not indicate primary psychotic disorder.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c45-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Devon, I appreciate you coming in and being straight with me. Walk me through how the "Adderall" started nine months ago and what a typical week looks like for you now.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Started taking one orange pill a day nine months ago for driving doubles. Lately it takes a lot more and I crash hard.',
        open: 'Nine months ago my buddy gave me one orange 30 mg pill so I could finish a 14-hour logistics shift. It worked like magic at first. Now I am up to four or five pills a day on three-day runs, then my body shuts down for two days straight.',
      },
      revealedClues: [
        {
          id: 'clue-c45-escalation-9mo',
          label: '9-month escalation from 1 pill to 4-5 pressed pills/day in 3-day binges',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Unfolds arms slightly and speaks more candidly after non-judgmental opening.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: '9-Month Escalation & Use Pattern',
      clinicalRationale:
        'Non-judgmental open inquiry establishes rapport and documents rapid dose escalation and tolerance.',
    },
    {
      id: 'q-c45-hpi-binge-crash',
      category: 'HPI & Symptoms',
      promptText:
        'Describe those three-day streaks and the two-day crashes in detail—what happens to your sleep, energy, and eating during each phase?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c45-hpi-open'],
        hint: 'Start with his overall 9-month timeline first.',
      },
      responses: {
        guarded:
          'I barely sleep for three days, then sleep sixteen hours a day for two days and eat everything in sight.',
        open: 'Monday through Wednesday I stay wired, skip meals, and drive nonstop until my supply runs out. Then Thursday and Friday I crash—sleeping sixteen hours straight, waking up starving for carbs, feeling empty like lead, and canceling all my shifts.',
      },
      revealedClues: [
        {
          id: 'clue-c45-binge-crash',
          label: 'Classic 3-day stimulant binge followed by 2-day hypersomnia/hyperphagia crash cycle',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Binge-Crash Withdrawal Pattern',
      clinicalRationale:
        'Documents DSM-5-TR stimulant withdrawal (dysphoria, fatigue, vivid dreams/hypersomnia, increased appetite) tightly coupled to binge cessation.',
    },
    {
      id: 'q-c45-hpi-tolerance',
      category: 'HPI & Symptoms',
      promptText:
        'Have you tried cutting back or taking a break on your own—and how much time, money, and craving goes into getting the pills?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I tried quitting twice last month, lasted three days, and went right back. I am behind on rent.',
        open: 'Three times I flushed half a bag on Sunday swearing I was done, and by Tuesday morning the cravings and exhaustion pulled me right back to my guy\'s house. I am two months behind on rent because I spend $400 a week on pills.',
      },
      revealedClues: [
        {
          id: 'clue-c45-tolerance-cutback',
          label: 'Failed quit attempts x3, intense cravings, and $400/wk spending causing rent arrears',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes core SUD criteria: unsuccessful efforts to cut down, craving, and major financial/role impairment.',
    },
    {
      id: 'q-c45-hpi-weight-sleep',
      category: 'HPI & Symptoms',
      promptText:
        'I noticed your chart shows a 14-pound weight drop—have you noticed appetite loss, teeth grinding, or skin picking too?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Lost fourteen pounds since summer and my jaw stays sore from clenching.',
        open: 'Fourteen pounds gone since summer because I forget to eat for two days on a run, my molars ache from grinding my teeth while driving, and my lips stay chapped raw.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Corroborates physical stigmata of chronic stimulant toxicity (weight loss, bruxism, dehydration).',
    },
    {
      id: 'q-c45-hpi-adhd-childhood',
      category: 'HPI & Symptoms',
      promptText:
        'Going back to elementary and high school—did you ever struggle with ADHD, restlessness, or trouble focusing before age twelve?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No, I did fine in school and played varsity track without any meds.',
        open: 'No ADHD growing up at all—I got solid Bs in high school, finished my associate degree, and never needed stimulants until I started chasing double-shift bonuses nine months ago.',
      },
      revealedClues: [
        {
          id: 'clue-c45-no-adhd-hx',
          label: 'No childhood ADHD history prior to age 12; stimulant started solely for double-shift endurance',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: ['dx-adhd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out undiagnosed childhood-onset ADHD as an underlying justification for stimulant prescribing.',
    },
    {
      id: 'q-c45-hpi-leading-adhd',
      category: 'HPI & Symptoms',
      promptText:
        'Since Adderall helps you stay awake and focus on shifts, sounds like you mainly have undiagnosed adult ADHD and just need a legal prescription?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded:
          'I mean, yes, that is what I was hoping you would write today.',
        open: 'Yeah, that is what I keep telling myself—though deep down I know four or five pills a day for three days straight is not normal ADHD treatment.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Colluding with an unsubstantiated ADHD narrative encourages inappropriate controlled-substance prescribing.',
    },

    // Mood & Mania (4)
    {
      id: 'q-c45-mood-crash-dep',
      category: 'Mood & Mania',
      promptText:
        'Tell me what your mood feels like during those two-day crashes compared to when you have stayed completely off pills for a week.',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'During crashes I feel completely hollow and hopeless, then by day four I feel okay again.',
        open: 'During the two-day crash, everything feels gray and pointless—nothing brings me joy and I beat myself up for wrecking my finances. When I made it six days clean last month, my mood actually bounced back by day five.',
      },
      revealedClues: [
        {
          id: 'clue-c45-crash-depression',
          label: 'Severe anhedonia/hopelessness occurs strictly during 48-hour crashes and clears by day 5 clean',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes substance-induced crash mood pattern vs. autonomous Major Depressive Disorder.',
    },
    {
      id: 'q-c45-mood-bipolar-ro',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had a multi-day high—sleeping only three hours, racing thoughts, feeling unstoppable—at a time when you were NOT taking any pills?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Never—only when I am taking pills.',
        open: 'Never once in my life without pills. Before nine months ago, I slept eight hours a night and had a totally steady, even temperament.',
      },
      revealedClues: [
        {
          id: 'clue-c45-no-bipolar-adhd',
          label: 'Zero autonomous manic/hypomanic episodes off stimulants (rules out Bipolar I)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Bipolar I Disorder by proving elevated/sleepless periods occur exclusively during stimulant intoxication.',
    },
    {
      id: 'q-c45-mood-irritability',
      category: 'Mood & Mania',
      promptText:
        'Do you get unusually irritable, snappy, or agitated on day two or three of a binge?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Yeah, I snap at slow drivers and horn honks by day three.',
        open: 'Definitely—by day three without sleep every red light makes my blood boil, and I snapped at my sister over a simple text last week.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents interpersonal friction and intoxication-related affective lability.',
    },
    {
      id: 'q-c45-mood-anxiety',
      category: 'Mood & Mania',
      promptText:
        'Were you struggling with panic attacks or severe anxiety before you started taking these pills?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, just normal money stress before.',
        open: 'Not really—normal rent worry after my transmission needed work, which is why I took extra shifts, not panic disorder.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Excludes pre-existing primary anxiety disorder.',
    },

    // Safety & Risk (5)
    {
      id: 'q-c45-safety-si',
      category: 'Safety & Risk',
      promptText:
        'During those heavy two-day crashes when everything feels gray and hopeless, have you had thoughts of hurting yourself or wishing you would not wake up?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c45-hpi-open'],
        hint: 'Build initial alliance around his story before asking sensitive suicide questions.',
      },
      responses: {
        guarded:
          'Sometimes on crash Fridays I wish I could just disappear for a while.',
        open: 'Last Friday during my crash, I stared at the ceiling for three hours thinking my family would be better off without me and wishing I would just not wake up. It scares me because I feel totally different once I sleep it off.',
      },
      revealedClues: [
        {
          id: 'clue-c45-crash-si',
          label: 'Active/passive suicidal ideation during 48-hour post-binge crashes ("family better off without me")',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Lowers gaze and rubs forehead while admitting Friday crash suicidal thoughts.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Crash-Phase Suicidal Ideation Screen',
      clinicalRationale:
        'Stimulant withdrawal crashes create acute dopamine depletion and severe impulsive suicide risk that must be screened explicitly.',
    },
    {
      id: 'q-c45-safety-intent',
      category: 'Safety & Risk',
      promptText:
        'When those Friday crash thoughts hit—or right now today—have you ever made a plan, had intent to act, or had access to firearms?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-c45-safety-si'],
        hint: 'Screen for crash suicidal ideation first.',
      },
      responses: {
        guarded:
          'No plan, no past attempts, and no guns in my apartment.',
        open: 'Never made a plan, no past attempts, and zero firearms in my apartment. Right now today I want help getting off this rollercoaster, not to end my life.',
      },
      revealedClues: [
        {
          id: 'clue-c45-no-plan-means',
          label: 'No suicidal plan, active intent, prior attempts, or firearm access',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Completes C-SSRS stratification (ideation without plan/intent/lethal means) for outpatient safety planning.',
    },
    {
      id: 'q-c45-safety-driving',
      category: 'Safety & Risk',
      promptText:
        'As a rideshare and delivery driver, have you been driving passengers after being awake 48 hours—or nodded off/swerved at the wheel?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I drifted onto the rumble strips once last week coming off a double.',
        open: 'Last Wednesday night on hour fifty awake, I drifted onto the highway rumble strips with a passenger in the back seat and woke up terrified. That is actually what pushed me to book this appointment.',
      },
      revealedClues: [
        {
          id: 'clue-c45-hazardous-driving',
          label: 'Physically hazardous driving (drifted onto rumble strips at hour 50 awake with passenger)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Documents DSM-5-TR recurrent use in physically hazardous situations and addresses immediate public/patient motor-vehicle safety.',
    },
    {
      id: 'q-c45-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you anchored during those dark crash days—who or what matters most to you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My mom and my younger sister live nearby.',
        open: 'My mom and my little sister Brianna—Brianna calls me every Sunday and I promised to help her move into her first apartment next month. I cannot let them down.',
      },
      revealedClues: [
        {
          id: 'clue-c45-protective',
          label: 'Strong protective factors: close mother and younger sister Brianna, upcoming family plans',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles faintly and sits up straighter when talking about his sister Brianna.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies key protective relationships to anchor the Stanley-Brown safety plan.',
    },
    {
      id: 'q-c45-safety-violence',
      category: 'Safety & Risk',
      promptText:
        'Even when irritable or suspicious on day three of a binge, have you ever threatened anyone or felt urges to hurt someone?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never threatened or hurt anybody.',
        open: 'Never—when I get suspicious on day three I just lock my apartment door and pull the blinds, I never confront anyone.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of aggressive or violent behavior during transient binge paranoia.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-c45-psych-paranoia',
      category: 'Psychosis & Trauma',
      promptText:
        'On day two or three without sleep, have you ever felt paranoid—like people or cars were watching or following you—and does it go away after you sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate rapport so he feels safe disclosing transient paranoia.',
      },
      responses: {
        guarded:
          'Sometimes late on day three I worry unmarked cars are tailing me, then after I sleep it is gone.',
        open: 'Yes—twice last month on night three, I got convinced black SUVs on the interstate were following my car and checked my blinds at home. As soon as I slept twelve hours, I realized it was just the pills and sleep deprivation.',
      },
      revealedClues: [
        {
          id: 'clue-c45-transient-paranoia',
          label: 'Transient persecutory paranoia strictly on day 3 of binges; resolves completely with sleep',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: ['dx-substance-psychosis'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Sleep-reversible binge paranoia distinguishes acute stimulant intoxication from primary schizophrenia or persistent psychosis.',
    },
    {
      id: 'q-c45-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Any hearing voices, seeing shadows out of the corner of your eye, or feeling bugs crawling on your skin during binges or today?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Sometimes faint shadows at hour sixty awake, nothing today.',
        open: 'Zero voices, no bugs on my skin, and nothing today at all—only brief corner-of-the-eye shadow flickers right before I finally pass out after three days awake.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for stimulant-induced perceptual disturbances and tactile formication.',
    },
    {
      id: 'q-c45-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you experienced past trauma, violence, or severe losses that might also be weighing on you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No major trauma or flashbacks.',
        open: 'Nothing like trauma or PTSD—honestly just financial stress after my dad had medical bills and my car broke down last winter.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for comorbid trauma driving self-medication.',
    },
    {
      id: 'q-c45-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you hearing voices right now telling you to run people off the road with your car?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Devon recoils: "Whoa—no! Why would you say something like that to me?!"',
        open: 'Devon looks angry and hurt: "Are you serious right now? I am trying to get help, not hurt anybody—that is a messed-up thing to accuse me of."',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Sensationalized, accusatory questioning ruptures alliance in substance-use evaluations.',
    },

    // Medical & Substance (5)
    {
      id: 'q-c45-med-pressed-source',
      category: 'Medical & Substance',
      promptText:
        'Those orange "Adderall" pills you buy—do they come from a pharmacy bottle, or are they loose pressed pills—and are you swallowing, snorting, or smoking them?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate trust before asking detailed drug-source and route questions.',
      },
      responses: {
        guarded:
          'Loose orange pills in a baggie. I swallow them, never used needles.',
        open: 'They are loose orange tablets stamped "30" from a guy in a ziplock bag—so I know deep down they are pressed street pills, probably meth. I only swallow them, never snorted, smoked, or injected.',
      },
      revealedClues: [
        {
          id: 'clue-c45-pressed-meth',
          label: 'Counterfeit pressed "Adderall 30" street tablets (likely methamphetamine; high fentanyl cross-contamination risk)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Counterfeit Pressed Pills & Overdose Risk',
      clinicalRationale:
        'Identifying pressed counterfeit tablets alerts the clinician to methamphetamine potency and lethal fentanyl cross-contamination risk.',
    },
    {
      id: 'q-c45-med-cardiac',
      category: 'Medical & Substance',
      promptText:
        'Your blood pressure is 146/90 and pulse is 104 today. Have you been having chest pain, tight pressure, racing skipped heartbeats, or shortness of breath?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      responses: {
        guarded:
          'My heart pounds hard and skips beats on day two, with a little chest tightness.',
        open: 'Yes—honestly, during my last binge two days ago my heart hammered so fast I felt dizzy climbing stairs, with tight pressure in my chest for ten minutes. That scared me almost as much as drifting on the highway.',
      },
      revealedClues: [
        {
          id: 'clue-c45-cardiac-sx',
          label: 'Binge-associated palpitations, exertional dizziness, and 10-min chest tightness (BP 146/90, HR 104)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Places hand briefly over sternum, looking visibly concerned about his heart rate.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Cardiovascular Toxicity & Vital Signs Screen',
      clinicalRationale:
        'Stimulant-related chest tightness, exertional dizziness, hypertension, and tachycardia mandate urgent ECG and cardiac risk workup.',
    },
    {
      id: 'q-c45-med-co-use',
      category: 'Medical & Substance',
      promptText:
        'Do you use anything else to help come down from the pills or during crashes—like alcohol, Xanax, opioids, cannabis, or vaping?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Just nicotine vapes and occasional beer. Never Xanax or opioids.',
        open: 'I vape nicotine constantly while driving and might have two beers on a Saturday off. No Xanax, no pain pills/opioids, and no weed because I get random logistics screenings sometimes.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for polysubstance co-use ("speedballing" with opioids/benzodiazepines) that alters withdrawal and overdose management.',
    },
    {
      id: 'q-c45-med-car-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What year, make, and trim level is the car you drive for rideshare?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'A 2019 Camry. Not sure why that matters.',
        open: 'It is a 2019 Camry—I am more worried about my heart pounding than my car\'s trim package.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant vehicle detail wastes OSCE time.',
    },
    {
      id: 'q-c45-med-family-cardiac',
      category: 'Medical & Substance',
      promptText:
        'Any personal or family history of high blood pressure, early heart attacks, seizures, or thyroid problems?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'My dad has high blood pressure. My own BP was normal a year ago.',
        open: 'My dad takes blood pressure pills in his fifties, and my own blood pressure was 118/76 at my physical last year before I started these pills. Never had seizures or thyroid issues.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms new-onset stimulant-induced hypertension compared against baseline 118/76 one year ago.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-c45-fam-readiness',
      category: 'Psychosocial & Family',
      promptText:
        'Between the close call on the highway, your chest tightness, and those dark crash days—what feels most important for you to change right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I want off the street pills without losing my apartment.',
        open: 'I want to stop the street pills before I wreck my car or my heart, honestly. I am just terrified that if I quit tomorrow I will be dead exhausted for two weeks and get evicted.',
      },
      revealedClues: [
        {
          id: 'clue-c45-motivation',
          label: 'High internal motivation to stop street pills; main barrier is fear of withdrawal/lost wages',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-stimulant-ud'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods earnestly, leaning forward to engage in collaborative planning.',
      rubricWeight: 'high',
      clinicalRationale:
        'Elicits change talk and identifies concrete socioeconomic barriers (fear of crash fatigue and rent loss) for motivational interviewing and case management.',
    },
    {
      id: 'q-c45-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Does your mom or sister know how hard things have gotten, or have you been hiding it from them?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I have been hiding it, though my sister noticed I lost weight.',
        open: 'I hid the pills from them out of shame, though Brianna asked last week why my face looked so thin. I think if I told her I needed help getting steady, she would have my back.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses secrecy vs. readiness to enlist family support in recovery.',
    },
    {
      id: 'q-c45-fam-schedule',
      category: 'Psychosocial & Family',
      promptText:
        'Could you shift to normal 8-hour daytime routes or get temporary financial/case-management help while we support your recovery?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I can drop the overnight doubles if I can talk to my dispatcher.',
        open: 'Yeah, the warehouse dispatcher actually prefers steady daytime drivers—I only grabbed overnight doubles to pay off that car repair faster, and now all that extra money goes straight to pills anyway.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Highlights the financial paradox of stimulant use and identifies an immediately actionable occupational change.',
    },
  ],
};
