import { ClinicalCase } from '../../types/clinical';

export const case37AcuteStressDisorder: ClinicalCase = {
  id: 'case-37-acute-stress-disorder',
  caseNumber: 37,
  title:
    '"Ever since the pharmacy robbery ten days ago, I jump at every bell and can\'t sleep"',
  difficulty: 'Foundational',
  estimatedMinutes: 16,
  timeBudgetMinutes: 23,
  clinicalDomainTag: 'Trauma & Stressor-Related Disorders',
  chiefComplaint:
    '"A man pointed a gun at me across the pharmacy counter ten days ago. Now every chime makes my heart pound, and I just need something strong like Xanax to sleep."',
  patientProfile: {
    name: 'Carla Jimenez',
    age: 34,
    pronouns: 'she/her',
    occupation: 'Retail Pharmacy Technician',
    setting: 'Outpatient Behavioral Health Clinic — Urgent Referral',
    vitals: {
      bp: '126/78 mmHg',
      hr: '88 bpm',
      rr: '18/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '148 lbs',
      bmi: '24.6',
    },
    initialMSE: {
      appearance:
        'Casual hoodie, tired eyes with dark circles, neatly pulled-back hair, well-groomed',
      behavior:
        'Hypervigilant, glances toward clinic doorway whenever footsteps pass, jumps slightly at waiting-room chime',
      speech: 'Slightly rapid when describing the robbery, clear, cooperative',
      mood: '"Shaken and wired"',
      affect: 'Anxious, tense, momentarily blunted when recounting the event',
      thoughtProcess: 'Linear and goal-directed',
      thoughtContent:
        'Preoccupied with safety and replaying the robbery; denies delusions or paranoia outside trauma context',
      perceptions: 'Denies auditory or visual hallucinations; reports brief derealization spells',
      cognition: 'Alert and oriented x4; reports mild difficulty concentrating since event',
      insightJudgment:
        'Good; recognizes symptoms began after the robbery, though hoping for a fast benzodiazepine for sleep',
    },
  },
  screeningTools: [
    {
      id: 'scr-c37-asds',
      toolName: 'Acute Stress Disorder Scale',
      abbreviation: 'ASDS',
      score: '68 / 95',
      severity: 'Positive acute stress disorder screen (cutoff >= 56)',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Endorses intrusive nightmares, emotional numbing, and feeling detached behind glass during reminders',
        'Marked avoidance of the pharmacy parking lot and severe startle to doorbells',
        'Symptom onset began immediately after trauma and stands at Day 10',
      ],
      clinicalSignificance:
        'Confirms acute post-traumatic symptom burden across dissociation, intrusion, avoidance, and arousal within the 3-day to 1-month Acute Stress Disorder window.',
    },
    {
      id: 'scr-c37-pcptsd5',
      toolName: 'Primary Care PTSD Screen for DSM-5',
      abbreviation: 'PC-PTSD-5',
      score: '5 / 5 (Acute caveat < 1 month)',
      severity: 'Positive trauma exposure and symptom endorsement',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Positive Criterion A life-threatening armed robbery exposure 10 days ago',
        'Endorses all 5 trauma domains (nightmares, avoidance, hypervigilance, detachment, guilt)',
        'Duration is 10 days, which does NOT yet meet the > 1 month PTSD criterion',
      ],
      clinicalSignificance:
        'Demonstrates severe acute trauma response requiring Acute Stress Disorder diagnosis today and 1-month reassessment for potential PTSD progression.',
    },
    {
      id: 'scr-c37-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '14 / 21',
      severity: 'Moderate-to-severe acute anxiety symptoms',
      status: 'elevated',
      availability: 'intake',
      keyFindings: [
        'High endorsement of feeling on edge, restlessness, and trouble relaxing over the past 10 days',
        'Pre-robbery baseline anxiety was minimal with no chronic 6-month worry pattern',
      ],
      clinicalSignificance:
        'Reflects acute post-traumatic autonomic hyperarousal rather than primary Generalized Anxiety Disorder.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-asd',
    keyRuleOutIds: ['dx-ptsd', 'dx-adjustment', 'dx-panic'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-trauma-cbt',
      'wu-avoid-benzo',
      'wu-sleep-hygiene',
      'wu-work-accomm',
      'wu-follow-up-1mo',
    ],
    teachingSummary:
      'Carla meets DSM-5-TR criteria for Acute Stress Disorder (F43.0). Ten days ago she experienced a Criterion A trauma (armed robbery at gunpoint) and now exhibits >= 9 symptoms across intrusion (flashbacks/nightmares), negative mood, dissociation (derealization/feeling behind glass), avoidance (cannot approach the pharmacy), and arousal (hypervigilance, exaggerated startle to bells, insomnia). The critical diagnostic pivot is timing: 3 days to < 1 month defines Acute Stress Disorder, whereas PTSD requires symptoms lasting > 1 month. First-line management is brief trauma-focused Cognitive Behavioral Therapy (which lowers progression to chronic PTSD), sleep restoration, temporary work accommodations, and AVOIDING routine benzodiazepines (which impair fear extinction and increase PTSD risk).',
  },
  possibleDiagnoses: [
    {
      id: 'dx-asd',
      name: 'Acute Stress Disorder',
      dsmCode: 'F43.0',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-ptsd',
      name: 'Posttraumatic Stress Disorder',
      dsmCode: 'F43.10',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-adjustment',
      name: 'Adjustment Disorder with Anxiety',
      dsmCode: 'F43.22',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-panic',
      name: 'Panic Disorder',
      dsmCode: 'F41.0',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode',
      dsmCode: 'F32.9',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c37-trauma',
      group: 'DSM-5-TR Acute Stress Disorder Criteria',
      label: 'Criterion A exposure: threatened death/armed robbery 10 days ago',
      linkedClueIds: ['clue-c37-robbery-10d'],
    },
    {
      id: 'crit-c37-duration',
      group: 'DSM-5-TR Acute Stress Disorder Criteria',
      label: 'Duration 3 days to < 1 month (10 days rules out PTSD > 1 mo)',
      linkedClueIds: ['clue-c37-robbery-10d', 'clue-c37-timeline-acute'],
    },
    {
      id: 'crit-c37-intrusion',
      group: 'Symptom Clusters (>= 9 across 5 categories)',
      label: 'Intrusive memories and distressing nightmares of the gunman',
      linkedClueIds: ['clue-c37-intrusions'],
    },
    {
      id: 'crit-c37-dissoc',
      group: 'Symptom Clusters (>= 9 across 5 categories)',
      label: 'Dissociation: derealization ("watching behind glass") & emotional numbing',
      linkedClueIds: ['clue-c37-dissociation', 'clue-c37-negative-mood'],
    },
    {
      id: 'crit-c37-avoid-arousal',
      group: 'Symptom Clusters (>= 9 across 5 categories)',
      label: 'Avoidance of pharmacy/route plus startle, hypervigilance, and insomnia',
      linkedClueIds: ['clue-c37-avoidance', 'clue-c37-hyperarousal'],
    },
    {
      id: 'crit-c37-benzo-trap',
      group: 'Treatment & Pharmacology Safety',
      label: 'Addressed Xanax request (avoid routine benzodiazepines in acute trauma)',
      linkedClueIds: ['clue-c37-xanax-request'],
    },
    {
      id: 'crit-c37-safety',
      group: 'Safety & Risk Assessment',
      label: 'Confirmed low suicide/violence risk and strong family protective factors',
      linkedClueIds: ['clue-c37-no-si', 'clue-c37-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-trauma-cbt',
      label: 'Initiate brief trauma-focused Cognitive Behavioral Therapy (TF-CBT) within 2 weeks',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Brief trauma-focused CBT is the gold-standard intervention for Acute Stress Disorder and significantly reduces progression to chronic PTSD.',
    },
    {
      id: 'wu-avoid-benzo',
      label: 'Defer routine benzodiazepines (decline alprazolam) with psychoeducation on trauma recovery',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Routine benzodiazepines after acute trauma impair natural fear extinction, worsen dissociation, and increase risk of subsequent PTSD and dependence.',
    },
    {
      id: 'wu-sleep-hygiene',
      label: 'Provide grounding skills, stimulus control, and non-benzodiazepine sleep support plan',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Addresses acute post-traumatic insomnia safely while preserving restorative sleep architecture and daytime alertness.',
    },
    {
      id: 'wu-work-accomm',
      label: 'Support short-term EAP medical leave / gradual workplace return accommodations',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Gradual, supported return (or temporary transfer away from the front counter) prevents entrenched avoidance without forcing premature flooding.',
    },
    {
      id: 'wu-follow-up-1mo',
      label: 'Schedule 1-week check-in and formal 1-month diagnostic reassessment for PTSD',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Because symptoms are at Day 10, close monitoring tracks recovery versus persistence past the 1-month PTSD threshold.',
    },
    {
      id: 'wu-start-xanax',
      label: 'Prescribe Alprazolam (Xanax) 0.5 mg TID PRN and at bedtime for 30 days',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated as routine management in Acute Stress Disorder—benzodiazepines interfere with emotional processing/extinction and increase PTSD incidence.',
    },
    {
      id: 'wu-antipsychotic-high',
      label: 'Initiate daily Risperidone 2 mg for post-traumatic nightmares and startle',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Atypical antipsychotics are not indicated for Acute Stress Disorder without psychosis and carry unnecessary metabolic/sedation burden.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Declining routine benzodiazepines and explaining early post-trauma recovery',
    patientPushback:
      '"Wait, if you won\'t give me Xanax to calm my nerves and help me sleep, how am I supposed to get through tonight? And does this mean I have permanent PTSD now?"',
    options: [
      {
        id: 'close-c37-therapeutic',
        text: '"I hear how exhausted and shaken you still feel after what you went through. At just ten days out, your brain is still in the immediate shock window rather than permanent PTSD, and while Xanax feels tempting tonight, it actually slows down natural trauma recovery—so let\'s pair brief trauma-focused therapy with safer strategies to help you sleep tonight."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Hearing that it is not permanent PTSD actually takes a huge weight off my chest. Okay, if Xanax gets in the way of my brain healing, I am willing to try the trauma therapy and sleep plan instead."',
        feedback:
          'Delivers reassuring, accurate psychoeducation on the 1-month window while maintaining safe prescribing boundaries.',
      },
      {
        id: 'close-c37-jargon',
        text: '"Because DSM-5-TR requires 30 days for chronic posttraumatic criteria, your current post-exposure syndrome falls inside the acute under-30-day window, and benzodiazepines are contraindicated because GABAergic sedation impairs amygdala-prefrontal fear extinction."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Okay, I am a pharmacy tech so I know what GABA is, but I still feel like you brushed past how scared I am tonight."',
        feedback:
          'Overly technical phrasing misses an opportunity to soothe acute fear and build collaborative buy-in.',
      },
      {
        id: 'close-c37-acquiescent',
        text: '"You are right, sleeping tonight is the top priority, so I will send a 2-week supply of Xanax to your pharmacy and we can see how you do."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank goodness, I just want to knock myself out." (Increases risk of impaired fear extinction and PTSD progression.)',
        feedback:
          'Prescribing routine benzodiazepines in acute trauma violates evidence-based Acute Stress Disorder guidelines.',
      },
    ],
  },
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c37-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Carla, I am so glad you came in today. Can you walk me through what happened ten days ago and what life has felt like since then?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Ten days ago a guy robbed my pharmacy with a gun right before closing. Since then I barely sleep and jump at everything.',
        open: 'Ten days ago, on Tuesday night at 8:50 p.m., a masked man vaulted near the pickup counter, pointed a handgun at my chest, and yelled for oxycodone and cash. Nobody was shot, thank God, but ever since that night my body will not turn off—I jump at doorbells and barely sleep two hours at a time.',
      },
      revealedClues: [
        {
          id: 'clue-c37-robbery-10d',
          label: 'Criterion A armed robbery exposure exactly 10 days ago',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-ptsd'],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Startles noticeably when a clinic door clicks down the hall, then exhales slowly.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Trauma Criterion A & 10-Day Timeline',
      clinicalRationale:
        'Establishes Criterion A life-threatening trauma and exact 10-day duration, anchoring Acute Stress Disorder (< 1 month) versus PTSD.',
    },
    {
      id: 'q-c37-hpi-intrusions',
      category: 'HPI & Symptoms',
      promptText:
        'When your mind goes back to that night—awake or asleep—what kinds of images, memories, or dreams show up?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c37-hpi-open'],
        hint: 'Start with her open-ended narrative first.',
      },
      responses: {
        guarded:
          'I keep seeing the gun in my face and waking up from nightmares.',
        open: 'Every time I close my eyes I see the barrel of that gun inches from my smock. Four or five nights a week I wake up drenched in sweat from nightmares where he comes back, and during the day a loud voice makes it feel like I am right back behind the register.',
      },
      revealedClues: [
        {
          id: 'clue-c37-intrusions',
          label: 'Recurrent intrusive memories, trauma nightmares, and cue-triggered distress',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-panic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Intrusive Symptoms & Nightmares',
      clinicalRationale:
        'Documents trauma-specific intrusive recollections and nightmares rather than unprovoked panic attacks.',
    },
    {
      id: 'q-c37-hpi-hyperarousal',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me more about the jumping at bells and your sleep—how does your body react throughout the day and night?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c37-hpi-open'],
        hint: 'Ask about the robbery timeline first.',
      },
      responses: {
        guarded:
          'Every chime or car door makes me flinch, and I keep checking the front door lock.',
        open: 'The microwave ding, my phone chime, even the clinic waiting-room bell sends adrenaline straight through my chest. I check our front deadbolt five times before bed, snap at my kids over tiny noises, and wake up every 90 minutes.',
      },
      revealedClues: [
        {
          id: 'clue-c37-hyperarousal',
          label: 'Hypervigilance, exaggerated startle, irritability, and severe sleep disturbance',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Scans the hallway doorway briefly when a cart rolls past outside.',
      rubricWeight: 'high',
      clinicalRationale:
        'Captures arousal cluster symptoms (hypervigilance, startle, irritability, sleep disturbance).',
    },
    {
      id: 'q-c37-hpi-avoidance',
      category: 'HPI & Symptoms',
      promptText:
        'Are there places, people, or conversations you have been steering clear of since the robbery?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c37-hpi-open'],
        hint: 'Open the HPI story first.',
      },
      responses: {
        guarded:
          'I have not gone back near the strip mall or talked much about it.',
        open: 'I drove two miles out of my way yesterday just to avoid passing the strip mall where the pharmacy sits. I shoved my work smock into a trash bag in the garage and mute the TV whenever crime news comes on.',
      },
      revealedClues: [
        {
          id: 'clue-c37-avoidance',
          label: 'Active avoidance of trauma reminders (strip mall, uniform, news)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-adjustment'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies trauma-specific behavioral and cognitive avoidance.',
    },
    {
      id: 'q-c37-hpi-sleep-xanax',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned hoping for Xanax to get some sleep—what have you heard about it, and what feels hardest about getting through the nights?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c37-hpi-hyperarousal'],
        hint: 'Explore her sleep and hyperarousal symptoms first.',
      },
      responses: {
        guarded:
          'We dispense it all day at work, and I just want something that shuts my brain off.',
        open: 'Working in a pharmacy, I see people take Xanax for panic, and right now I feel so desperate for one full night of sleep that I asked my PCP for it before he referred me here.',
      },
      revealedClues: [
        {
          id: 'clue-c37-xanax-request',
          label: 'Requests alprazolam (Xanax) for acute post-trauma sleep and panic',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Surfaces her medication expectation early so the clinician can plan trauma-safe non-benzodiazepine education.',
    },
    {
      id: 'q-c37-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Ten days of nightmares and jumping at bells is clearly full PTSD already—so you want me to treat this as chronic PTSD with Xanax today?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'Wait, is this already permanent PTSD? That scares me.',
        open: 'Hearing "chronic PTSD" after only ten days makes my stomach drop—I was really hoping my brain could still bounce back.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Misdiagnosing PTSD prior to the 1-month DSM-5-TR threshold and suggesting benzodiazepines causes unnecessary alarm and poor care.',
    },

    // Mood & Mania (4)
    {
      id: 'q-c37-mood-negative',
      category: 'Mood & Mania',
      promptText:
        'How have your day-to-day emotions felt over these ten days—are you still able to feel warmth or enjoyment with your family?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Honestly, I feel kind of numb, like I am just going through the motions.',
        open: 'I feel strangely flat and disconnected, even when my six-year-old hugs me after school. I love him fiercely, yet inside I feel hollow and edgy at the same time.',
      },
      revealedClues: [
        {
          id: 'clue-c37-negative-mood',
          label: 'Persistent inability to experience positive emotions / emotional numbing since trauma',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents the DSM-5-TR Negative Mood cluster (persistent inability to experience positive emotions) triggered by trauma.',
    },
    {
      id: 'q-c37-mood-prior-baseline',
      category: 'Mood & Mania',
      promptText:
        'Before the robbery ten days ago, how were your mood, sleep, and anxiety in general?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Totally normal. I actually loved my job and slept fine.',
        open: 'Completely steady—I slept seven hours straight, enjoyed my coworkers, had zero panic attacks, and never needed mental health treatment before this.',
      },
      revealedClues: [
        {
          id: 'clue-c37-prior-euthymic',
          label: 'Healthy pre-trauma baseline; rules out pre-existing MDD, GAD, or Panic Disorder',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-mdd', 'dx-panic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms acute onset directly tied to Criterion A trauma rather than chronic pre-existing anxiety or depression.',
    },
    {
      id: 'q-c37-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods of several days where you felt unusually euphoric, talked nonstop, or felt rested on just a couple hours of sleep?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never.',
        open: 'No, never—right now I am exhausted from not sleeping, definitely not energized.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out underlying bipolar spectrum illness.',
    },
    {
      id: 'q-c37-mood-lowyield',
      category: 'Mood & Mania',
      promptText:
        'Which pharmacy dispensing software system does your store use to process insurance claims?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Uh, EnterpriseRx... why?',
        open: 'We use EnterpriseRx, though I am not sure how software helps with my nightmares.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant operational detail wastes limited OSCE interview time.',
    },

    // Safety & Risk (4)
    {
      id: 'q-c37-safety-si',
      category: 'Safety & Risk',
      promptText:
        'With how overwhelming these past ten days have been, have you had any thoughts of hurting yourself or wishing you weren\'t here?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      responses: {
        guarded: 'No, nothing like that. I just want to feel safe again.',
        open: 'No, not at all. Having a gun pointed at me made me realize how badly I want to live and be there for my kids—I have zero thoughts of hurting myself.',
      },
      revealedClues: [
        {
          id: 'clue-c37-no-si',
          label: 'Explicitly denies suicidal ideation, intent, or self-harm',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Voice steadies with clear resolve when speaking about wanting to be there for her children.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Suicide & Self-Harm Safety Screen',
      clinicalRationale:
        'Mandatory direct suicide safety assessment in acute trauma presentations.',
    },
    {
      id: 'q-c37-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Do you have any firearms at home, or any sedatives or extra prescriptions sitting around right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c37-safety-si'],
        hint: 'Ask about suicidal ideation first.',
      },
      responses: {
        guarded: 'No guns in our house, and only normal ibuprofen.',
        open: 'No firearms at home—actually, after the robbery my husband and I talked and neither of us wants a gun in the house—and no sedatives at home.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Verifies safe home environment without lethal means or unmonitored sedatives.',
    },
    {
      id: 'q-c37-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Even with feeling angry about what happened, have you had any urges to track anyone down or hurt anyone?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, I just want the police to handle it.',
        open: 'No, never. I am angry this happened to our store, but I want zero confrontation—I let the police handle the surveillance footage.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard violence and retaliation risk screening.',
    },
    {
      id: 'q-c37-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Who or what is helping you feel anchored at home right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c37-safety-si'],
        hint: 'Assess suicidal ideation before exploring protective factors.',
      },
      responses: {
        guarded: 'My husband and our two kids.',
        open: 'My husband Marcos has been incredible—taking over school drop-offs—and my six-year-old and nine-year-old keep me grounded every day.',
      },
      revealedClues: [
        {
          id: 'clue-c37-protective',
          label: 'Strong protective factors: supportive spouse and two young children',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents robust family support and low-risk outpatient disposition.',
    },

    // Psychosis & Trauma (5)
    {
      id: 'q-c37-psych-dissociation',
      category: 'Psychosis & Trauma',
      promptText:
        'During or since the robbery, have you ever felt detached from your body, spaced out, or like things around you aren\'t quite real?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c37-hpi-open'],
        minRapport: 52,
        hint: 'Build initial rapport (52+) and review the robbery timeline first.',
      },
      responses: {
        guarded:
          'Yeah, right after he ran out I felt foggy and spaced out for hours.',
        open: 'Yes—both during the robbery and a few times this week when I get stressed, it feels like I am watching myself from behind thick glass and my hands do not belong to me. I still cannot remember unlocking the back door after he left.',
      },
      revealedClues: [
        {
          id: 'clue-c37-dissociation',
          label: 'Derealization ("behind thick glass") and brief dissociative amnesia of exit',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-adjustment'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Pauses briefly, rubs forearms gently while describing feeling behind glass.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Dissociation & Derealization Cluster',
      clinicalRationale:
        'Elicits classic Acute Stress Disorder dissociative symptoms (derealization, altered sense of reality, patchy recall).',
    },
    {
      id: 'q-c37-psych-ptsd-timeline',
      category: 'Psychosis & Trauma',
      promptText:
        'Just to map the timeline precisely: today is day ten since the robbery—did any of these flashbacks, avoidance, or startle reactions exist before ten days ago?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-c37-hpi-open'],
        hint: 'Establish the robbery event first.',
      },
      responses: {
        guarded: 'No, everything started that night, ten days ago.',
        open: 'Not a single symptom before Tuesday ten days ago. Everything started immediately after the robbery and has lasted ten days so far.',
      },
      revealedClues: [
        {
          id: 'clue-c37-timeline-acute',
          label: 'Exact 10-day duration (3 days to < 1 month = Acute Stress Disorder, not PTSD)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: ['dx-ptsd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'DSM-5-TR Window: 3 Days to < 1 Month',
      clinicalRationale:
        'THE key diagnostic pivot distinguishing Acute Stress Disorder (3 days to < 1 month) from Posttraumatic Stress Disorder (> 1 month).',
    },
    {
      id: 'q-c37-psych-prior-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Had you ever lived through another traumatic event earlier in your life before this robbery?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, never anything violent like this.',
        open: 'Never—I grew up in a quiet household and never experienced violence or serious accidents before this.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out pre-existing untreated PTSD from an earlier life trauma.',
    },
    {
      id: 'q-c37-psych-psychosis',
      category: 'Psychosis & Trauma',
      promptText:
        'When you feel jumpy, do you ever hear voices talking to you when nobody is around, or feel like strangers are plotting against you?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never voices. I just stay alert around store doors.',
        open: 'No hallucinations or conspiracy thoughts—I know strangers are not after me, my alarm system just has not reset since the robbery.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms intact reality testing and distinguishes post-traumatic hypervigilance from psychosis.',
    },
    {
      id: 'q-c37-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Why didn\'t you just duck behind the shelves faster or hit the panic button sooner during the robbery?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'I froze with a gun in my face. Anyone would freeze.',
        open: 'Please do not second-guess how I reacted—I already replay every second and blame myself enough.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Victim-blaming or questioning peri-traumatic freeze responses fractures rapport and worsens trauma guilt.',
    },

    // Medical & Substance (4)
    {
      id: 'q-c37-med-injury-concussion',
      category: 'Medical & Substance',
      promptText:
        'During the robbery itself, were you physically struck, pushed down, or did you hit your head?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, he never touched me.',
        open: 'No physical contact at all—no hitting, falling, or head injury, just the threat with the gun across the counter.',
      },
      revealedClues: [
        {
          id: 'clue-c37-no-tbi',
          label: 'No physical assault or head injury/TBI during event',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out concussion/mild TBI contributing to derealization, insomnia, or irritability.',
    },
    {
      id: 'q-c37-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Since the robbery, have you used alcohol, cannabis, extra caffeine, or leftover sleep pills to try to steady your nerves or sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'I tried one glass of wine two nights ago, didn\'t help, so I stopped.',
        open: 'I had one glass of wine a few nights ago hoping to fall asleep, woke up at 2 a.m. with my heart racing worse, and have not touched alcohol since. No cannabis, stimulants, or leftover meds—I just drink one morning coffee.',
      },
      revealedClues: [
        {
          id: 'clue-c37-no-sud',
          label: 'No substance self-medication; avoided alcohol after brief poor sleep trial',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-asd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses acute substance-coping risk (common after trauma) and rules out substance-induced anxiety.',
    },
    {
      id: 'q-c37-med-medical-hx',
      category: 'Medical & Substance',
      promptText:
        'Do you have any medical conditions like thyroid issues or asthma, or take any daily medications?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Totally healthy, no daily prescriptions.',
        open: 'No chronic medical conditions, no thyroid history, and no daily medications or drug allergies.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out underlying medical mimics or medication interactions.',
    },
    {
      id: 'q-c37-med-dismiss-trap',
      category: 'Medical & Substance',
      promptText:
        'Since you walked away without a scratch physically, your body is completely fine—you probably just need to get right back to work to get over it, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'Right, that is what everyone says, even though my chest feels like it is exploding.',
        open: 'Just because I was not shot does not mean my nervous system is fine—telling me to just march back to the same counter feels pretty dismissive.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing psychological trauma because there were no physical wounds invalidates the patient and promotes premature flooding.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-c37-fam-work',
      category: 'Psychosocial & Family',
      promptText:
        'What is happening with your job right now—have you been off since the robbery, and what does your manager expect?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I have been on paid trauma leave this week, and they offered EAP counseling.',
        open: 'Corporate put me on paid leave for two weeks and gave me an EAP number, and my manager offered to transfer me to a slower clinic-mail-order branch if I am not ready for the front counter next week.',
      },
      revealedClues: [
        {
          id: 'clue-c37-eap-transfer',
          label: 'Supportive employer offering EAP and temporary transfer away from front counter',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Visibly relieved briefly when mentioning her manager\'s offer of a mail-order branch transfer.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies practical workplace accommodations and EAP resources for graded return without entrenched avoidance.',
    },
    {
      id: 'q-c37-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'How is your husband handling things with you, and do you have close friends or family you can talk to?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded: 'My husband and sister have been checking on me every day.',
        open: 'Marcos stays up with me when I wake from nightmares without making me feel crazy, and my sister lives ten minutes away and helps watch the kids when I have appointments.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Social support strongly buffers against progression from Acute Stress Disorder to PTSD.',
    },
    {
      id: 'q-c37-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family have a history of anxiety, depression, or trauma disorders?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My mom worries a bit, nothing major.',
        open: 'Nothing severe—my mom has mild situational worry, no hospitalizations or psychiatric diagnoses in my parents or siblings.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes low familial psychiatric loading.',
    },
    {
      id: 'q-c37-fam-coping',
      category: 'Psychosocial & Family',
      promptText:
        'Over the past ten days, has anything helped calm your body down even a little bit when the adrenaline spikes?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Stepping outside in cold air and talking to my husband.',
        open: 'Walking briskly in fresh air with my dog and doing slow breathing with my husband helps bring my heart rate down—it just returns at night when the house gets quiet.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Highlights existing adaptive grounding strategies to build upon in brief trauma-focused CBT.',
    },
  ],
};
