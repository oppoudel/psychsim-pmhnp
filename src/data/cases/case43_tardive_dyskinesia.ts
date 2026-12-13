import { ClinicalCase } from '../../types/clinical';

export const case43TardiveDyskinesia: ClinicalCase = {
  id: 'case-43-tardive-dyskinesia',
  caseNumber: 43,
  title:
    '"People keep staring because my mouth and tongue won\'t stop moving on their own"',
  difficulty: 'Intermediate',
  estimatedMinutes: 19,
  timeBudgetMinutes: 26,
  clinicalDomainTag: 'Chronic Antipsychotic Movement Disorders',
  chiefComplaint:
    '"Over the last five months my lips keep smacking and my tongue pushes forward on its own—I stopped going to church because everybody stares at my mouth."',
  patientProfile: {
    name: 'Denise Holloway',
    age: 58,
    pronouns: 'she/her',
    occupation: 'Retired Public Library Assistant',
    setting: 'Outpatient Community Mental Health Clinic — Routine Medication Follow-up',
    vitals: {
      bp: '128/80 mmHg',
      hr: '74 bpm',
      rr: '16/min',
      temp: '98.2°F (36.8°C)',
      spo2: '99% RA',
      weight: '164 lbs',
      bmi: '26.5',
    },
    initialMSE: {
      appearance: 'Neat floral blouse, cardigan, holding a tissue over her mouth when seated in waiting room',
      behavior: 'Cooperative, polite; involuntary rhythmic lip-smacking, cheek puffing, grimacing, and tongue protrusion',
      speech: 'Clear articulation when actively speaking, momentarily interrupted by involuntary chewing/tongue movements',
      mood: '"Embarrassed and worn out by these mouth movements"',
      affect: 'Mildly constricted, self-conscious, reactive and warm when reassured',
      thoughtProcess: 'Linear, organized, goal-directed',
      thoughtContent: 'Preoccupied with social embarrassment from facial movements; denies paranoia or delusions',
      perceptions: 'Denies auditory, visual, or tactile hallucinations',
      cognition: 'Alert and oriented x4; intact attention and memory',
      insightJudgment: 'Good; recognizes movements are involuntary and wants safe medical guidance',
    },
  },
  screeningTools: [
    {
      id: 'scr-c43-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '7 / 27',
      severity: 'Mild depressive symptoms secondary to social embarrassment',
      status: 'borderline',
      availability: 'intake',
      keyFindings: [
        'Mild sadness and social withdrawal from church choir due to facial movements',
        'Preserved sleep, appetite, and enjoyment of reading and grandchildren',
        'Item 9 (suicidal ideation) = 0',
      ],
      clinicalSignificance:
        'Reflects understandable psychosocial distress from visible dyskinesia rather than a primary Major Depressive Episode.',
    },
    {
      id: 'scr-c43-aims',
      toolName: 'Abnormal Involuntary Movement Scale',
      abbreviation: 'AIMS',
      score: '12 / 28 (Orofacial Items 1 to 4 moderate to severe)',
      severity: 'Positive for Tardive Dyskinesia',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Score 3 (moderate) on lips/perioral area: repetitive puckering and lip-smacking',
        'Score 3 (moderate) on jaw and facial expression: intermittent chewing and grimacing',
        'Score 4 (severe) on tongue: rhythmic darting and vermicular movements inside mouth',
        'Mild distal finger piano-playing movements (score 2) during distraction',
      ],
      clinicalSignificance:
        'Confirms Tardive Dyskinesia (G24.01) following 6 years of risperidone 4 mg daily and establishes an objective baseline prior to VMAT2 inhibitor therapy.',
    },
    {
      id: 'scr-c43-bars',
      toolName: 'Barnes Akathisia Rating Scale',
      abbreviation: 'BARS',
      score: '1 / 14',
      severity: 'Negative for akathisia',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Sits calmly in chair without pacing, rocking, or foot-marching',
        'Denies subjective inner motor restlessness or urge to move legs',
      ],
      clinicalSignificance:
        'Rules out acute/tardive akathisia as the primary movement disorder.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Anticholinergic risk education and VMAT2 treatment planning',
    patientPushback:
      '"A nurse at my primary doctor\'s office said I just need Cogentin (benztropine) for medication shakes—and honestly, I am tempted to throw my risperidone in the trash tonight so my mouth stops moving."',
    options: [
      {
        id: 'close-c43-therapeutic',
        text: '"I hear how humiliating those staring moments feel, and why stopping everything tonight feels so tempting. Actually, Cogentin makes these involuntary mouth movements worse, and stopping risperidone overnight can trigger rebound movements or bring symptoms back—so let\'s keep your risperidone steady tonight while we safely review your dose and start a targeted VMAT2 treatment."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          'Denise lowers the tissue from her chin and nods: "I had no idea Cogentin could make it worse—thank you for explaining that before I asked for it. I will keep taking my risperidone tonight if we can start the new targeted treatment and check my dose safely."',
        feedback:
          'Prevents iatrogenic worsening from anticholinergics, prevents abrupt antipsychotic withdrawal dyskinesia/relapse, and delivers clear shared decision-making.',
      },
      {
        id: 'close-c43-jargon',
        text: '"Benztropine exacerbates nigrostriatal D2 supersensitivity chorea via cholinergic blockade, whereas a selective VMAT2 inhibitor depletes presynaptic monoamines without provoking dopamine receptor upregulation."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          'Denise looks overwhelmed: "That sounds very scientific, dear, I just do not know what pill I am supposed to take or stop tonight."',
        feedback:
          'Excessive neurochemical jargon leaves the patient confused about critical safety instructions.',
      },
      {
        id: 'close-c43-acquiescent',
        text: '"Since Cogentin is inexpensive and you are frustrated, we can try benztropine first for two weeks—and go ahead and stop your risperidone tonight if you want to see if your mouth calms down."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, I will stop the risperidone tonight and try the Cogentin." (Risks severe involuntary movement worsening, withdrawal dyskinesia, and psychotic relapse.)',
        feedback:
          'Prescribing benztropine and endorsing abrupt antipsychotic cessation violates evidence-based TD management and jeopardizes psychiatric stability.',
      },
    ],
  },
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-td',
    keyRuleOutIds: ['dx-akathisia', 'dx-parkinsonism', 'dx-huntington'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-vmat2',
      'wu-antipsychotic-review',
      'wu-aims-baseline',
      'wu-avoid-benztropine',
      'wu-dental-neuro-screen',
    ],
    teachingSummary:
      'Denise presents with classic Tardive Dyskinesia (G24.01) developing after 6 years of continuous risperidone 4 mg daily: 5 months of progressive, involuntary orofacial-lingual choreoathetoid movements (lip-smacking, facial grimacing, rhythmic tongue protrusion, plus subtle finger movements). Reality testing is completely intact. Critical pharmacology rule: anticholinergics such as benztropine (Cogentin) WORSEN tardive dyskinesia and are contraindicated; abrupt antipsychotic cessation can also trigger withdrawal dyskinesia and psychotic relapse. First-line evidence-based management is initiating an FDA-approved VMAT2 inhibitor (valbenazine or deutetrabenazine) alongside careful antipsychotic dose optimization or switch to a lower-D2-affinity agent (e.g., clozapine or quetiapine) with baseline ECG/labs.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-td',
      name: 'Tardive Dyskinesia',
      dsmCode: 'G24.01',
      category: 'Medication-Induced Movement Disorders',
    },
    {
      id: 'dx-akathisia',
      name: 'Medication-Induced Akathisia',
      dsmCode: 'G25.71',
      category: 'Medication-Induced Movement Disorders',
    },
    {
      id: 'dx-parkinsonism',
      name: 'Medication-Induced Parkinsonism',
      dsmCode: 'G21.11',
      category: 'Medication-Induced Movement Disorders',
    },
    {
      id: 'dx-huntington',
      name: 'Huntington Disease / Hereditary Chorea',
      dsmCode: 'G10',
      category: 'Neurocognitive & Movement Mimics',
    },
    {
      id: 'dx-dystonia',
      name: 'Medication-Induced Acute Dystonia',
      dsmCode: 'G24.02',
      category: 'Medication-Induced Movement Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c43-exposure',
      group: 'Cumulative Antipsychotic Exposure',
      label: 'Long-term D2 antagonist exposure (risperidone 4 mg daily for 6 years)',
      linkedClueIds: ['clue-c43-risperidone-6yr'],
    },
    {
      id: 'crit-c43-movements',
      group: 'Tardive Dyskinesia Phenomenology',
      label: 'Involuntary orofacial-lingual choreoathetoid movements (lip-smacking, grimacing, tongue protrusion) >= 5 months',
      linkedClueIds: ['clue-c43-orofacial-td', 'clue-c43-sleep-disappear'],
    },
    {
      id: 'crit-c43-ruleout-eps',
      group: 'Movement Differential Rule-Outs',
      label: 'No inner restlessness/pacing (rules out akathisia) and no cogwheel rigidity/bradykinesia (rules out parkinsonism)',
      linkedClueIds: ['clue-c43-no-akathisia', 'clue-c43-no-parkinsonism'],
    },
    {
      id: 'crit-c43-ruleout-neuro',
      group: 'Medical & Dental Rule-Outs',
      label: 'Well-fitting dentures/oral health intact; no family history of Huntington chorea or dementia',
      linkedClueIds: ['clue-c43-dental-ok', 'clue-c43-no-family-chorea'],
    },
    {
      id: 'crit-c43-psychosis',
      group: 'Psychiatric Stability',
      label: 'Reality testing intact; chronic psychotic illness well controlled on current regimen',
      linkedClueIds: ['clue-c43-psychosis-stable'],
    },
    {
      id: 'crit-c43-safety',
      group: 'Safety & Prescribing Clearance',
      label: 'Assessed passive distress/SI, protective factors, and hepatic/QTc readiness for VMAT2 therapy',
      linkedClueIds: ['clue-c43-no-si', 'clue-c43-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-vmat2',
      label: 'Initiate FDA-approved VMAT2 inhibitor (Valbenazine or Deutetrabenazine) for Tardive Dyskinesia',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Valbenazine and deutetrabenazine are first-line, FDA-approved treatments that reduce involuntary TD movements without worsening psychosis.',
    },
    {
      id: 'wu-antipsychotic-review',
      label: 'Maintain antipsychotic tonight (no abrupt stop) and plan gradual risperidone dose reduction or switch to lower-TD-risk agent (e.g., quetiapine/clozapine)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Gradual dose optimization lowers cumulative D2 blockade while preventing abrupt withdrawal dyskinesia and psychotic relapse.',
    },
    {
      id: 'wu-aims-baseline',
      label: 'Document baseline AIMS exam score (12/28) and schedule serial AIMS monitoring every 3 months',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Structured AIMS tracking quantifies VMAT2 efficacy and monitors extremity/truncal progression.',
    },
    {
      id: 'wu-avoid-benztropine',
      label: 'Educate patient to AVOID anticholinergics (benztropine/trihexyphenidyl) which exacerbate TD',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Anticholinergics worsen tardive dyskinesia and carry cognitive/anticholinergic toxicity in older adults.',
    },
    {
      id: 'wu-dental-neuro-screen',
      label: 'Order baseline ECG (QTc check prior to VMAT2), CMP/LFTs, TSH, and verify dental/neurologic status',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Checks hepatic dosing and QTc safety before valbenazine/deutetrabenazine while excluding metabolic/oral mimics.',
    },
    {
      id: 'wu-start-benztropine',
      label: 'Prescribe Benztropine (Cogentin) 2 mg BID to suppress the mouth and tongue movements',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: benztropine treats acute dystonia/parkinsonism but worsens tardive dyskinesia severity.',
    },
    {
      id: 'wu-abrupt-stop-risperidone',
      label: 'Instruct patient to discontinue Risperidone 4 mg abruptly tonight without replacement',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: abrupt antipsychotic withdrawal precipitates severe rebound dyskinesia ("withdrawal emergent TD") and high risk of psychotic relapse.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c43-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Ms. Holloway, thank you for coming in today. Tell me in your own words what has been happening with your mouth and face, and when you first noticed it.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'It started maybe five months ago. My lips and tongue keep moving when I am not trying to move them.',
        open: 'About five months ago my daughter asked why I was chewing gum when my mouth was empty. Since then it has gotten steadily more noticeable—my lips smack together, my face grimaces, and my tongue pushes out against my front teeth on its own. People stare at me at the grocery store.',
      },
      revealedClues: [
        {
          id: 'clue-c43-orofacial-td',
          label: '5-month progressive involuntary lip-smacking, facial grimacing, and rhythmic tongue protrusion',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: ['dx-dystonia'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Lowers tissue slightly; rhythmic buccolingual-masticatory movements visible when speaking.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Orofacial Dyskinesia Onset & Course',
      clinicalRationale:
        'Captures the hallmark 5-month insidious progression of involuntary buccolingual-masticatory movements.',
    },
    {
      id: 'q-c43-hpi-characteristics',
      category: 'HPI & Symptoms',
      promptText:
        'Can you stop the movements if you concentrate really hard, what happens when you are stressed or distracted, and do they stop when you sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c43-hpi-open'],
        hint: 'Ask her open-ended description first.',
      },
      responses: {
        guarded:
          'I can hold my mouth still for a second if I bite down, then it starts right back up. My daughter says I do not do it asleep.',
        open: 'If I press my lips tight I can stop it for maybe ten seconds, then it bursts right back out. Stress makes it worse, and when I am writing or distracted my fingers tap a little too. My daughter stayed over and confirmed it stops completely once I fall asleep.',
      },
      revealedClues: [
        {
          id: 'clue-c43-sleep-disappear',
          label: 'Briefly suppressible, worsens with activation/stress, disappears during sleep (classic TD)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Brief voluntary suppressibility, overflow during activation, and disappearance during sleep are classic clinical features of Tardive Dyskinesia.',
    },
    {
      id: 'q-c43-hpi-akathisia-ro',
      category: 'HPI & Symptoms',
      promptText:
        'Do you feel any inner restlessness in your legs or body, like an unbearable urge to pace or march your feet?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No, my legs feel fine. I can sit and read for hours.',
        open: 'Not at all—I sit comfortably in my recliner reading mystery novels all afternoon. It is purely these involuntary mouth, tongue, and slight finger movements.',
      },
      revealedClues: [
        {
          id: 'clue-c43-no-akathisia',
          label: 'Denies inner restlessness or urge to pace (rules out akathisia)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: ['dx-akathisia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates TD from tardive or acute akathisia.',
    },
    {
      id: 'q-c43-hpi-parkinson-ro',
      category: 'HPI & Symptoms',
      promptText:
        'Have you noticed slowed walking, shuffling steps, stiff arms, drooling, or a rhythmic shaking in your hands when they are resting in your lap?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No stiffness or shuffling, and my hands do not shake at rest.',
        open: 'No shuffling, no stiff shoulders, no drooling, and no pill-rolling hand tremor. I walk a mile around my neighborhood most mornings without trouble.',
      },
      revealedClues: [
        {
          id: 'clue-c43-no-parkinsonism',
          label: 'No bradykinesia, shuffling gait, rigidity, or resting tremor (rules out parkinsonism)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: ['dx-parkinsonism'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out drug-induced parkinsonism, which unlike TD responds to anticholinergics.',
    },
    {
      id: 'q-c43-hpi-swallowing',
      category: 'HPI & Symptoms',
      promptText:
        'Have the tongue or jaw movements made it hard to chew food, swallow liquids, or caused you to bite your tongue or cheeks?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I bit the inside of my cheek twice last month, no choking though.',
        open: 'No choking or trouble swallowing water, thank goodness, though I accidentally bit my cheek twice while chewing and my jaw feels tired by evening.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses functional morbidity and aspiration/dysphagia safety in orofacial TD.',
    },
    {
      id: 'q-c43-hpi-leading-cogentin',
      category: 'HPI & Symptoms',
      promptText:
        'Those mouth shakes sound like standard antipsychotic stiffness—did someone already suggest starting Cogentin (benztropine) to fix them?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded:
          'Yes, a nurse mentioned Cogentin—so that is what I need?',
        open: 'A nurse at my primary doctor\'s office mentioned Cogentin, yes, though when I read the pamphlet once it sounded confusing.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Leading the patient toward anticholinergic therapy reinforces a dangerous clinical misconception that worsens TD.',
    },

    // Mood & Mania (4)
    {
      id: 'q-c43-mood-embarrass',
      category: 'Mood & Mania',
      promptText:
        'It sounds really painful to feel stared at in public. How has all of this been affecting your mood and confidence lately?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'It makes me feel self-conscious and down when I stay home alone.',
        open: 'Honestly, it hurts my pride. I worked at the library for thirty years and always took care of how I presented myself. Feeling like people think something is wrong with me makes me tear up sometimes, though I still enjoy my grandkids and my books.',
      },
      revealedClues: [
        {
          id: 'clue-c43-mild-distress',
          label: 'Situational embarrassment & mild sadness with preserved hedonic capacity',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Eyes soften with appreciation; relaxes shoulders when embarrassment is validated.',
      rubricWeight: 'high',
      clinicalRationale:
        'Validates psychosocial burden of visible TD and distinguishes situational distress from severe MDE.',
    },
    {
      id: 'q-c43-mood-sleep-appetite',
      category: 'Mood & Mania',
      promptText:
        'How have your sleep, appetite, and daytime energy been over the last few months?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I sleep about seven hours and my appetite is normal.',
        open: 'Sleep is steady at seven hours, my appetite is normal, and my energy is fine for morning walks—just frustrated when I have to go out in public.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of neurovegetative depressive or manic symptoms.',
    },
    {
      id: 'q-c43-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you had any periods of racing thoughts, talking unusually fast, or feeling wired on very little sleep?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, my mood has been completely steady for years until this mouth issue started bothering me.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out mania or mood-driven agitation.',
    },
    {
      id: 'q-c43-mood-anxiety',
      category: 'Mood & Mania',
      promptText:
        'Do you feel anxious or panicky in general, or mainly self-conscious around strangers watching your mouth?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Mainly self-conscious when people look at my face.',
        open: 'Only around people staring—at home with my daughter or alone with a book I feel totally calm.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes secondary social avoidance from generalized anxiety or somatic anxiety tics.',
    },

    // Safety & Risk (4)
    {
      id: 'q-c43-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When you feel embarrassed or isolated at home, have you ever had thoughts that life is not worth living or thoughts of hurting yourself?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'No, I would never do anything like that.',
        open: 'No, never—I get frustrated and tearful over my mouth, sure, but I love my life and my grandchildren too much to ever think about ending it.',
      },
      revealedClues: [
        {
          id: 'clue-c43-no-si',
          label: 'Denies suicidal ideation, death wishes, or self-harm history',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Safety & Suicidal Ideation Screen',
      clinicalRationale:
        'Mandatory safety assessment in every patient experiencing chronic stigma, social withdrawal, or potential VMAT2 therapy (which carries depression/suicidality monitoring considerations in Huntington\'s/TD).',
    },
    {
      id: 'q-c43-safety-intent',
      category: 'Safety & Risk',
      promptText:
        'Just to be thorough, have you ever had any past suicide attempts, self-harm, or dangerous items at home that concern you?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-c43-safety-si'],
        hint: 'Screen for current suicidal ideation first.',
      },
      responses: {
        guarded: 'No past attempts, no firearms at home.',
        open: 'Never any past attempts, and no guns or dangerous items in my apartment—just my normal prescriptions.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents absence of lifetime self-harm or lethal means risk.',
    },
    {
      id: 'q-c43-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you going and gives you the most joy and support right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'My daughter, my two grandsons, and my church choir.',
        open: 'My daughter Maya lives ten minutes away, I babysit my two grandsons on Wednesdays, and I miss singing alto in my church choir—getting back to choir is my biggest goal.',
      },
      revealedClues: [
        {
          id: 'clue-c43-protective',
          label: 'Strong protective factors: supportive daughter Maya, babysitting grandsons, church choir goal',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles warmly—momentarily softening facial tension—when mentioning her two grandsons.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies strong relational protective factors and meaningful functional recovery goals.',
    },
    {
      id: 'q-c43-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Any thoughts of harming anyone else, or feeling unsafe in your apartment?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never. My building is very quiet and safe.',
        open: 'No thoughts of hurting anyone, and I feel completely safe in my senior apartment building.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes violence and home-safety screening.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-c43-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Checking on the symptoms your medication originally treated: have you had any return of hearing voices, seeing things, or unusual sensory experiences?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No voices at all for six years.',
        open: 'Not a single voice or hallucination in six years since starting risperidone. That medication truly gave me my peace of mind back, which is why this mouth thing feels so unfair.',
      },
      revealedClues: [
        {
          id: 'clue-c43-psychosis-stable',
          label: 'Psychotic symptoms in full remission x6 years on risperidone (intact reality testing)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Confirms psychiatric stability and underscores why abrupt discontinuation of risperidone carries high relapse risk.',
    },
    {
      id: 'q-c43-psych-delusions',
      category: 'Psychosis & Trauma',
      promptText:
        'When you feel people staring at you in the grocery store, does it feel like embarrassment about the mouth movements, or do you worry they are plotting against you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c43-psych-hallucinations'],
        hint: 'Assess hallucinations and symptom stability first.',
      },
      responses: {
        guarded:
          'Oh, purely embarrassment—I know why they glance.',
        open: 'Oh, strictly embarrassment! Nobody is following me or talking about me—anyone glancing is just noticing my tongue moving, and I hate feeling conspicuous.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes realistic social self-consciousness from persecutory ideas of reference.',
    },
    {
      id: 'q-c43-psych-history',
      category: 'Psychosis & Trauma',
      promptText:
        'How many hospitalizations did you have before starting risperidone six years ago, and have you ever relapsed when lowering or stopping medication?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I had two hospital stays in my forties when I stopped an older med.',
        open: 'I was hospitalized twice in my late forties—both times happened within a month of stopping my medication on my own. Once I stayed steady on risperidone, I stayed out of the hospital for six straight years.',
      },
      revealedClues: [
        {
          id: 'clue-c43-relapse-hx',
          label: 'Two prior hospitalizations within 1 month of abrupt antipsychotic discontinuation',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes high relapse risk if risperidone is abruptly discontinued without cross-taper.',
    },
    {
      id: 'q-c43-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are these mouth movements happening because you have been secretly skipping your risperidone and trying to cover it up?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Denise stiffens: "Excuse me? I take my pills every single night like clockwork!"',
        open: 'Denise looks offended: "I have not missed a dose in six years! Why would you accuse me of lying about taking my medicine?"',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Accusatory questioning fractures alliance and shows misunderstanding of TD pathophysiology (which occurs during chronic exposure as well as withdrawal).',
    },

    // Medical & Substance (6)
    {
      id: 'q-c43-med-risperidone',
      category: 'Medical & Substance',
      promptText:
        'Let us review your exact medication timeline: what dose of risperidone are you taking, for how many years, and did you take other antipsychotics before it?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 2,
      responses: {
        guarded:
          'Risperidone 4 mg every night for six years. Years ago I took haloperidol briefly.',
        open: 'I have taken risperidone 4 mg every night for six years straight. Before that, in my forties, I took haloperidol on and off for about three years. Never had these mouth movements until five months ago.',
      },
      revealedClues: [
        {
          id: 'clue-c43-risperidone-6yr',
          label: 'Risperidone 4 mg daily x6 years (+ prior haloperidol exposure): high cumulative D2 load',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Cumulative Dopamine-Blocking Exposure',
      clinicalRationale:
        'Documents 6-year moderate-high dose risperidone exposure (plus prior FGA exposure and age > 55 female risk factors) driving TD.',
    },
    {
      id: 'q-c43-med-anticholinergic',
      category: 'Medical & Substance',
      promptText:
        'Are you currently taking Cogentin (benztropine), diphenhydramine, or any other nerve/tremor medications—or did you take them in the past?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c43-med-risperidone'],
        hint: 'Review her antipsychotic regimen first.',
      },
      responses: {
        guarded:
          'No Cogentin now, though my primary nurse told me to ask you for it today.',
        open: 'I am not taking Cogentin or Benadryl right now. My primary care nurse saw my mouth moving last week and told me I should ask you to prescribe benztropine today.',
      },
      revealedClues: [
        {
          id: 'clue-c43-cogentin-trap',
          label: 'Primary clinic suggested benztropine (contraindicated—would worsen TD)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Screen Anticholinergic Exposure & Contraindication',
      clinicalRationale:
        'Uncovers the clinical trap: patient was advised to request benztropine, giving the clinician a critical moment to prevent iatrogenic worsening.',
    },
    {
      id: 'q-c43-med-dental',
      category: 'Medical & Substance',
      promptText:
        'Do you wear dentures or partials, or have any loose teeth, mouth pain, or sores that might cause your jaw or tongue to shift?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I have all my natural teeth except one back molar, and I saw my dentist two months ago.',
        open: 'No dentures at all—just my natural teeth, and my dentist checked me two months ago and said my teeth and gums look healthy, though he noticed the tongue movements too.',
      },
      revealedClues: [
        {
          id: 'clue-c43-dental-ok',
          label: 'No ill-fitting dentures or oral pathology (rules out edentulous/dental dyskinesia)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Ill-fitting dentures can cause oral-buccal stereotypic movements ("edentulous dyskinesia") that mimic TD.',
    },
    {
      id: 'q-c43-med-huntington',
      category: 'Medical & Substance',
      promptText:
        'Has anyone in your biological family ever developed involuntary jerking movements, chorea, early dementia, or Huntington disease?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'No movement disorders or Huntington disease in my family.',
        open: 'No Huntington disease, chorea, or early-onset dementia in my parents or siblings—my mom lived to 86 sharp as a tack.',
      },
      revealedClues: [
        {
          id: 'clue-c43-no-family-chorea',
          label: 'Negative family history for Huntington disease or hereditary chorea',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: ['dx-huntington'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out neurodegenerative hereditary choreas before attributing choreoathetoid movements solely to TD.',
    },
    {
      id: 'q-c43-med-vmat2-clearance',
      category: 'Medical & Substance',
      promptText:
        'Before considering targeted TD medications, do you have any history of liver disease, heart rhythm/QT issues, or use of alcohol or stimulants?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate rapport before reviewing medical/substance clearance.',
      },
      responses: {
        guarded:
          'No liver or heart rhythm problems, and I do not drink alcohol or use drugs.',
        open: 'Only mild controlled blood pressure on lisinopril—no liver or kidney disease, normal ECG last year, and I have not touched alcohol or stimulants in twenty years.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens hepatic function, QTc/arrhythmia risk, and drug interactions needed for valbenazine/deutetrabenazine prescribing.',
    },
    {
      id: 'q-c43-med-toothpaste-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What brand of toothpaste and mouthwash do you use every morning?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Regular Crest. Why?',
        open: 'Just standard mint toothpaste—I do not think toothpaste is making my tongue dart out on its own.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield tangential question wastes OSCE time.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-c43-fam-isolation',
      category: 'Psychosocial & Family',
      promptText:
        'You mentioned stopping church—what other parts of your social life or daily routine have you pulled back from because of this?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I stopped going to church and started ordering groceries delivered.',
        open: 'I quit singing in the choir two months ago, I have my daughter pick up my groceries, and last week I skipped my book club because I could not bear sitting across from friends trying to hide my mouth behind a napkin.',
      },
      revealedClues: [
        {
          id: 'clue-c43-functional-impact',
          label: 'Marked social withdrawal (quit choir, book club, grocery trips) due to visible TD',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-td'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Wipes corner of eye briefly; voices strong motivation to rejoin choir and book club.',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents functional/social impairment establishing clear clinical indication for VMAT2 treatment even in mild-to-moderate systemic cases.',
    },
    {
      id: 'q-c43-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Who helps support you day-to-day, and would your daughter Maya be willing to help track how your movements respond to treatment?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Maya checks on me every day and drove me here today.',
        open: 'Maya is wonderful—she drove me here and is waiting outside. She is the one who noticed my mouth moving before I even felt it, so she would gladly help track changes.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Engages reliable collateral support for longitudinal movement and relapse monitoring.',
    },
    {
      id: 'q-c43-fam-med-willingness',
      category: 'Psychosocial & Family',
      promptText:
        'If we have a targeted treatment that calms these movements without risking your psychiatric stability, how open are you to working together on a gradual plan?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I just do not want to end up back in the hospital, and I want my mouth to settle down.',
        open: 'Oh, I would be so relieved! I never wanted to quit my psychiatric care—I was just scared nobody had an answer besides living with this forever.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses treatment readiness and aligns expectations around VMAT2 therapy plus safe antipsychotic review.',
    },
  ],
};
