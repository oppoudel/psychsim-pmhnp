import { ClinicalCase } from '../../types/clinical';

export const case51NmsEmergency: ClinicalCase = {
  id: 'case-51-nms-emergency',
  caseNumber: 51,
  title:
    '"After the IM haloperidol shot two days ago, he spiked a fever and went stiff as a board"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Psychopharmacology Emergencies & Dopamine Blockade',
  chiefComplaint:
    '"He barely spoke yesterday after that injection, and this morning he is burning up with a fever and his whole body is locked stiff like iron." (Reported by sister at bedside)',
  patientProfile: {
    name: 'Marcus Delgado',
    age: 38,
    pronouns: 'he/him',
    occupation: 'Warehouse Operations Supervisor (on short-term medical leave)',
    setting: 'Acute Psychiatric Observation Unit — Urgent Bedside Evaluation with Sister',
    vitals: {
      bp: '166/98 mmHg (labile: 138/84 to 172/102)',
      hr: '122 bpm',
      rr: '24/min',
      temp: '103.1°F (39.5°C)',
      spo2: '96% RA',
      weight: '188 lbs',
      bmi: '26.3',
    },
    initialMSE: {
      appearance: 'Diaphoretic, flushed skin, hospital gown soaked at collar, lying rigid on stretcher',
      behavior: 'Profoundly akinetic with generalized "lead-pipe" rigidity across all four limbs; minimal spontaneous movement',
      speech: 'Mute; emits occasional low strained groan when extremities are passively moved',
      mood: 'Unable to state verbally; sister reports acute distress prior to mutism',
      affect: 'Blank, fixed, strained grimace during passive range of motion',
      thoughtProcess: 'Unable to assess fully due to mutism and obtundation',
      thoughtContent: 'Appears confused and minimally responsive to simple commands',
      perceptions: 'Unable to assess; no obvious tracking of unseen stimuli',
      cognition: 'Lethargic, fluctuating alertness, oriented only briefly to own name',
      insightJudgment: 'Impaired secondary to acute toxic-metabolic encephalopathy',
    },
  },
  screeningTools: [
    {
      id: 'scr-c51-hunter',
      toolName: 'Hunter Serotonin Toxicity Criteria',
      abbreviation: 'Hunter Criteria',
      score: 'Negative (0 pathways met)',
      severity: 'Does not meet criteria for Serotonin Syndrome',
      status: 'negative',
      availability: 'orderable',
      keyFindings: [
        'No spontaneous, inducible, or ocular clonus; deep tendon reflexes are diminished (1+ hyporeflexia)',
        'Zero recent serotonergic agent escalation or combination therapy',
        'Generalized lead-pipe muscular rigidity rather than lower-extremity hyperreflexia or myoclonus',
      ],
      clinicalSignificance:
        'Rules out Serotonin Syndrome and confirms dopamine D2 blockade toxicity (NMS) given IM haloperidol 10 mg 48 hours ago, lead-pipe rigidity, and hyporeflexia.',
    },
    {
      id: 'scr-c51-bfcrs',
      toolName: 'Bush-Francis Catatonia Rating Scale',
      abbreviation: 'BFCRS',
      score: '14 / 69 (Overlapping mutism and rigidity)',
      severity: 'Borderline overlapping features (NMS vs. malignant catatonia)',
      status: 'borderline',
      availability: 'orderable',
      keyFindings: [
        'Mutism, stupor, autonomic abnormality, and severe muscular rigidity overlap with catatonic syndromes',
        'Absent waxy flexibility, echolalia, and posturing; instead exhibits uniform lead-pipe resistance',
        'High fever (103.1 F) emerging 48 hours after IM haloperidol 10 mg favors NMS over primary catatonia',
      ],
      clinicalSignificance:
        'Highlights clinical overlap between NMS and malignant catatonia while underscoring why antipsychotics must be stopped immediately and emergency medical stabilization initiated.',
    },
    {
      id: 'scr-c51-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale',
      abbreviation: 'C-SSRS',
      score: '0 / 6 (Unable directly; collateral negative)',
      severity: 'No suicidal ideation or self-harm reported prior to mutism',
      status: 'negative',
      availability: 'orderable',
      keyFindings: [
        'Patient is currently mute and encephalopathic, unable to self-report',
        'Sister at bedside confirms zero suicidal statements, plan, or intentional overdose before urgent visit',
        'Acute risk is driven by life-threatening Neuroleptic Malignant Syndrome rather than suicidal intent',
      ],
      clinicalSignificance:
        'Documents absence of pre-existing suicidal intent while prioritizing emergent medical transfer for hyperthermia, rhabdomyolysis, and autonomic instability.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-nms',
    keyRuleOutIds: ['dx-serotonin-syndrome', 'dx-malignant-catatonia', 'dx-meningitis-sepsis'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-stop-antipsychotics',
      'wu-stat-ed-icu',
      'wu-nms-labs-ck',
      'wu-dantrolene-bromo',
      'wu-rule-out-infection',
    ],
    teachingSummary:
      'Marcus is experiencing Neuroleptic Malignant Syndrome (NMS, G21.0), a life-threatening medical emergency triggered 48 hours after receiving IM haloperidol 10 mg for acute agitation. He exhibits the classic tetrad: hyperthermia (103.1°F), generalized "lead-pipe" rigidity, autonomic instability (labile BP 166/98, tachycardia HR 122, tachypnea, profuse diaphoresis), and altered mental status (mutism/stupor). Key diagnostic pivot vs. Serotonin Syndrome: NMS presents with dopamine-blocker exposure, subacute onset over 24–72 hours, lead-pipe rigidity, and hyporeflexia (1+ DTRs, NO clonus), whereas Serotonin Syndrome presents rapidly (hours) after serotonergic agents with hyperreflexia and clonus. Immediate priorities: discontinue ALL dopamine antagonists, STAT transfer to ED/ICU for aggressive IV hydration, cooling, airway/CK/renal monitoring (rhabdomyolysis risk), and targeted pharmacotherapy (dantrolene and/or bromocriptine).',
  },
  possibleDiagnoses: [
    {
      id: 'dx-nms',
      name: 'Neuroleptic Malignant Syndrome (Medical Emergency)',
      dsmCode: 'G21.0',
      category: 'Medication-Induced Medical Emergencies',
    },
    {
      id: 'dx-serotonin-syndrome',
      name: 'Medication-Induced Serotonin Syndrome',
      dsmCode: 'T43.205A',
      category: 'Medication-Induced Medical Emergencies',
    },
    {
      id: 'dx-malignant-catatonia',
      name: 'Malignant (Lethal) Catatonia',
      dsmCode: 'F06.1',
      category: 'Catatonia & Movement Disorders',
    },
    {
      id: 'dx-meningitis-sepsis',
      name: 'CNS Infection / Sepsis (Meningitis or Encephalitis)',
      dsmCode: 'G03.9',
      category: 'Medical & Infectious Emergencies',
    },
    {
      id: 'dx-acute-dystonia',
      name: 'Acute Antipsychotic-Induced Dystonia / Parkinsonism',
      dsmCode: 'G24.02',
      category: 'Medication-Induced Movement Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-d2-exposure',
      group: 'Dopamine Antagonist Exposure',
      label: 'Received high-potency IM Haloperidol 10 mg 48 hours prior to symptom escalation',
      linkedClueIds: ['clue-haloperidol-im'],
    },
    {
      id: 'crit-hyperthermia',
      group: 'NMS Core Tetrad',
      label: 'High fever (103.1°F) with profuse diaphoresis',
      linkedClueIds: ['clue-fever-diaphoresis'],
    },
    {
      id: 'crit-lead-pipe',
      group: 'NMS Core Tetrad',
      label: 'Generalized "lead-pipe" muscular rigidity across all extremities',
      linkedClueIds: ['clue-lead-pipe'],
    },
    {
      id: 'crit-autonomic',
      group: 'NMS Core Tetrad',
      label: 'Autonomic instability (labile HTN 166/98, HR 122, RR 24)',
      linkedClueIds: ['clue-autonomic-labile'],
    },
    {
      id: 'crit-mental-status',
      group: 'NMS Core Tetrad',
      label: 'Altered mental status progressing to mutism and stupor',
      linkedClueIds: ['clue-mutism-stupor'],
    },
    {
      id: 'crit-vs-ss',
      group: 'Critical Differential Pivot',
      label: 'Hyporeflexia (1+ DTRs) and absent clonus (rules out Serotonin Syndrome)',
      linkedClueIds: ['clue-hyporeflexia-no-clonus', 'clue-no-serotonergics'],
    },
    {
      id: 'crit-rhabdo-risk',
      group: 'Complication & Safety Assessment',
      label: 'Dark tea-colored urine / muscle breakdown risk (CK/renal/aspiration risk)',
      linkedClueIds: ['clue-dark-urine'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-stop-antipsychotics',
      label: 'Immediately discontinue ALL antipsychotics and dopamine-blocking agents',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'The single most critical first step in NMS is immediate cessation of the offending dopamine D2 antagonist.',
    },
    {
      id: 'wu-stat-ed-icu',
      label: 'Initiate STAT medical transfer to ED/ICU for airway protection, external cooling, and IV hydration',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'NMS carries 10–20% mortality without ICU-level hemodynamic monitoring, aggressive volume resuscitation, and cooling.',
    },
    {
      id: 'wu-nms-labs-ck',
      label: 'Order STAT Creatine Kinase (CK), BMP/renal panel, CBC, LFTs, serum electrolytes, UA (myoglobin), and blood cultures',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Expect markedly elevated CK (>1,000 to >10,000 U/L) and leukocytosis; monitors for rhabdomyolysis, hyperkalemia, and AKI while ruling out sepsis.',
    },
    {
      id: 'wu-dantrolene-bromo',
      label: 'Coordinate ED/ICU dantrolene (IV muscle relaxant) and/or bromocriptine (dopamine agonist) plus lorazepam support',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Dantrolene reduces peripheral calcium release and rigidity/hyperthermia; bromocriptine restores central dopaminergic tone.',
    },
    {
      id: 'wu-rule-out-infection',
      label: 'Obtain chest X-ray, urine culture, and evaluate for lumbar puncture if CNS infection remains uncertain',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'NMS is a diagnosis of exclusion; sepsis, aspiration pneumonia, and viral/bacterial meningitis must be ruled out.',
    },
    {
      id: 'wu-switch-haldol-risperidone',
      label: 'Switch from haloperidol to oral risperidone 2 mg BID or IM olanzapine 10 mg for agitation',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Any antipsychotic (typical or atypical) worsens dopamine blockade and can be fatal during active NMS.',
    },
    {
      id: 'wu-benztropine-discharge',
      label: 'Administer oral benztropine 2 mg for stiffness and discharge home with sister to monitor fever',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Treating NMS as simple extrapyramidal stiffness and discharging home delays ICU care and risks fatal rhabdomyolysis or cardiac arrest.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-timeline-sister',
      category: 'HPI & Symptoms',
      promptText:
        'I can see Marcus is struggling to speak right now. Can you walk me through everything that happened over the past two to three days leading up to this stiffness and fever?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Sister: "He got a shot two days ago because he was really agitated at the clinic, and then yesterday he just went quiet and stiff."',
        open: 'Sister: "Two nights ago he came into urgent care super worked up and yelling, so they gave him a haloperidol shot in his arm. Yesterday he barely talked, started sweating through his sheets, and by this morning he spiked a 103 fever and locked up stiff as a board."',
      },
      revealedClues: [
        {
          id: 'clue-haloperidol-im',
          label: 'IM haloperidol 10 mg administered 48 hrs ago followed by progressive deterioration',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-nms', 'dx-acute-dystonia'],
          rulesOutDiagnoses: ['dx-serotonin-syndrome'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Patient lies motionless staring upward; sister leans forward anxiously beside stretcher.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Establish 48-Hour Timeline & IM Haloperidol Trigger',
      clinicalRationale:
        'Engaging the collateral informant immediately with an open-ended timeline establishes the classic 24–72 hour post-neuroleptic progression.',
    },
    {
      id: 'q-hpi-speech-alertness',
      category: 'HPI & Symptoms',
      promptText:
        'When did Marcus stop talking, and does he seem aware of you when you call his name or hold his hand?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-timeline-sister'],
        hint: 'Ask the sister for the overall timeline first.',
      },
      responses: {
        guarded:
          'Sister: "He stopped answering me last night. He just stares blankly." (Patient does not blink when spoken to.)',
        open: 'Sister: "Yesterday afternoon he could only whisper one word at a time, and since midnight he has been totally mute. Sometimes his eyes track me for a second, then he drifts right back into this blank daze." (Marcus gives a weak, delayed blink.)',
      },
      revealedClues: [
        {
          id: 'clue-mutism-stupor',
          label: 'Progressive encephalopathy from slowed speech to mutism and stupor',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-nms', 'dx-malignant-catatonia'],
          rulesOutDiagnoses: ['dx-acute-dystonia'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Mute; exhibits delayed, minimal eye-blink response to sister calling his name.',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents acute mental status deterioration (mutism/stupor), distinguishing NMS from simple acute dystonia or parkinsonism where sensorium remains clear.',
    },
    {
      id: 'q-hpi-rigidity-exam',
      category: 'HPI & Symptoms',
      promptText:
        'Marcus, I am going to gently bend your elbow and wrist now to check your muscle tone—let me know if anything hurts. (Perform passive ROM exam)',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          '(Patient groans softly; arm feels uniformly stiff like bending a heavy metal pipe throughout the entire arc.)',
        open: '(Marcus lets out a strained groan and sweats heavily; both arms and legs show severe, smooth, constant resistance through the full range of motion—classic lead-pipe rigidity, without cogwheel ratcheting or waxy holding.)',
      },
      revealedClues: [
        {
          id: 'clue-lead-pipe',
          label: 'Generalized "lead-pipe" rigidity across all four extremities on passive ROM',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: ['dx-serotonin-syndrome'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Uniform lead-pipe resistance bilaterally; grimaces and groans softly during passive flexion.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Lead-Pipe Rigidity Assessment',
      clinicalRationale:
        'Bedside passive range of motion confirms generalized lead-pipe rigidity, a hallmark neuromuscular sign separating NMS from Serotonin Syndrome.',
    },
    {
      id: 'q-hpi-reflexes-clonus',
      category: 'HPI & Symptoms',
      promptText:
        'Let me also check your knee reflexes and gently flex your ankles to look for muscle twitching or clonus. (Test DTRs and ankle clonus)',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-rigidity-exam'],
        hint: 'Assess passive muscle tone/rigidity first.',
      },
      responses: {
        guarded:
          '(Patellar reflexes are sluggish; no ankle twitching occurs when dorsiflexed.)',
        open: '(Patellar and Achilles deep tendon reflexes are 1+ and sluggish bilaterally; forceful ankle dorsiflexion elicits ZERO beats of clonus and no spontaneous myoclonic jerks.)',
      },
      revealedClues: [
        {
          id: 'clue-hyporeflexia-no-clonus',
          label: '1+ hyporeflexia and ZERO inducible ankle clonus (rules out Serotonin Syndrome)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: ['dx-serotonin-syndrome'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'DTRs 1+ bilaterally; absent ankle clonus and absent ocular clonus.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'NMS vs. Serotonin Syndrome Reflex/Clonus Pivot',
      clinicalRationale:
        'Hyporeflexia + absent clonus + lead-pipe rigidity is the definitive neuromuscular differentiator against Serotonin Syndrome (hyperreflexia + clonus).',
    },
    {
      id: 'q-hpi-autonomic-fever',
      category: 'HPI & Symptoms',
      promptText:
        'How high has his fever climbed, and have you noticed changes in his sweating, breathing, or heart pounding?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Sister: "He is drenched in sweat and his heart has been racing all morning."',
        open: 'Sister: "When I touched his forehead at 6 a.m. he was burning up—the nurse said 103.1. His shirt was soaked like he jumped in a pool, his breathing got fast, and his blood pressure keeps jumping up and down on the cuff."',
      },
      revealedClues: [
        {
          id: 'clue-fever-diaphoresis',
          label: 'Hyperthermia (103.1°F) with profuse diaphoresis',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-nms', 'dx-meningitis-sepsis'],
          rulesOutDiagnoses: ['dx-acute-dystonia'],
          isRedFlag: true,
        },
        {
          id: 'clue-autonomic-labile',
          label: 'Autonomic instability: labile BP (138/84–172/102), HR 122, RR 24',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: ['dx-acute-dystonia'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms autonomic storm and severe hyperthermia, key components of the NMS tetrad requiring immediate ICU monitoring.',
    },
    {
      id: 'q-hpi-leading-dystonia-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Stiffness after haloperidol is usually just a routine muscle cramp—should we just give him Benadryl or Cogentin and wait an hour to see if he loosens up?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Sister: "Wait, just a cramp? He has a 103 fever and cannot even talk! That does not sound routine to me."',
        open: 'Sister: "No! Two days ago you could actually talk to him—now he is burning up and locked solid. Waiting an hour with a 103 fever feels really dangerous."',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Misclassifying NMS as benign acute dystonia/EPS and delaying emergency intervention is a potentially fatal clinical error.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-agitation-context',
      category: 'Mood & Mania',
      promptText:
        'Before he got that haloperidol shot two days ago, what was going on with his mood and sleep that brought him to urgent care?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Sister: "He had not slept in four days and was talking nonstop, super paranoid and agitated."',
        open: 'Sister: "Marcus has bipolar disorder and ran out of his lithium three weeks ago. He went four nights with zero sleep, thought coworkers were sabotaging his warehouse, and got so loud and agitated at urgent care that they gave him the IM shot."',
      },
      revealedClues: [
        {
          id: 'clue-bipolar-mania-prior',
          label: 'Underlying Bipolar I mania after stopping lithium 3 weeks ago precipitated IM haloperidol',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies the psychiatric context (acute mania leading to parenteral high-potency D2 blockade), explaining why haloperidol was given.',
    },
    {
      id: 'q-mood-catatonia-prodrome',
      category: 'Mood & Mania',
      promptText:
        'Prior to getting the injection, had he ever had episodes where he froze up, stared, or repeated phrases like a statue?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-agitation-context'],
        hint: 'Explore his baseline psychiatric presentation prior to the injection first.',
      },
      responses: {
        guarded:
          'Sister: "No, never. He was pacing and talking fast until after the shot."',
        open: 'Sister: "Never in his life. Before the shot he was hyper and talking a mile a minute—he did not freeze up or stop talking until roughly 18 to 24 hours after that haloperidol injection."',
      },
      revealedClues: [
        {
          id: 'clue-no-prior-catatonia',
          label: 'No prior catatonic episodes; stiffness/mutism began strictly after IM haloperidol',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: ['dx-malignant-catatonia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Helps differentiate NMS from primary malignant catatonia arising de novo from a mood or psychotic episode.',
    },
    {
      id: 'q-mood-depression-baseline',
      category: 'Mood & Mania',
      promptText:
        'Over the past month before this manic flare, had he been severely depressed or refusing food and water?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'Sister: "No, he was actually working fine and eating normally until he ran out of meds."',
        open: 'Sister: "Not depressed at all—he was eating great, coaching Little League on weekends, and doing well until his pharmacy messed up his refill three weeks ago."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Further rules out severe depressive stupor/catatonia preceding the acute event.',
    },
    {
      id: 'q-mood-leading-mania-blame',
      category: 'Mood & Mania',
      promptText:
        'Since he has bipolar mania, maybe he is just ignoring us on purpose or needs a stronger dose of haloperidol to calm down?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded:
          'Sister: "Are you kidding me? Look at his fever and his body—he is not faking this!"',
        open: 'Sister: "No! He is burning up at 103 and stiff as rock—giving him more of the shot that did this to him sounds terrifying!"',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Re-administering or escalating dopamine antagonists in suspected NMS is strictly contraindicated and potentially lethal.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-urine-rhabdo',
      category: 'Safety & Risk',
      promptText:
        'When he last used the bathroom or had his diaper/urinal checked, what did his urine look like, and has he been able to swallow fluids safely?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'Sister: "He has barely peed since yesterday, and what came out this morning looked dark brown like iced tea. He cannot swallow sips without coughing."',
        open: 'Sister: "This morning his urine in the urinal was dark brownish-red—almost like cola—and very little came out. Plus when I tried giving him ice chips last night, he coughed and choked right away."',
      },
      revealedClues: [
        {
          id: 'clue-dark-urine',
          label: 'Oliguria with dark tea/cola-colored urine (rhabdomyolysis/myoglobinuria) & dysphagia/aspiration risk',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Rhabdomyolysis & Airway/Aspiration Emergency Screen',
      clinicalRationale:
        'Tea-colored urine + oliguria signals acute rhabdomyolysis/myoglobinuric renal failure, and dysphagia indicates high aspiration/airway risk requiring NPO + IV fluids.',
    },
    {
      id: 'q-safety-si-overdose',
      category: 'Safety & Risk',
      promptText:
        'Before he stopped speaking, did Marcus express any thoughts of wanting to die, hurting himself, or taking extra pills to harm himself?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Sister: "No, nothing like that. He was loud and scared, not suicidal."',
        open: 'Sister: "Never. Even when he was manic and talking fast, he kept saying he wanted help so he could get back to work and his son. We checked his pill bottles at home—nothing was missing or overdosed."',
      },
      revealedClues: [
        {
          id: 'clue-no-si-overdose',
          label: 'Collateral confirms zero suicidal ideation, self-harm intent, or intentional overdose',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide and intentional-ingestion safety check via reliable collateral when the patient is mute.',
    },
    {
      id: 'q-safety-violence-restraint',
      category: 'Safety & Risk',
      promptText:
        'When he was agitated at urgent care, was he violent toward anyone or placed in prolonged physical restraints?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-timeline-sister'],
        hint: 'Clarify the urgent care timeline first.',
      },
      responses: {
        guarded:
          'Sister: "He was yelling and pacing, not hitting anyone. No physical restraints—just the shot."',
        open: 'Sister: "He never hit or threatened anyone—he was just shouting about work cameras. They gave him the haloperidol shot and put him in a quiet room without restraints."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks for violence risk and physical restraint trauma (which can also contribute to rhabdomyolysis).',
    },
    {
      id: 'q-safety-protective-family',
      category: 'Safety & Risk',
      promptText:
        'When Marcus is stable, who supports him at home and keeps him connected to safety and follow-up care?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'Sister: "I live five minutes away and his 10-year-old son stays with him half the week."',
        open: 'Sister: "Our whole family is tight-knit—I live five minutes from him, and his 10-year-old son is his whole world. Once we get him safely through this medical crisis, I will make sure he gets proper care."',
      },
      revealedClues: [
        {
          id: 'clue-protective-sister-son',
          label: 'Strong protective network (devoted sister nearby, 10yo son) for post-ICU recovery',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents protective factors and builds strong therapeutic alliance with the surrogate decision-maker/sister.',
    },
    {
      id: 'q-safety-airway-breathing',
      category: 'Safety & Risk',
      promptText:
        'Have you noticed any wet gurgling breathing, cyanosis, or trouble clearing saliva in the last few hours?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-urine-rhabdo'],
        hint: 'Assess dysphagia and urine output first.',
      },
      responses: {
        guarded:
          'Sister: "He has a lot of thick drool pooling in his mouth and clears his throat weakly."',
        open: 'Sister: "Yes—drool has been pooling at the corner of his mouth for the past two hours and his breathing sounds a little rattly when he inhales."',
      },
      revealedClues: [
        {
          id: 'clue-secretions-airway',
          label: 'Pooling oral secretions and rattly respirations indicating impending airway compromise',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Mild pooling of oral secretions at corner of mouth; shallow tachypneic breaths (RR 24).',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies bulbar/oropharyngeal rigidity and aspiration risk, underscoring immediate ED/ICU airway readiness.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-paranoia-before',
      category: 'Psychosis & Trauma',
      promptText:
        'What specific fears or unusual beliefs was he expressing before the shot, and does he seem to be hallucinating right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Sister: "He thought his warehouse manager bugged the forklift radios. Right now he is too out of it to tell."',
        open: 'Sister: "During the manic spike he thought management put cameras in the warehouse breakroom. Since yesterday he has not reacted to voices or visions at all—he just looks completely shut down."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies baseline manic paranoia vs. current toxic obtundation.',
    },
    {
      id: 'q-psych-head-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Did he hit his head, fall, or have any physical trauma during the agitation or over the last few days?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Sister: "No falls or head injuries—I was with him the whole time until he got admitted."',
        open: 'Sister: "No head trauma, no falls, no car accidents. I drove him straight to urgent care and stayed beside him."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Helps rule out intracranial hemorrhage or traumatic brain injury as cause of stupor/rigidity.',
    },
    {
      id: 'q-psych-trauma-lowyield',
      category: 'Psychosis & Trauma',
      promptText:
        'Did Marcus experience any childhood bullying or emotional trauma in middle school?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -4,
      responses: {
        guarded:
          'Sister: "Why does middle school matter when he has a 103 fever right now?"',
        open: 'Sister: "I do not think childhood teasing is what is locking up his muscles after a haloperidol shot—can we please focus on his fever?"',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant developmental history wastes critical time during a life-threatening medical emergency.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-serotonergic-check',
      category: 'Medical & Substance',
      promptText:
        'To separate this from Serotonin Syndrome, is Marcus taking ANY antidepressants like SSRIs, SNRIs, MAOIs, migraine triptans, tramadol, or OTC cough syrup?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-timeline-sister'],
        hint: 'Establish the haloperidol timeline first.',
      },
      responses: {
        guarded:
          'Sister: "No antidepressants, no migraine pills, no cough medicine. Just his old lithium bottle that ran out."',
        open: 'Sister: "Zero antidepressants or serotonin pills—we have his whole pharmacy list on my phone. He has never taken Prozac, Zoloft, migraine meds, tramadol, or dextromethorphan. Only lithium (stopped 3 weeks ago) and that IM haloperidol 10 mg shot."',
      },
      revealedClues: [
        {
          id: 'clue-no-serotonergics',
          label: 'Zero serotonergic medications/OTC drugs (rules out Serotonin Syndrome)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: ['dx-serotonin-syndrome'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Medication reconciliation confirming absence of serotonergic agents and isolated D2-antagonist exposure is essential to rule out Serotonin Syndrome.',
    },
    {
      id: 'q-med-other-d2-antagonists',
      category: 'Medical & Substance',
      promptText:
        'Has he taken any other antipsychotics, nausea pills like metoclopramide (Reglan) or prochlorperazine, or Parkinson\'s medications that were suddenly stopped?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-med-serotonergic-check'],
        minRapport: 52,
        hint: 'Complete the primary medication screen with decent rapport first.',
      },
      responses: {
        guarded:
          'Sister: "No nausea pills or Parkinson\'s meds, and he has never taken haloperidol before this shot."',
        open: 'Sister: "Never took Reglan or Compazine, no Parkinson\'s meds, and he was actually antipsychotic-naive before they gave him that 10 mg IM haloperidol loading dose."',
      },
      revealedClues: [
        {
          id: 'clue-neuroleptic-naive-parenteral',
          label: 'Antipsychotic-naive receiving rapid parenteral high-potency D2 blocker (major NMS risk factor)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Parenteral administration, high-potency typical antipsychotics (haloperidol), rapid dose escalation, and neuroleptic-naive status are classic NMS risk factors.',
    },
    {
      id: 'q-med-substances-stimulants',
      category: 'Medical & Substance',
      promptText:
        'Does Marcus use any cocaine, methamphetamine, ecstasy, alcohol, or dietary/bodybuilding supplements?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'Sister: "No street drugs or stimulants. Maybe a beer at a barbecue once a month."',
        open: 'Sister: "He gets random DOT-style drug screens at the warehouse—zero cocaine, meth, MDMA, or opioids, and he barely drinks. No workout powders either."',
      },
      revealedClues: [
        {
          id: 'clue-no-stimulants',
          label: 'Negative history of stimulants/MDMA/alcohol withdrawal (rules out sympathomimetic toxidrome)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: ['dx-serotonin-syndrome'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out cocaine/methamphetamine/MDMA hyperthermia and acute alcohol withdrawal (delirium tremens).',
    },
    {
      id: 'q-med-infection-meningitis',
      category: 'Medical & Substance',
      promptText:
        'Before this started, did he have a bad headache, stiff neck with light hurting his eyes, cough, or urinary burning?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Sister: "No cough, no headache, no burning when he peed before the shot."',
        open: 'Sister: "No cold, cough, sore throat, headache, or photophobia beforehand—and his neck is stiff in every direction just like his arms and legs, not isolated neck flexion pain."',
      },
      revealedClues: [
        {
          id: 'clue-no-prodromal-infection',
          label: 'No viral/infectious prodrome; generalized rigidity rather than isolated meningismus (still requires sepsis rule-out)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-nms'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses for meningitis/sepsis mimics clinically while recognizing that blood cultures/CXR/UA remain necessary in the ED.',
    },
    {
      id: 'q-med-allergies-medical-hx',
      category: 'Medical & Substance',
      promptText:
        'Does he have any known drug allergies, kidney disease, or history of bad reactions to anesthesia or psychiatric medications?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Sister: "No allergies or kidney problems. Never had surgery or anesthesia."',
        open: 'Sister: "Completely healthy physically—normal kidneys on his physical last year, no allergies, and never needed general anesthesia (good to know for malignant hyperthermia)."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents baseline renal function (critical given rhabdomyolysis risk) and screens for malignant hyperthermia/anesthesia sensitivity.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-reassure-explain',
      category: 'Psychosocial & Family',
      promptText:
        'I know seeing Marcus like this is terrifying. Have the nurses or doctors explained yet why he reacted this way after the shot?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      responses: {
        guarded:
          'Sister: "Nobody told me anything—I thought he was just sleeping off the sedative until he got hot."',
        open: 'Sister: "No, everyone seemed confused and I have been sitting here panicking. Thank you for actually listening to me and examining him carefully."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Validates family distress and establishes collaborative communication with the sister before urgent medical transfer.',
    },
    {
      id: 'q-fam-history-neuroleptic',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family have bipolar disorder, schizophrenia, or a history of severe reactions to anesthesia or psychiatric medications?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        minRapport: 55,
        hint: 'Build strong rapport with the sister before asking detailed family history.',
      },
      responses: {
        guarded:
          'Sister: "Our dad had bipolar disorder, too. No weird anesthesia reactions that I know of."',
        open: 'Sister: "Our father has bipolar I and has done great on valproate for twenty years—never had a fever reaction like this, though none of us ever got IV or IM haloperidol."',
      },
      revealedClues: [
        {
          id: 'clue-family-bipolar-valproate',
          label: 'Father has Bipolar I (stable on valproate); guides safer future mood stabilization after NMS recovery',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents familial mood disorder and informs future post-recovery non-antipsychotic mood stabilization planning.',
    },
    {
      id: 'q-fam-transfer-logistics',
      category: 'Psychosocial & Family',
      promptText:
        'If we need to move Marcus immediately to the medical emergency department/ICU right now, are you his emergency contact and able to stay with him?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-timeline-sister'],
        minRapport: 58,
        hint: 'Establish timeline and rapport (58+) before coordinating ICU transfer logistics.',
      },
      responses: {
        guarded:
          'Sister: "Yes, I am his healthcare proxy. Do whatever it takes to save him."',
        open: 'Sister: "Yes, I am his medical power of attorney and emergency contact. Please call the ICU team right now—I will walk right beside his stretcher."',
      },
      revealedClues: [
        {
          id: 'clue-proxy-consent',
          label: 'Sister is legal healthcare proxy and consents to immediate ED/ICU transfer',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms surrogate decision-maker readiness for urgent ED/ICU transfer and consent for medical stabilization.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Acute medication emergency disclosure & surrogate family communication',
    patientPushback:
      'Sister: "Wait—if he is just having a reaction to the shot, cannot you just give him an antidote pill here on the psych unit so we do not have to rush him to the ICU?"',
    options: [
      {
        id: 'close-c51-therapeutic',
        text: '"I hear how frightening this is, and I want to be completely honest with you. Marcus is having a life-threatening reaction to the antipsychotic injection that is driving his high fever, rigid muscles, and kidney strain. We are stopping all antipsychotics right now, and transferring him to the ICU immediately is the only safe way to give him IV fluids, cooling, and targeted antidote therapy."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          'Sister: "Okay—thank you for explaining it honestly and not brushing off his fever. Let us get him to the ICU right now."',
        feedback:
          'Combines plain-language emergency transparency, immediate medication cessation, and supportive family alignment for ICU transfer.',
      },
      {
        id: 'close-c51-jargon',
        text: '"Per acute toxicological pathophysiology, central D2 receptor blockade in the nigrostriatal and hypothalamic tracts causes severe hyperthermia, rhabdomyolysis, and myoglobinuria requiring dantrolene sodium infusion in critical care."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          'Sister: "I have no idea what those medical words mean—is he dying or not?!"',
        feedback:
          'Dense neuropharmacological jargon overwhelms a terrified family member during a medical emergency.',
      },
      {
        id: 'close-c51-acquiescent',
        text: '"If you prefer to avoid the ICU, we can try oral benztropine and Tylenol here on the observation unit for a few hours and see if his fever drops."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          'Sister: "Okay, I guess that sounds less scary..." (Delays life-saving ICU cooling, IV hydration, and dantrolene.)',
        feedback:
          'Yielding to family hesitation during active NMS with a 103.1°F fever and dark urine puts the patient at fatal risk.',
      },
    ],
  },
};
