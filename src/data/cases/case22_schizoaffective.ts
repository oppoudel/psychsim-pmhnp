import { ClinicalCase } from '../../types/clinical';

export const case22Schizoaffective: ClinicalCase = {
  id: 'case-22-schizoaffective',
  caseNumber: 22,
  title: '"The voices tell me I\'m cursed—and they stayed even when my mood lifted"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Schizophrenia Spectrum & Affective-Psychotic Differentials',
  chiefComplaint:
    '"I\'m exhausted from fighting these voices telling me I\'m cursed. Even back in the fall when my depression lifted for a month, they never left me alone."',
  patientProfile: {
    name: 'Marcus Vance',
    age: 35,
    pronouns: 'he/him',
    occupation: 'Former Library Assistant (currently on medical leave)',
    setting: 'Community Mental Health Outpatient Clinic — Diagnostic Re-evaluation',
    vitals: {
      bp: '124/78 mmHg',
      hr: '82 bpm',
      rr: '16/min',
      temp: '98.5°F (36.9°C)',
      spo2: '99% RA',
      weight: '184 lbs',
      bmi: '26.4',
    },
    initialMSE: {
      appearance: 'Clean dark hoodie and jeans, slightly unkempt beard, avoids direct eye contact initially',
      behavior: 'Quiet, tense shoulders, occasionally glances toward the door vent before refocusing',
      speech: 'Normal rate, low volume, mild thought-blocking pauses',
      mood: '"Heavy and worn down"',
      affect: 'Blunted with moments of dysphoria, mood-congruent',
      thoughtProcess: 'Mostly linear when guided; mild circumstantiality around apartment surveillance beliefs',
      thoughtContent: 'Persecutory beliefs regarding upstairs neighbors; guilt/worthlessness; denies grandiose delusions',
      perceptions: 'Endorses ongoing derogatory auditory hallucinations (two male voices)',
      cognition: 'Alert and oriented x4; intact basic recall, mildly distracted internally',
      insightJudgment: 'Partial; recognizes depression as an illness but views neighbor surveillance as plausible',
    },
  },
  screeningTools: [
    {
      id: 'scr-c22-panss',
      toolName: 'Positive and Negative Syndrome Scale',
      abbreviation: 'PANSS',
      score: 'Positive Subscale 24 / 49 (Total 78)',
      severity: 'Moderately severe active psychosis persisting outside mood episodes',
      status: 'positive',
      keyFindings: [
        'Marked elevations on Hallucinatory Behavior (P3: two commenting/arguing male voices) and Delusions (P1: 3-year radiator emitter belief)',
        'Suspiciousness/persecution (P6) and blunted affect/emotional withdrawal (N1-N2) noted on MSE',
        'Longitudinal timeline confirms P1/P3 symptoms persisted daily during 3.5-week and 4-week euthymic periods',
      ],
      clinicalSignificance:
        'Quantifies primary positive psychotic symptoms occurring independently of mood episodes (Criterion B), ruling out MDD with Psychotic Features and establishing need for antipsychotic therapy.',
    },
    {
      id: 'scr-c22-cdss',
      toolName: 'Calgary Depression Scale for Schizophrenia',
      abbreviation: 'CDSS',
      score: '14 / 27',
      severity: 'Positive for major depression in psychotic illness (cutoff >= 6)',
      status: 'positive',
      keyFindings: [
        'Separates true depressed mood, hopelessness, guilt, and early 4 a.m. awakening from negative symptoms or psychomotor slowing',
        'Item 8 (suicidality) = 1: passive death wishes over the past 2 weeks without active plan, intent, or command AVHs',
        'Confirms acute 6-week Major Depressive Episode superimposed on persistent psychotic symptoms',
      ],
      clinicalSignificance:
        'Validated specifically for psychotic disorders (>=6 cutoff) to confirm true syndromal depression independent of negative symptoms and quantify suicide risk.',
    },
    {
      id: 'scr-c22-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '19 / 27',
      severity: 'Moderately severe depressive episode (present majority of 4-year illness)',
      status: 'positive',
      keyFindings: [
        'Meets full current MDE severity: heavy mood, anhedonia, early awakening, anorexia, psychomotor slowing, and poor reading focus for 6 weeks',
        'Item 9 = 1 (several days of passive SI; zero lifetime suicide attempts or firearms/stockpiled pills at home)',
        'Longitudinal history confirms MDEs occupied ~70% (~3 of 4 years) of total illness duration with zero lifetime mania',
      ],
      clinicalSignificance:
        'Documents current moderately severe depressive burden and supports Schizoaffective Disorder, Depressive Type (Criterion C mood majority >50%), ruling out Schizophrenia.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-schizoaffective-dep',
    keyRuleOutIds: ['dx-mdd-psychotic', 'dx-schizophrenia', 'dx-bipolar1-psychotic'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-baseline-labs-uds',
      'wu-sga-paliperidone',
      'wu-collateral-timeline',
      'wu-safety-cbtp',
    ],
    teachingSummary:
      'Marcus meets DSM-5-TR criteria for Schizoaffective Disorder, Depressive Type (F25.1). Longitudinal timeline reveals a 4-year illness course with (1) Criterion A psychotic symptoms (commentary/derogatory auditory hallucinations and fixed persecutory delusions about radiator emitters), (2) Criterion B: at least 2 weeks (documented 3.5-week and 4-week stretches) of hallucinations and delusions occurring in the COMPLETE ABSENCE of major mood symptoms (ruling out MDD with Psychotic Features), and (3) Criterion C: Major Depressive Episodes present for >60% (~2.5-3 years of his 4-year illness, including the current 6-week episode) of the total active/residual illness duration (ruling out Schizophrenia). Absence of lifetime mania rules out Bipolar I with Psychotic Features. Management requires an antipsychotic (e.g., paliperidone—FDA-approved for schizoaffective disorder) +/- adjunctive SSRI, avoiding antidepressant monotherapy.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-schizoaffective-dep',
      name: 'Schizoaffective Disorder, Depressive Type',
      dsmCode: 'F25.1',
      category: 'Schizophrenia Spectrum and Other Psychotic Disorders',
    },
    {
      id: 'dx-mdd-psychotic',
      name: 'Major Depressive Disorder, Severe With Psychotic Features',
      dsmCode: 'F32.3',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-schizophrenia',
      name: 'Schizophrenia',
      dsmCode: 'F20.9',
      category: 'Schizophrenia Spectrum and Other Psychotic Disorders',
    },
    {
      id: 'dx-bipolar1-psychotic',
      name: 'Bipolar I Disorder, Current Episode Depressed, With Psychotic Features',
      dsmCode: 'F31.4',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-substance-psychosis',
      name: 'Substance/Medication-Induced Psychotic Disorder',
      dsmCode: 'F19.959',
      category: 'Substance-Related Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-psychosis-a',
      group: 'Criterion A (Psychosis)',
      label: 'Auditory hallucinations (two commenting voices) & persecutory delusions (radiator emitters)',
      linkedClueIds: ['clue-avh-voices', 'clue-delusion-radiator'],
    },
    {
      id: 'crit-uninterrupted-mde',
      group: 'Criterion A (Concurrent Mood)',
      label: 'Current 6-week Major Depressive Episode concurrent with active psychosis',
      linkedClueIds: ['clue-current-mde', 'clue-mde-neuroveg'],
    },
    {
      id: 'crit-psychosis-alone',
      group: 'Criterion B (>=2 Wks Without Mood)',
      label: '3.5-week & 4-week periods of active voices/delusions while mood was euthymic (rules out MDD w/ Psychosis)',
      linkedClueIds: ['clue-psychosis-without-mood'],
    },
    {
      id: 'crit-mood-majority',
      group: 'Criterion C (Mood Majority >50%)',
      label: 'Major depressive episodes present for >60% of 4-year total illness duration (rules out Schizophrenia)',
      linkedClueIds: ['clue-mood-majority-timeline'],
    },
    {
      id: 'crit-no-mania',
      group: 'Subtype & Rule-Outs',
      label: 'Zero lifetime manic or hypomanic episodes (Depressive Type; rules out Bipolar I)',
      linkedClueIds: ['clue-no-mania'],
    },
    {
      id: 'crit-no-substance',
      group: 'Subtype & Rule-Outs',
      label: 'Negative stimulant/cannabis/hallucinogen history & normal routine medical labs',
      linkedClueIds: ['clue-no-substances', 'clue-no-medical-psychosis'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Command Risk',
      label: 'Assessed passive SI, absence of lethal command hallucinations, means, HI, & protective mother',
      linkedClueIds: ['clue-passive-si', 'clue-no-command-intent', 'clue-protective-mom'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-sga-paliperidone',
      label: 'Initiate second-generation antipsychotic (e.g., Paliperidone) as primary foundation, plus evaluate adjunctive SSRI for persistent depression',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Paliperidone is FDA-approved for schizoaffective disorder; an antipsychotic is mandatory to treat psychosis regardless of mood state, often paired with an SSRI for depressive type.',
    },
    {
      id: 'wu-baseline-labs-uds',
      label: 'Order CBC, CMP, TSH, HbA1c, fasting lipid panel, baseline prolactin, and Urine Drug Screen',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Excludes metabolic/endocrine/substance mimics of psychosis and establishes cardiometabolic baseline before atypical antipsychotic therapy.',
    },
    {
      id: 'wu-collateral-timeline',
      label: 'Obtain release for collateral history from his mother to verify the 4-year longitudinal mood-vs-psychosis timeline',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Longitudinal timeline accuracy separates Schizoaffective Disorder from Schizophrenia and MDD with Psychotic Features; family collateral is vital.',
    },
    {
      id: 'wu-safety-cbtp',
      label: 'Complete Stanley-Brown Safety Plan (including voice-coping triggers), close 1-week follow-up, and refer for CBT for Psychosis (CBTp)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Addresses passive SI and derogatory voices proactively in outpatient care alongside supportive mother and evidence-based CBTp.',
    },
    {
      id: 'wu-ssri-monotherapy',
      label: 'Prescribe Sertraline (Zoloft) 100 mg monotherapy without an antipsychotic',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Antidepressant monotherapy fails to treat primary psychotic symptoms and is inappropriate for Schizoaffective Disorder.',
    },
    {
      id: 'wu-involuntary-hold',
      label: 'Place immediate involuntary 72-hour psychiatric hold despite absence of intent, plan, or lethal command hallucinations',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Passive SI with derogatory voices but no command to act, no intent/plan/means, and engaged protective mother at home can be safely managed outpatient with close follow-up.',
    },
    {
      id: 'wu-ct-head-stat',
      label: 'Order urgent CT head angiogram and lumbar puncture for 4-year stable auditory hallucinations',
      category: 'Labs & Medical',
      isRecommended: false,
      rationale:
        'Low-value invasive workup given 4-year chronic non-focal course, normal vitals, and intact alertness/orientation.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thank you for coming in today, Marcus. In your own words, what has been hardest for you over the past few weeks?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Everything feels heavy again, and the voices have gotten louder over the past six weeks.',
        open: 'For the past six weeks my mood crashed hard—I can barely get out of bed, everything feels pointless—and on top of that, the two male voices in my head keep telling me I am cursed and rotten.',
      },
      revealedClues: [
        {
          id: 'clue-current-mde',
          label: '6-week worsening of severe depressed mood alongside active auditory hallucinations',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-schizoaffective-dep', 'dx-mdd-psychotic'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Glances briefly down at his hands; voice is quiet but steady.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Current Episode Presentation',
      clinicalRationale:
        'Establishes the concurrent depressive and psychotic symptoms prompting today\'s visit without invalidating his experience.',
    },
    {
      id: 'q-hpi-neuroveg',
      category: 'HPI & Symptoms',
      promptText:
        'During these six weeks, what have your sleep, appetite, energy, and focus looked like day to day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Start with his open-ended story first.',
      },
      responses: {
        guarded:
          'I sleep poorly, have no appetite, and feel slowed down all day.',
        open: 'I wake up at 4 a.m. staring at the wall, force myself to eat half a bowl of soup once a day, and feel like my legs weigh a hundred pounds. I stopped reading completely because I lose the sentence halfway through.',
      },
      revealedClues: [
        {
          id: 'clue-mde-neuroveg',
          label: 'Full MDE syndrome: early awakening, anorexia, psychomotor slowing, poor concentration',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-schizoaffective-dep', 'dx-mdd-psychotic'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms full DSM-5-TR Major Depressive Episode criteria (not merely negative symptoms of schizophrenia).',
    },
    {
      id: 'q-hpi-onset-4yr',
      category: 'HPI & Symptoms',
      promptText:
        'Take me back to when all of this first began—how many years ago did you first notice mood crashes or unusual experiences?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'About four years ago, when I was 31. I had to leave my library job two years ago.',
        open: 'It started four years ago right after I turned 31. First I got hit with a months-long depression, and a couple months later the voices and neighbor stuff started. It has been an ongoing cycle for four years now.',
      },
      revealedClues: [
        {
          id: 'clue-4yr-illness',
          label: '4-year total psychiatric illness duration starting at age 31',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-schizoaffective-dep', 'dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Anchors the denominator ("total duration of active and residual illness" = 4 years) needed to evaluate Schizoaffective Criterion C.',
    },
    {
      id: 'q-hpi-med-history',
      category: 'HPI & Symptoms',
      promptText:
        'Have you ever been prescribed antidepressants or antipsychotic medications in the past, and what happened when you took them?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'A clinic put me on fluoxetine alone two years ago, which barely touched the voices, so I stopped going.',
        open: 'My old PCP only prescribed Prozac two years ago—my mood lifted slightly for a bit, yet the voices and radiator beliefs stayed just as loud, so I felt hopeless and stopped it. I have never actually been on a proper antipsychotic.',
      },
      revealedClues: [
        {
          id: 'clue-prior-ssri-fail',
          label: 'Prior fluoxetine monotherapy failed to resolve voices/delusions; antipsychotic-naive',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-schizoaffective-dep'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Historical clue: SSRI monotherapy left psychosis untouched, underscoring the need for antipsychotic therapy.',
    },
    {
      id: 'q-hpi-leading-mdd',
      category: 'HPI & Symptoms',
      promptText:
        'So whenever your depression goes away, the voices completely vanish too—this is really just severe depression, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'No, I literally just said the voices stayed even when my mood lifted.',
        open: 'Are you listening to me? I just told you that even when my mood was completely normal for weeks, the voices never stopped.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Contradicting the patient\'s chief complaint with a leading MDD assumption misses Schizoaffective Criterion B and breaks alliance.',
    },

    // Mood & Mania (5) — longitudinal timeline pivots
    {
      id: 'q-mood-psychosis-alone',
      category: 'Mood & Mania',
      promptText:
        'You mentioned your mood lifted in the fall—walk me through that exact period: how long did your mood feel normal, and were the voices or beliefs about your neighbors still happening then?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-onset-4yr'],
        hint: 'Establish the 4-year illness onset first.',
      },
      responses: {
        guarded:
          'My mood felt totally normal for almost a month in October, yet I still heard the voices every day.',
        open: 'Last October, for about three and a half weeks—almost a full month—my depression completely cleared. I slept eight hours, ate normal meals, even enjoyed playing chess with my mom. Yet every single day those same two voices kept calling me cursed, and I still heard the radiator humming from the upstairs emitters.',
      },
      revealedClues: [
        {
          id: 'clue-psychosis-without-mood',
          label: '3.5-week euthymic stretch with daily AVHs & delusions (meets Criterion B: >=2 wks without mood)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-schizoaffective-dep', 'dx-schizophrenia'],
          rulesOutDiagnoses: ['dx-mdd-psychotic'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Nods emphatically, relieved that the clinician is tracking the timeline separation.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Criterion B: Psychosis Without Mood',
      clinicalRationale:
        'THE defining differential pivot between Schizoaffective Disorder and MDD with Psychotic Features: >=2 weeks of hallucinations/delusions in the absence of a major mood episode.',
    },
    {
      id: 'q-mood-majority-duration',
      category: 'Mood & Mania',
      promptText:
        'Looking across the entire four years since this began, roughly how much of that time were you in a major depressive slump versus feeling emotionally steady?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-psychosis-alone'],
        hint: 'Explore the psychosis-without-mood stretch first.',
      },
      responses: {
        guarded:
          'Most of the four years, honestly—probably around three years out of the four I have been depressed.',
        open: 'If I add it all up—this six-week crash, a nine-month stretch last year, and over a year at the beginning—I have been deeply depressed for nearly three out of the four years, maybe 70 percent of the time, with only short breaks in between.',
      },
      revealedClues: [
        {
          id: 'clue-mood-majority-timeline',
          label: 'MDEs present ~70% (~3 of 4 years) of total illness duration (meets Criterion C: majority)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-schizoaffective-dep'],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Criterion C: Mood Majority (>50%)',
      clinicalRationale:
        'THE defining differential pivot between Schizoaffective Disorder and Schizophrenia: mood episodes must be present for the majority (>50%) of total active/residual illness duration.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'On the flip side, have you ever had four or more days where you felt super energized, euphoric, or irritable, slept only 2-3 hours without feeling tired, or talked nonstop?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never. When my depression lifts, I just feel normal and quiet—never high or wired.',
        open: 'Never anything like mania or feeling high. Even in October when my mood lifted, I just felt regular—sleeping eight hours, quiet, calm—never racing, impulsive, or wired.',
      },
      revealedClues: [
        {
          id: 'clue-no-mania',
          label: 'No lifetime manic or hypomanic episodes (Depressive Type)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-schizoaffective-dep'],
          rulesOutDiagnoses: ['dx-bipolar1-psychotic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Rules out Bipolar I with Psychotic Features and Schizoaffective Disorder, Bipolar Type; establishes Depressive Type (F25.1).',
    },
    {
      id: 'q-mood-prior-euthymic-repeat',
      category: 'Mood & Mania',
      promptText:
        'Was October the only time the voices stayed without depression, or did that happen earlier in the four years too?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-psychosis-alone'],
        hint: 'Ask about the October stretch first.',
      },
      responses: {
        guarded: 'Two years ago I had another month where my mood was fine and the voices kept going.',
        open: 'Yes, two years ago I also had about four weeks where my mood was okay and I even went to my cousin\'s wedding, yet the voices kept whispering through the reception.',
      },
      revealedClues: [
        {
          id: 'clue-repeat-crit-b',
          label: 'Second documented 4-week euthymic stretch with persistent AVHs 2 years ago',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-schizoaffective-dep'],
          rulesOutDiagnoses: ['dx-mdd-psychotic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Reproducible longitudinal pattern strengthens diagnostic certainty for Schizoaffective Disorder.',
    },
    {
      id: 'q-mood-leading-mania',
      category: 'Mood & Mania',
      promptText:
        'People with voices like yours usually have hidden manic spending sprees—did you secretly blow through your savings when your mood lifted in October?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -11,
      responses: {
        guarded: 'No, I live on disability with my mom and barely spend twenty bucks a week.',
        open: 'No, not at all. Why are you assuming I am hiding spending sprees when I just told you my mood was simply normal?',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Leading accusation alienates a patient who has been transparent about his longitudinal history.',
    },

    // Psychosis & Trauma (5)
    {
      id: 'q-psych-avh-detail',
      category: 'Psychosis & Trauma',
      promptText:
        'Tell me a bit more about the voices you hear—do they sound like real voices outside your ears, and what exactly do they say?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Acknowledge his opening story first.',
      },
      responses: {
        guarded:
          'Two male voices right outside my left ear, arguing about me and saying I am cursed.',
        open: 'It sounds like two men standing just behind my left shoulder. They comment on what I am doing—"he is useless, he is cursed"—and sometimes argue with each other about how rotten I am. Even my mom cannot hear them, which confuses me.',
      },
      revealedClues: [
        {
          id: 'clue-avh-voices',
          label: 'Two externalized male voices conversing/commenting ("cursed and rotten")',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-schizoaffective-dep', 'dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Pauses briefly, tilting head slightly left before answering with quiet sincerity.',
      rubricWeight: 'high',
      clinicalRationale:
        'Characterizes true externalized running-commentary/conversing auditory hallucinations (Criterion A1).',
    },
    {
      id: 'q-psych-delusions',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you noticed other strange things happening around your apartment—like feeling watched, targeted, or receiving special messages?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build engaged rapport (52+) before exploring fixed persecutory beliefs.',
      },
      responses: {
        guarded:
          'The people upstairs tap into the radiator pipes to monitor me, though my mom says it is just old plumbing.',
        open: 'For three years I have known the upstairs tenants fitted low-frequency emitters into the radiator to broadcast static and monitor my thoughts. When the radiator clicks at night, I unplug everything in my bedroom.',
      },
      revealedClues: [
        {
          id: 'clue-delusion-radiator',
          label: 'Fixed persecutory/thought-broadcasting delusion (upstairs radiator emitters for 3 yrs)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-schizoaffective-dep', 'dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes non-mood-congruent fixed persecutory delusions lasting years, further supporting Criterion A.',
    },
    {
      id: 'q-psych-visual-tactile',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you ever see visions or bugs, smell strange odors, or feel things crawling on your skin?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never visual or skin stuff—only the voices.',
        open: 'No visions, shadows, bugs, or tactile sensations at all—just the auditory voices.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Predominantly auditory hallucinations (vs visual/tactile) favor primary psychotic/schizoaffective illness over acute delirium or intoxication.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever lived through severe trauma, violence, or abuse that still causes nightmares or flashbacks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No major trauma, no flashbacks or nightmares.',
        open: 'I had a pretty quiet upbringing with my mom. No abuse, combat, or assault, and no flashbacks or nightmares.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for trauma/PTSD dissociation mimicking auditory hallucinations.',
    },
    {
      id: 'q-psych-confront-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Obviously nobody put emitters in your radiator—can you just admit that is impossible and only in your imagination?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      unlockConditions: {
        requiredQuestionIds: ['q-psych-delusions'],
        hint: 'Follow-up after radiator belief.',
      },
      responses: {
        guarded: 'Forget I said anything. You sound just like everyone else who thinks I am crazy.',
        open: 'If I could just "admit it is my imagination," I would not be living in misery. Telling me I am imagining it makes me want to shut down and leave.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Directly arguing with a fixed delusion entrenches defensiveness and ruptures therapeutic alliance; validate the distress without endorsing the delusion.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When the depression and voices feel relentless like this, have you had thoughts of ending your life or wishing you weren\'t here?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Sometimes I wish I could just disappear or not wake up, though I do not have a plan.',
        open: 'Honestly, over the past two weeks when both the depression and the voices hit together, I have thought it would be easier if I just did not wake up. I feel exhausted carrying this.',
      },
      revealedClues: [
        {
          id: 'clue-passive-si',
          label: 'Passive suicidal ideation ("easier if I did not wake up") over past 2 weeks',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Eyes glisten slightly while acknowledging passive death wishes over the past two weeks.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Suicidal Ideation & Command Screen',
      clinicalRationale:
        'Schizoaffective disorder carries substantial suicide risk (~5-10% lifetime); direct empathetic inquiry is mandatory.',
    },
    {
      id: 'q-safety-commands-intent',
      category: 'Safety & Risk',
      promptText:
        'Thank you for telling me that, Marcus. Do the voices ever command you to hurt yourself, and do you have any plan or intent to act on those dark thoughts?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for suicidal ideation first.',
      },
      responses: {
        guarded:
          'They insult me and say I do not deserve to be here, never directly telling me how to die—and I have zero plan or intent.',
        open: 'They say "you are worthless, you do not deserve to be here," which hurts, but they have never ordered me to kill myself or given me instructions. I do not want to die—I have no plan and no intent to act.',
      },
      revealedClues: [
        {
          id: 'clue-no-command-intent',
          label: 'Derogatory voices without lethal command hallucinations; denies active intent or plan',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Crucial distinction: derogatory commentary vs acute command hallucinations to self-harm, plus explicit intent/plan assessment.',
    },
    {
      id: 'q-safety-means-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever attempted suicide in the past, and do you have access to any weapons, guns, or stockpiled pills at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Follow up after SI screen.',
      },
      responses: {
        guarded: 'No past attempts, and no guns or stockpiled pills at home.',
        open: 'Never any past attempts or self-harm. No firearms in our apartment, and my mom keeps any medications locked in her cabinet.',
      },
      revealedClues: [
        {
          id: 'clue-no-means',
          label: 'No lifetime suicide attempts; zero firearms/stockpiled pills at home',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Evaluates past attempt history and lethal means availability.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'With the frustration toward your upstairs neighbors, have you ever thought about confronting or hurting them—or anyone else?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, I just put headphones on and stay inside. I never confront them.',
        open: 'No, never. I avoid conflict completely—when the radiator gets loud I just put on noise-canceling headphones or sit in the kitchen with my mom. I would never hurt anybody.',
      },
      revealedClues: [
        {
          id: 'clue-no-hi',
          label: 'Denies violent ideation or intent toward perceived persecutors (uses avoidance coping)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Evaluates potential violence risk secondary to persecutory delusions.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you hanging on during the hardest weeks—who or what matters most to you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My mom. I could never break her heart.',
        open: 'My mom—she has stuck by me through four years of this, cooks dinner for us, and plays chess with me every evening. I could never put her through losing me.',
      },
      revealedClues: [
        {
          id: 'clue-protective-mom',
          label: 'Strong protective bond with live-in supportive mother',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies key protective anchor and supports safe outpatient management with close monitoring.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Do you use cannabis, alcohol, stimulants, or any street drugs—either recently or back when the voices started four years ago?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No drugs or weed. Maybe a beer on Thanksgiving, that is it.',
        open: 'Zero cannabis, stimulants, psychedelics, or opioids—ever. My last urine drug screen at my PCP six months ago was completely clean, and I do not drink alcohol except maybe one glass on a holiday.',
      },
      revealedClues: [
        {
          id: 'clue-no-substances',
          label: 'Denies cannabis, stimulants, hallucinogens, or alcohol misuse; clean UDS 6 mo ago',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-schizoaffective-dep'],
          rulesOutDiagnoses: ['dx-substance-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Substance-Induced Psychotic Disorder or cannabis-exacerbated psychosis.',
    },
    {
      id: 'q-med-medical-workup',
      category: 'Medical & Substance',
      promptText:
        'Any history of head injuries, seizures, thyroid disease, lupus, or recent medical problems before or during these four years?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No seizures, head injuries, or medical illnesses. Routine physical was normal.',
        open: 'No concussions, seizures, autoimmune issues, or infections. My physical and thyroid labs six months ago were normal, though I have not had fasting glucose or cholesterol checked recently.',
      },
      revealedClues: [
        {
          id: 'clue-no-medical-psychosis',
          label: 'No neurologic/autoimmune/thyroid history; needs baseline metabolic panel pre-SGA',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-schizoaffective-dep'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out secondary medical/neurologic psychosis and identifies metabolic baseline labs needed before antipsychotic initiation.',
    },
    {
      id: 'q-med-current-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any prescription medications, cold medicines, or herbal supplements right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'None right now—not even vitamins.',
        open: 'None at all right now. No steroids, decongestants, stimulants, or herbal supplements.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms patient is currently medication-free prior to prescribing.',
    },
    {
      id: 'q-med-smoke-caffeine',
      category: 'Medical & Substance',
      promptText:
        'Do you smoke cigarettes, vape nicotine, or drink much coffee or energy drinks?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No smoking or vaping, and just one cup of coffee in the morning.',
        open: 'No tobacco or vaping—never started—and just one morning cup of drip coffee with my mom.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Useful for CYP1A2 metabolism check (if olanzapine/clozapine considered), though lower immediate yield than timeline and safety.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Since you live with your mom, would you be comfortable with us inviting her in or calling her to confirm how your mood and the voices looked over the past few years?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-psychosis-alone'],
        minRapport: 55,
        hint: 'Explore the longitudinal timeline and build trusting rapport (55+) before requesting family collateral.',
      },
      responses: {
        guarded: 'Yeah, she is in the waiting room actually—you can ask her.',
        open: 'Yes, definitely. She came with me today and keeps a little notebook of my good weeks and bad weeks. She remembers October clearly—how cheerful I seemed playing chess while still complaining about the radiator.',
      },
      revealedClues: [
        {
          id: 'clue-collateral-mom',
          label: 'Mother in waiting room has longitudinal symptom log corroborating Criterion B & C',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-schizoaffective-dep'],
          rulesOutDiagnoses: ['dx-mdd-psychotic', 'dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Visibly relaxes knowing his mother can back up his timeline from the waiting room.',
      rubricWeight: 'high',
      clinicalRationale:
        'Collateral confirmation of longitudinal mood vs psychosis timing is essential in diagnosing Schizoaffective Disorder.',
    },
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family ever been diagnosed with schizophrenia, bipolar disorder, or severe depression?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My dad\'s brother had schizophrenia, and my mom had mild depression once.',
        open: 'My paternal uncle had schizophrenia and lived in supported housing, and my mom took an antidepressant briefly after my dad passed away. No bipolar disorder in the family.',
      },
      revealedClues: [
        {
          id: 'clue-family-psychosis',
          label: 'Paternal uncle with schizophrenia; mother with single depressive episode',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-schizoaffective-dep', 'dx-schizophrenia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Genetic loading for both schizophrenia-spectrum and mood disorders aligns with schizoaffective vulnerability.',
    },
    {
      id: 'q-fam-function-goals',
      category: 'Psychosocial & Family',
      promptText:
        'If we found the right medication and support to quiet the voices and lift this depression, what would you hope to get back to doing?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded: 'Just feeling calm enough to read again and maybe work part-time at a bookstore.',
        open: 'I miss shelving books and helping patrons find things—I loved working at the library. Even getting back to part-time library volunteering and sleeping peacefully without the voices would mean everything to me.',
      },
      revealedClues: [
        {
          id: 'clue-recovery-goals',
          label: 'Clear recovery goals (return to library work/volunteering) & motivation for comprehensive care',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Supports recovery-oriented care planning and confirms therapeutic alliance.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Longitudinal symptom timeline and combined pharmacotherapy alignment',
    patientPushback:
      '"I know I mentioned the voices stayed back in the fall, but right now it is this crushing depression keeping me out of work. Why can I not just take a regular antidepressant pill like Zoloft by itself instead of starting a medication for voices?"',
    options: [
      {
        id: 'close-c22-therapeutic',
        text: '"It makes sense that your heavy mood feels like the biggest hurdle today. Because those voices continued even when your mood lifted, an antidepressant alone will not quiet them, so let us start a targeted foundation medication with baseline labs and mood support."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay... when you put it that way, I do remember the voices never leaving even in October. Knowing we are treating both the depression and the voices together makes me feel less hopeless about getting back to work."',
        feedback:
          'Empathically validates Marcus\'s current depressive distress while translating his longitudinal timeline into plain language. Aligns with Schizoaffective Disorder, Depressive Type (F25.1) management: primary antipsychotic (e.g., paliperidone) plus cardiometabolic baseline labs and adjunctive mood support, avoiding contraindicated SSRI monotherapy.',
      },
      {
        id: 'close-c22-jargon',
        text: '"Longitudinal course analysis demonstrates Criterion B inter-episode positive symptomatology persisting beyond two euthymic weeks alongside Criterion C mood predominance, which pharmacologically contraindicates selective serotonin reuptake inhibitor monotherapy and necessitates dopamine-serotonin receptor antagonism after baseline prolactin and metabolic profiling."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"That sounds like textbook talk, and I still do not understand why my depression is not the main thing you are treating."',
        feedback:
          'Technical DSM criteria and receptor pharmacology language confuse the patient and fail to connect his lived timeline to why combined treatment protects his recovery.',
      },
      {
        id: 'close-c22-acquiescent',
        text: '"Since the depression is what is bothering you most this month, let us respect your preference and start Zoloft by itself today, skip the extra lab draw for now, and revisit the voices next month if they are still loud."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thanks, taking just one regular antidepressant pill sounds way easier." (Leaves persistent hallucinations and persecutory delusions completely untreated.)',
        feedback:
          'Prescribing antidepressant monotherapy in Schizoaffective Disorder, Depressive Type (F25.1) fails to treat Criterion A/B psychosis and leaves the patient vulnerable to worsening voices and functional decline.',
      },
    ],
  },
};
