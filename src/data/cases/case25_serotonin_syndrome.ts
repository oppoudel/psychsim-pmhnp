import { ClinicalCase } from '../../types/clinical';

export const case25SerotoninSyndrome: ClinicalCase = {
  id: 'case-25-serotonin-syndrome',
  caseNumber: 25,
  title: '"Since my doctor doubled my Prozac and I took my migraine pill, I\'m shaking and soaked in sweat"',
  difficulty: 'Complex',
  estimatedMinutes: 16,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Psychopharmacology Emergencies & Toxicology',
  chiefComplaint:
    '"I feel like I\'m vibrating out of my skin—since my doctor doubled my Prozac and I took my migraine pill last night, I can\'t stop shaking and sweating!"',
  patientProfile: {
    name: 'Lauren Gallagher',
    age: 37,
    pronouns: 'she/her',
    occupation: 'High School Guidance Counselor',
    setting: 'Urgent Behavioral Health Walk-In Triage — Acute Presentation',
    vitals: {
      bp: '156/94 mmHg',
      hr: '118 bpm',
      rr: '22/min',
      temp: '101.2°F (38.4°C)',
      spo2: '98% RA',
      weight: '146 lbs',
      bmi: '23.6',
    },
    initialMSE: {
      appearance: 'Flushed, noticeably damp gray T-shirt from profuse diaphoresis, visibly shivering',
      behavior: 'Agitated, pacing beside exam chair, visible bilateral hand tremor and sporadic calf twitches',
      speech: 'Rapid, breathless, urgent ("I don\'t know what is happening to me")',
      mood: '"Terrified and wired"',
      affect: 'Markedly anxious, distressed, restless',
      thoughtProcess: 'Mildly disorganized from acute distress; answers direct questions coherently',
      thoughtContent: 'Preoccupied with physical shaking and fever; denies delusions or paranoia',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert to person/place, mildly distractible and restless; dilated pupils noted',
      insightJudgment: 'Fair; recognizes acute reaction after medication changes and drove herself to walk-in clinic',
    },
  },
  screeningTools: [
    {
      id: 'scr-c25-hunter',
      toolName: 'Hunter Serotonin Toxicity Criteria',
      abbreviation: 'Hunter Criteria',
      score: 'Positive (2 independent pathways met)',
      severity: 'Positive medical emergency (84% sensitivity, 97% specificity)',
      status: 'positive',
      keyFindings: [
        'Serotonergic exposure confirmed: fluoxetine doubled to 40 mg + OTC dextromethorphan + sumatriptan 100 mg (12 hours ago)',
        'Inducible bilateral ankle clonus (6 sustained beats) PLUS agitation, shivering, and profuse diaphoresis',
        'Spontaneous calf myoclonus, 4+ patellar hyperreflexia, mydriasis, and fever (101.2°F, HR 118, BP 156/94)',
      ],
      clinicalSignificance:
        'Definitively diagnoses life-threatening Serotonin Syndrome and separates it from NMS (zero D2 blockers, clonus instead of lead-pipe rigidity), mandating immediate 911 EMS/ED transfer.',
    },
    {
      id: 'scr-c25-sternbach',
      toolName: 'Sternbach Serotonin Syndrome Criteria',
      abbreviation: 'Sternbach Criteria',
      score: '7 / 10 clinical features (cutoff >= 3)',
      severity: 'Positive acute serotonin toxicity',
      status: 'positive',
      keyFindings: [
        'Satisfies >=3 required features after serotonergic addition/escalation: agitation, diaphoresis, shivering, tremor, myoclonus, hyperreflexia, and fever (101.2°F) plus diarrhea',
        'Alternative infectious/neuroleptic etiologies excluded (zero antipsychotic/metoclopramide exposure, supple passive ROM, no nuchal rigidity)',
        'Profuse diaphoresis and hyperactive bowel sounds definitively exclude acute anticholinergic toxicity',
      ],
      clinicalSignificance:
        'Reinforces emergency recognition of severe autonomic-neuromuscular toxicity, prompting immediate cessation of all serotonergic agents and ED cyproheptadine/benzodiazepine evaluation.',
    },
    {
      id: 'scr-c25-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '16 / 21 (acute somatic-agitation mimic)',
      severity: 'Elevated distress mimic (do NOT misattribute to primary anxiety)',
      status: 'elevated',
      keyFindings: [
        'Elevated score driven by acute physiological restlessness, pacing, autonomic arousal, and fear over involuntary leg jerking',
        'Baseline well-controlled GAD on Prozac 20 mg; patient explicitly distinguishes today\'s 12-hour febrile clonus from prior 15-minute panic attacks',
        'Denies suicidal ideation or intentional overdose; drove herself seeking urgent help',
      ],
      clinicalSignificance:
        'Highlights a critical triage pitfall: severe autonomic agitation can inflate anxiety screeners, but fever (101.2°F), tachycardia (118), and clonus must never be misattributed to panic or GAD.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-serotonin-syndrome',
    keyRuleOutIds: ['dx-nms', 'dx-panic', 'dx-anticholinergic'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-immediate-ed',
      'wu-stop-serotonergics',
      'wu-ed-supportive-cypro',
      'wu-ed-labs-ck-cmp',
    ],
    teachingSummary:
      'Lauren presents with life-threatening Medication-Induced Serotonin Syndrome (T43.205A), meeting Hunter Serotonin Toxicity Criteria. Three overlapping serotonergic agents precipitated the crisis: (1) fluoxetine (Prozac) doubled from 20 mg to 40 mg three days ago, (2) OTC dextromethorphan (Robitussin DM) taken for a dry cough for two days, and (3) sumatriptan (Imitrex) taken 12 hours ago for a migraine. Exam and vitals reveal the classic triad: autonomic hyperactivity (Temp 101.2°F, HR 118, BP 156/94, profuse diaphoresis, mydriasis, hyperactive bowel sounds), mental status agitation, and neuromuscular excitation (inducible ankle clonus, 4+ lower-extremity hyperreflexia, myoclonus). Unlike NMS, there is zero dopamine antagonist exposure, acute 12-hour onset, and hyperreflexia/clonus rather than lead-pipe rigidity/bradykinesia. Unlike Anticholinergic Toxicity, she is soaked in sweat with hyperactive bowel sounds. Immediate management: call 911 / EMS transfer to ED (do NOT let her drive), stop all serotonergic agents, supportive IV fluids/cooling/benzodiazepines, and cyproheptadine (5-HT2A antagonist).',
  },
  possibleDiagnoses: [
    {
      id: 'dx-serotonin-syndrome',
      name: 'Medication-Induced Serotonin Syndrome (Medical Emergency)',
      dsmCode: 'T43.205A',
      category: 'Medication-Induced Medical Emergencies',
    },
    {
      id: 'dx-nms',
      name: 'Neuroleptic Malignant Syndrome (NMS)',
      dsmCode: 'G21.0',
      category: 'Medication-Induced Medical Emergencies',
    },
    {
      id: 'dx-panic',
      name: 'Panic Attack / Panic Disorder',
      dsmCode: 'F41.0',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-anticholinergic',
      name: 'Acute Anticholinergic Toxicity',
      dsmCode: 'T43.605A',
      category: 'Medication-Induced Medical Emergencies',
    },
    {
      id: 'dx-ssri-discont',
      name: 'Antidepressant Discontinuation Syndrome',
      dsmCode: 'T43.205D',
      category: 'Medication-Induced Syndromes',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-triple-stack',
      group: 'Serotonergic Exposure Stack',
      label: 'Fluoxetine doubled (20->40 mg, 3 days ago) + Sumatriptan (12 hrs ago) + OTC Dextromethorphan (DM)',
      linkedClueIds: ['clue-prozac-imitrex', 'clue-otc-dxm'],
    },
    {
      id: 'crit-hunter-clonus',
      group: 'Hunter Criteria (Neuromuscular)',
      label: 'Inducible ankle clonus, 4+ lower-extremity hyperreflexia, myoclonus & tremor (vs NMS rigidity)',
      linkedClueIds: ['clue-clonus-hyperreflexia', 'clue-no-leadpipe'],
    },
    {
      id: 'crit-autonomic',
      group: 'Autonomic & Mental Status Triad',
      label: 'Fever (101.2°F), tachycardia (118), HTN (156/94), diaphoresis, mydriasis, & agitation',
      linkedClueIds: ['clue-autonomic-wet', 'clue-gi-hyperactive'],
    },
    {
      id: 'crit-ro-nms',
      group: 'Differential Rule-Outs',
      label: 'NMS ruled out: zero antipsychotics/metoclopramide, 12-hr onset, clonus instead of lead-pipe rigidity',
      linkedClueIds: ['clue-no-d2-blocker', 'clue-no-leadpipe'],
    },
    {
      id: 'crit-ro-antichol-panic',
      group: 'Differential Rule-Outs',
      label: 'Anticholinergic ("dry") & Panic ruled out: soaked in sweat, hyperactive GI, fever + clonus',
      linkedClueIds: ['clue-autonomic-wet', 'clue-clonus-hyperreflexia'],
    },
    {
      id: 'crit-emergency-safety',
      group: 'Emergency Triage & Safety',
      label: 'Immediate EMS/ED transfer (prevent self-driving), hold all serotonergics, & screen SI/support',
      linkedClueIds: ['clue-drove-self-risk', 'clue-no-si'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-immediate-ed',
      label: 'Activate immediate 911 / EMS transfer to Emergency Department (prohibit driving self)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Serotonin syndrome with fever (101.2°F), tachycardia (118), and clonus can rapidly progress to severe hyperthermia, rhabdomyolysis, seizures, and cardiovascular collapse.',
    },
    {
      id: 'wu-stop-serotonergics',
      label: 'Immediately discontinue ALL serotonergic agents (fluoxetine, sumatriptan, dextromethorphan) and notify prescriber',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Removal of offending serotonergic agents is the cornerstone of management; remember fluoxetine/norfluoxetine has a long half-life requiring monitoring.',
    },
    {
      id: 'wu-ed-supportive-cypro',
      label: 'Recommend ED supportive care (IV fluids, cooling, benzodiazepines for agitation/clonus) and Cyproheptadine (5-HT2A antagonist) evaluation',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Supportive care + benzodiazepines control autonomic storm and hyperthermia; cyproheptadine is the specific serotonin antagonist antidote for moderate-severe toxicity.',
    },
    {
      id: 'wu-ed-labs-ck-cmp',
      label: 'Coordinate STAT ED labs: CMP (electrolytes/renal), Creatine Kinase (CK), CBC, coagulation profile, ECG, and UDS',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Screens for rhabdomyolysis (elevated CK), acute kidney injury, metabolic acidosis, DIC, and co-ingestants.',
    },
    {
      id: 'wu-reassure-panic-home',
      label: 'Diagnose Panic Attack, teach breathing exercises, and discharge home with Hydroxyzine 25 mg PRN',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Missing serotonin syndrome with fever and inducible clonus is potentially fatal; discharging home delays life-saving ED stabilization.',
    },
    {
      id: 'wu-give-haldol-propranolol',
      label: 'Administer Haloperidol 5 mg IM or Propranolol 40 mg PO in clinic for agitation and tachycardia',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Haloperidol is contraindicated (anticholinergic/hyperthermia/NMS risk); propranolol can mask tachycardia or worsen hypotension/autonomic instability—use benzodiazepines and ED transfer.',
    },
    {
      id: 'wu-add-buspirone',
      label: 'Lower fluoxetine back to 20 mg and add Buspirone 10 mg BID for acute anxiety tonight',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Buspirone is a 5-HT1A partial agonist and continuing fluoxetine adds further serotonergic toxicity!',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'Lauren, you look really uncomfortable right now—let\'s figure this out quickly. Tell me hour-by-hour when this started and every medication you\'ve taken over the past few days.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'It hit me like a truck around 3 a.m., 12 hours ago, after I took my sumatriptan for a migraine—and my doctor just doubled my Prozac three days ago.',
        open: 'Three days ago my PCP doubled my Prozac from 20 to 40 mg because of work stress. Last night at 9 p.m. I got a migraine and took sumatriptan 100 mg. By 3 a.m. I woke up drenched in sweat, shivering, shaking uncontrollably, with my heart pounding out of my chest.',
      },
      revealedClues: [
        {
          id: 'clue-prozac-imitrex',
          label: 'Acute 12-hr onset after sumatriptan 100 mg on top of Prozac doubled 20->40 mg 3 days ago',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: ['dx-nms', 'dx-ssri-discont'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Wipes sweat from forehead with trembling hands; voice shakes mildly from shivering.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Acute 12-Hr Medication Timeline',
      clinicalRationale:
        'Establishes rapid 12-hour onset after serotonergic escalation/stacking (unlike NMS which typically develops over days to weeks after dopamine blockade).',
    },
    {
      id: 'q-hpi-otc-cough-dxm',
      category: 'HPI & Symptoms',
      promptText:
        'Besides the Prozac and sumatriptan, have you taken any over-the-counter cold or cough syrups, pain relievers, nausea pills, or herbal supplements like St. John\'s wort?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-timeline'],
        hint: 'Get her primary medication timeline first.',
      },
      responses: {
        guarded:
          'Oh—actually yes, I have been taking Robitussin DM every four hours for two days for a nagging dry cough.',
        open: 'Wait—could cough medicine matter? I have had a dry tickle cough for two days and took extra-strength Robitussin DM every four hours, including right before bed last night! No St. John\'s wort or nausea pills.',
      },
      revealedClues: [
        {
          id: 'clue-otc-dxm',
          label: 'Hidden 3rd serotonergic trigger: OTC Dextromethorphan (Robitussin DM) q4h x 2 days',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: ['dx-panic'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Eyes widen in alarm as she realizes the cough syrup contains dextromethorphan.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Hidden OTC Dextromethorphan (DM)',
      clinicalRationale:
        'THE hidden pharmacological culprit: dextromethorphan is a potent serotonin reuptake inhibitor (and CYP2D6 substrate inhibited by fluoxetine!), creating a dangerous triple serotonergic storm.',
    },
    {
      id: 'q-hpi-autonomic-gi',
      category: 'HPI & Symptoms',
      promptText:
        'Right now, are you experiencing heavy sweating, chills, nausea, stomach cramps, diarrhea, or blurry vision?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Yes—soaked in sweat, shivering, nauseous, and I had two bouts of loose diarrhea this morning.',
        open: 'My shirt is completely soaked through with sweat even though I feel chills, my stomach is gurgling loudly with nausea and two episodes of watery diarrhea since 5 a.m., and bright lights hurt my dilated eyes.',
      },
      revealedClues: [
        {
          id: 'clue-autonomic-wet',
          label: 'Profuse diaphoresis, shivering, mydriasis, fever 101.2°F, HR 118, BP 156/94 (rules out "dry" anticholinergic)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: ['dx-anticholinergic', 'dx-panic'],
          isRedFlag: true,
        },
        {
          id: 'clue-gi-hyperactive',
          label: 'Hyperactive GI motility (nausea, loud borborygmi, watery diarrhea)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: ['dx-anticholinergic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Wet diaphoresis and hyperactive bowel sounds/diarrhea cleanly distinguish Serotonin Syndrome from "dry as a bone / ileus" Anticholinergic Toxicity.',
    },
    {
      id: 'q-hpi-prior-panic-vs-now',
      category: 'HPI & Symptoms',
      promptText:
        'Have you ever had panic attacks before—and if so, how does what is happening in your body today compare?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I had two panic attacks last year, and they lasted 15 minutes with no fever or leg jerks. This is totally different.',
        open: 'I know what my panic attacks feel like—tight chest for 15 minutes and then they fade. This has lasted 12 straight hours with a 101°F fever, leg twitches, and drenching sweat. Something is medically wrong.',
      },
      revealedClues: [
        {
          id: 'clue-not-panic',
          label: '12-hr relentless course with fever & muscle jerks markedly distinct from prior 15-min panic attacks',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: ['dx-panic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Uses patient\'s own baseline panic experience to differentiate physiological serotonin toxicity from panic disorder.',
    },
    {
      id: 'q-hpi-hydration-urine',
      category: 'HPI & Symptoms',
      promptText:
        'Have you been able to keep fluids down today, and have you noticed dark tea-colored urine or trouble peeing?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'I have peed fine—light yellow, no trouble urinating—just too nauseous to drink much.',
        open: 'No urinary retention at all—I peed normally an hour ago and it was light yellow, not dark brown—though I have barely kept sips of water down since 3 a.m.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks for anticholinergic urinary retention (absent) and early rhabdomyolysis/myoglobinuria clues.',
    },
    {
      id: 'q-hpi-leading-panic',
      category: 'HPI & Symptoms',
      promptText:
        'Doubling Prozac can make people feel jittery at first—so this is probably just a bad panic attack from the dose increase, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'I have a fever over 101 and my legs are literally jerking! Why are you calling that just a panic attack?',
        open: 'I am a high school counselor—I know panic attacks, and panic attacks do not give you a 101-degree fever, soaking sweats for 12 hours, and twitching calves! Please take this seriously.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing vital-sign abnormalities and neuromuscular toxicity as "SSRI jitteriness/panic" is a lethal triage error.',
    },

    // Medical & Substance (6) — Hunter Criteria & NMS vs Anticholinergic exam
    {
      id: 'q-med-clonus-reflexes',
      category: 'Medical & Substance',
      promptText:
        'Let\'s check your muscles and reflexes right now—do your legs feel stiff like a lead pipe, or are they twitching/jerking? Let me test your ankle clonus and knee reflexes.',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-timeline'],
        hint: 'Ask about her onset and meds first before focused neuromuscular exam.',
      },
      responses: {
        guarded:
          '[Exam]: My calves keep jerking on their own! [On dorsiflexion: 6 beats of sustained inducible ankle clonus bilaterally, 4+ patellar hyperreflexia, no lead-pipe rigidity].',
        open: '[Lauren]: My calves and feet keep snapping in little jerks even while sitting! [Focused neuro exam reveals brisk 4+ patellar hyperreflexia, 6 beats of inducible bilateral ankle clonus, spontaneous myoclonus, and full supple passive range of motion without lead-pipe rigidity].',
      },
      revealedClues: [
        {
          id: 'clue-clonus-hyperreflexia',
          label: 'Hunter Criteria POSITIVE: inducible bilateral ankle clonus (6 beats), 4+ hyperreflexia, myoclonus',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: ['dx-nms', 'dx-panic', 'dx-anticholinergic'],
          isRedFlag: true,
        },
        {
          id: 'clue-no-leadpipe',
          label: 'Supple passive tone WITHOUT "lead-pipe" rigidity or bradykinesia (rules out NMS)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: ['dx-nms'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Visible spontaneous calf myoclonus; brisk 4+ knee reflexes and 6-beat ankle clonus elicited on exam.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Hunter Criteria: Clonus vs. Lead-Pipe Rigidity',
      clinicalRationale:
        'Inducible clonus + diaphoresis/agitation satisfies Hunter Serotonin Toxicity Criteria (84% sensitivity, 97% specificity) and definitively separates Serotonin Syndrome from NMS (lead-pipe rigidity + hyporeflexia).',
    },
    {
      id: 'q-med-d2-blocker-screen',
      category: 'Medical & Substance',
      promptText:
        'Have you EVER taken any antipsychotics (like Abilify, Seroquel, Haldol), nausea drugs like Reglan/Compazine, or lithium or Parkinson\'s meds recently?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never taken antipsychotics, Reglan, lithium, or anything like that.',
        open: 'Never—no antipsychotics, no Reglan or prochlorperazine for my migraines, no lithium, and no Parkinson\'s medications. Only Prozac, sumatriptan, and Robitussin DM.',
      },
      revealedClues: [
        {
          id: 'clue-no-d2-blocker',
          label: 'Zero dopamine antagonist (antipsychotic/antiemetic) exposure (rules out NMS)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: ['dx-nms'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'NMS requires dopamine receptor blockade (or sudden dopaminergic withdrawal); zero D2-blocker exposure rules out NMS.',
    },
    {
      id: 'q-med-other-substances',
      category: 'Medical & Substance',
      promptText:
        'Did you take any stimulants like Adderall, cocaine, MDMA, or extra doses of Prozac—or drink alcohol—yesterday or today?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No street drugs, no Adderall, no alcohol—and I only took my prescribed 40 mg Prozac dose.',
        open: 'Zero stimulants, cocaine, MDMA, or alcohol, and I did not double-dose accidentally—I just took the new 40 mg Prozac capsule each morning for three days as prescribed.',
      },
      revealedClues: [
        {
          id: 'clue-therapeutic-stack',
          label: 'No illicit stimulants/MDMA or intentional overdose; iatrogenic drug-drug interaction',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out sympathomimetic/MDMA intoxication and clarifies accidental therapeutic drug-drug interaction vs overdose.',
    },
    {
      id: 'q-med-infection-screen',
      category: 'Medical & Substance',
      promptText:
        'Aside from that mild dry cough, do you have a stiff neck, severe headache right now, sore throat, burning urination, or rash?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'My migraine went away last night after the sumatriptan—no stiff neck, no rash, no urinary pain.',
        open: 'My migraine actually cleared after the sumatriptan! No neck stiffness, no rash, no sinus pain, and no burning urination—just this sudden fever, sweats, and shaking.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out meningitis, sepsis, or acute infectious mimics of fever + tachycardia.',
    },
    {
      id: 'q-med-allergies-pmh',
      category: 'Medical & Substance',
      promptText:
        'Any drug allergies, asthma, thyroid disease, or other medical conditions we need to relay to the emergency team?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No allergies, no asthma, normal thyroid last month. Just migraines and anxiety.',
        open: 'No medication allergies—safe for benzodiazepines or cyproheptadine if needed—no asthma or heart conditions, and my thyroid panel was normal a month ago.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rapid medical safety check prior to ED handoff (allergies, thyroid history, cardiopulmonary baseline).',
    },
    {
      id: 'q-med-lowyield-diet',
      category: 'Medical & Substance',
      promptText:
        'What specific foods did you eat for dinner last night before your migraine started?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just pasta and salad—not really focused on food right now while I am shaking like this.',
        open: 'Just plain pasta—look, I am drenched in sweat and my muscles are jerking, can we focus on what is causing this emergency?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield dietary detail wastes urgent triage time during an active medical emergency (patient is not on an MAOI requiring tyramine check).',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-mental-status-now',
      category: 'Mood & Mania',
      promptText:
        'How does your thinking feel right now—are you feeling confused, restless, or like you can\'t sit still even if you try?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I feel super agitated and restless—like I have to keep pacing even though I am exhausted.',
        open: 'My brain feels scrambled and keyed up—I cannot sit still for ten seconds, I keep forgetting what I walked into the room for, and this restless agitation feels way stronger than normal worry.',
      },
      revealedClues: [
        {
          id: 'clue-agitation-ams',
          label: 'Acute restlessness, agitation, and mild cognitive clouding (serotonergic mental status change)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents the mental-status component of the serotonin toxicity triad (agitation/confusion).',
    },
    {
      id: 'q-mood-baseline-prozac',
      category: 'Mood & Mania',
      promptText:
        'Before this week, why were you taking Prozac 20 mg, and why did your PCP decide to raise it to 40 mg?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'For generalized anxiety and mild depression over the past year; school caseload got busy so my PCP doubled it.',
        open: 'I took Prozac 20 mg smoothly for a year for GAD and mild depression. School senior-year college counseling got hectic this month, so three days ago my PCP bumped it straight to 40 mg.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes baseline psychiatric indication and confirms absence of fluoxetine discontinuation (dose was increased, not stopped).',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Did you feel unusually euphoric, grandiose, or need zero sleep in the days BEFORE last night\'s migraine pill?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No—slept normally Tuesday and Wednesday until this hit last night.',
        open: 'No mania or high energy before last night—I was just tired from work and my cough until 3 a.m. this morning.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out antidepressant-induced mania vs acute serotonin toxicity.',
    },
    {
      id: 'q-mood-leading-bipolar',
      category: 'Mood & Mania',
      promptText:
        'Could doubling Prozac have flipped you into bipolar mania rather than a physical drug reaction?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'I have a 101.2 fever and ankle clonus—does bipolar mania give you a fever and clonus?',
        open: 'I do not feel euphoric or manic—I feel sick, feverish, and terrified! Focusing on bipolar mania right now ignores my fever and shaking.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Misattributing hyperthermia, diaphoresis, and clonus to SSRI-induced mania delays urgent emergency medical intervention.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-transport-emergency',
      category: 'Safety & Risk',
      promptText:
        'Lauren, how did you get to the clinic today—and do you understand why it is not safe for you to drive yourself or go home right now?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-med-clonus-reflexes'],
        hint: 'Perform the neuromuscular/clonus assessment first to establish emergency severity.',
      },
      responses: {
        guarded:
          'I drove myself here 15 minutes ago... wait, am I really sick enough to need an ambulance?',
        open: 'I drove myself here thinking I just needed a calming pill, though my foot kept twitching on the brake pedal! If this is serotonin syndrome and can get worse fast, please call an ambulance—I definitely shouldn\'t drive.',
      },
      revealedClues: [
        {
          id: 'clue-drove-self-risk',
          label: 'Drove self with foot clonus; needs immediate 911 EMS/ED transfer (prohibit self-driving)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Nods rapidly, relieved that someone is taking immediate action to get her to the ER safely.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Emergency ED Disposition & Driving Hold',
      clinicalRationale:
        'Critical safety action: recognizes life-threatening serotonin toxicity, prevents patient from driving home with myoclonus/agitation, and initiates immediate EMS/ED transfer.',
    },
    {
      id: 'q-safety-si-intent',
      category: 'Safety & Risk',
      promptText:
        'Even though we know this was an accidental medication reaction, when you feel this awful—or over the past few weeks—have you had any thoughts of hurting yourself or ending your life?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'No, never. I love my life—I just want to stop shaking and feel safe.',
        open: 'No suicidal thoughts at all—not today and not during the stressful work month. I came straight here because I want to stay safe and get better.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, intentional overdose, or self-harm intent',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory safety check verifying accidental triple-drug interaction rather than intentional serotonergic overdose.',
    },
    {
      id: 'q-safety-hi-impulsivity',
      category: 'Safety & Risk',
      promptText:
        'With how agitated you feel, any thoughts of hurting anyone else or feeling unsafe right here in the clinic?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, not at all—just scared for my health.',
        open: 'No, never—I feel safe with you, just physically overwhelmed and grateful you are helping.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes safety screen during acute agitation.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Who is your emergency contact we can call right now to meet you at the hospital and pick up your car later?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My husband Dan—he works ten minutes away and can meet the ambulance at the ER.',
        open: 'My husband Dan works ten minutes from Mercy Hospital—please call him, he will meet the ambulance at the ER right away and grab my car keys later.',
      },
      revealedClues: [
        {
          id: 'clue-husband-contact',
          label: 'Supportive spouse Dan 10 min away to meet EMS at ED & secure vehicle',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Coordinates practical safety logistics (emergency contact, vehicle security, family support during ED transfer).',
    },
    {
      id: 'q-safety-med-bottles',
      category: 'Safety & Risk',
      promptText:
        'Did you bring your Prozac, sumatriptan, or Robitussin DM bottles—or take any more pills while waiting here?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'They are in my purse right here—haven\'t taken anything since 9 p.m. and won\'t touch them.',
        open: 'All three bottles are right in my tote bag so EMS and the ER doctors can see the exact milligrams, and I will not take another dose of any of them.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Ensures exact medication bottles accompany EMS/ED handoff and prevents further dosing.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'With this high fever and agitation, are you seeing any visions, shadows, or hearing voices—or feeling suspicious of people around you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No hallucinations or paranoia—just blurred vision from my big pupils.',
        open: 'No voices, no hallucinations, and no paranoia—my eyes just feel super light-sensitive and dilated, and my thoughts feel sped up from adrenaline.',
      },
      revealedClues: [
        {
          id: 'clue-no-psychosis',
          label: 'No hallucinations or paranoia (distinguishes from anticholinergic delirium/psychosis)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: ['dx-anticholinergic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Absence of vivid hallucinations/delirious mumbling helps distinguish early/moderate serotonin toxicity from classic anticholinergic delirium ("mad as a hatter").',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Any history of severe trauma or PTSD flashbacks that might be contributing to this shaking?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No trauma or PTSD—this is purely physical from the pills.',
        open: 'No trauma history or flashbacks—this started 12 hours after the sumatriptan.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rapidly rules out trauma/dissociative panic.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you sure you didn\'t hallucinate taking extra pills or think someone poisoned your cough syrup?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -11,
      responses: {
        guarded: 'No! Why would you accuse me of hallucinating when I literally have the bottles in my bag?',
        open: 'That is absurd—I am alert, I have the prescription bottles right here, and I need medical help, not to be treated like I am psychotic.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissive phrasing invalidates an alert, medically compromised patient.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-prescriber-coord',
      category: 'Psychosocial & Family',
      promptText:
        'Did the same doctor prescribe both your Prozac and sumatriptan, or did different clinics prescribe them?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'My PCP prescribed Prozac and a neurologist prescribed sumatriptan two years ago—different pharmacies too.',
        open: 'My PCP manages the Prozac, a neurologist prescribed sumatriptan two years ago through a mail-order pharmacy, and I bought Robitussin DM at a drugstore—nobody flagged the interaction!',
      },
      revealedClues: [
        {
          id: 'clue-fragmented-rx',
          label: 'Fragmented prescribing (PCP Prozac + Neuro Imitrex + OTC DM) bypassed pharmacy interaction alert',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies systems-level medication reconciliation gap for post-discharge prevention and patient safety education.',
    },
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Any family history of severe medication reactions, malignant hyperthermia, or bipolar disorder?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No family drug reactions or bipolar disorder; mom has migraines too.',
        open: 'No family malignant hyperthermia or bipolar disorder—just familial migraines on my mom\'s side.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for pharmacogenomic/familial vulnerability.',
    },
    {
      id: 'q-fam-handoff-consent',
      category: 'Psychosocial & Family',
      promptText:
        'I am calling 911 and handing off directly to the ED attending so they have your exact medication stack and exam—do you have any questions before EMS arrives?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-transport-emergency', 'q-hpi-otc-cough-dxm'],
        minRapport: 55,
        hint: 'Identify the OTC dextromethorphan trigger, address emergency ED disposition, and maintain rapport (55+).',
      },
      responses: {
        guarded:
          'Just please tell them about the Robitussin DM and call Dan—thank you for catching this.',
        open: 'Thank you so much for catching the cough syrup and checking my ankles—if someone had sent me home telling me it was a panic attack, I hate to think what would have happened tonight. Please call Dan and send the meds list with EMS.',
      },
      revealedClues: [
        {
          id: 'clue-ems-handoff-ready',
          label: 'Patient consents to warm EMS/ED handoff with complete triple-serotonergic med list',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-serotonin-syndrome'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Ensures warm clinical handoff with exact serotonergic timeline so ED team promptly administers supportive care and cyproheptadine.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Emergency medication toxicity disclosure and EMS transport alignment',
    patientPushback:
      '"Wait, you are calling an ambulance to take me to the emergency room? I drove myself here! Why cannot I just stop the migraine pill, lower my Prozac back to twenty milligrams, and drive home to sleep off this anxiety?"',
    options: [
      {
        id: 'close-c25-therapeutic',
        text: '"I know an ambulance feels scary when you walked in on your own, Lauren. Combining your doubled Prozac, cough medicine, and migraine pill caused a dangerous reaction driving your fever, racing heart, and leg jerking, so ambulance care keeps you safe."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Oh god, I had no idea cough medicine and my migraine pill could clash with Prozac like this. Okay, please call the ambulance and give them my exact medication list—I will let my husband pick up my car."',
        feedback:
          'Validates Lauren\'s alarm while clearly explaining the triple-serotonergic drug interaction (fluoxetine + dextromethorphan + sumatriptan) driving Medication-Induced Serotonin Syndrome (T43.205A, Hunter Criteria positive). Secures safe EMS transport, prevents self-driving, and enables urgent ED IV hydration, benzodiazepines, and cyproheptadine.',
      },
      {
        id: 'close-c25-jargon',
        text: '"You meet Hunter toxicity criteria with inducible ankle clonus, hyperreflexia, mydriasis, and autonomic instability from overlapping 5-HT reuptake inhibition, dextromethorphan, and triptan agonism, which risks rapid hyperthermic rhabdomyolysis and requires immediate emergency critical care cooling and 5-HT2A antagonism."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Rhabdo—what?! My heart is already pounding out of my chest and I have no idea what you are saying!"',
        feedback:
          'Complex toxicological terminology escalates autonomic panic in an acutely distressed walk-in patient instead of clearly communicating the life-saving reason for EMS transport.',
      },
      {
        id: 'close-c25-acquiescent',
        text: '"If an ambulance feels overwhelming right now, you can drop your Prozac back to twenty milligrams tonight, take a calming hydroxyzine pill before heading home, and call our clinic tomorrow morning if your shaking or fever has not improved."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, sleeping in my own bed sounds way better." (Lets an acutely febrile, tachycardic patient with clonus drive herself home into potential hyperthermic collapse.)',
        feedback:
          'Discharging a patient with active Serotonin Syndrome (T43.205A)—101.2°F fever, HR 118, inducible clonus—or allowing her to drive home risks fatal hyperthermia, seizures, rhabdomyolysis, and motor-vehicle crash.',
      },
    ],
  },
};
