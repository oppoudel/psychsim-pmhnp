import { ClinicalCase } from '../../types/clinical';

export const case53CatatoniaLorazepam: ClinicalCase = {
  id: 'case-53-catatonia-lorazepam',
  caseNumber: 53,
  title:
    '"She stopped speaking yesterday, stares at the wall, and holds her arm wherever you place it"',
  difficulty: 'Complex',
  estimatedMinutes: 17,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Catatonia Recognition & Benzodiazepine Challenge',
  chiefComplaint:
    '"She stopped speaking yesterday morning, stares blankly at the wall without blinking, refuses water, and literally holds her arm frozen in the air wherever you move it." (Reported by partner)',
  patientProfile: {
    name: 'Maya Lin',
    age: 29,
    pronouns: 'she/her',
    occupation: 'Architectural Drafter',
    setting: 'Urgent Psychiatric & Medical Triage — Bedside Evaluation with Partner',
    vitals: {
      bp: '118/76 mmHg',
      hr: '96 bpm',
      rr: '16/min',
      temp: '98.5°F (36.9°C)',
      spo2: '99% RA',
      weight: '124 lbs',
      bmi: '20.6',
    },
    initialMSE: {
      appearance: 'Unkempt hair, wrinkled cardigan, dry lips, sitting rigidly upright on edge of stretcher',
      behavior: 'Profound psychomotor immobility (stupor); fixed unblinking gaze toward blank wall; maintains uncomfortable posture indefinitely',
      speech: 'Mute spontaneously; occasionally whispers back the final word of an examiner\'s question (echolalia)',
      mood: 'Unable to report verbally; partner describes 3 weeks of severe depressive despair prior to freeze',
      affect: 'Fixed, immobile, blank, unresponsive to emotional cues',
      thoughtProcess: 'Unable to assess directly secondary to mutism and stupor',
      thoughtContent: 'Unable to assess directly; partner reports severe guilt prior to mutism',
      perceptions: 'No overt behavioral evidence of active visual/auditory hallucinations',
      cognition: 'Eyes open and staring; does not follow complex verbal commands or engage spontaneously',
      insightJudgment: 'Severely impaired due to acute catatonic stupor; unable to maintain nutrition/hydration',
    },
  },
  screeningTools: [
    {
      id: 'scr-c53-bfcrs',
      toolName: 'Bush-Francis Catatonia Rating Scale',
      abbreviation: 'BFCRS',
      score: '24 / 69 (8 of 14 screening items positive)',
      severity: 'Positive acute retarded catatonia (cutoff >= 2 of first 14 items)',
      status: 'positive',
      availability: 'orderable',
      keyFindings: [
        'Positive screening items: stupor/immobility, mutism, fixed staring, posturing, waxy flexibility, negativism, echolalia, and withdrawal (refusal to eat or drink x 36 hours)',
        'Normothermic (98.5 F) and normotensive (118/76) without autonomic instability or lead-pipe rigidity, distinguishing simple catatonia from malignant catatonia or NMS',
        'High risk of rapid progression to dehydration, rhabdomyolysis, VTE, or malignant transformation if untreated',
      ],
      clinicalSignificance:
        'Confirms DSM-5-TR Catatonia (requires >= 3 of 12 signs; 8 present) and mandates immediate IV/IM lorazepam challenge (1 to 2 mg) while strictly avoiding antipsychotics.',
    },
    {
      id: 'scr-c53-cam',
      toolName: 'Confusion Assessment Method',
      abbreviation: 'CAM',
      score: 'Negative / Overlapping (1 / 4 features)',
      severity: 'Overlapping psychomotor withdrawal without primary delirium',
      status: 'negative',
      availability: 'orderable',
      keyFindings: [
        'Profound stupor and mutism can mimic hypoactive delirium inattention on bedside testing',
        'Absence of fluctuating waxing-waning sensorium, fever, or visual illusions, combined with waxy flexibility, posturing, and echolalia, identifies catatonia rather than delirium',
        'Metabolic panel and medical clearance remain essential to rule out medical causes of catatonia',
      ],
      clinicalSignificance:
        'Prevents mislabeling acute catatonia as hypoactive delirium or primary psychosis, avoiding inappropriate haloperidol administration.',
    },
    {
      id: 'scr-c53-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '21 / 27 (Partner-assisted baseline prior to mutism)',
      severity: 'Severe Major Depressive Episode preceding catatonia',
      status: 'positive',
      availability: 'intake',
      keyFindings: [
        'Partner reports 3 weeks of daily depressed mood, severe anhedonia, early morning awakening, 8-lb weight loss, and pervasive guilt',
        'Progressive psychomotor retardation over 10 days culminated in complete mutism and stupor 36 hours ago',
        'Item 9 endorsed passive wish not to wake up 4 days ago without active plan prior to freezing',
      ],
      clinicalSignificance:
        'Establishes severe mood disorder (MDD/Bipolar depression) as the most common underlying etiology of psychiatric catatonia.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-catatonia-mood',
    keyRuleOutIds: ['dx-schizophrenia', 'dx-nms', 'dx-delirium-ncse'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-lorazepam-challenge',
      'wu-avoid-antipsychotics',
      'wu-medical-metabolic-workup',
      'wu-iv-hydration-vte',
      'wu-ect-consult',
    ],
    teachingSummary:
      'Maya meets criteria for Catatonia Associated with Mood Disorder (F06.1), presenting with 8 Bush-Francis signs (stupor, mutism, staring, posturing, waxy flexibility, negativism, echolalia, and 36-hour refusal of PO intake) emerging after a 3-week severe depressive relapse. Antipsychotics (especially high-potency D2 blockers like haloperidol) are CONTRAINDICATED in undifferentiated or retarded catatonia because they can precipitate lethal Neuroleptic Malignant Syndrome (NMS) or malignant catatonia! First-line emergency treatment is a parenteral Lorazepam Challenge (1–2 mg IV or IM), monitoring BFCRS response within 15–30 minutes (often producing dramatic rapid loosening of mutism and posturing), alongside medical/metabolic rule-out labs (CMP, CBC, CK, TSH, UDS, pregnancy test, consider EEG/head CT to exclude non-convulsive status epilepticus or structural lesions), IV hydration/DVT prophylaxis for 36 hours of immobility and zero PO intake, and early psychiatry/ECT consultation if lorazepam-refractory or if autonomic instability/fever emerges.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-catatonia-mood',
      name: 'Catatonia Associated with Mood Disorder',
      dsmCode: 'F06.1',
      category: 'Catatonia & Movement Disorders',
    },
    {
      id: 'dx-schizophrenia',
      name: 'Schizophrenia / Acute Psychotic Disorder',
      dsmCode: 'F20.9',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-nms',
      name: 'Neuroleptic Malignant Syndrome (NMS)',
      dsmCode: 'G21.0',
      category: 'Medication-Induced Medical Emergencies',
    },
    {
      id: 'dx-delirium-ncse',
      name: 'Hypoactive Delirium / Non-Convulsive Status Epilepticus',
      dsmCode: 'R41.0',
      category: 'Neurocognitive & Medical Emergencies',
    },
    {
      id: 'dx-mdd-uncomplicated',
      name: 'Major Depressive Disorder without Catatonic Features',
      dsmCode: 'F33.2',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-stupor-mutism',
      group: 'DSM-5-TR Catatonia (>= 3 of 12 Signs)',
      label: 'Stupor (psychomotor immobility) & mutism for 36 hours',
      linkedClueIds: ['clue-stupor-mutism-36h'],
    },
    {
      id: 'crit-waxy-posturing',
      group: 'DSM-5-TR Catatonia (>= 3 of 12 Signs)',
      label: 'Waxy flexibility (slight even resistance then molding) & posturing against gravity',
      linkedClueIds: ['clue-waxy-posturing'],
    },
    {
      id: 'crit-negativism-echo',
      group: 'DSM-5-TR Catatonia (>= 3 of 12 Signs)',
      label: 'Negativism (oppositional resistance/refusing water) & echolalia (echoes final word)',
      linkedClueIds: ['clue-negativism-echolalia'],
    },
    {
      id: 'crit-mood-etiology',
      group: 'Underlying Etiology & Rule-Outs',
      label: '3-week severe depressive/bipolar crash preceding freeze; zero antipsychotic exposure (rules out NMS)',
      linkedClueIds: ['clue-mood-prodrome', 'clue-no-antipsychotics'],
    },
    {
      id: 'crit-po-hydration',
      group: 'Medical Complications & Safety',
      label: '36 hrs zero food/water & prolonged immobility (dehydration, AKI, VTE, malignant transition risk)',
      linkedClueIds: ['clue-zero-po-36h'],
    },
    {
      id: 'crit-si-safety',
      group: 'Safety & Risk Assessment',
      label: 'Assessed prior passive SI, no overdose/means, and strong partner support',
      linkedClueIds: ['clue-prior-passive-si', 'clue-no-overdose'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-lorazepam-challenge',
      label: 'Administer Lorazepam Challenge (1–2 mg IV or IM) and re-score Bush-Francis Catatonia Rating Scale in 15–30 minutes',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Parenteral lorazepam is both diagnostic and first-line therapeutic (70–80% rapid response rate in catatonia).',
    },
    {
      id: 'wu-avoid-antipsychotics',
      label: 'Strictly AVOID all antipsychotics (especially haloperidol/D2 blockers) during acute catatonia',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Dopamine blockade in catatonia carries high risk of precipitating lethal Neuroleptic Malignant Syndrome or malignant catatonia.',
    },
    {
      id: 'wu-medical-metabolic-workup',
      label: 'Order CBC, CMP (electrolytes/renal), CK, TSH, UDS, pregnancy test, and consider Head CT / EEG',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Rules out metabolic, autoimmune (anti-NMDA), structural, or ictal (non-convulsive status epilepticus) causes of catatonia and checks baseline CK.',
    },
    {
      id: 'wu-iv-hydration-vte',
      label: 'Initiate inpatient medical/psychiatric stabilization with IV fluids, VTE prophylaxis, and serial vitals for malignant features',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Prevents dehydration, AKI, and DVT/PE from 36 hours of immobility and zero PO intake, and monitors for fever/autonomic instability.',
    },
    {
      id: 'wu-ect-consult',
      label: 'Place early Electroconvulsive Therapy (ECT) consultation in case lorazepam response is incomplete or malignant signs emerge',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'ECT is the gold-standard definitive treatment for lorazepam-refractory catatonia and malignant catatonia.',
    },
    {
      id: 'wu-haloperidol-im-psychosis',
      label: 'Administer IM haloperidol 5 mg for presumed acute psychotic negativism and mutism',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Mistaking catatonic mutism for psychosis and giving IM haloperidol frequently triggers fatal Neuroleptic Malignant Syndrome.',
    },
    {
      id: 'wu-start-fluoxetine-discharge',
      label: 'Prescribe oral fluoxetine 20 mg daily for depression and discharge home with partner to encourage fluids',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Patient cannot swallow safely or take PO hydration, needs acute catatonia treatment, and SSRIs do not reverse acute catatonic stupor.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open-partner',
      category: 'HPI & Symptoms',
      promptText:
        'I can see Maya is completely still right now. Can you walk me through what changed over the past few days and hours that brought you both in?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Partner (Jordan): "Yesterday morning she just stopped answering me, stares at the wall, and will not eat or drink."',
        open: 'Partner (Jordan): "She has been sinking into a terrible depression for three weeks, barely moving. Then yesterday morning she froze completely—she stopped speaking, stared at the bedroom wall without blinking, and has not taken a single sip of water in thirty-six hours."',
      },
      revealedClues: [
        {
          id: 'clue-stupor-mutism-36h',
          label: '36-hour acute onset of complete mutism, fixed staring, and stupor',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: ['dx-mdd-uncomplicated'],
          isRedFlag: true,
        },
        {
          id: 'clue-zero-po-36h',
          label: 'Zero oral food or fluid intake for 36 hours (dehydration & VTE risk)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Sits completely immobile with fixed unblinking gaze toward wall; dry lips.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: '36-Hour Catatonic Stupor & Zero PO Intake Timeline',
      clinicalRationale:
        'Open-ended collateral inquiry establishes acute catatonic onset, duration of zero PO intake, and severe mood prodrome.',
    },
    {
      id: 'q-hpi-waxy-posturing-exam',
      category: 'HPI & Symptoms',
      promptText:
        'Maya, I am going to gently lift your left arm for just a moment to check your muscles. (Perform bedside waxy flexibility & posturing exam)',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          '(Arm initially resists slightly like soft wax, then stays suspended upright in mid-air after examiner lets go.)',
        open: '(On gentle elevation, Maya\'s arm gives slight, smooth, wax-like resistance before molding; when released, she holds her arm suspended awkwardly above the stretcher for over two minutes without lowering it. Partner: "Yes! Yesterday I found her standing beside the bed with one arm raised for twenty minutes.")',
      },
      revealedClues: [
        {
          id: 'clue-waxy-posturing',
          label: 'Classic waxy flexibility (cerea flexibilitas) and sustained anti-gravity posturing',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: ['dx-nms', 'dx-delirium-ncse'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Demonstrates classic waxy flexibility and sustained anti-gravity posturing of left arm.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Bedside Waxy Flexibility & Posturing Exam',
      clinicalRationale:
        'Distinguishes waxy flexibility (slight initial resistance followed by plastic molding and sustained posturing) from NMS lead-pipe rigidity.',
    },
    {
      id: 'q-hpi-negativism-echolalia',
      category: 'HPI & Symptoms',
      promptText:
        'Maya, can you squeeze my hand or take a small sip of water? Also, have you noticed her repeating words or resisting gentle movement?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-partner'],
        hint: 'Ask the partner for the initial timeline first.',
      },
      responses: {
        guarded:
          'Maya whispers softly: "...of water." (Clenches jaw shut when cup approaches.)',
        open: 'Maya stares ahead and softly echoes the last two words: "...of water." When gently nudged to turn her shoulder, she stiffens equally in the opposite direction. Partner: "Yes! Every time I ask her to swallow or stand, she locks the opposite way or whispers back my last word."',
      },
      revealedClues: [
        {
          id: 'clue-negativism-echolalia',
          label: 'Positive negativism (oppositional resistance, jaw clenching) and echolalia',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: ['dx-mdd-uncomplicated'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Softly echoes examiner\'s final phrase ("...of water"); exhibits active negativism on cue.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Elicits two additional high-specificity Bush-Francis signs (echolalia and negativism), firmly exceeding the DSM-5-TR >= 3 criteria threshold.',
    },
    {
      id: 'q-hpi-mannerisms-agitation',
      category: 'HPI & Symptoms',
      promptText:
        'Has she had any odd repetitive hand gestures, facial grimacing, or sudden bursts of purposeless pacing or agitation?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Partner: "She did some tight lip-puckering and grimacing yesterday afternoon, mostly just frozen still."',
        open: 'Partner: "Yesterday afternoon she kept holding her lips pursed tightly (schnauzkrampf) and staring—no wild pacing or excited bursts, mostly locked in place."',
      },
      revealedClues: [
        {
          id: 'clue-grimacing-retarded',
          label: 'Facial grimacing (schnauzkrampf) with pure retarded catatonia (no autonomic storm)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses additional catatonic motor signs (grimacing/mannerisms) and differentiates retarded vs. excited catatonia.',
    },
    {
      id: 'q-hpi-malignant-vitals-check',
      category: 'HPI & Symptoms',
      promptText:
        'Over the past 36 hours at home, did she feel hot or sweaty, shiver, or have a racing heartbeat?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Partner: "No fever or heavy sweating at all—her skin has actually felt normal, just cool hands."',
        open: 'Partner: "Zero fever, zero sweating—I checked her forehead and took her oral temp yesterday evening and it was 98.4. Today in triage her vitals were normal except mild dehydration pulse of 96."',
      },
      revealedClues: [
        {
          id: 'clue-normothermic-nonmalignant',
          label: 'Normothermic (98.5°F) and stable BP without diaphoresis (non-malignant catatonia currently)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: ['dx-nms'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Checks for malignant catatonia / NMS features (hyperthermia, autonomic instability), which dictate urgency of ICU/ECT.',
    },
    {
      id: 'q-hpi-leading-faking-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Since her vitals are normal, is it possible she is just giving you the silent treatment or refusing to cooperate out of stubbornness?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Partner: "Stubbornness?! She has not blinked or swallowed water in 36 hours—something is seriously wrong with her brain!"',
        open: 'Partner: "Absolutely not! Maya is the gentlest person alive—nobody holds their arm in mid-air for twenty minutes out of stubbornness. Please take this seriously."',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing catatonic mutism/negativism as willful malingering or "behavioral defiance" is stigmatizing and delays emergency lorazepam.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-depression-prodrome',
      category: 'Mood & Mania',
      promptText:
        'You mentioned a three-week downward spiral before she froze—what were her mood, sleep, appetite, and energy like during those weeks?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Partner: "She cried nonstop, barely slept past 4 a.m., lost weight, and said she felt empty and guilty."',
        open: 'Partner: "For three weeks she woke up at 3:30 a.m. in despair, lost eight pounds because food tasted like cardboard, stopped opening her architecture software, and moved slower and slower each day until she froze yesterday."',
      },
      revealedClues: [
        {
          id: 'clue-mood-prodrome',
          label: '3-week severe depressive prodrome (early awakening, 8-lb loss, psychomotor retardation)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Establishes underlying severe depressive disorder (the #1 etiology of psychiatric catatonia, more common than schizophrenia).',
    },
    {
      id: 'q-mood-bipolar-history',
      category: 'Mood & Mania',
      promptText:
        'Has Maya ever been diagnosed with Bipolar Disorder, or had past periods of days where she barely slept, felt energized, or talked rapidly?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-depression-prodrome'],
        hint: 'Explore her current 3-week mood prodrome first.',
      },
      responses: {
        guarded:
          'Partner: "She had one week two years ago where she barely slept and felt super high before crashing—her doctor wondered about Bipolar II."',
        open: 'Partner: "Her psychiatrist mentioned Bipolar II after a week two years ago when she slept two hours a night designing a whole museum competition and felt unstoppable, followed by a bad depressive crash. Usually depression is her main struggle."',
      },
      revealedClues: [
        {
          id: 'clue-bipolar2-hx',
          label: 'History of probable Bipolar II depression (guides post-catatonia mood stabilizer choice)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies underlying Bipolar II spectrum history, guiding safe mood-stabilizer maintenance once catatonia resolves.',
    },
    {
      id: 'q-mood-med-adherence-stop',
      category: 'Mood & Mania',
      promptText:
        'Was she taking any psychiatric medications over the last few months, or did anything recently change or stop abruptly?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Partner: "She ran out of her lamotrigine and lorazepam prescription a week ago when she got too depressed to go to the pharmacy."',
        open: 'Partner: "Yes—she was on lamotrigine 200 mg plus low-dose lorazepam for severe anxiety/sleep. About eight days ago she got too overwhelmed to pick up her refills, so both stopped cold turkey right before she froze."',
      },
      revealedClues: [
        {
          id: 'clue-benzo-withdrawal-trigger',
          label: 'Abrupt cessation of chronic lorazepam + lamotrigine 8 days ago (classic catatonia precipitant)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Benzodiazepine Withdrawal & Med Lapse Trigger',
      clinicalRationale:
        'Abrupt benzodiazepine discontinuation is a classic iatrogenic trigger of catatonia and explains why parenteral lorazepam rapidly reverses it.',
    },
    {
      id: 'q-mood-leading-antipsychotic-trap',
      category: 'Mood & Mania',
      promptText:
        'Since she is staring blankly and unresponsive, should we give an IM haloperidol shot first to break through the psychosis?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded:
          'Partner: "Wait—haloperidol? Isn\'t that a heavy tranquilizer? She is not violent or hearing voices—can\'t that lock her muscles even worse?"',
        open: 'Partner: "Please do not give her haloperidol! Her psychiatrist once warned us never to treat severe depression freezes with strong antipsychotics—why would we use that?"',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'CRITICAL SAFETY ERROR: Antipsychotics are contraindicated in acute catatonia due to high risk of precipitating Neuroleptic Malignant Syndrome.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-prior-si-intent',
      category: 'Safety & Risk',
      promptText:
        'In the days right before she stopped speaking, did Maya say anything about wishing she were dead, hurting herself, or having a plan to end her life?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Partner: "Four days ago she cried that she wished she could fall asleep and not wake up, though she promised she had no plan."',
        open: 'Partner: "Four days ago she whispered that everyone would be better off if she just did not wake up. When I asked directly if she wanted to hurt herself or had a plan, she cried and said no—she just felt exhausted and trapped."',
      },
      revealedClues: [
        {
          id: 'clue-prior-passive-si',
          label: 'Recent passive suicidal ideation 4 days ago prior to catatonic freeze (requires close inpatient monitoring)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide assessment via collateral: once lorazepam relieves catatonic immobility, underlying severe suicidal depression can re-emerge rapidly.',
    },
    {
      id: 'q-safety-overdose-means',
      category: 'Safety & Risk',
      promptText:
        'Did you check her pill bottles or home to make sure she did not take an overdose, and are there any firearms or lethal means at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-prior-si-intent'],
        hint: 'Ask about prior suicidal ideation first.',
      },
      responses: {
        guarded:
          'Partner: "I checked every bottle—empty because she ran out, not overdosed. No guns in our apartment."',
        open: 'Partner: "I brought all her pill bottles in my backpack—they ran dry last week, no extra pills missing. No firearms, no stockpiled meds at home."',
      },
      revealedClues: [
        {
          id: 'clue-no-overdose',
          label: 'Pill counts verify zero overdose; no firearms/lethal means at home',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out toxic ingestion/overdose as cause of stupor and documents lethal means safety.',
    },
    {
      id: 'q-safety-urine-dvt-complications',
      category: 'Safety & Risk',
      promptText:
        'Has she passed urine at all since yesterday, or had any calf swelling, chest pain, or trouble swallowing saliva?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Partner: "She has not peed since last night, and she has barely moved her legs in 36 hours."',
        open: 'Partner: "Not a single trip to the bathroom since 8 p.m. last night—over 16 hours—and she has been sitting rigid in one chair without moving her legs. No coughing on saliva yet, though her mouth is bone dry."',
      },
      revealedClues: [
        {
          id: 'clue-anuria-dehydration-vte',
          label: 'No voiding >16 hrs & 36 hrs immobility (acute dehydration/AKI & DVT/PE risk)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Catatonia carries severe medical morbidity (dehydration, acute kidney injury, rhabdomyolysis, DVT/PE, pressure injuries) requiring immediate IV fluids and VTE prophylaxis.',
    },
    {
      id: 'q-safety-protective-factors',
      category: 'Safety & Risk',
      promptText:
        'When Maya is herself, what keeps her anchored and supported—who is in her corner once we help her out of this freeze?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'Partner: "We have been together six years, her parents live nearby, and she normally adores designing parks."',
        open: 'Partner: "We are engaged, her parents are twenty minutes away and super supportive, and she normally finds deep meaning in her architecture work and our rescue greyhound."',
      },
      revealedClues: [
        {
          id: 'clue-protective-partner-parents',
          label: 'Strong protective network (engaged partner, nearby parents, career, pet)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies protective network for post-stabilization safety planning.',
    },
    {
      id: 'q-safety-aggression-excited',
      category: 'Safety & Risk',
      promptText:
        'Has she shown any sudden impulsive hitting, throwing things, or self-injury during this episode?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'Partner: "No aggression at all—she is completely still."',
        open: 'Partner: "Zero aggression toward anyone or herself—purely frozen and silent."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents absence of excited catatonic combativeness/self-injury.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-psychosis-history',
      category: 'Psychosis & Trauma',
      promptText:
        'Before she stopped speaking, had she ever heard voices, seen things others could not, or expressed bizarre paranoid beliefs?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Partner: "Never. No hallucinations, no paranoia—just crushing sadness and guilt."',
        open: 'Partner: "Never in the six years I have known her—no voices, no visions, no delusions. Even at her lowest three weeks ago she was completely grounded in reality."',
      },
      revealedClues: [
        {
          id: 'clue-no-primary-psychosis',
          label: 'Zero lifetime hallucinations or bizarre delusions (rules out primary Schizophrenia)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Helps dispel the common myth that catatonia equals schizophrenia; demonstrates absence of primary psychotic symptoms.',
    },
    {
      id: 'q-psych-seizure-staring',
      category: 'Psychosis & Trauma',
      promptText:
        'During these staring spells, does she ever have lip-smacking, eye-fluttering, rhythmic jerking, or sudden confusion that snaps on and off?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Partner: "No shaking or convulsions, and it has not snapped on and off—it has been continuous since yesterday."',
        open: 'Partner: "No rhythmic jerking, no tongue biting, no incontinence, and no waxing-and-waning delirium swings—plus she holds her arm wherever you place it, which she never did before."',
      },
      revealedClues: [
        {
          id: 'clue-no-ictal-fluctuation',
          label: 'Continuous 36-hr course with waxy flexibility without rhythmic seizure activity or fluctuating delirium',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: ['dx-delirium-ncse'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens clinically for non-convulsive status epilepticus and fluctuating delirium while recognizing EEG/CT may still be part of medical rule-out.',
    },
    {
      id: 'q-psych-trauma-lowyield',
      category: 'Psychosis & Trauma',
      promptText:
        'Did Maya ever experience a car accident or mild trauma in high school that could explain this?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded:
          'Partner: "No—nothing in high school explains why she cannot swallow water today."',
        open: 'Partner: "No high school trauma. I really feel like we need to focus on why she is frozen right now."',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield distant trauma inquiry delays acute catatonia diagnosis and parenteral lorazepam challenge.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-antipsychotic-exposure',
      category: 'Medical & Substance',
      promptText:
        'To make sure this is not a severe drug reaction like Neuroleptic Malignant Syndrome, has she taken ANY antipsychotics, haloperidol, nausea pills like Reglan, or new prescriptions?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      responses: {
        guarded:
          'Partner: "No antipsychotics or nausea meds ever—she only took lamotrigine and lorazepam before running out."',
        open: 'Partner: "Zero antipsychotics ever—no haloperidol, risperidone, quetiapine, Reglan, or Compazine. Only lamotrigine and lorazepam, which ran out eight days ago."',
      },
      revealedClues: [
        {
          id: 'clue-no-antipsychotics',
          label: 'Zero lifetime antipsychotic or D2-blocker exposure (rules out NMS)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: ['dx-nms'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Confirm Zero D2-Blocker Exposure (Catatonia vs. NMS)',
      clinicalRationale:
        'Differentiates primary mood-associated catatonia (no D2 exposure, normothermic, waxy flexibility) from NMS (dopamine blocker, hyperthermia, lead-pipe rigidity).',
    },
    {
      id: 'q-med-substances-tox',
      category: 'Medical & Substance',
      promptText:
        'Does Maya use any alcohol, cannabis, synthetic cannabinoids, stimulants, or opioids that could cause stupor or withdrawal?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Partner: "No drugs at all, and she rarely drinks—maybe one glass of wine a month."',
        open: 'Partner: "Zero illicit drugs, cannabis, or synthetic substances—she gets tested for federal architectural contracts—and maybe one glass of wine at holidays."',
      },
      revealedClues: [
        {
          id: 'clue-no-substances',
          label: 'No illicit drugs, cannabis/synthetics, or alcohol use disorder',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out acute intoxication, synthetic cannabinoid catatonia, or alcohol/opioid toxidromes.',
    },
    {
      id: 'q-med-autoimmune-neuro',
      category: 'Medical & Substance',
      promptText:
        'Prior to freezing, did she have any recent viral illness, severe headaches, fever, lupus history, or new ovarian/pelvic symptoms?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        minRapport: 52,
        hint: 'Establish moderate rapport (52+) before screening rare medical/autoimmune catatonia mimics.',
      },
      responses: {
        guarded:
          'Partner: "No fever, no viral illness, no lupus or headaches—completely healthy physically."',
        open: 'Partner: "No recent viral illness, headache, seizures, or autoimmune history—her annual physical and labs three months ago were completely normal."',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for organic/autoimmune catatonia triggers (e.g., anti-NMDA receptor encephalitis, SLE cerebritis) in a young woman.',
    },
    {
      id: 'q-med-pregnancy-allergies',
      category: 'Medical & Substance',
      promptText:
        'Is there any possibility she could be pregnant, and does she have any medication allergies or asthma/breathing issues?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Partner: "No chance of pregnancy (she has an IUD and period last week), and no drug allergies or asthma."',
        open: 'Partner: "She has a copper IUD and had her period five days ago, no drug allergies, and healthy lungs—never had a problem taking lorazepam before."',
      },
      revealedClues: [
        {
          id: 'clue-safe-lorazepam-clearance',
          label: 'Not pregnant, no drug allergies, prior good tolerance to lorazepam',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clears safety considerations prior to parenteral lorazepam challenge and potential ECT anesthesia planning.',
    },
    {
      id: 'q-med-diet-supplements',
      category: 'Medical & Substance',
      promptText:
        'What brand of tea or multivitamin does she normally drink in the mornings?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Partner: "Just green tea—not sure how that helps right now."',
        open: 'Partner: "Just normal green tea and a women\'s multivitamin—nothing exotic."',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential lifestyle detail wastes time during acute catatonic decompensation.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-reassure-partner',
      category: 'Psychosocial & Family',
      promptText:
        'Seeing someone you love stop speaking and freeze like this is deeply frightening. How are you holding up, and what worries you most right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 9,
      responses: {
        guarded:
          'Partner: "I am terrified she is stuck like this permanently or having a stroke."',
        open: 'Partner: "Thank you for asking—I have barely slept watching her stare at the wall, terrified she had a stroke or will never talk to me again."',
      },
      revealedClues: [],
      mseUpdate: 'Partner visibly exhales with relief at validation; Maya remains fixed and mute.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Builds strong therapeutic alliance with the partner while addressing catastrophic fears (stroke/permanence) before explaining the lorazepam challenge.',
    },
    {
      id: 'q-fam-psych-genetics',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in Maya\'s family have a history of severe depression, bipolar disorder, or similar catatonic episodes?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        minRapport: 55,
        hint: 'Build strong rapport (55+) before exploring family psychiatric genetics.',
      },
      responses: {
        guarded:
          'Partner: "Her mom had severe depression that responded well to ECT in her forties."',
        open: 'Partner: "Her mother had severe melancholic depression in her forties that did not respond to pills until she got ECT—which worked wonders for her."',
      },
      revealedClues: [
        {
          id: 'clue-family-ect-response',
          label: 'Maternal history of severe depression responsive to ECT',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-catatonia-mood'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Familial affective loading and prior maternal ECT response inform prognosis and contingency planning.',
    },
    {
      id: 'q-fam-consent-admission',
      category: 'Psychosocial & Family',
      promptText:
        'If we give a gentle IV or IM dose of lorazepam right now to test if it releases this freeze and admit her for hydration and monitoring, are you comfortable supporting that plan?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-waxy-posturing-exam'],
        minRapport: 58,
        hint: 'Demonstrate the physical exam findings and build trusting rapport (58+) first.',
      },
      responses: {
        guarded:
          'Partner: "Yes—if lorazepam can help her speak and drink again safely, please do it."',
        open: 'Partner: "Yes, 100%! She actually took lorazepam safely before, and her mom always told us if Maya ever got stuck to stay away from haloperidol. Please start the lorazepam and IV fluids right away."',
      },
      revealedClues: [
        {
          id: 'clue-partner-supports-benzo',
          label: 'Partner consents/supports immediate IV/IM lorazepam challenge & inpatient hydration',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Prepares collaborative consent with surrogate/partner for immediate lorazepam challenge and inpatient medical/psychiatric stabilization.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Acute psychomotor freeze treatment & antipsychotic avoidance explanation',
    patientPushback:
      'Partner: "Wait—if you give her lorazepam, won\'t that just sedate her and make her even sleepier? Shouldn\'t you try an antidepressant or an antipsychotic to wake her brain up?"',
    options: [
      {
        id: 'close-c53-therapeutic',
        text: '"I completely understand why giving a calming medicine sounds backwards when she is barely moving or speaking. Right now Maya\'s brain and body are locked in a reversible motor freeze, and a test dose of lorazepam acts like a key to unlock her speech and movement within minutes. We also strictly avoid antipsychotics right now because they can trigger a dangerous fever reaction, while we start IV fluids, run labs, and keep rapid backup care ready."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          'Partner: "Oh, like unlocking a freeze rather than knocking her out—that makes total sense! Thank you for protecting her from antipsychotics and getting her fluids started."',
        feedback:
          'Clearly translates paradoxical benzodiazepine mechanism in catatonia, reinforces antipsychotic contraindication, and engages partner collaboratively.',
      },
      {
        id: 'close-c53-jargon',
        text: '"GABA-A positive allosteric modulation relieves striato-pallido-thalamo-cortical inhibition in acute psychomotor stupor and negativism, whereas D2 antagonism risks precipitating autonomic hyperthermia and rigidity."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          'Partner: "I have no idea what any of those words mean—are you sedating her or not?!"',
        feedback:
          'Neurocircuitry jargon fails to address the partner\'s fear about sedation and delays trust.',
      },
      {
        id: 'close-c53-acquiescent',
        text: '"You are right that sedation could make her sleepier—let us skip the lorazepam challenge for now and start a gentle antipsychotic plus oral antidepressant instead."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          'Partner: "Okay, you are the clinician..." (Giving an antipsychotic in catatonia risks precipitating fatal NMS.)',
        feedback:
          'Dangerous acquiescence: withholding first-line lorazepam and giving an antipsychotic in catatonia violates standard of care and risks NMS.',
      },
    ],
  },
};
