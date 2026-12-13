import { ClinicalCase } from '../../types/clinical';

export const case01Bipolar2: ClinicalCase = {
  id: 'case-01-bipolar2',
  caseNumber: 1,
  title: '"I\'ve been feeling down and can\'t sleep"',
  difficulty: 'Foundational',
  estimatedMinutes: 15,
  timeBudgetMinutes: 20,
  clinicalDomainTag: 'Mood Disorders & Hypomania Screening',
  chiefComplaint:
    '"I\'ve felt completely drained and down for the past month, and I just want something like Zoloft to feel normal again."',
  patientProfile: {
    name: 'Elena Morales',
    age: 29,
    pronouns: 'she/her',
    occupation: 'Elementary School Art Teacher',
    setting: 'Outpatient Behavioral Health Clinic — New Intake',
    vitals: {
      bp: '116/74 mmHg',
      hr: '76 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '142 lbs',
      bmi: '22.9',
    },
    initialMSE: {
      appearance: 'Neat casual sweater, minimal makeup, mild dark under-eye circles',
      behavior: 'Calm, polite, slouched posture, limited spontaneous gestures',
      speech: 'Normal rate, soft volume, mild latency before answering',
      mood: '"Exhausted and flat"',
      affect: 'Restricted, mildly dysphoric, tearful at moments',
      thoughtProcess: 'Linear, coherent, goal-directed',
      thoughtContent: 'Preoccupied with guilt over missing work; denies overt delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; reports subjective "brain fog"',
      insightJudgment: 'Fair; actively seeking treatment but focused on starting an SSRI',
    },
  },
  screeningTools: [
    {
      id: 'scr-c01-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '17 / 27',
      severity: 'Moderately severe depression',
      status: 'positive',
      keyFindings: [
        'Daily depressed mood, anhedonia, fatigue, and disrupted sleep over 4 weeks',
        'Item 9 (thoughts of being better off dead) = 1 (several days)',
        'Significant functional difficulty in classroom teaching duties',
      ],
      clinicalSignificance:
        'Quantifies current Major Depressive Episode severity and flags passive suicidal ideation, though PHQ-9 alone cannot distinguish unipolar MDD from Bipolar II depression.',
    },
    {
      id: 'scr-c01-mdq',
      toolName: 'Mood Disorder Questionnaire',
      abbreviation: 'MDQ',
      score: '8 / 13 endorsed',
      severity: 'Positive bipolar spectrum screen (cutoff >= 7 with clustering)',
      status: 'positive',
      keyFindings: [
        'Endorses prior period of decreased need for sleep, rapid speech, racing thoughts, and excessive spending',
        'Multiple symptoms clustered during the same 5-day spring episode',
        'Moderate functional impact noted (spending debt, family concern)',
      ],
      clinicalSignificance:
        'Strongly supports Bipolar II Disorder and alerts the clinician to verify DIGFAST hypomania history before initiating SSRI monotherapy.',
    },
    {
      id: 'scr-c01-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '1 / 6 (Low-Moderate)',
      severity: 'Passive suicidal ideation without intent or plan',
      status: 'elevated',
      keyFindings: [
        'Item 1 positive: intermittent wish to fall asleep and not wake up',
        'Items 2-5 negative: no active suicidal thoughts, method, intent, or plan',
        'Item 6 negative: zero lifetime suicide attempts or preparatory behavior',
      ],
      clinicalSignificance:
        'Establishes moderate safety risk requiring structured Stanley-Brown safety planning and close 1-week follow-up rather than inpatient admission.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-bipolar2',
    keyRuleOutIds: ['dx-mdd', 'dx-hypothyroid', 'dx-gad'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-tsh-cbc-cmp',
      'wu-mood-stabilizer',
      'wu-avoid-ssri-mono',
      'wu-safety-plan',
      'wu-collateral',
    ],
    teachingSummary:
      'Elena meets DSM-5-TR criteria for Bipolar II Disorder, Current Episode Depressed (F31.81). She presents with a 4-week Major Depressive Episode and requests an SSRI, but careful DIGFAST follow-up uncovers a distinct 5-day hypomanic episode 8 months ago (3-hour sleep without fatigue, rapid speech, starting multiple projects, impulsive $3,200 spending) plus a maternal aunt with Bipolar I. Initiating SSRI monotherapy without a mood stabilizer risks precipitating mania or rapid cycling.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder, Current Episode Depressed',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-bipolar1',
      name: 'Bipolar I Disorder, Current Episode Depressed',
      dsmCode: 'F31.32',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-hypothyroid',
      name: 'Depressive Disorder Due to Hypothyroidism',
      dsmCode: 'F06.32',
      category: 'Medical Mimics',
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
      id: 'crit-mde-mood',
      group: 'SIGECAPS (Current MDE >= 2 wks)',
      label: 'Depressed mood & marked anhedonia for 4 weeks',
      linkedClueIds: ['clue-hpi-4wk', 'clue-anhedonia'],
    },
    {
      id: 'crit-mde-sleep',
      group: 'SIGECAPS (Current MDE >= 2 wks)',
      label: 'Initial/middle insomnia & daytime fatigue',
      linkedClueIds: ['clue-sleep-insomnia'],
    },
    {
      id: 'crit-mde-guilt',
      group: 'SIGECAPS (Current MDE >= 2 wks)',
      label: 'Excessive guilt & impaired concentration at work',
      linkedClueIds: ['clue-guilt-conc'],
    },
    {
      id: 'crit-hypo-sleep',
      group: 'DIGFAST (Prior Hypomania >= 4 days)',
      label: '5-day episode of decreased need for sleep (3 hrs/night, energized)',
      linkedClueIds: ['clue-hypo-sleep'],
    },
    {
      id: 'crit-hypo-speech',
      group: 'DIGFAST (Prior Hypomania >= 4 days)',
      label: 'Racing thoughts, pressured speech & increased goal-directed activity',
      linkedClueIds: ['clue-hypo-activity'],
    },
    {
      id: 'crit-hypo-impulsive',
      group: 'DIGFAST (Prior Hypomania >= 4 days)',
      label: 'Impulsive spending ($3,200 art supplies); observable change without psychosis/hospitalization',
      linkedClueIds: ['clue-hypo-spending', 'clue-no-hospital'],
    },
    {
      id: 'crit-safety-si',
      group: 'Safety & Family Risk',
      label: 'Assessed passive suicidal ideation, intent/plan, and protective factors',
      linkedClueIds: ['clue-passive-si', 'clue-protective'],
    },
    {
      id: 'crit-family-hx',
      group: 'Safety & Family Risk',
      label: 'Family history positive for Bipolar Disorder',
      linkedClueIds: ['clue-family-bipolar'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-tsh-cbc-cmp',
      label: 'Order TSH with reflex Free T4, CBC, CMP, and Urine Pregnancy Test',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Rules out hypothyroidism/anemia mimicking depression and establishes baseline renal/hepatic labs before mood stabilizer initiation.',
    },
    {
      id: 'wu-avoid-ssri-mono',
      label: 'Defer SSRI monotherapy (decline Zoloft alone) and provide psychoeducation on mood switching risk',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Antidepressant monotherapy in Bipolar II carries significant risk of affective switching, mixed features, and cycle acceleration.',
    },
    {
      id: 'wu-mood-stabilizer',
      label: 'Discuss evidence-based Bipolar II depression options (e.g., Quetiapine, Lurasidone, or Lamotrigine titration)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'First-line FDA/CANMAT options for bipolar depression stabilize mood without precipitating hypomania/mania.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete Stanley-Brown Safety Plan and schedule 1-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Addresses passive suicidal ideation proactively with coping strategies and close monitoring.',
    },
    {
      id: 'wu-collateral',
      label: 'Obtain release for collateral history from sister/partner and initiate mood charting',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Collateral corroborates subtle hypomanic episodes that patients often remember as "productive" rather than symptomatic.',
    },
    {
      id: 'wu-start-zoloft',
      label: 'Start Sertraline (Zoloft) 50 mg daily today per patient request',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated as monotherapy once Bipolar II hypomania is identified—risks precipitating mania or worsening agitation/SI.',
    },
    {
      id: 'wu-inpatient',
      label: 'Initiate involuntary inpatient psychiatric admission immediately',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Patient has passive SI only, zero intent/plan, intact reality testing, and strong protective factors; outpatient care with safety planning is appropriate.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in today, Elena. In your own words, what has life felt like over the past month?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Honestly, I am just wiped out. For the last month everything feels heavy, and I am dragging myself through each school day.',
        open: 'It feels like I am walking through wet cement. About four weeks ago my energy just crashed—I wake up dreading the alarm, I cry in my car during lunch, and even painting, which I usually love, feels pointless.',
      },
      revealedClues: [
        {
          id: 'clue-hpi-4wk',
          label: '4-week onset of pervasive depressed mood & severe fatigue',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar2', 'dx-mdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Voice softens; eyes well slightly when mentioning crying in her car.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Timeline Onset',
      clinicalRationale:
        'Starting with a warm, open-ended prompt builds alliance quickly and establishes the 4-week duration and functional toll.',
    },
    {
      id: 'q-hpi-anhedonia',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned teaching art—what happens right now when you try to do things you normally enjoy?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Begin with her open-ended story first.',
      },
      responses: {
        guarded:
          'I just do not feel like doing much after work. I come home and sit on the couch.',
        open: 'I have three half-finished canvases in my spare room and I cannot bring myself to touch a brush. Even seeing my friends feels like a chore I have to fake my way through.',
      },
      revealedClues: [
        {
          id: 'clue-anhedonia',
          label: 'Marked anhedonia & social withdrawal from previously enjoyed art',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar2', 'dx-mdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Evaluates core Criterion A2 (anhedonia) using the patient\'s own meaningful activities rather than checklist jargon.',
    },
    {
      id: 'q-hpi-sleep',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through a typical night of sleep right now—falling asleep, staying asleep, and how you feel in the morning.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I lie awake for an hour or two, then wake up around 3 a.m. and just stare at the ceiling.',
        open: 'I get in bed around 10, toss and turn until midnight worrying, wake up around 3 a.m. with my chest tight, and by 6:30 I feel like I got hit by a truck.',
      },
      revealedClues: [
        {
          id: 'clue-sleep-insomnia',
          label: 'Initial & middle insomnia with non-restorative sleep',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar2', 'dx-mdd', 'dx-gad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies sleep architecture during the current episode and provides a natural bridge to ask about periods of decreased need for sleep.',
    },
    {
      id: 'q-hpi-appetite-guilt',
      category: 'HPI & Symptoms',
      promptText:
        'How have your appetite, concentration, and thoughts about yourself been during these four weeks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I skip lunch a lot because I have no appetite, and I feel like I am letting my students down.',
        open: 'I have to force myself to eat dinner—nothing tastes like much. In staff meetings I lose the thread mid-sentence, and I keep beating myself up that I am a fraud who should not even be teaching.',
      },
      revealedClues: [
        {
          id: 'clue-guilt-conc',
          label: 'Poor appetite, impaired concentration, and excessive guilt',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar2', 'dx-mdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Looks down at hands and sighs when describing feeling like a fraud.',
      rubricWeight: 'high',
      clinicalRationale:
        'Completes neurovegetative and cognitive SIGECAPS criteria (appetite, concentration, worthlessness/guilt).',
    },
    {
      id: 'q-hpi-zoloft-why',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned hoping to start Zoloft today—what led you to think about that medication specifically?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      responses: {
        guarded:
          'A coworker takes it and said it helped her depression, so I figured I just need a prescription.',
        open: 'Two teachers at my school swear by Zoloft. I feel so desperate to function before parent-teacher conferences next month that I just wanted something fast and simple.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Validates her urgency and uncovers her expectations around SSRI treatment before discussing diagnostic alternatives.',
    },
    {
      id: 'q-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'It sounds like straightforward major depression—so you mainly just want me to write a refillable SSRI prescription today?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded:
          'I mean, yes, that is why I came here, though nobody has really asked me much else yet.',
        open: 'That is what I thought I needed, yes—though it feels a little rushed if we are not looking at the whole picture.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Prematurely anchoring on MDD and leading the patient toward an SSRI misses underlying bipolarity and weakens clinical rigor.',
    },

    // Mood & Mania (7) — core differential pivot
    {
      id: 'q-mood-highs-screen',
      category: 'Mood & Mania',
      promptText:
        'Before we decide on any medication, I always ask about the flip side of mood: have you ever had a stretch of several days where you felt unusually energized, wired, or way more "up" than normal?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore her current depressed symptoms before screening for past mood elevations.',
      },
      responses: {
        guarded:
          'Not really... well, sometimes I get really productive bursts where I catch up on everything, if that counts.',
        open: 'Actually, now that you ask—last spring, about eight months ago, I had this wild week where I felt electric. I thought I had finally unlocked my creativity, until I crashed hard afterward.',
      },
      revealedClues: [
        {
          id: 'clue-hypo-screen',
          label: 'History of distinct ~5-day "electric" high-energy episode 8 months ago',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar2'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Sits up straighter and offers a brief, wistful smile recalling last spring.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Screen for Past Hypomanic Episodes',
      clinicalRationale:
        'THE central diagnostic pivot: patients rarely volunteer past hypomania spontaneously because it felt productive or pleasant. Mandatory before prescribing an antidepressant.',
    },
    {
      id: 'q-mood-sleep-need',
      category: 'Mood & Mania',
      promptText:
        'During that productive stretch eight months ago, what happened with your sleep—were you tired, or did you feel like you barely needed sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-highs-screen'],
        hint: 'Screen for a past elevated mood/energy period first.',
      },
      responses: {
        guarded:
          'I stayed up late painting—maybe sleeping three or four hours—for a few nights in a row.',
        open: 'For five straight days I slept maybe three hours a night and woke up at 4 a.m. feeling completely charged, like I had mainlined espresso. I did not feel tired at all until day six.',
      },
      revealedClues: [
        {
          id: 'clue-hypo-sleep',
          label: '5 days of decreased need for sleep (3 hrs/night without fatigue)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar2'],
          rulesOutDiagnoses: ['dx-mdd', 'dx-gad'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Decreased Need for Sleep (DIGFAST)',
      clinicalRationale:
        'Decreased need for sleep (feeling rested on 3 hours) differentiates true hypomania from insomnia, where a patient feels exhausted.',
    },
    {
      id: 'q-mood-speech-thoughts',
      category: 'Mood & Mania',
      promptText:
        'During those five days, did people around you notice a difference in how fast you talked or how your thoughts were moving?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-highs-screen'],
        minRapport: 52,
        hint: 'Build moderate rapport and screen for the past elevated episode first.',
      },
      responses: {
        guarded:
          'My roommate told me I was talking a lot, which annoyed me a little.',
        open: 'My sister actually stopped by and asked if I was on something because I was talking so fast she could barely interrupt me. My brain had ten ideas firing at once and I started redesigning my classroom, launching an Etsy shop, and reorganizing my whole apartment.',
      },
      revealedClues: [
        {
          id: 'clue-hypo-activity',
          label: 'Pressured speech, flight of ideas, & surge in goal-directed projects',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar2'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Speech briefly quickens as she describes having ten ideas firing at once.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Establishes observable change in functioning (DSM-5-TR Criterion C/D for Hypomania) plus pressured speech and increased goal-directed activity.',
    },
    {
      id: 'q-mood-impulsive',
      category: 'Mood & Mania',
      promptText:
        'When you feel that revved up, do you ever make big decisions—like spending money, driving fast, or taking risks you normally wouldn\'t?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-highs-screen'],
        minRapport: 55,
        hint: 'Build trusting/engaged rapport (55+) after uncovering the elevated episode.',
      },
      responses: {
        guarded:
          'I bought some expensive art gear online, maybe spent a bit too much.',
        open: 'I put $3,200 on my credit card at 2 a.m. ordering bulk framing equipment for that Etsy shop I never opened. I am still paying that off—it is totally unlike me.',
      },
      revealedClues: [
        {
          id: 'clue-hypo-spending',
          label: 'Impulsive $3,200 credit card spree at 2 a.m. during episode',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar2'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents excessive involvement in activities with high potential for painful consequences (impulsive spending).',
    },
    {
      id: 'q-mood-severity-bipolar1',
      category: 'Mood & Mania',
      promptText:
        'Looking back at that episode or any others, were you ever hospitalized, unable to go to work, or out of touch with reality during a high period?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-highs-screen'],
        hint: 'First establish the prior elevated mood episode.',
      },
      responses: {
        guarded: 'No, I never went to the hospital or missed work then.',
        open: 'No, never hospitalized, and I actually taught all my classes that week—everyone just thought I was extra intense. Nothing bizarre or out of touch with reality happened.',
      },
      revealedClues: [
        {
          id: 'clue-no-hospital',
          label: 'No hospitalization, severe impairment, or psychosis during high (supports Hypomania over Mania)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar2'],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Distinguish Bipolar II vs. Bipolar I',
      clinicalRationale:
        'Differentiates Bipolar II (hypomania: >=4 days, no marked impairment, no psychosis, no hospitalization) from Bipolar I (mania).',
    },
    {
      id: 'q-mood-prior-episodes',
      category: 'Mood & Mania',
      promptText:
        'Have you ever been depressed like this before in your teens or twenties, or ever tried an antidepressant previously?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I had a low stretch in college, around age 21, that faded after a few months. Never took meds.',
        open: 'Yes, I had a similar dark slump my junior year of college that lasted two months, though I never saw anyone for it. I have never taken any psychiatric medications before.',
      },
      revealedClues: [
        {
          id: 'clue-prior-mde',
          label: 'Prior untreated depressive episode at age 21; medication-naive',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar2', 'dx-mdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Early onset of recurrent depressive episodes increases suspicion for bipolar spectrum illness.',
    },
    {
      id: 'q-mood-leading-dismiss',
      category: 'Mood & Mania',
      promptText:
        'Every teacher gets stressed and pulls late nights sometimes—so that week in the spring was probably just normal work enthusiasm, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-highs-screen'],
        hint: 'Only relevant after she mentions her spring episode.',
      },
      responses: {
        guarded: 'Uh, maybe... I guess you are the expert.',
        open: 'Actually, no—sleeping three hours for five days and spending three grand at 2 a.m. felt very different from normal teacher stress.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing hypomanic symptoms with leading reassurance is a classic clinical error that leads to misdiagnosis and unsafe SSRI monotherapy.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When things feel this heavy and exhausting, have you had any thoughts that life isn\'t worth living or thoughts of ending your life?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'I mean, I wish I could just go to sleep and not wake up for a week, but I would not do anything.',
        open: 'To be honest, a couple nights last week I thought it would be a relief if I just did not wake up. I feel guilty even saying that out loud.',
      },
      revealedClues: [
        {
          id: 'clue-passive-si',
          label: 'Passive suicidal ideation ("relief if I did not wake up")',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Lowers gaze, tears up, and wrings tissue while disclosing passive SI.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Direct Suicidal Ideation Screen',
      clinicalRationale:
        'Mandatory safety assessment in every depressive presentation. Normalizing non-judgmental inquiry helps patients disclose passive SI.',
    },
    {
      id: 'q-safety-plan-intent',
      category: 'Safety & Risk',
      promptText:
        'Thank you for being honest with me about that. Have those thoughts ever turned into a plan, specific steps, or an urge to actually act on them?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for suicidal ideation first.',
      },
      responses: {
        guarded: 'No, no plan at all. I do not want to die—I just want this fog gone.',
        open: 'No, never a plan and no intent. When those thoughts pop up, they scare me. I just want the exhaustion to stop, not my life.',
      },
      revealedClues: [
        {
          id: 'clue-no-intent-plan',
          label: 'Denies active intent, specific plan, or preparatory behavior',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'C-SSRS stratification requires distinguishing passive death wishes from active ideation with intent or plan.',
    },
    {
      id: 'q-safety-means-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever tried to hurt yourself in the past, and do you have access to firearms or stockpiled medications at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Follow up after screening for suicidal ideation.',
      },
      responses: {
        guarded: 'No past attempts, and no guns at home. Just normal ibuprofen.',
        open: 'Never any past attempts or self-harm. No firearms in my apartment, just regular OTC pain relievers and allergy meds.',
      },
      revealedClues: [
        {
          id: 'clue-no-means-attempt',
          label: 'No prior suicide attempts/NSSI; no lethal means (firearms) at home',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses lifetime attempt history and lethal means access—two strongest predictors of acute suicide risk.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you anchored right now—what matters most to you when those dark nights hit?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Explore protective factors after assessing suicidal ideation.',
      },
      responses: {
        guarded: 'My sister and my dog. I would not put them through anything.',
        open: 'My younger sister lives ten minutes away—we text every morning—and my rescue dog needs me. Plus I genuinely care about my third-graders finishing their spring art show.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: close sister nearby, pet, future-oriented teaching goals',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies genuine protective factors for safety planning and confirms outpatient disposition appropriateness.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you had any thoughts of harming anyone else, or feeling like anyone is in danger around you?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, not at all. I mostly just turn frustration inward on myself.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard violence/homicidal ideation screening.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Sometimes when people are severely stressed or sleep-deprived, their senses play tricks—have you ever heard voices or seen things others couldn\'t?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'No, never—neither now nor back in the spring. Just my own loud thoughts.',
      },
      revealedClues: [
        {
          id: 'clue-no-psychosis',
          label: 'Denies lifetime auditory/visual hallucinations or paranoia',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out psychotic features in both current depression and prior elevated episode.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you experienced any frightening or traumatic events in your life that still bring nightmares or flashbacks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Not really, nothing major like that.',
        open: 'I had a bad fender-bender three years ago, shaken up for a week, but no nightmares, flashbacks, or trauma symptoms.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for PTSD/trauma comorbidity that can mimic mood instability or insomnia.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are the government or your coworkers conspiring against you right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'What? No—why would you ask me that like that?',
        open: 'No, of course not. That caught me off guard—I am depressed, not paranoid.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Abrupt, stigmatizing phrasing damages rapport; psychosis screening should be normalized and gentle.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'To make sure nothing chemical is driving your sleep or mood shifts, how much caffeine, alcohol, cannabis, or other substances do you use?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Coffee in the morning and maybe a glass of wine on weekends. No drugs.',
        open: 'Just one cup of coffee at 7 a.m., maybe two glasses of wine a month, and zero cannabis, stimulants, or street drugs. Even during that hyper week in spring I had not touched anything.',
      },
      revealedClues: [
        {
          id: 'clue-no-substances',
          label: 'Minimal caffeine/alcohol; no stimulants or cannabis during hypomanic week',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bipolar2'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out substance/stimulant-induced mood episode before confirming primary Bipolar II.',
    },
    {
      id: 'q-med-thyroid',
      category: 'Medical & Substance',
      promptText:
        'Have you noticed physical changes like feeling unusually cold, hair thinning, bowel changes, or any recent lab work with your primary doctor?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No cold intolerance or hair changes. I have not had bloodwork in two years.',
        open: 'No unusual coldness, dry skin, or constipation, and my periods are regular—though I have not had a thyroid panel or physical in over two years.',
      },
      revealedClues: [
        {
          id: 'clue-no-thyroid-sx',
          label: 'No overt hypothyroid symptoms, but no labs in >2 years (needs baseline TSH)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-hypothyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens clinically for hypothyroidism while identifying the need for baseline TSH/CBC/CMP.',
    },
    {
      id: 'q-med-meds-repro',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any prescription meds, herbal supplements like St. John\'s wort, or is there any chance you could be pregnant?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just an oral birth control pill. No supplements, and not pregnant.',
        open: 'Only a combined oral contraceptive pill—consistent with no missed doses—and a daily multivitamin. No St. John\'s wort or steroids.',
      },
      revealedClues: [
        {
          id: 'clue-ocp-interaction',
          label: 'Takes combined OCP (important if considering Lamotrigine/Carbamazepine)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Crucial prescribing consideration: estrogen-containing OCPs reduce lamotrigine levels, and teratogenicity guides mood stabilizer selection.',
    },
    {
      id: 'q-med-diet-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What exact brand of multivitamin do you take, and do you eat organic vegetables?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just a store brand. Not really sure how that helps.',
        open: 'Just a generic gummy from the pharmacy. Is that connected to why I feel like this?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield tangential question consumes limited OSCE interview time without advancing differential diagnosis.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family—parents, siblings, aunts, or uncles—ever struggled with severe depression, bipolar disorder, or hospitalizations?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My mom had mild anxiety, and my aunt had some mood issues.',
        open: 'Actually, my mom\'s sister—my Aunt Clara—was diagnosed with bipolar disorder in her thirties and takes lithium. Nobody in my family talks about it much, though.',
      },
      revealedClues: [
        {
          id: 'clue-family-bipolar',
          label: 'Maternal aunt diagnosed with Bipolar Disorder (treated with lithium)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bipolar2'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Family Psychiatric History (Bipolar Risk)',
      clinicalRationale:
        'First- or second-degree family history of bipolar disorder strongly elevates bipolar probability in a depressed patient.',
    },
    {
      id: 'q-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Who is in your corner day-to-day—how connected do you feel to your sister or friends right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      responses: {
        guarded: 'My sister checks in on me, even when I ignore her texts for a day.',
        open: 'My sister Mia is my rock—she brings groceries over when I am too tired, and she has offered to come with me to an appointment if it would help.',
      },
      revealedClues: [
        {
          id: 'clue-collateral-avail',
          label: 'Supportive sister nearby willing to provide collateral history',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies social support and potential collateral informant for longitudinal mood verification.',
    },
    {
      id: 'q-fam-stressors',
      category: 'Psychosocial & Family',
      promptText:
        'Were there any big life changes, losses, or stressors right before this slump started a month ago?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Not really, work was actually pretty normal until my mood tanked.',
        open: 'That is the weird part—things were actually going fine at work and with my family. This wave of depression seemed to roll in out of nowhere.',
      },
      revealedClues: [
        {
          id: 'clue-endogenous-onset',
          label: 'No acute psychosocial trigger preceding current MDE',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bipolar2'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Spontaneous mood episodes without clear situational triggers favor primary mood disorder over adjustment reaction.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Shared decision-making on antidepressant safety and mood history',
    patientPushback:
      '"Wait, so you are telling me I cannot just start Zoloft today? My coworker took it for her slump and felt great in three weeks, and I really cannot keep missing my art classes."',
    options: [
      {
        id: 'close-c01-therapeutic',
        text: '"I hear how exhausting this month has been and how eager you are to feel better. Because of that five-day stretch of three-hour sleep and racing thoughts, Zoloft alone risks revving up your mood, so let us review safer options and baseline labs together."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay... I never connected that spring burst of energy to feeling like this now. Knowing you are protecting me from getting more agitated makes me willing to wait for the labs and try a safer option."',
        feedback:
          'Validates her distress, explains antidepressant-induced mood switching in plain language anchored to her prior hypomanic episode, and aligns on baseline labs and Bipolar II-safe pharmacotherapy.',
      },
      {
        id: 'close-c01-jargon',
        text: '"Pharmacologically, initiating unopposed serotonergic reuptake inhibition when an individual endorses prior subthreshold affective elevation carries high risk of iatrogenic affective switching and cycle acceleration, which precludes monotherapy pending baseline metabolic panels and mood stabilization."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"I did not follow half of those medical terms—so are you saying I am stuck feeling awful until lab results come back?"',
        feedback:
          'Dense psychiatric terminology confuses the patient and fails to connect her spring DIGFAST symptoms to safe Bipolar II prescribing.',
      },
      {
        id: 'close-c01-acquiescent',
        text: '"Since you are really struggling with your classes and already know Zoloft worked well for your coworker, we can go ahead and start fifty milligrams today and just check back in a month to see how you feel."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank you, I am glad we are just keeping it simple with Zoloft." (Leaves Elena at risk for antidepressant-induced mood switching and unmonitored passive suicidal thoughts.)',
        feedback:
          'Prescribing SSRI monotherapy in Bipolar II depression to satisfy patient preference risks precipitating mania, mixed agitation, and worsening suicidal ideation.',
      },
    ],
  },
};
