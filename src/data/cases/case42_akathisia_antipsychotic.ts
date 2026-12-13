import { ClinicalCase } from '../../types/clinical';

export const case42AkathisiaAntipsychotic: ClinicalCase = {
  id: 'case-42-akathisia-antipsychotic',
  caseNumber: 42,
  title:
    '"Since starting my new medication nine days ago, I feel like my skin is crawling and I can\'t sit still"',
  difficulty: 'Intermediate',
  estimatedMinutes: 20,
  timeBudgetMinutes: 26,
  clinicalDomainTag: 'Antipsychotic Adverse Effects & Movement Emergencies',
  chiefComplaint:
    '"Ever since the hospital switched my meds nine days ago, I have this unbearable motor running inside my legs—I cannot sit down for thirty seconds without jumping up."',
  patientProfile: {
    name: 'Marcus Vance',
    age: 26,
    pronouns: 'he/him',
    occupation: 'Warehouse Inventory Specialist',
    setting: 'Outpatient Psychiatric Urgent Follow-up Clinic',
    vitals: {
      bp: '126/78 mmHg',
      hr: '96 bpm',
      rr: '18/min',
      temp: '98.3°F (36.8°C)',
      spo2: '99% RA',
      weight: '174 lbs',
      bmi: '24.4',
    },
    initialMSE: {
      appearance: 'T-shirt and joggers, mild perspiration on forehead, disheveled from sleeplessness',
      behavior: 'Pacing continuously around exam room; when seated, marches feet and rocks trunk constantly',
      speech: 'Normal rate, tense volume, coherent, urgent tone requesting relief',
      mood: '"Miserable and climbing out of my skin"',
      affect: 'Markedly dysphoric, distressed, tense, reactive to reassurance',
      thoughtProcess: 'Linear, logical, focused entirely on physical restlessness',
      thoughtContent: 'Distress-driven thoughts that he cannot endure this sensation; denies delusions',
      perceptions: 'Denies current auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; distractible due to motor restlessness, intact memory',
      insightJudgment: 'Good; recognizes restlessness began after medication change and seeks medical help',
    },
  },
  screeningTools: [
    {
      id: 'scr-c42-bars',
      toolName: 'Barnes Akathisia Rating Scale',
      abbreviation: 'BARS',
      score: '11 / 14 (Global Clinical Assessment = 4, Marked)',
      severity: 'Marked acute akathisia',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Objective item: continuous pacing and alternating foot marching when seated',
        'Subjective awareness: intense inner restlessness localized to legs and torso',
        'Subjective distress: severe dysphoria driving acute desperation for relief',
      ],
      clinicalSignificance:
        'Confirms severe Medication-Induced Acute Akathisia (G25.71) and guides immediate dose reduction or switch plus first-line propranolol.',
    },
    {
      id: 'scr-c42-panss',
      toolName: 'Positive and Negative Syndrome Scale',
      abbreviation: 'PANSS',
      score: '38 / 210 (Positive Subscale = 8 / 49)',
      severity: 'Stable low positive psychotic symptom burden',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Hallucinations and persecutory beliefs from 2 weeks ago remain in remission',
        'Conceptual disorganization absent; thought stream remains linear',
        'Motor hyperactivity is driven by physical restlessness rather than psychotic agitation',
      ],
      clinicalSignificance:
        'Demonstrates that agitation is NOT worsening psychosis, making antipsychotic dose escalation dangerous and contraindicated.',
    },
    {
      id: 'scr-c42-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale',
      abbreviation: 'C-SSRS',
      score: '2 / 6 (Moderate Risk)',
      severity: 'Distress-driven suicidal thoughts without active plan or intent',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Endorses fleeting thoughts of wishing to end his life solely to escape akathisia',
        'Denies specific plan, preparatory actions, or active intent to act today',
        'Strong protective anchors (sister, job, insight that symptoms are medication-induced)',
      ],
      clinicalSignificance:
        'Akathisia carries well-documented acute suicide risk; rapid symptom relief and structured safety planning are urgent priorities.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Differentiating medication restlessness from relapse and urgent treatment plan',
    patientPushback:
      '"Wait, are you sure this is not my psychosis coming back? The discharge nurse told me if I started pacing and feeling agitated, I probably needed a higher dose of my antipsychotic."',
    options: [
      {
        id: 'close-c42-therapeutic',
        text: '"I hear how unbearable this crawling restlessness inside your legs feels right now. Your voices and paranoia are completely calm, which tells us this pacing is a treatable medication side effect rather than a relapse—so instead of raising your antipsychotic, let\'s lower or switch it and start propranolol today with a 48-hour check-in and safety plan."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          'Marcus stops pacing for a moment and leans against the wall with visible relief: "Thank God—knowing I am not relapsing and that there is a pill to calm my legs down makes me feel like I can actually get through tonight."',
        feedback:
          'Correctly distinguishes akathisia from psychotic relapse, validates dysphoria, avoids contraindicated dose escalation, and establishes rapid follow-up.',
      },
      {
        id: 'close-c42-jargon',
        text: '"Your PANSS positive subscale is 8 while your BARS global score is 4, indicating striatal D2 antagonism rather than mesolimbic dopaminergic hyperactivity."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          'Marcus rubs his temples: "I cannot think straight with my legs jumping like this—just tell me in plain English if I am losing my mind again."',
        feedback:
          'Technical neuroreceptor jargon fails to reassure an acutely distressed patient.',
      },
      {
        id: 'close-c42-dismissive',
        text: '"Just to be safe against relapse, we are going to raise your haloperidol tonight and see if you adjust to the restlessness over the next couple of weeks."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Marcus panics: "Raise it? If this gets any worse tonight I swear I am going to lose it—I am not taking another pill."',
        feedback:
          'Escalating the offending antipsychotic worsens akathisia, drives nonadherence, and dangerously increases suicide risk.',
      },
    ],
  },
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-akathisia',
    keyRuleOutIds: ['dx-psychotic-agitation', 'dx-mania-agitation', 'dx-nms'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-propranolol',
      'wu-reduce-switch-ap',
      'wu-check-asthma-ecg',
      'wu-safety-plan-akathisia',
      'wu-bars-monitor',
    ],
    teachingSummary:
      'Marcus presents with classic Medication-Induced Acute Akathisia (G25.71) starting 9 days after initiating haloperidol 5 mg daily alongside aripiprazole 15 mg daily. He exhibits hallmark subjective inner restlessness ("skin crawling," "motor in my legs") and objective pacing/foot-marching, accompanied by severe dysphoria and distress-driven passive/active suicidal thoughts. Crucially, his reality testing is intact and prior auditory hallucinations have resolved—meaning this is NOT worsening psychotic agitation. Increasing the antipsychotic is strictly contraindicated; management requires reducing/switching the offending dopamine blocker and initiating first-line propranolol (after screening for asthma/bradycardia) with rapid 48-hour follow-up and safety planning.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-akathisia',
      name: 'Medication-Induced Acute Akathisia',
      dsmCode: 'G25.71',
      category: 'Medication-Induced Movement Disorders',
    },
    {
      id: 'dx-psychotic-agitation',
      name: 'Worsening Psychotic Agitation / Schizophreniform Relapse',
      dsmCode: 'F20.81',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-mania-agitation',
      name: 'Bipolar I Disorder, Manic Episode with Psychomotor Agitation',
      dsmCode: 'F31.12',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-nms',
      name: 'Neuroleptic Malignant Syndrome (Early)',
      dsmCode: 'G21.0',
      category: 'Medication-Induced Movement Disorders',
    },
    {
      id: 'dx-panic',
      name: 'Panic Disorder',
      dsmCode: 'F41.0',
      category: 'Anxiety Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c42-timeline',
      group: 'Medication & Temporal Link',
      label: 'Onset within days (9 days) of starting/titrating high-potency D2 blocker + partial agonist (haloperidol/aripiprazole)',
      linkedClueIds: ['clue-c42-med-timeline'],
    },
    {
      id: 'crit-c42-subjective',
      group: 'Akathisia Core Triad',
      label: 'Intense subjective inner restlessness ("motor in legs", "skin crawling") and dysphoria',
      linkedClueIds: ['clue-c42-inner-restless'],
    },
    {
      id: 'crit-c42-objective',
      group: 'Akathisia Core Triad',
      label: 'Objective repetitive motor movements (pacing, marching feet while seated, inability to sit still)',
      linkedClueIds: ['clue-c42-objective-pacing'],
    },
    {
      id: 'crit-c42-psychosis-ruleout',
      group: 'Critical Differential Rule-Outs',
      label: 'Intact reality testing; prior auditory hallucinations and paranoia remain resolved',
      linkedClueIds: ['clue-c42-psychosis-resolved'],
    },
    {
      id: 'crit-c42-nms-ruleout',
      group: 'Critical Differential Rule-Outs',
      label: 'Afebrile, no lead-pipe rigidity, autonomic instability, or delirium (rules out NMS)',
      linkedClueIds: ['clue-c42-no-nms'],
    },
    {
      id: 'crit-c42-safety',
      group: 'Safety & Prescribing Clearance',
      label: 'Assessed akathisia-driven suicidal ideation, plan/intent, protective factors, and beta-blocker contraindications',
      linkedClueIds: ['clue-c42-akathisia-si', 'clue-c42-no-asthma'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-propranolol',
      label: 'Initiate first-line Propranolol 10-20 mg TID (lipophilic beta-blocker) for acute akathisia relief',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Propranolol is gold-standard first-line pharmacotherapy for acute antipsychotic-induced akathisia once asthma and bradycardia are excluded.',
    },
    {
      id: 'wu-reduce-switch-ap',
      label: 'Discontinue overlapping haloperidol and lower/cross-taper aripiprazole to a lower-akathisia agent (e.g., quetiapine)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Removing redundant D2 blockade / lowering dose addresses the root cause of akathisia while maintaining antipsychotic protection.',
    },
    {
      id: 'wu-check-asthma-ecg',
      label: 'Verify absence of asthma/COPD, check orthostatic vitals and baseline ECG, and order BMP/CK',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Confirms medical safety for beta-blocker initiation and rules out rhabdomyolysis or occult NMS.',
    },
    {
      id: 'wu-safety-plan-akathisia',
      label: 'Complete Stanley-Brown Safety Plan and schedule 48-hour urgent follow-up call/visit',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Akathisia-associated dysphoria sharply elevates acute suicide risk; close follow-up ensures rapid symptom resolution.',
    },
    {
      id: 'wu-bars-monitor',
      label: 'Document serial Barnes Akathisia Rating Scale (BARS) scores and engage sister for support',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Objective BARS tracking verifies treatment response and prevents abrupt unsupervised medication discontinuation.',
    },
    {
      id: 'wu-increase-haloperidol',
      label: 'Increase Haloperidol to 10 mg BID for presumed breakthrough psychotic agitation',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: misinterpreting akathisia as psychotic agitation and raising the antipsychotic severely worsens akathisia and suicide risk.',
    },
    {
      id: 'wu-inpatient-seclusion',
      label: 'Order emergency IM antipsychotic sedation and involuntary psychiatric hold for agitation',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Patient is cooperative with intact reality testing, zero active suicidal plan, and strong insight; urgent outpatient medical adjustment is safe and therapeutic.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c42-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Marcus, I can see how uncomfortable you are right now—you are welcome to stand or pace while we talk. Tell me what these past nine days have felt like.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'I appreciate you letting me stand. Ever since they changed my pills nine days ago, I cannot sit down and I feel terrible.',
        open: 'Thank you for not forcing me to sit. Nine days ago they started my new meds, and within three days my legs felt like they had an electric motor humming inside them. Yesterday and today it got so bad I paced my apartment floor for six hours straight.',
      },
      revealedClues: [
        {
          id: 'clue-c42-objective-pacing',
          label: 'Continuous pacing & inability to sit still, pacing 6 hours straight at home',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-akathisia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Visibly relieved by permission to stand; continues rhythmic weight-shifting from foot to foot.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended Physical & Temporal Distress',
      clinicalRationale:
        'Allowing the akathisic patient to stand immediately builds trust while capturing the 9-day onset and severe pacing behavior.',
    },
    {
      id: 'q-c42-hpi-inner',
      category: 'HPI & Symptoms',
      promptText:
        'Describe the sensation itself—is your body moving because you feel scared of something, or is it an internal physical urge inside your muscles and skin?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c42-hpi-open'],
        hint: 'Explore his initial story first.',
      },
      responses: {
        guarded:
          'It is like my skin is crawling and my legs force me to keep moving.',
        open: 'It is 100% inside my body—like ants under my skin and a restless pressure in my shins and chest that screams at me to move. I am not scared anyone is chasing me; my own nervous system just will not turn off.',
      },
      revealedClues: [
        {
          id: 'clue-c42-inner-restless',
          label: 'Intense subjective inner restlessness ("skin crawling", "pressure in shins") distinct from fear',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-akathisia'],
          rulesOutDiagnoses: ['dx-psychotic-agitation', 'dx-panic'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Subjective Inner Restlessness vs. Psychotic Fear',
      clinicalRationale:
        'Distinguishes subjective somatic akathisia from anxiety or paranoia-driven pacing.',
    },
    {
      id: 'q-c42-hpi-relief',
      category: 'HPI & Symptoms',
      promptText:
        'What happens when you try to force yourself to sit in that chair or lie down on your bed?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Sitting makes it way worse. I have to bounce my knees or get right back up.',
        open: 'If I sit for twenty seconds, my feet start marching on their own and my chest feels like it will explode. Walking gives maybe ten percent relief, so I just pace all night.',
      },
      revealedClues: [],
      mseUpdate: 'Briefly sits at edge of chair to demonstrate, immediately pumping both heels up and down.',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents classic BARS objective findings: marching in place, rocking, and relief only during ambulation.',
    },
    {
      id: 'q-c42-hpi-psych-compare',
      category: 'HPI & Symptoms',
      promptText:
        'Think back to two weeks ago when you were first hospitalized—does what you feel today feel like that episode, or something completely different?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Totally different. Two weeks ago my head was noisy; now it is just my body.',
        open: 'Night and day different. Two weeks ago I was terrified of cameras and hearing whispers. Right now my mind is completely clear—if my legs would just stop twitching, I would feel totally normal.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Patient insight contrasting prior psychosis with current somatic motor restlessness strongly supports akathisia.',
    },
    {
      id: 'q-c42-hpi-muscle-spasm',
      category: 'HPI & Symptoms',
      promptText:
        'Have you had any painful locked muscle cramps—like your neck twisting to one side, your jaw clenching shut, or your eyes rolling upward?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'No locked muscles or neck twisting, just constant restlessness.',
        open: 'No painful neck twisting, tongue spasms, or eye rolling—my muscles are not locked up, they just feel unbearably fidgety.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates acute akathisia from acute dystonic reactions, which present with sustained painful muscle spasms.',
    },
    {
      id: 'q-c42-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'So it sounds like your psychotic agitation is breaking back through and you need a stronger dose of medication right away?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Marcus tenses up: "Wait—you think I am getting crazy again? I told you it started after the pills!"',
        open: 'Marcus shakes his head desperately: "No, listen to me—my thoughts are fine! Every time I took the morning dose it got worse, not better."',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Misattributing akathisia to worsening psychosis invalidates the patient and leads toward dangerous antipsychotic dose escalation.',
    },

    // Mood & Mania (4)
    {
      id: 'q-c42-mood-dysphoria',
      category: 'Mood & Mania',
      promptText:
        'Emotionally, how has this physical restlessness affected your mood over the last week?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I feel miserable and worn down because I cannot relax for one second.',
        open: 'It is pure torture—I feel irritable, hopeless, and on the verge of tears just from sheer exhaustion. Before this started, I was actually relieved the hospital helped me.',
      },
      revealedClues: [
        {
          id: 'clue-c42-dysphoria',
          label: 'Severe akathisia-induced dysphoria secondary to unrelenting motor distress',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-akathisia'],
          rulesOutDiagnoses: ['dx-mania-agitation'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Captures the characteristic affective dysphoria of akathisia ("dysphoric restlessness") rather than manic euphoria.',
    },
    {
      id: 'q-c42-mood-sleep',
      category: 'Mood & Mania',
      promptText:
        'Tell me about your sleep—are you staying up because you feel energized and need less sleep, or because your legs will not let you lie still?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I am dead tired. I just cannot keep my legs still in bed.',
        open: 'I am exhausted out of my mind—I want nothing more than to sleep ten hours, but every time I lie down my legs jerk and burn until I have to get up and pace the hallway.',
      },
      revealedClues: [
        {
          id: 'clue-c42-sleep-fatigue',
          label: 'Severe sleep deprivation with preserved desire for sleep (rules out manic decreased need)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-akathisia'],
          rulesOutDiagnoses: ['dx-mania-agitation'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes akathisia-related insomnia (exhausted, desperate to sleep) from mania (energized on minimal sleep).',
    },
    {
      id: 'q-c42-mood-grandiosity',
      category: 'Mood & Mania',
      promptText:
        'Have you felt unusually confident, euphoric, talking faster than normal, or starting reckless projects this week?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'No, definitely not euphoric—I feel awful.',
        open: 'No grand ideas, no spending sprees, no high mood at all. I just called out sick from the warehouse because I cannot stand at a workstation comfortably.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out Bipolar I manic psychomotor agitation.',
    },
    {
      id: 'q-c42-mood-panic',
      category: 'Mood & Mania',
      promptText:
        'Does this come in sudden 10-minute waves with fear of a heart attack, or is it a steady restless urge all day long?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'It is pretty much steady from an hour after my morning pills until late at night.',
        open: 'It is not random 10-minute panic attacks—it ramps up about an hour after my morning dose and stays locked on all day.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Steady medication-linked restlessness differentiates akathisia from episodic Panic Disorder.',
    },

    // Safety & Risk (5)
    {
      id: 'q-c42-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Marcus, people dealing with restlessness this intense sometimes tell me it feels so unbearable they start having thoughts of ending their life just to make it stop. Have those thoughts crossed your mind?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c42-hpi-open'],
        hint: 'Establish alliance around his physical distress first.',
      },
      responses: {
        guarded:
          'I mean, last night I thought I could not take one more night of this.',
        open: 'Honestly, yes—around 3 a.m. last night pacing my kitchen, I thought, "If I have to live like this forever, I would rather be dead." That scared me, because I do not actually want to die—I just want my body to stop crawling.',
      },
      revealedClues: [
        {
          id: 'clue-c42-akathisia-si',
          label: 'Acute distress-driven suicidal ideation ("rather be dead" to escape restlessness)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-akathisia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Pauses briefly, looks directly at clinician with watery eyes while disclosing 3 a.m. thoughts.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Akathisia-Driven Suicide Risk Screen',
      clinicalRationale:
        'Akathisia is an acute, modifiable driver of suicide risk; normalizing the link encourages honest disclosure of desperation-driven SI.',
    },
    {
      id: 'q-c42-safety-intent',
      category: 'Safety & Risk',
      promptText:
        'Thank you for trusting me with that. Right now today, do you have a specific plan, method, or intention to hurt yourself?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c42-safety-si'],
        hint: 'Screen for suicidal thoughts before assessing plan and intent.',
      },
      responses: {
        guarded:
          'No plan or intent. That is why I came straight to clinic today.',
        open: 'No plan and no intent—I called my sister at 7 a.m. to drive me here because I knew it had to be the medication and I wanted medical help, not to end my life.',
      },
      revealedClues: [
        {
          id: 'clue-c42-no-plan',
          label: 'No suicidal plan or active intent; actively sought help with sister',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Stratifies acute suicide risk (ideation without plan/intent, help-seeking behavior) to guide safe outpatient vs. inpatient disposition.',
    },
    {
      id: 'q-c42-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Have you ever attempted suicide in the past, and are there firearms or extra medications in your apartment right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-c42-safety-si'],
        hint: 'Complete SI screening first.',
      },
      responses: {
        guarded:
          'No past attempts and no guns. Just my prescribed bottles.',
        open: 'Never any past attempts. No firearms in my place—just my current med bottles, and my sister is happy to hold onto any extra pills while we adjust them.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses lifetime attempt history and lethal means availability.',
    },
    {
      id: 'q-c42-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded right now, and is your sister able to stay connected with you over the next couple of days while we fix this?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c42-safety-si'],
        hint: 'Explore protective factors after risk disclosure.',
      },
      responses: {
        guarded:
          'My sister is in the waiting room right now, and I want to get back to work.',
        open: 'My sister Tanya lives ten minutes away and already offered to stay at my place tonight. I also love my warehouse crew and just want to feel steady again.',
      },
      revealedClues: [
        {
          id: 'clue-c42-protective',
          label: 'Strong protective support: sister Tanya in waiting room willing to supervise tonight',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies immediate family supervision and protective factors enabling safe urgent outpatient management.',
    },
    {
      id: 'q-c42-safety-aggression',
      category: 'Safety & Risk',
      promptText:
        'With how irritable and wound up you feel, have you had any urges to lash out violently or hurt anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, not at anyone else.',
        open: 'No, never—I am frustrated with the medication, not angry at people around me.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes violence/aggression safety screening.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-c42-psych-voices',
      category: 'Psychosis & Trauma',
      promptText:
        'Let us check directly on the symptoms that brought you to the hospital two weeks ago: are you hearing any voices, whispers, or seeing things others cannot see right now?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      responses: {
        guarded:
          'No voices at all for over a week now.',
        open: 'Zero voices and zero hallucinations for the past ten days. My head is actually quiet and clear—except for being exhausted from not sleeping.',
      },
      revealedClues: [
        {
          id: 'clue-c42-psychosis-resolved',
          label: 'Prior auditory hallucinations and paranoia remain fully resolved x10 days',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-akathisia'],
          rulesOutDiagnoses: ['dx-psychotic-agitation'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Verify Psychotic Remission vs. Relapse',
      clinicalRationale:
        'Confirming remission of hallucinations/delusions proves the current restlessness is iatrogenic akathisia rather than psychotic decompensation.',
    },
    {
      id: 'q-c42-psych-paranoia',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you have any worries right now that people are watching you, plotting against you, or putting thoughts into your head?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c42-psych-voices'],
        hint: 'Assess perceptual symptoms first.',
      },
      responses: {
        guarded:
          'No, I know nobody is watching me now.',
        open: 'None of that—looking back, I realize I was under huge stress two weeks ago, and those paranoid thoughts are completely gone now.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents intact reality testing and insight into prior psychotic episode.',
    },
    {
      id: 'q-c42-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Did anything traumatic happen during your hospital stay, or in the past, that might be triggering nightmares or hypervigilance?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Hospital was stressful, no trauma or flashbacks.',
        open: 'Getting admitted was scary, sure, but I am not having nightmares or flashbacks—just physical restlessness in my legs.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for trauma-related hyperarousal as a differential.',
    },
    {
      id: 'q-c42-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'If you cannot sit down in that chair right now, I have to assume your psychosis is out of control and call security for an injection.',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded:
          'Marcus backs toward the door: "What?! I am not threatening anyone—why are you calling security?!"',
        open: 'Marcus looks betrayed: "I came here asking for help and you are threatening to hold me down and inject me with more of the stuff doing this to me!"',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Threatening forced IM antipsychotic administration to an akathisic patient destroys rapport and risks adding more D2 blockade.',
    },

    // Medical & Substance (5)
    {
      id: 'q-c42-med-timeline',
      category: 'Medical & Substance',
      promptText:
        'Walk me through your exact medication bottles—what doses were started or changed nine days ago, and are you taking them every day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Haloperidol 5 mg and aripiprazole 15 mg, both started nine days ago.',
        open: 'I brought my pill bottles: they kept me on haloperidol 5 mg every morning while starting aripiprazole 15 mg daily nine days ago to cross-taper, and I have taken every single dose.',
      },
      revealedClues: [
        {
          id: 'clue-c42-med-timeline',
          label: 'Started overlapping Haloperidol 5 mg + Aripiprazole 15 mg daily 9 days ago (high akathisia risk)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-akathisia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Overlapping high-potency FGA (haloperidol) with activating partial agonist (aripiprazole 15 mg) creates profound acute akathisia risk.',
    },
    {
      id: 'q-c42-med-nms',
      category: 'Medical & Substance',
      promptText:
        'Have you had any fevers, profuse sweating, dark urine, severe muscle stiffness, or confusion over the past few days?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'No fever, no stiff muscles, no confusion.',
        open: 'No fevers, no chills, normal urine color, and my arms and legs bend completely loosely—no stiffness or confusion at all.',
      },
      revealedClues: [
        {
          id: 'clue-c42-no-nms',
          label: 'Afebrile, no rigidity, no autonomic instability or delirium (rules out NMS)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-nms'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Essential medical safety check to exclude Neuroleptic Malignant Syndrome (NMS) in any patient on dual dopamine antagonists.',
    },
    {
      id: 'q-c42-med-asthma',
      category: 'Medical & Substance',
      promptText:
        'Before we pick a medication to calm this restlessness, do you have any history of asthma, wheezing, low blood pressure, or heart rhythm issues?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c42-med-timeline'],
        hint: 'Identify the current medication regimen first.',
      },
      responses: {
        guarded:
          'No asthma, no heart problems, never used an inhaler.',
        open: 'Never had asthma, wheezing, or heart trouble, and my resting heart rate is usually in the 70s when I am not pacing.',
      },
      revealedClues: [
        {
          id: 'clue-c42-no-asthma',
          label: 'No asthma, bronchospasm, or bradycardia (cleared for first-line propranolol)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screening for reactive airway disease and bradycardia/hypotension is mandatory prior to prescribing non-selective beta-blockers (propranolol).',
    },
    {
      id: 'q-c42-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Have you been using caffeine, energy drinks, nicotine, cannabis, alcohol, or any stimulants since leaving the hospital?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'Just one morning coffee. No drugs or alcohol.',
        open: 'I quit cannabis completely three weeks ago before the hospital, no alcohol or street stimulants, and I stopped drinking coffee three days ago because I worried it made my legs worse.',
      },
      revealedClues: [
        {
          id: 'clue-c42-no-substances',
          label: 'Abstinent from cannabis, alcohol, stimulants, and caffeine',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-akathisia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Excludes stimulant intoxication, caffeine excess, or sedative/alcohol withdrawal mimicking akathisia.',
    },
    {
      id: 'q-c42-med-shoes-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Did you recently switch to a new brand of running shoes or arch inserts at the warehouse?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'Same sneakers I have worn for months.',
        open: 'No, same old shoes—this is definitely coming from inside my body, not my sneakers.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential question wastes OSCE time and misses the obvious iatrogenic movement emergency.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-c42-fam-adherence',
      category: 'Psychosocial & Family',
      promptText:
        'How close have you felt to stopping your psychiatric medications altogether because of this restlessness?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate rapport first so he feels safe admitting nonadherence temptation.',
      },
      responses: {
        guarded:
          'I thought about skipping tonight\'s pills if nobody could help me.',
        open: 'To be totally honest, if we cannot fix this today, there is zero chance I will keep taking those pills tonight—even though I know I need something to stay well.',
      },
      revealedClues: [
        {
          id: 'clue-c42-adherence-risk',
          label: 'High risk of medication abandonment unless akathisia is treated urgently today',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-akathisia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Nods emphatically, expressing determination to stay well if side effects are relieved.',
      rubricWeight: 'high',
      clinicalRationale:
        'Untreated akathisia is a leading cause of antipsychotic nonadherence and subsequent relapse; addressing it urgently preserves alliance.',
    },
    {
      id: 'q-c42-fam-work',
      category: 'Psychosocial & Family',
      promptText:
        'How is this affecting your warehouse job and daily routine right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I had to take sick days this week because I could not focus.',
        open: 'My supervisor let me take medical leave until Monday. I really want to keep my job—I have worked there three years without a write-up.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses functional impairment and occupational stability.',
    },
    {
      id: 'q-c42-fam-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'What has your sister Tanya noticed over the past few days when she checks on you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'She noticed I could not sit through dinner last night.',
        open: 'She saw me pacing laps around the dining table during dinner and texted my case manager first thing this morning because she knew I was miserable.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Corroborates observable motor restlessness and confirms reliable family collateral.',
    },
  ],
};
