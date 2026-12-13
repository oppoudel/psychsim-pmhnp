import { ClinicalCase } from '../../types/clinical';

export const case10AdjustmentDisorder: ClinicalCase = {
  id: 'case-10-adjustment-disorder',
  caseNumber: 10,
  title: '"I haven\'t been myself since my divorce finalized two months ago"',
  difficulty: 'Foundational',
  estimatedMinutes: 14,
  timeBudgetMinutes: 20,
  clinicalDomainTag: 'Trauma- and Stressor-Related — Adjustment Disorder vs. MDE/GAD',
  chiefComplaint:
    '"I haven\'t been myself since my divorce finalized two months ago—I wake up worrying about finances and feel tearful most evenings."',
  patientProfile: {
    name: 'David Chen',
    age: 38,
    pronouns: 'he/him',
    occupation: 'High School History Teacher & Athletic Coordinator',
    setting: 'Outpatient Primary Care / Behavioral Health Clinic — New Intake',
    vitals: {
      bp: '122/78 mmHg',
      hr: '78 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '178 lbs',
      bmi: '25.1',
    },
    initialMSE: {
      appearance: 'Neat collared shirt and khakis, well-groomed, mildly tired eyes',
      behavior: 'Cooperative, open posture, leans forward attentively, mild sighing when discussing co-parenting',
      speech: 'Normal rate, tone, and volume',
      mood: '"Stressed and worn down in the evenings"',
      affect: 'Mildly dysphoric and anxious when discussing divorce, brightens warmly when mentioning his kids',
      thoughtProcess: 'Linear, logical, goal-directed',
      thoughtContent: 'Focused on post-divorce financial adjustments and missing his children on alternate weekends; no delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact concentration and memory',
      insightJudgment: 'Good; clearly links distress to divorce transition and seeks practical coping support',
    },
  },
  screeningTools: [
    {
      id: 'scr-c10-adnm20',
      toolName: 'Adjustment Disorder New Module-20',
      abbreviation: 'ADNM-20',
      score: '54 / 80',
      severity: 'Positive adjustment disorder screen (cutoff >= 47.5)',
      status: 'positive',
      keyFindings: [
        'Identifies divorce finalization 2 months ago as the precipitating stressor with symptom onset 6 weeks ago (<3 months)',
        'Elevated preoccupation and failure-to-adapt items centered on empty-apartment weekends, co-parenting logistics, and post-divorce finances',
        'Maintains intact daytime occupational functioning as a high school teacher and athletic coordinator',
      ],
      clinicalSignificance:
        'Supports Adjustment Disorder with Mixed Anxiety and Depressed Mood tied directly to a recent life transition rather than an autonomous depressive or anxiety disorder.',
    },
    {
      id: 'scr-c10-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '7 / 27',
      severity: 'Mild subthreshold depressive symptoms',
      status: 'borderline',
      keyFindings: [
        'Endorses evening tearfulness on kid-free weekends, 30 to 45 minute sleep-onset latency, and brief initial appetite dip',
        'Preserves genuine enjoyment parenting his 2 children, watching games with his brother, and coaching track (<5 SIGECAPS)',
        'Item 9 (suicidal ideation) = 0; denies worthlessness, guilt, psychomotor change, or self-harm',
      ],
      clinicalSignificance:
        'Documents subthreshold depressive severity that rules out a Major Depressive Episode and supports brief problem-focused psychotherapy over premature SSRI initiation.',
    },
    {
      id: 'scr-c10-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '8 / 21',
      severity: 'Mild situational anxiety (subthreshold < 10)',
      status: 'borderline',
      keyFindings: [
        'Reports evening worry restricted to single-income budgeting, legal fees, and solo custody scheduling',
        '6-week symptom duration falls well short of the 6-month GAD criterion, with calm baseline functioning beforehand',
        'Denies panic attacks, daytime impairment at school, or trauma-related flashbacks and hypervigilance',
      ],
      clinicalSignificance:
        'Confirms stressor-bound anxiety below the GAD diagnostic threshold and argues against initiating benzodiazepines or chronic anxiolytic medication.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-adj-mixed',
    keyRuleOutIds: ['dx-mdd', 'dx-gad', 'dx-ptsd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-phq9-gad7',
      'wu-brief-therapy',
      'wu-sleep-hygiene',
      'wu-watchful-waiting',
      'wu-social-support',
    ],
    teachingSummary:
      'David meets DSM-5-TR criteria for Adjustment Disorder with Mixed Anxiety and Depressed Mood (F43.23): emotional/behavioral symptoms (evening tearfulness, worry, mild initial insomnia) began 6 weeks ago—within 3 months of an identifiable stressor (divorce finalization 2 months ago)—and cause notable distress without meeting full criteria for another disorder. He preserves hedonic capacity (enjoys parenting, hikes, and basketball) and has fewer than 5 SIGECAPS symptoms (ruling out Major Depressive Disorder); his worry is only 6 weeks old and stressor-specific (ruling out GAD); and there is no Criterion A trauma (ruling out PTSD). Brief problem-focused/CBT psychotherapy and sleep support are first-line, avoiding premature antidepressant prescribing.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-adj-mixed',
      name: 'Adjustment Disorder with Mixed Anxiety and Depressed Mood',
      dsmCode: 'F43.23',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-ptsd',
      name: 'Posttraumatic Stress Disorder',
      dsmCode: 'F43.10',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder, Current Episode Depressed',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-adj-stressor',
      group: 'Adjustment Disorder Criteria (DSM-5-TR)',
      label: 'Symptoms developed 6 weeks ago (within 3 months of divorce finalization 2 months ago)',
      linkedClueIds: ['clue-divorce-timeline'],
    },
    {
      id: 'crit-adj-mixed',
      group: 'Adjustment Disorder Criteria (DSM-5-TR)',
      label: 'Mixed evening tearfulness, divorce/financial worry, and mild initial insomnia',
      linkedClueIds: ['clue-mixed-sx', 'clue-sleep-onset'],
    },
    {
      id: 'crit-ro-mdd',
      group: 'Differential Rule-Outs',
      label: '< 5 SIGECAPS symptoms; preserved joy with kids, hobbies, and work (rules out MDE)',
      linkedClueIds: ['clue-preserved-pleasure', 'clue-no-guilt-neuroveg'],
    },
    {
      id: 'crit-ro-gad',
      group: 'Differential Rule-Outs',
      label: '6-week duration (< 6 months) and stressor-bound worry; calm baseline prior (rules out GAD)',
      linkedClueIds: ['clue-stressor-bound-worry'],
    },
    {
      id: 'crit-ro-ptsd',
      group: 'Differential Rule-Outs',
      label: 'No Criterion A life threat, abuse, flashbacks, or hyperarousal (rules out PTSD)',
      linkedClueIds: ['clue-no-trauma'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Medical',
      label: 'Denies SI/intent; strong protective factors (children, brother); no substance misuse',
      linkedClueIds: ['clue-no-si', 'clue-protective-kids'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-phq9-gad7',
      label: 'Administer PHQ-9 and GAD-7 to document subthreshold symptom severity and establish baseline',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Objective scales confirm subthreshold symptom counts and allow longitudinal tracking to ensure symptoms do not evolve into MDE.',
    },
    {
      id: 'wu-brief-therapy',
      label: 'Refer for brief problem-focused psychotherapy / CBT targeting life transition, worry, and co-parenting adjustment',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Brief supportive or cognitive-behavioral therapy is first-line treatment for Adjustment Disorder and aligns with patient preference.',
    },
    {
      id: 'wu-sleep-hygiene',
      label: 'Provide CBT-I behavioral sleep strategies (wind-down routine, stimulus control, limiting late-night budget rumination)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Addresses mild initial insomnia non-pharmacologically without risking sedative dependence.',
    },
    {
      id: 'wu-watchful-waiting',
      label: 'Defer starting an SSRI or benzodiazepine today; use watchful waiting with 4-week follow-up to reassess trajectory',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Pharmacotherapy is not first-line for uncomplicated Adjustment Disorder and carries unnecessary side-effect risk when subthreshold.',
    },
    {
      id: 'wu-social-support',
      label: 'Encourage structured social support (brother, divorced-parents group, scheduling hobbies on kid-free weekends)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Counteracts isolation on alternate weekends when children are with their mother.',
    },
    {
      id: 'wu-start-ssri-benzo',
      label: 'Initiate Paroxetine 20 mg daily plus Lorazepam 1 mg nightly for divorce stress',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Over-medicalizes a normal-range subthreshold adjustment reaction and exposes the patient to benzodiazepine dependence and SSRI side effects without indication.',
    },
    {
      id: 'wu-medical-leave',
      label: 'Place patient on immediate 6-week medical disability leave from teaching',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Patient is functioning well at work and finds structure/meaning in teaching; unnecessary removal from routine worsens isolation.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Welcome, David. Tell me in your own words what has been going on since your divorce finalized.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Just feeling off for the past six weeks or so. My divorce finalized two months ago, and the quiet nights in my new apartment hit harder than I expected.',
        open: 'My divorce became official two months ago after a long, exhausting legal year. About six weeks ago, right after I moved into my smaller two-bedroom apartment, it suddenly hit me—I started tearing up in the evenings and lying awake stressing about the mortgage and custody schedule.',
      },
      revealedClues: [
        {
          id: 'clue-divorce-timeline',
          label: 'Symptom onset 6 weeks ago, directly following divorce finalization 2 months ago',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-adj-mixed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Voice softens slightly when mentioning the quiet apartment; maintains warm eye contact.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Stressor Timing & Symptom Onset',
      clinicalRationale:
        'Establishes the clear psychosocial stressor and onset within 3 months, fulfilling Criterion A of Adjustment Disorder.',
    },
    {
      id: 'q-hpi-mood-anxiety-mix',
      category: 'HPI & Symptoms',
      promptText:
        'When those tough evenings hit, what does it actually feel like—more sadness, anxious worry, or a mix of both?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Start with his open-ended story first.',
      },
      responses: {
        guarded:
          'A mix of both, honestly. Sad when the kids are at their mom\'s, and worried about money.',
        open: 'Definitely a mix. On the weekends my kids are with their mom, the house feels eerily quiet and I tear up missing our old family dinners. Then my brain pivots to worrying about paying legal fees, splitting retirement, and whether I am messing up solo parenting.',
      },
      revealedClues: [
        {
          id: 'clue-mixed-sx',
          label: 'Co-occurring tearful sadness and situational worry (Mixed Anxiety & Depressed Mood)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-adj-mixed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies the mixed affective presentation (both anxiety and depressed mood) needed for specifier F43.23.',
    },
    {
      id: 'q-hpi-sleep-appetite',
      category: 'HPI & Symptoms',
      promptText:
        'How have your sleep, appetite, and daytime energy held up over these six weeks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Takes me maybe 40 minutes to fall asleep, but once I am out I sleep fine. Appetite is mostly okay.',
        open: 'I lie awake for 30 to 45 minutes thinking about bills before drifting off, then usually sleep until 6:30 a.m. My appetite dipped slightly the first week I moved in, no weight loss, and my daytime energy for teaching is still solid.',
      },
      revealedClues: [
        {
          id: 'clue-sleep-onset',
          label: 'Mild initial insomnia (30–45 min); intact daytime energy and stable weight',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-adj-mixed'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Quantifies neurovegetative symptoms—mild sleep latency without pervasive fatigue, early-morning awakening, or weight change.',
    },
    {
      id: 'q-hpi-functioning',
      category: 'HPI & Symptoms',
      promptText:
        'How are things going at the high school with your classes and athletic coordinating—are you able to keep up?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Work is actually going fine. Staying busy with my students helps.',
        open: 'Work is honestly my anchor right now. I have not missed a day, my lesson plans are on track, and organizing spring track meets feels normal. It is really just the unstructured evenings at home where the stress creeps in.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Demonstrates preserved occupational functioning despite genuine subjective distress.',
    },
    {
      id: 'q-hpi-leading-mde',
      category: 'HPI & Symptoms',
      promptText:
        'So for the past two months you have been completely numb, unable to get out of bed, and getting zero joy out of anything at all?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded:
          'No, that is way stronger than what I said. I am still going to work and taking care of my kids.',
        open: 'Whoa, no—I definitely do not feel numb or stuck in bed. I love my kids and my job; I am just grieving a big life change and feeling stressed at night.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Over-pathologizing adjustment distress with leading MDE phrases makes the patient feel unheard and distorts diagnostic accuracy.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-pleasure-sigecaps',
      category: 'Mood & Mania',
      promptText:
        'When you are with your kids or doing things you normally enjoy, can you still laugh and feel genuine pleasure in the moment?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Oh, definitely. When my kids are over, I feel like myself again.',
        open: 'Yes, 100 percent. Saturday mornings making chocolate-chip pancakes with my nine-year-old and six-year-old, or watching a Celtics game with my brother, I still genuinely laugh and enjoy myself.',
      },
      revealedClues: [
        {
          id: 'clue-preserved-pleasure',
          label: 'Preserved hedonic capacity and bright mood reactivity with kids/hobbies (rules out MDE)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-adj-mixed'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles broadly and visibly relaxes while talking about Saturday pancakes with his kids.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Mood Reactivity & Anhedonia Check (SIGECAPS)',
      clinicalRationale:
        'Preserved pleasure/mood reactivity plus fewer than 5 SIGECAPS symptoms cleanly rules out a Major Depressive Episode.',
    },
    {
      id: 'q-mood-guilt-focus',
      category: 'Mood & Mania',
      promptText:
        'Have you been feeling worthless, excessively guilty, or struggling so hard to concentrate that reading or grading feels impossible?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No, I do not feel worthless. Grading papers is normal, maybe a bit slower if I am tired.',
        open: 'I mean, I wish our marriage had worked out, sure, but I do not hate myself or feel worthless—we grew apart mutually. My focus at school is totally normal and I move around at my usual pace.',
      },
      revealedClues: [
        {
          id: 'clue-no-guilt-neuroveg',
          label: 'Denies worthlessness, excessive guilt, psychomotor change, or concentration failure (<5 SIGECAPS)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-adj-mixed'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies absence of cognitive/psychomotor MDE criteria, confirming subthreshold symptom count.',
    },
    {
      id: 'q-mood-gad-baseline',
      category: 'Mood & Mania',
      promptText:
        'Before this divorce process, were you ever a chronic worrier about everyday things—like health, work, or worst-case scenarios—for months or years on end?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Not really. I have always been pretty laid-back until this year.',
        open: 'Never. Ask anyone at school—I am usually the calm, steady guy in a crisis. This worry started strictly six weeks ago around the post-divorce budget and solo custody logistics.',
      },
      revealedClues: [
        {
          id: 'clue-stressor-bound-worry',
          label: 'Worry is 6 weeks old and confined to divorce logistics; no prior chronic worry (rules out GAD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-adj-mixed'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Rule Out Generalized Anxiety Disorder',
      clinicalRationale:
        'GAD requires >=6 months of pervasive, hard-to-control worry across multiple domains; David\'s worry is 6 weeks old and stressor-bound.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods of several days where you needed very little sleep, felt unusually high or grandiose, or spent money impulsively?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'Never. My mood has always been pretty even-keeled prior to the divorce.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out bipolar spectrum history.',
    },
    {
      id: 'q-mood-leading-pills',
      category: 'Mood & Mania',
      promptText:
        'Clearly you have a chemical imbalance that needs lifelong antidepressants started right away—would you like me to write a prescription before we even finish talking?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Wait—really? I did not think I needed lifelong pills just for getting divorced.',
        open: 'Hold on, that feels way too fast. I am not broken—I just went through a divorce six weeks ago and wanted counseling strategies, not lifelong medication right out of the gate.',
      },
      revealedClues: [],
      mseUpdate: 'Sits back slightly with raised eyebrows, looking skeptical and tense.',
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Prematurely pushing antidepressants for uncomplicated Adjustment Disorder undermines shared decision-making and over-medicalizes situational distress.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Even when someone is coping mostly well, big transitions like divorce can bring dark moments—have you had any thoughts of hurting yourself or wishing you wouldn\'t wake up?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never—not even close. It hurts when the house is quiet, sure, but I love my life and I am focused on being the best dad I can be.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies active or passive suicidal ideation or self-harm thoughts',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Direct Suicide Risk Screen',
      clinicalRationale:
        'Divorce is an acute psychosocial stressor; mandatory safety screening confirms absence of suicidal ideation.',
    },
    {
      id: 'q-safety-attempts-means',
      category: 'Safety & Risk',
      promptText:
        'Have you ever had any past suicide attempts or self-harm, and do you keep any firearms at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for current suicidal ideation first.',
      },
      responses: {
        guarded: 'No past attempts, and no firearms.',
        open: 'Never any past attempts or self-harm, and zero firearms in my apartment.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of historical self-harm and lethal means.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What are the biggest things keeping you grounded and looking ahead right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My two kids, my students, and my brother.',
        open: 'Definitely my kids—they are nine and six and look forward to our weekends. Plus my brother lives twenty minutes away, and I genuinely care about my students and track athletes.',
      },
      revealedClues: [
        {
          id: 'clue-protective-kids',
          label: 'Strong protective factors: 2 young children, nearby brother, engaged teaching career',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents strong protective factors supporting low risk and outpatient brief therapy.',
    },
    {
      id: 'q-safety-ex-conflict',
      category: 'Safety & Risk',
      promptText:
        'Has the separation or custody process involved any threats, violence, or thoughts of harming anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, nothing violent. We are civil for the kids.',
        open: 'No, never. Our marriage ended peacefully—mostly we just drifted apart—and we keep things respectful at custody handoffs for the kids.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses interpersonal safety and homicidal/violence risk during divorce.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-trauma-check',
      category: 'Psychosis & Trauma',
      promptText:
        'Did anything frightening, abusive, or life-threatening happen during the marriage or separation—and are you having nightmares, flashbacks, or feeling constantly on guard?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No abuse or trauma at all, and no nightmares or flashbacks.',
        open: 'No abuse, threats, or traumatic incidents—just sad conversations with lawyers. I do not have nightmares, flashbacks, or startle reactions; it is really just regular grief and worry about adjusting.',
      },
      revealedClues: [
        {
          id: 'clue-no-trauma',
          label: 'No Criterion A trauma, nightmares, flashbacks, or hyperarousal (rules out PTSD)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-adj-mixed'],
          rulesOutDiagnoses: ['dx-ptsd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes Adjustment Disorder (non-Criterion A life stressor) from PTSD (Criterion A exposure + intrusion/avoidance/hyperarousal).',
    },
    {
      id: 'q-psych-rumination-content',
      category: 'Psychosis & Trauma',
      promptText:
        'When you lie awake those 40 minutes at night, what specifically runs through your mind?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Mostly spreadsheets—how to afford summer camp and refinance on one income.',
        open: 'Practical stuff: figuring out the grocery budget on one salary, coordinating dentist appointments across two houses, and missing how easy family life used to feel.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms ego-syntonic, realistic situational worries rather than obsessions or bizarre cognitions.',
    },
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever heard voices, seen things others do not, or felt like people at work or neighbors are watching or talking about you?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No, nothing like that at all.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard perceptual and thought-content screening.',
    },
    {
      id: 'q-psych-past-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever experienced any earlier traumas in your life that this divorce might be stirring back up?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, I had a pretty steady childhood.',
        open: 'Nothing major—my parents are still married, and I have been fortunate not to have past trauma.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for reactivated past trauma contributing to current distress.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'When those lonely evenings or restless nights hit, have you leaned on alcohol, cannabis, or sleep aids more than usual?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Maybe one beer watching sports on Friday. No drugs or sleep pills.',
        open: 'No, I have actually been careful not to drink alone at home—just one beer with my brother on Friday nights, no cannabis, and maybe two cups of coffee in the morning.',
      },
      revealedClues: [
        {
          id: 'clue-no-substance',
          label: 'No alcohol/substance escalation; cuts off caffeine early',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-adj-mixed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for secondary substance coping, which is common during marital separation.',
    },
    {
      id: 'q-med-physical-labs',
      category: 'Medical & Substance',
      promptText:
        'Have you had a physical exam or routine labs recently, or any physical symptoms like weight shifts, cold intolerance, or heart palpitations?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Annual physical three months ago was totally normal. No physical issues.',
        open: 'I had my annual physical with bloodwork—CBC, metabolic panel, and thyroid—three months ago and everything came back completely normal. No palpitations or physical changes.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents recent normal medical baseline, ruling out obvious medical mimics.',
    },
    {
      id: 'q-med-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily prescriptions, over-the-counter sleep meds, or supplements right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just a daily multivitamin. Tried melatonin once last week.',
        open: 'Only a daily multivitamin. I took 3 mg of melatonin two nights last week, which helped me fall asleep a bit faster.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of iatrogenic mood/anxiety contributors.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What was the exact square footage and property tax rate of your previous house compared to your apartment?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'Uh... around 1,900 square feet? Not sure how that helps.',
        open: 'Roughly 1,900 square feet down to 950, though I do not think my property tax rate is why I miss my kids on Saturdays.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant real-estate detail wastes interview time without informing clinical formulation.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-weekend-pattern',
      category: 'Psychosocial & Family',
      promptText:
        'What does an alternate weekend without the kids usually look like for you right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        minRapport: 50,
        hint: 'Build warm rapport (50+) to explore his lonely weekends.',
      },
      responses: {
        guarded:
          'Pretty quiet. I clean up, grade a little, and mostly sit around watching TV.',
        open: 'Too quiet. For ten years Saturday mornings meant soccer games and noise, and now I catch myself wandering an empty apartment until noon. When I call my brother or go for a run, I feel way better—I just have not built a new routine yet.',
      },
      revealedClues: [
        {
          id: 'clue-weekend-isolation',
          label: 'Distress peaks during unstructured kid-free weekends; responds well to social activation',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-adj-mixed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods thoughtfully as he notices the connection between unstructured weekends and mood.',
      rubricWeight: 'high',
      clinicalRationale:
        'Pinpoints behavioral activation targets (unstructured kid-free weekends) for brief therapy.',
    },
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your immediate family have a history of depression, bipolar disorder, or anxiety disorders, and have you ever needed counseling before?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No family history that I know of, and never been in therapy before.',
        open: 'No psychiatric diagnoses in my parents or brother, and this is my first time ever talking with a mental health clinician.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Negative family psychiatric history further lowers suspicion for endogenous mood disorder.',
    },
    {
      id: 'q-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Who do you feel comfortable leaning on right now—have you told your brother or close friends how tough the evenings have felt?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'My brother knows the divorce was hard, though I usually keep the tearful nights to myself.',
        open: 'My brother checks in, though I put on my "coach face" and tell everyone I am handling it great. Honestly, just saying it out loud here feels like a relief.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Highlights tendency to mask vulnerability and opportunity to mobilize existing social support.',
    },
    {
      id: 'q-fam-goals',
      category: 'Psychosocial & Family',
      promptText:
        'What would feel most helpful to you coming out of today\'s visit?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        minRapport: 54,
        hint: 'Build solid rapport (54+) before collaborative goal-setting.',
      },
      responses: {
        guarded:
          'Honestly, just some practical ways to sleep better and stop spiraling about finances without jumping onto heavy meds if I do not need them.',
        open: 'I would love short-term counseling to work through the transition, better sleep habits, and reassurance on whether what I am feeling is normal adjustment rather than major depression.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms patient readiness for brief CBT/supportive therapy and watchful waiting rather than unnecessary pharmacotherapy.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Normalizing transitional distress and avoiding over-medicalization',
    patientPushback:
      '"Wait—so you are not prescribing an antidepressant or sleeping pill today? Part of me wonders if I should just take something strong now so I do not fall apart completely on those quiet weekends."',
    options: [
      {
        id: 'close-c10-therapeutic',
        text: '"Those quiet weekends after a divorce feel heavy, and wanting a safety net makes sense. Because you still enjoy teaching and your kids, brief transition counseling, structured sleep habits, and a four-week check-in support recovery without unnecessary medication side effects."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"That actually reassures me—knowing that still enjoying my kids and teaching is a good sign, and that we will check back in four weeks, makes brief counseling feel right."',
        feedback:
          'Validates his grief over the divorce transition, explains clearly why preserved joy and subthreshold symptoms support brief CBT/supportive therapy and watchful waiting in Adjustment Disorder, and schedules proactive 4-week follow-up.',
      },
      {
        id: 'close-c10-jargon',
        text: '"Your subthreshold symptom count falls under five neurovegetative criteria with stressor-bound onset under three months, meaning serotonergic pharmacotherapy lacks clinical indication and carries unnecessary adverse-effect burden compared to time-limited cognitive-behavioral adaptation support."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"I am a history teacher, not a doctor—hearing I am subthreshold makes it sound like my stress is not serious enough for real help."',
        feedback:
          'Clinical jargon like "subthreshold symptom count" makes the patient feel minimized rather than supported during a major life transition.',
      },
      {
        id: 'close-c10-acquiescent',
        text: '"Since those empty weekends are weighing on you so much right now, we can go ahead and start daily paroxetine plus nightly lorazepam today so you do not have to tough out the next month."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, I appreciate having prescriptions ready if it makes the weekends easier." (Over-medicalizes subthreshold post-divorce adjustment with unnecessary SSRI and benzodiazepine dependence risks.)',
        feedback:
          'Initiating Paroxetine and Lorazepam for uncomplicated subthreshold Adjustment Disorder over-medicalizes normal adaptation and exposes the patient to side effects and sedative dependence.',
      },
    ],
  },
};
