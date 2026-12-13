import { ClinicalCase } from '../../types/clinical';

export const case13Bipolar1Mania: ClinicalCase = {
  id: 'case-13-bipolar1-mania',
  caseNumber: 13,
  title: '"I haven\'t needed sleep in five days and I\'m launching three companies"',
  difficulty: 'Intermediate',
  estimatedMinutes: 16,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Bipolar I Disorder — Acute Mania with Psychotic Features',
  chiefComplaint:
    '"I haven\'t needed sleep in five days and I\'m launching three companies—honestly my sister dragged me here for no reason."',
  patientProfile: {
    name: 'Devon Brooks',
    age: 28,
    pronouns: 'he/him',
    occupation: 'Software Product Designer (currently on abrupt leave after 3 a.m. call to CEO)',
    setting: 'Emergency Department / Urgent Psychiatric Evaluation (brought by sister)',
    vitals: {
      bp: '138/86 mmHg',
      hr: '98 bpm',
      rr: '18/min',
      temp: '98.6°F (37.0°C)',
      spo2: '99% RA',
      weight: '168 lbs',
      bmi: '23.8',
    },
    initialMSE: {
      appearance: 'Unbuttoned designer blazer over rumpled t-shirt, mismatched socks, bright energetic gaze',
      behavior: 'Psychomotor agitation; paces before sitting, gestures expansively, checks phone repeatedly',
      speech: 'Rapid, loud, pressured, difficult to interrupt',
      mood: '"Unstoppable—wired at 1000%"',
      affect: 'Expansive, labile; abruptly irritable when challenged about spending or hospital visit',
      thoughtProcess: 'Flight of ideas, rapid associative leaps across startups and billionaire investors',
      thoughtContent: 'Grandiose delusions (believes billionaire investors are secretly recruiting him via coded calendar alerts)',
      perceptions: 'Denies frank auditory/visual hallucinations; endorses ideas of reference on LinkedIn/email',
      cognition: 'Alert and oriented x4; markedly distractible, minimal sustained focus',
      insightJudgment: 'Poor; denies illness and insists sister overreacted; severely impaired financial and driving judgment',
    },
  },
  screeningTools: [
    {
      id: 'scr-c13-ymrs',
      toolName: 'Young Mania Rating Scale',
      abbreviation: 'YMRS',
      score: '38 / 60',
      severity: 'Severe acute mania (severe threshold >= 26)',
      status: 'positive',
      keyFindings: [
        'Maximal ratings on elevated/irritable mood, psychomotor agitation, 1 hr/night sleep for 8 days, and loud pressured speech',
        'Flight of ideas and mood-congruent grandiose delusions of secret billionaire recruitment via binary email timestamps (insight = 4/4)',
        'Marked impairment and risk: $18,000 credit-card spending spree, 3 a.m. CEO equity demand, 95 mph driving, and balcony railing risk',
      ],
      clinicalSignificance:
        'Quantifies severe Bipolar I acute mania with psychotic features, separating it from Bipolar II hypomania and supporting acute inpatient stabilization with antimanic therapy.',
    },
    {
      id: 'scr-c13-asrm',
      toolName: 'Altman Self-Rating Mania Scale',
      abbreviation: 'ASRM',
      score: '16 / 20',
      severity: 'Positive acute mania self-report (cutoff >= 6)',
      status: 'positive',
      keyFindings: [
        'Self-rates feeling maximally cheerful, self-confident ("genius bandwidth"), talkative, and energized on 1 hour of sleep',
        'Endorses markedly increased goal-directed activity launching three software startups simultaneously',
        'Captures acute subjective manic elevation despite poor insight into hospitalization need',
      ],
      clinicalSignificance:
        'Documents self-reported manic symptoms well above the >= 6 cutoff, complementing clinician-rated YMRS and collateral timeline from sister Brianna.',
    },
    {
      id: 'scr-c13-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '0 / 6 (Negative SI; high behavioral risk)',
      severity: 'Negative suicidal ideation; high accidental lethality risk',
      status: 'negative',
      keyFindings: [
        'Items 1 to 5 negative: denies passive death wish, active suicidal ideation, intent, or plan ("I feel untouchable")',
        'Item 6 negative: zero lifetime suicide attempts or self-harm, including during prior depressive episode at age 22',
        'High accidental lethality risk driven by manic invincibility: 95 mph highway driving and standing on apartment balcony railing',
      ],
      clinicalSignificance:
        'Rules out overt suicidal intent while underscoring that severe acute mania carries high accidental injury risk requiring inpatient containment and safeguarding of keys and credit cards.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-bipolar1-mania',
    keyRuleOutIds: ['dx-stimulant-intox', 'dx-bipolar2-hypo', 'dx-schizoaffective'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-uds-labs',
      'wu-inpatient-stabilize',
      'wu-antimanic-start',
      'wu-collateral-sister',
      'wu-low-stim-environment',
    ],
    teachingSummary:
      'Devon meets DSM-5-TR criteria for Bipolar I Disorder, Current Episode Manic, Moderate-Severe with mood-congruent psychotic features (F31.12): 8 consecutive days of abnormally elevated/irritable mood and persistently increased energy with 1 hour of sleep per night, pressured speech, flight of ideas, grandiose delusions (coded billionaire recruitment), $18,000 reckless spending, and marked occupational/safety impairment (3 a.m. call to CEO, 95 mph driving, ED presentation). Marked functional impairment and psychosis decisively distinguish Bipolar I Mania from Bipolar II Hypomania; negative substance/stimulant history (and UDS confirmation) rules out Stimulant/Cocaine Intoxication; and absence of psychosis outside mood episodes (prior depression at age 22 had zero psychosis) rules out Schizoaffective Disorder. Management requires inpatient stabilization, STAT UDS/labs, low-stimulation de-escalation, and antimanic therapy (lithium/valproate + SGA).',
  },
  possibleDiagnoses: [
    {
      id: 'dx-bipolar1-mania',
      name: 'Bipolar I Disorder, Current Episode Manic, Moderate-Severe',
      dsmCode: 'F31.12',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-stimulant-intox',
      name: 'Stimulant / Cocaine Intoxication',
      dsmCode: 'F15.129',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-bipolar2-hypo',
      name: 'Bipolar II Disorder, Current Episode Hypomanic',
      dsmCode: 'F31.89',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-schizoaffective',
      name: 'Schizoaffective Disorder, Bipolar Type',
      dsmCode: 'F25.0',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-schizophrenia',
      name: 'Schizophrenia',
      dsmCode: 'F20.9',
      category: 'Schizophrenia Spectrum Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-mania-duration',
      group: 'Bipolar I Mania Criteria (DSM-5-TR)',
      label: '8-day sustained manic episode (>= 7 days) with elevated/irritable mood & energy surge',
      linkedClueIds: ['clue-8day-surge'],
    },
    {
      id: 'crit-mania-sleep',
      group: 'Bipolar I Mania Criteria (DSM-5-TR)',
      label: 'Severe decreased need for sleep (~1 hr/night for 8 days without fatigue)',
      linkedClueIds: ['clue-1hr-sleep'],
    },
    {
      id: 'crit-mania-digfast',
      group: 'Bipolar I Mania Criteria (DSM-5-TR)',
      label: 'Pressured speech, flight of ideas, $18,000 spending spree, & 95 mph reckless driving',
      linkedClueIds: ['clue-flight-speech', 'clue-18k-spending'],
    },
    {
      id: 'crit-mania-impairment',
      group: 'Bipolar I Mania Criteria (DSM-5-TR)',
      label: 'Marked functional impairment (3 a.m. CEO call, work suspension, ED visit) rules out Hypomania',
      linkedClueIds: ['clue-marked-impairment'],
    },
    {
      id: 'crit-mania-psychosis',
      group: 'Psychosis & Differential Rule-Outs',
      label: 'Grandiose delusions strictly mood-congruent during mania (rules out Schizoaffective)',
      linkedClueIds: ['clue-grandiose-delusion', 'clue-no-interepisode-psychosis'],
    },
    {
      id: 'crit-ro-substance',
      group: 'Psychosis & Differential Rule-Outs',
      label: 'Denies cocaine/meth/stimulants & agrees to UDS; positive family Bipolar I history',
      linkedClueIds: ['clue-no-stimulants', 'clue-family-bipolar1'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-uds-labs',
      label: 'Order STAT Urine Drug Screen, serum EtOH, CBC, CMP, TSH with Free T4, and baseline ECG',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Essential to rule out cocaine/amphetamine intoxication or thyrotoxicosis and establish renal/hepatic/cardiac baseline for lithium/valproate/SGA.',
    },
    {
      id: 'wu-inpatient-stabilize',
      label: 'Recommend acute inpatient psychiatric stabilization (voluntary or involuntary hold if refusing safe care)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Marked impairment, 8 days minimal sleep, grandiose delusions, $18,000 spending, and 95 mph driving exceed safe outpatient threshold.',
    },
    {
      id: 'wu-antimanic-start',
      label: 'Initiate acute antimanic pharmacotherapy (Lithium or Valproate plus second-generation antipsychotic such as Risperidone or Olanzapine)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Combination mood stabilizer + SGA provides fastest symptom control for severe mania with psychotic features.',
    },
    {
      id: 'wu-collateral-sister',
      label: 'Obtain collateral history from sister Brianna and coordinate temporary safeguarding of car keys and credit cards',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Collateral verifies 8-day timeline and protects patient from further irreversible financial or motor-vehicle harm.',
    },
    {
      id: 'wu-low-stim-environment',
      label: 'Maintain low-stimulation, calm de-escalation setting and monitor hydration, nutrition, and agitation',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Reduces sensory overload and prevents behavioral escalation while awaiting medical clearance and stabilization.',
    },
    {
      id: 'wu-outpt-ssri',
      label: 'Discharge home on Fluoxetine (Prozac) 20 mg daily with 4-week outpatient follow-up',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: SSRIs worsen acute mania/psychosis and discharging a severely manic patient with poor insight risks catastrophic harm.',
    },
    {
      id: 'wu-stimulant-adhd',
      label: 'Prescribe Methylphenidate ER for distractibility and racing thoughts',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: stimulants aggravate mania, sleep deprivation, and psychotic delusions.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Devon, I know your sister brought you in and you have a lot on your mind—in your own words, what has this past week been like for you?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'My sister totally overreacted! I am finally firing on all cylinders—launching three companies this week and barely needing to lie down.',
        open: 'Look, for the past eight days my brain has been operating at genius bandwidth! I have not needed real sleep in five days, I designed three software startups simultaneously, and my sister panicked just because I told her I am quitting my job tomorrow to go global.',
      },
      revealedClues: [
        {
          id: 'clue-8day-surge',
          label: '8-day sustained mood/energy surge (>= 7 days mania duration threshold)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: ['dx-bipolar2-hypo'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Gestures rapidly with both hands while speaking in fast, unbroken bursts.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & 8-Day Duration',
      clinicalRationale:
        'Allows the patient to state his subjective experience without argument while immediately capturing the 8-day timeline (>=7 days criterion for Mania).',
    },
    {
      id: 'q-hpi-sleep-need',
      category: 'HPI & Symptoms',
      promptText:
        'How many hours a night have you actually slept over the last week, and does your body feel tired during the day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Start with his open-ended perspective first.',
      },
      responses: {
        guarded:
          'Maybe an hour or two here and there—sleep is wasted time right now.',
        open: 'For eight days total I have slept maybe one hour a night—five straight days now with basically zero sleep, just closing my eyes for forty minutes at dawn before popping up supercharged like I plugged into lightning. Not tired for a second!',
      },
      revealedClues: [
        {
          id: 'clue-1hr-sleep',
          label: 'Decreased need for sleep (~1 hr/night for 8 days, feels supercharged)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Severe Decreased Need for Sleep',
      clinicalRationale:
        'Hallmark physiological marker of mania: near-total sleeplessness paired with surging energy rather than fatigue.',
    },
    {
      id: 'q-hpi-speech-thoughts',
      category: 'HPI & Symptoms',
      promptText:
        'It sounds like ideas are coming fast—what does your thinking feel like inside your head right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Faster than anyone around me can keep up with—that is their problem, not mine.',
        open: 'Like forty browser tabs streaming 4K video at once—fintech, aerospace, bio-AI, patent law—and every sentence connects to ten bigger breakthroughs before my mouth can even finish the first word.',
      },
      revealedClues: [
        {
          id: 'clue-flight-speech',
          label: 'Racing thoughts, flight of ideas, and pressured speech',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents flight of ideas and subjective racing thoughts alongside observed pressured speech.',
    },
    {
      id: 'q-hpi-functioning',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me what happened at your software job this week—why did your sister decide to bring you straight to the ED?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'My boss got intimidated when I pitched him at 3 a.m. and put me on leave.',
        open: 'Two nights ago I called our company CEO at 3 a.m. demanding 40% equity or I would take our codebase public myself. HR locked my laptop, put me on immediate suspension, and called Brianna—then she saw my living room covered in sticky notes and dragged me here.',
      },
      revealedClues: [
        {
          id: 'clue-marked-impairment',
          label: 'Marked occupational impairment (3 a.m. CEO call, HR suspension, ED bring-in) rules out Hypomania',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: ['dx-bipolar2-hypo'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Decisively differentiates Bipolar I Mania (marked impairment/psychosis/hospitalization need) from Bipolar II Hypomania.',
    },
    {
      id: 'q-hpi-confrontational-trap',
      category: 'HPI & Symptoms',
      promptText:
        'You are clearly having a severe manic meltdown and completely out of touch with reality—you need to stop talking and sign into the psych ward right now.',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded:
          'Excuse me? You do not know me—keep talking to me like that and I am walking out those doors.',
        open: 'Whoa—back off! Calling me crazy and barking orders at me makes me sure you are trying to sabotage my launch. I am done answering questions if you treat me like a criminal.',
      },
      revealedClues: [],
      mseUpdate: 'Stands up abruptly, jaw tight and voice sharpens defensively before sitting back on edge of chair.',
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Confrontational labeling escalates agitation and elopement risk in acute mania; calm validation without colluding preserves safety.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-spending-risks',
      category: 'Mood & Mania',
      promptText:
        'When your energy is running this high, what kind of big purchases, investments, or fast moves have you made this week?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore his presenting week first.',
      },
      responses: {
        guarded:
          'I invested some seed capital in my startups—you have to spend money to make billions.',
        open: 'I put $18,000 across three credit cards in 48 hours—bought sixty domain names, two custom Italian suits, and wired a deposit on a downtown penthouse office. Oh, and I got pulled over doing 95 mph on the highway yesterday rushing to a "pitch" that got rescheduled.',
      },
      revealedClues: [
        {
          id: 'clue-18k-spending',
          label: '$18,000 reckless spending spree in 48 hrs & 95 mph highway driving',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Documents excessive involvement in activities with high potential for painful consequences (financial ruin and reckless driving).',
    },
    {
      id: 'q-mood-irritability',
      category: 'Mood & Mania',
      promptText:
        'When people around you—like Brianna or your boss—try to slow you down, how does your mood shift?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'It ticks me off when small-minded people try to put brakes on me.',
        open: 'I go from feeling on top of the world to boiling furious in two seconds flat. Yesterday I screamed at Brianna for hiding my car keys—then felt bad for five seconds before my brain jumped right back to work.',
      },
      revealedClues: [],
      mseUpdate: 'Affect shifts rapidly from expansive grin to sharp irritation when recalling Brianna taking his keys.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Captures affective lability and rapid oscillation between euphoria and irritability typical of acute mania.',
    },
    {
      id: 'q-mood-past-depression',
      category: 'Mood & Mania',
      promptText:
        'Before this past week, have you ever had periods of deep depression—or ever experienced beliefs like this when your mood was totally normal or down?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I had a rough month in college at 22 where I barely left my dorm, nothing weird happening then.',
        open: 'At age 22 after college finals I crashed into a three-week depression—slept twelve hours a day, felt flat, no energy. Back then I had zero weird messages, zero paranoia, and zero visions. Outside of mood crashes or surges, my mind is 100% ordinary.',
      },
      revealedClues: [
        {
          id: 'clue-no-interepisode-psychosis',
          label: 'Prior MDE at age 22 with zero psychosis; no psychotic symptoms outside mood episodes (rules out Schizoaffective)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: ['dx-schizoaffective', 'dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Key differential: Schizoaffective Disorder requires >=2 weeks of delusions/hallucinations in the ABSENCE of a major mood episode; Devon\'s psychosis occurs strictly within acute mania.',
    },
    {
      id: 'q-mood-prior-highs',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had a milder version of this revved-up, little-sleep phase before in your twenties?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Once for a few days at 25, nothing like this big.',
        open: 'Around age 25 I had a four-day stretch where I coded all night on three hours of sleep and felt awesome, then settled down—never anything with investors or spending like this week.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents natural progression from earlier untreated hypomanic/depressive episodes to full Bipolar I mania.',
    },
    {
      id: 'q-mood-collude-trap',
      category: 'Mood & Mania',
      promptText:
        'Three companies and billionaire backers in one week sounds incredible—tell me how I can invest in your deal too!',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      unlockConditions: {
        requiredQuestionIds: ['q-psych-grandiose'],
        hint: 'Only relevant after grandiose beliefs emerge.',
      },
      responses: {
        guarded:
          'Wait—are you mocking me or actually trying to cut in on my equity?',
        open: 'Awesome, wire $50,000 to my business account tonight! Wait—why is a psych nurse asking to invest? Are you messing with my head right now?',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Colluding with or reinforcing grandiose delusions worsens reality distortion and damages clinical boundaries.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Even when someone feels invincible or supercharged, intense swings like this can put you in danger—have you had any thoughts of hurting yourself, or felt so bulletproof that you took life-threatening risks?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'Want to hurt myself? No way—I am going to live forever. I just drive fast because time is money.',
        open: 'No, I do not want to die at all—the opposite, I feel untouchable! Though I admit weaving through traffic at 95 mph yesterday with zero sleep and standing on my apartment balcony railing to catch "better cell signal" freaked my sister out.',
      },
      revealedClues: [
        {
          id: 'clue-safety-invincible',
          label: 'Denies SI, but exhibits dangerous grandiosity/invincibility (95 mph driving, balcony risk)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Mania Risk: SI & Invincibility Hazards',
      clinicalRationale:
        'In acute mania, patients often deny suicidal intent while facing high mortality risk from grandiosity-driven accidents (reckless driving, heights) and sudden depressive crashes.',
    },
    {
      id: 'q-safety-intent-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever had thoughts of suicide during low periods like back in college, or ever made a past attempt?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen current safety/SI first.',
      },
      responses: {
        guarded: 'No past attempts ever.',
        open: 'Never any attempts or plans—even back at 22 I just felt numb and slept, never tried to hurt myself.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents lifetime suicide attempt history.',
    },
    {
      id: 'q-safety-agitation-hi',
      category: 'Safety & Risk',
      promptText:
        'When you yelled at Brianna or felt angry at your boss, have you had any thoughts of physically hurting anyone or carrying weapons?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No weapons and I would never hit my sister.',
        open: 'Never—I do not own guns or weapons, and I just get loud and talk fast when frustrated. I love Brianna; I would never lay a finger on anyone.',
      },
      revealedClues: [],
      rubricWeight: 'critical',
      clinicalRationale:
        'Screens for violence/homicidal risk and weapon access in an agitated manic patient.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Who do you trust most when things get intense—even if you are annoyed at Brianna right now, what does she mean to you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Brianna has always had my back, even if she is slowing down my launch today.',
        open: 'Honestly, Brianna is my best friend. Even when I am furious she hid my keys, part of me knows she only came to my apartment at 6 a.m. because she loves me and wants me safe.',
      },
      revealedClues: [
        {
          id: 'clue-protective-sister',
          label: 'Strong trusting bond with sister Brianna (key protective factor & collateral ally)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Relaxes briefly and smiles softly when acknowledging his sister\'s care.',
      rubricWeight: 'high',
      clinicalRationale:
        'Leverages the trusted sibling bond to support de-escalation and safe disposition.',
    },
    {
      id: 'q-safety-driving-keys',
      category: 'Safety & Risk',
      promptText:
        'Did you drive yourself here today, and where are your car keys and credit cards right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'Brianna drove me and has my keys in her purse.',
        open: 'Brianna took my keys this morning and drove me here. My credit cards are still in my wallet, though my bank already flagged two fraud alerts.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Verifies immediate transportation safety and identifies opportunity for family financial safeguarding.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-grandiose',
      category: 'Psychosis & Trauma',
      promptText:
        'You mentioned launching three companies—tell me more about who is backing you and how you connected with them this week.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Begin with his open-ended HPI first.',
      },
      responses: {
        guarded:
          'Major tech billionaires—I cannot name them because of encrypted NDAs.',
        open: 'Two famous tech billionaires are secretly recruiting me right now. Four days ago I noticed the timestamps on my spam emails and LinkedIn views formed a binary code telling me to quit my job and meet them—I have not met them in person yet because they are testing my loyalty first.',
      },
      revealedClues: [
        {
          id: 'clue-grandiose-delusion',
          label: 'Grandiose delusions & ideas of reference (believes billionaires secretly recruit him via binary email timestamps)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: ['dx-bipolar2-hypo'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Leans in conspiratorially with wide, bright eyes while explaining the binary timestamps.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Grandiose Delusions (Psychosis in Mania)',
      clinicalRationale:
        'Uncovers fixed grandiose delusions and ideas of reference. Any psychotic feature during an elevated episode automatically classifies it as Mania (Bipolar I), never Hypomania.',
    },
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you hearing any voices speaking to you aloud when nobody is in the room, or seeing visions others cannot see?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No voices or visions—just coded signals on my phone.',
        open: 'No literal voices talking out loud and no visual hallucinations—it is strictly decoding messages in email timestamps and notifications.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies perceptual vs. delusional phenomena.',
    },
    {
      id: 'q-psych-timeline-psychosis',
      category: 'Psychosis & Trauma',
      promptText:
        'When did you start noticing those coded timestamps—was it before your sleep dropped eight days ago, or only after this energy surge hit?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-psych-grandiose'],
        hint: 'Ask about the grandiose beliefs first.',
      },
      responses: {
        guarded: 'Only four days ago, right in the middle of my launch week.',
        open: 'Strictly four days ago—right after five nights of barely sleeping when my brain unlocked that higher frequency. Before last week I never saw codes in emails.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms psychotic symptoms emerged secondary to and exclusively within the manic episode (against Schizoaffective/Schizophrenia).',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Did any frightening event or trauma happen right before this started eight days ago?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No trauma at all—nothing bad happened.',
        open: 'No trauma or loss—work was totally normal two weeks ago before this surge hit out of nowhere.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out acute trauma trigger.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Whenever someone has this kind of high energy and hasn\'t slept for days, we always check medically: have you used cocaine, methamphetamine, Adderall, or heavy energy drinks this week?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 2,
      responses: {
        guarded:
          'No drugs! I do not touch cocaine or Adderall—give me a drug test right now if you do not believe me.',
        open: 'Zero cocaine, meth, Adderall, or party drugs—never touched stimulants in my life, and I have one morning coffee a day. I will happily give a urine sample right now so you can prove to Brianna this is 100% my own brain.',
      },
      revealedClues: [
        {
          id: 'clue-no-stimulants',
          label: 'Denies cocaine/meth/stimulant misuse and consents to STAT UDS (rules out Stimulant Intoxication)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: ['dx-stimulant-intox'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Rule Out Stimulant / Cocaine Intoxication',
      clinicalRationale:
        'Mandatory differential in acute mania: stimulant/cocaine intoxication mimics mania identically; obtaining history plus STAT UDS is essential.',
    },
    {
      id: 'q-med-steroids-meds',
      category: 'Medical & Substance',
      promptText:
        'Have you recently started any prescribed medications—like steroids/prednisone, antidepressants, or thyroid pills—or had any head injury?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No prescriptions, no steroids, and no head injuries.',
        open: 'Nothing—no prednisone, no antidepressants, no thyroid meds, and no head trauma. My annual physical six months ago was totally healthy.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out medication-induced mania (corticosteroids, SSRIs) and medical mimics (hyperthyroidism, TBI).',
    },
    {
      id: 'q-med-hydration-nutrition',
      category: 'Medical & Substance',
      promptText:
        'When did you last sit down to eat a full meal or drink plain water?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Too busy to eat much—mostly snacking while working.',
        open: 'Honestly, I forgot to eat dinner the last three nights—just grabbed protein bars between coding sprints and lost maybe four pounds since Monday.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies dehydration and nutritional deficit contributing to tachycardia (HR 98) and requiring supportive care.',
    },
    {
      id: 'q-med-physical-sx',
      category: 'Medical & Substance',
      promptText:
        'Are you having any chest pain, shortness of breath, fever, or tremor right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No chest pain or fever, just feel wired.',
        open: 'No chest pain, dizziness, fever, or shaking—just pure adrenaline.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens acute medical instability prior to psychiatric stabilization.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What font size and programming language did you use for your three startup pitch decks?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'TypeScript and Figma—why are we talking about fonts in an ER?',
        open: 'React, TypeScript, and Helvetica Neue, though even I know you are stalling when we should be wrapping up.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential technical detail wastes urgent ED time and invites further manic rambling.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family—parents, aunts, uncles, or grandparents—have a history of bipolar disorder, severe mania, or psychiatric hospitalizations?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My uncle had a breakdown once years ago and stayed in a hospital.',
        open: 'My dad\'s younger brother—my Uncle Ray—has Bipolar I and was hospitalized twice in his twenties after not sleeping for a week. He takes lithium now and runs an architecture firm.',
      },
      revealedClues: [
        {
          id: 'clue-family-bipolar1',
          label: 'Family history of Bipolar I Disorder (paternal uncle hospitalized for mania, stabilized on lithium)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bipolar1-mania'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Strong genetic loading for Bipolar I; uncle\'s positive lithium response also offers a helpful therapeutic bridge.',
    },
    {
      id: 'q-fam-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Since Brianna brought you here out of concern, would it be alright if I speak briefly with her in the waiting area to hear what she has noticed this week?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        minRapport: 50,
        hint: 'Build moderate rapport (50+) before requesting collateral with Brianna.',
      },
      responses: {
        guarded:
          'Fine, talk to her—she will just tell you I have been pacing and spending money.',
        open: 'Sure, go ahead—she has been tracking when I slept and freaked out over my credit card alerts. Just tell her not to cancel my domains while I am talking to you.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Secures collateral consent from family member in an acute manic presentation with poor insight.',
    },
    {
      id: 'q-fam-stabilization-bridge',
      category: 'Psychosocial & Family',
      promptText:
        'You clearly care about your career and Brianna, and right now your brain has run on one hour of sleep for over a week. How would you feel about staying here safely to get real sleep, labs, and let things settle so you don\'t lose everything you built?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open', 'q-safety-protective'],
        minRapport: 54,
        hint: 'Build alliance (54+) and connect to his protective anchor (Brianna) before discussing admission.',
      },
      responses: {
        guarded:
          'I really do not want to stay in a hospital, though I guess getting one night of real sleep would stop Brianna from worrying.',
        open: 'Hearing you put it like protecting my career rather than calling me crazy... okay, I hate the idea of being locked up, honestly, but if Brianna stays nearby and we start with labs and sleep tonight, I will listen to your plan.',
      },
      revealedClues: [],
      rubricWeight: 'critical',
      clinicalRationale:
        'Uses non-confrontational alliance building ("protecting your brain/sleep/career") to reduce elopement risk and facilitate voluntary stabilization if possible.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Acute stabilization alliance and protecting safety during sleep deprivation',
    patientPushback:
      '"I do not belong on a locked unit! I have billionaire investors waiting on my launch tonight, and if you keep me here you are sabotaging my entire career."',
    options: [
      {
        id: 'close-c13-therapeutic',
        text: '"I know your career matters to you, Devon, and I want to protect everything you have built. Running on one hour of sleep for eight days puts your health and safety at real risk, so let us focus on real rest and medical labs tonight."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"I really hate the idea of staying overnight, honestly, and I still know my ideas are huge, but Brianna looks exhausted too. If she stays to talk through labs and sleep first, I will stay."',
        feedback:
          'Avoids debating grandiose delusions while anchoring on shared goals (protecting his health and career, restoring sleep, medical safety) to support acute inpatient stabilization for severe Bipolar I mania.',
      },
      {
        id: 'close-c13-dismissive',
        text: '"You are having grandiose beliefs about billionaire investors, driving ninety-five miles an hour, and showing zero insight into how impaired you are. Whether you agree or not, we are putting you on an involuntary hold right now, so stop arguing."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Devon jumps up, paces toward the door, and yells, "You cannot lock me up just for being smarter than you—Brianna, get the car!"',
        feedback:
          'Confronting delusions directly and using authoritarian threats escalates agitation and elopement risk during acute mania.',
      },
      {
        id: 'close-c13-acquiescent',
        text: '"Since you are worried about missing your investor pitch and Brianna is here to keep an eye on you, you can go home tonight with an antidepressant for stress and follow up in clinic next month."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Finally someone who gets it! Let us get out of here, Brianna." (Leaves severe mania, 95 mph driving risk, and spending unaddressed while prescribing a contraindicated antidepressant.)',
        feedback:
          'Discharging a severely manic patient with poor insight and high accidental lethality risk—and prescribing antidepressant monotherapy—is dangerous and clinically contraindicated in Bipolar I mania.',
      },
    ],
  },
};
