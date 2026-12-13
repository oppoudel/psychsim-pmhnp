import { ClinicalCase } from '../../types/clinical';

export const case46BddBodyDysmorphic: ClinicalCase = {
  id: 'case-46-bdd-body-dysmorphic',
  caseNumber: 46,
  title: '"I spend four hours in the mirror every morning because my nose looks deformed"',
  difficulty: 'Intermediate',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Obsessive-Compulsive & Related Disorders',
  chiefComplaint:
    '"My plastic surgeon refused to do a third revision on my nose and sent me here, even though anyone can see how crooked and deformed the bridge still looks."',
  patientProfile: {
    name: 'Mateo Alvarez',
    age: 24,
    pronouns: 'he/him',
    occupation: 'Junior Architectural Drafter (currently on unpaid leave)',
    setting: 'Outpatient Behavioral Health Clinic — Plastic Surgery Referral',
    vitals: {
      bp: '118/76 mmHg',
      hr: '82 bpm',
      rr: '16/min',
      temp: '98.5°F (36.9°C)',
      spo2: '99% RA',
      weight: '154 lbs',
      bmi: '22.1',
    },
    initialMSE: {
      appearance: 'Well-groomed, wearing a low-brimmed baseball cap pulled forward; faint concealer over nasal bridge; normal facial symmetry without visible deformity',
      behavior: 'Tense, avoids overhead waiting-room lighting, tilts head downward during conversation, checks phone camera reflection briefly',
      speech: 'Normal rate, soft volume when discussing shame, firmer when defending his surgical request',
      mood: '"Exhausted and disgusted with myself"',
      affect: 'Anxious, constricted, irritable when appearance perception is questioned',
      thoughtProcess: 'Linear, coherent, perseverative on nasal symmetry',
      thoughtContent: 'Overvalued belief that his nasal bridge is noticeably deformed and draws stares; passive thoughts of not wanting to live like this; denies frank paranoia',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact attention and memory',
      insightJudgment: 'Poor insight regarding appearance distortion; believes third surgery is the only solution',
    },
  },
  screeningTools: [
    {
      id: 'scr-c46-bdd-ybocs',
      toolName: 'Yale-Brown Obsessive Compulsive Scale Modified for Body Dysmorphic Disorder',
      abbreviation: 'BDD-YBOCS',
      score: '32 / 48',
      severity: 'Severe Body Dysmorphic Disorder symptoms',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Spends 3 to 4 hours daily checking mirrors, photographing angles, and applying concealer',
        'High distress and social/occupational avoidance (unpaid work leave, zero dating)',
        'Poor insight item: strongly convinced perceived nasal defect is objectively visible',
      ],
      clinicalSignificance:
        'Confirms severe Body Dysmorphic Disorder with poor insight and tracks baseline symptom burden for SSRI plus CBT-BDD response.',
    },
    {
      id: 'scr-c46-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '13 / 27',
      severity: 'Moderate depressive symptoms secondary to appearance distress',
      status: 'elevated',
      availability: 'intake',
      keyFindings: [
        'Endorses depressed mood, poor sleep from mirror rumination, and worthlessness',
        'Item 9 (thoughts of being better off dead) = 1 (several days)',
        'Symptoms fluctuate directly with mirror-checking episodes and surgical rejection',
      ],
      clinicalSignificance:
        'Quantifies secondary depressive burden and flags Item 9 passive suicidal ideation requiring structured C-SSRS follow-up.',
    },
    {
      id: 'scr-c46-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '1 / 6 (Low-Moderate)',
      severity: 'Passive suicidal ideation without active intent or plan',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Item 1 positive: intermittent thoughts of not wanting to wake up when feeling trapped by his appearance',
        'Items 2-5 negative: no active suicidal intent, method, or specific plan',
        'Item 6 negative: no prior suicide attempts or preparatory behavior',
      ],
      clinicalSignificance:
        'Establishes moderate suicide risk common in BDD, warranting Stanley-Brown safety planning and 1-week follow-up.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-bdd',
    keyRuleOutIds: ['dx-ocd', 'dx-social-anxiety', 'dx-delusional', 'dx-mdd'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-high-dose-ssri',
      'wu-cbt-bdd',
      'wu-defer-surgery',
      'wu-safety-plan',
      'wu-labs-baseline',
    ],
    teachingSummary:
      'Mateo meets DSM-5-TR criteria for Body Dysmorphic Disorder, With Poor Insight (F45.22). He has an intense preoccupation with an unnoticeable minor contour on his nasal bridge, driving 4 hours/day of mirror checking, concealer camouflaging, social/work avoidance, and two prior rhinoplasties that failed to bring lasting relief. Cosmetic surgery is contraindicated because it reinforces the cycle and almost never resolves BDD distress. First-line evidence-based care is a high-dose SSRI (typically 12-week trial titrated toward upper range) combined with CBT tailored for BDD (exposure and response prevention) plus suicide safety planning.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-bdd',
      name: 'Body Dysmorphic Disorder, With Poor Insight',
      dsmCode: 'F45.22',
      category: 'Obsessive-Compulsive and Related Disorders',
    },
    {
      id: 'dx-ocd',
      name: 'Obsessive-Compulsive Disorder',
      dsmCode: 'F42.2',
      category: 'Obsessive-Compulsive and Related Disorders',
    },
    {
      id: 'dx-social-anxiety',
      name: 'Social Anxiety Disorder',
      dsmCode: 'F40.10',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-delusional',
      name: 'Delusional Disorder, Somatic Type',
      dsmCode: 'F22',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-preoccupation',
      group: 'BDD Core Criteria',
      label: 'Preoccupation with perceived nasal defect unnoticeable to others',
      linkedClueIds: ['clue-nasal-preocc', 'clue-prior-rhinoplasties'],
    },
    {
      id: 'crit-repetitive',
      group: 'BDD Core Criteria',
      label: 'Repetitive mirror checking (4 hrs/day), camouflaging, and reassurance seeking',
      linkedClueIds: ['clue-mirror-rituals', 'clue-camouflage'],
    },
    {
      id: 'crit-impairment',
      group: 'BDD Core Criteria',
      label: 'Clinically significant distress and avoidance (unpaid leave, zero dating)',
      linkedClueIds: ['clue-work-avoidance'],
    },
    {
      id: 'crit-insight',
      group: 'Insight & Differential',
      label: 'Poor insight specifier (mostly convinced defect is objectively visible)',
      linkedClueIds: ['clue-poor-insight'],
    },
    {
      id: 'crit-ruleout-ocd-sad',
      group: 'Insight & Differential',
      label: 'Distinguished from general OCD obsessions and primary Social Anxiety',
      linkedClueIds: ['clue-no-general-ocd', 'clue-appearance-social'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Risk',
      label: 'Assessed passive suicidal ideation, absence of plan/intent/means, and protective anchors',
      linkedClueIds: ['clue-passive-si', 'clue-no-plan-means', 'clue-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-high-dose-ssri',
      label: 'Initiate first-line SSRI (e.g., Fluoxetine or Escitalopram) with plan to titrate to upper BDD dosing range over 8-12 weeks',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'High-dose SSRIs are first-line pharmacotherapy for BDD regardless of insight level, reducing appearance preoccupation, rituals, and secondary distress.',
    },
    {
      id: 'wu-cbt-bdd',
      label: 'Refer for specialized CBT for BDD (exposure and response prevention targeting mirror rituals and avoidance)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'CBT tailored for BDD targets perceptual attentional bias, mirror checking, camouflaging, and social avoidance.',
    },
    {
      id: 'wu-defer-surgery',
      label: 'Advise against third rhinoplasty and coordinate with referring plastic surgeon to defer cosmetic procedures',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Cosmetic surgery rarely improves BDD and frequently worsens preoccupation or triggers new somatic complaints.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete Stanley-Brown Safety Plan for shame-triggered passive SI and schedule 1-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'BDD carries elevated suicide risk; structured safety planning and close outpatient follow-up mitigate acute risk.',
    },
    {
      id: 'wu-labs-baseline',
      label: 'Order baseline CBC, CMP, and TSH prior to starting SSRI therapy',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Establishes baseline metabolic/thyroid status before initiating pharmacotherapy.',
    },
    {
      id: 'wu-clear-rhinoplasty',
      label: 'Provide psychiatric clearance for a third revision rhinoplasty to resolve his distress quickly',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated in BDD: further cosmetic surgery reinforces body preoccupation, carries high dissatisfaction rates, and fails to treat the underlying disorder.',
    },
    {
      id: 'wu-antipsychotic-mono',
      label: 'Start Haloperidol monotherapy for fixed somatic delusion',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Even BDD with poor or absent insight responds primarily to SSRIs rather than antipsychotic monotherapy.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thank you for coming in today, Mateo. I know your surgeon referred you here—can you share in your own words what has been happening and what feels hardest right now?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Honestly, I do not think I need a therapist. My surgeon messed up the bridge of my nose twice, and now he is brushing me off instead of fixing it.',
        open: 'Honestly, it has taken over my entire life. Every morning I look in the mirror and my nose bridge looks thick and tilted to the left. My surgeon refused a third revision and told me to come here, and I feel humiliated even sitting in this chair.',
      },
      revealedClues: [
        {
          id: 'clue-nasal-preocc',
          label: 'Intense preoccupation with perceived crooked/thick nasal bridge despite normal exam',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Adjusts cap brim downward and avoids direct overhead clinic light while speaking.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended Story & Surgical Referral Context',
      clinicalRationale:
        'Opening non-judgmentally without arguing about appearance builds essential alliance with a high-shame patient.',
    },
    {
      id: 'q-hpi-rituals',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through your mornings—how much time do you end up spending in front of the mirror or checking how your nose looks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore his chief concern first.',
      },
      responses: {
        guarded:
          'A long time. I just try to get the lighting right before I leave the apartment.',
        open: 'Almost four hours every morning. I use a magnifying mirror by the window, take twenty photos from different angles on my phone, and try concealer to shadow the bridge. If the angle looks off, I stay home.',
      },
      revealedClues: [
        {
          id: 'clue-mirror-rituals',
          label: '3-4 hours/day of mirror checking, angle photography, and concealer rituals',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: ['dx-social-anxiety'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Glances briefly at his dark phone screen on the desk, then puts it face-down.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Repetitive Mirror Checking & Camouflaging Time',
      clinicalRationale:
        'Quantifying time-consuming repetitive behaviors (3-4 hours/day) establishes DSM-5-TR BDD Criterion B.',
    },
    {
      id: 'q-hpi-camouflage',
      category: 'HPI & Symptoms',
      promptText:
        'I noticed your baseball cap today—are there things you wear or do during the day to hide your nose or keep people from noticing it?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Build initial rapport with his story first.',
      },
      responses: {
        guarded:
          'I just wear hats a lot and sit near the back of rooms.',
        open: 'I wear hats everywhere, angle my head down on Zoom calls, ask my brother if my nose looks swollen ten times a day, and refuse to sit under bright fluorescent lights.',
      },
      revealedClues: [
        {
          id: 'clue-camouflage',
          label: 'Camouflaging with cap, lighting avoidance, and repeated reassurance seeking',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies classic BDD camouflaging and reassurance-seeking behaviors that maintain preoccupation.',
    },
    {
      id: 'q-hpi-surgeries',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned two prior nose surgeries—how did you feel right after each procedure, and how long did any relief last?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Follow up after his initial account of the surgical referral.',
      },
      responses: {
        guarded:
          'The first one at 20 was okay for a minute, then the swelling changed things. Same with the second one at 22.',
        open: 'For maybe a week after the cast came off I felt hopeful, then I spotted a tiny bump on the left bridge again and panicked even worse than before. Both surgeons said the result looked great, which just made me feel crazy.',
      },
      revealedClues: [
        {
          id: 'clue-prior-rhinoplasties',
          label: 'Two prior rhinoplasties at 20 & 22 with transient <1 wk relief followed by worsened fixation',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Surgical History & Post-Op Dissatisfaction Cycle',
      clinicalRationale:
        'Demonstrates why a 3rd rhinoplasty is contraindicated: surgery fails to resolve the perceptual/cognitive loop.',
    },
    {
      id: 'q-hpi-impairment',
      category: 'HPI & Symptoms',
      promptText:
        'How has all of this affected your drafting job, friendships, and dating life over the past year?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I had to take leave from work, and I do not really go out anymore.',
        open: 'I took unpaid leave from my architecture firm last month because I could not make it out the door before noon. I turned down two dates this year and stopped meeting friends at restaurants because of the lighting.',
      },
      revealedClues: [
        {
          id: 'clue-work-avoidance',
          label: 'Severe functional impairment: unpaid work leave and complete dating/social avoidance',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents Criterion C functional impairment across occupational and interpersonal domains.',
    },
    {
      id: 'q-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Your nose looks completely normal to me right now, so doesn\'t that prove this is all in your head?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Forget it. You sound just like everyone else who does not actually look closely.',
        open: 'Saying it looks normal does not make what I see in the mirror go away—it just makes me feel like you are not listening.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Directly debating or invalidating a BDD patient\'s perception ruptures alliance and entrenches poor insight.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-depressed',
      category: 'Mood & Mania',
      promptText:
        'Besides the frustration about your appearance, how have your overall mood, sleep, and energy been over the last few weeks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Pretty low, especially since the surgeon turned me down last week.',
        open: 'Pretty heavy and drained. When I am not spiraling about my nose—like late at night sketching buildings—I can still feel engaged, so the sadness really spikes whenever I catch my reflection.',
      },
      revealedClues: [
        {
          id: 'clue-secondary-mood',
          label: 'Depressive distress reactive to mirror triggers; preserved engagement in drafting when distracted',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes secondary demoralization in BDD from an autonomous primary Major Depressive Episode.',
    },
    {
      id: 'q-mood-insight',
      category: 'Mood & Mania',
      promptText:
        'When your surgeon and family tell you your nose looks fine, is there any part of you that wonders if your eyes or brain might be magnifying it, or does it feel 100% physically real?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 54,
        hint: 'Build moderate rapport before gently exploring insight.',
      },
      responses: {
        guarded:
          'I know people say that, but I see it every single day. It is real.',
        open: 'Mostly I am convinced everyone can see the crooked ridge. Maybe 10 percent of the time in dim light I wonder if I am obsessing too hard, but by morning I am right back to believing it looks deformed.',
      },
      revealedClues: [
        {
          id: 'clue-poor-insight',
          label: 'Poor insight specifier: mostly convinced perceived defect is physically obvious',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: ['dx-delusional'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Frowns intensely when considering whether perception could be magnified, then shakes head.',
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes the DSM-5-TR "With Poor Insight" specifier and clarifies BDD vs. Delusional Disorder.',
    },
    {
      id: 'q-mood-ocd-diff',
      category: 'Mood & Mania',
      promptText:
        'Do you ever get stuck on other repetitive worries or rituals—like checking locks, washing hands, or fearing something bad will happen if things aren\'t symmetrical?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, I do not care about locks or germs. It is literally just my face.',
        open: 'No, none of that. My apartment is normal, I do not count things or worry about contamination—every single hour of stress goes straight to my nose.',
      },
      revealedClues: [
        {
          id: 'clue-no-general-ocd',
          label: 'No non-appearance obsessions/compulsions (rules out primary OCD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: ['dx-ocd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates BDD from primary OCD by confirming preoccupations are exclusively appearance-focused.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods of several days where you needed almost no sleep, felt euphoric, or had racing ideas unrelated to your appearance?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never. When I lose sleep it is only because I stay up late researching plastic surgeons or staring at photos.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out bipolar spectrum before considering high-dose SSRI pharmacotherapy.',
    },
    {
      id: 'q-mood-social-diff',
      category: 'Mood & Mania',
      promptText:
        'When you avoid dates or work meetings, are you worried about saying the wrong thing or seeming awkward, or is it specifically about people seeing your nose?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'I am fine talking to people—it is only about them looking at my face.',
        open: 'I used to love presenting architectural models in college. I am not shy about speaking at all—I only hide because I cannot bear people looking at my profile.',
      },
      revealedClues: [
        {
          id: 'clue-appearance-social',
          label: 'Social avoidance strictly driven by perceived nasal defect, not social incompetence',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: ['dx-social-anxiety'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out primary Social Anxiety Disorder where avoidance is driven by fear of social awkwardness rather than physical defect.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Carry that much shame every morning is exhausting. When you feel trapped after the surgeon said no, have you had thoughts that life isn\'t worth living or thoughts of ending your life?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Sometimes I feel like if I cannot get my face fixed, I do not want to keep doing this.',
        open: 'Honestly, yes. Last week after the consult, I lay in bed thinking it would be easier if I just did not wake up. I feel trapped in my own skin.',
      },
      revealedClues: [
        {
          id: 'clue-passive-si',
          label: 'Passive suicidal ideation triggered by surgical rejection & appearance shame',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Eyes redden slightly and voice drops to a quiet monotone when admitting passive SI.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'BDD Shame & Suicidal Ideation Screen',
      clinicalRationale:
        'BDD carries one of the highest rates of suicidal ideation in outpatient psychiatry; direct, compassionate screening is mandatory.',
    },
    {
      id: 'q-safety-plan-intent',
      category: 'Safety & Risk',
      promptText:
        'Thank you for trusting me with that. Have those thoughts ever crossed into a specific plan, steps, or any intention to act on them?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for suicidal ideation first.',
      },
      responses: {
        guarded: 'No, no plan. I would not actually do that.',
        open: 'No plan and no intent to hurt myself. I get scared when those thoughts show up—I just want the constant misery to stop.',
      },
      revealedClues: [
        {
          id: 'clue-no-plan-means',
          label: 'Denies active intent, plan, or preparatory behavior',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Stratifies acute suicide risk by clarifying absence of intent or plan.',
    },
    {
      id: 'q-safety-means-selfsurgery',
      category: 'Safety & Risk',
      promptText:
        'Have you ever tried to hurt yourself before, ever attempted to alter your nose yourself, or kept firearms or stockpiled pills at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Follow up after screening for suicidal ideation.',
      },
      responses: {
        guarded: 'No past attempts, no guns, and I would never cut my own face.',
        open: 'Never any suicide attempts or self-harm, and definitely no DIY procedures—I am too scared of making it worse. No firearms or stockpiled meds in my apartment.',
      },
      revealedClues: [
        {
          id: 'clue-no-self-surgery',
          label: 'No prior attempts, no DIY self-surgery attempts, and no lethal means at home',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses both traditional lethal means and BDD-specific "do-it-yourself" surgical self-harm risk.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Even on the darkest mornings, what keeps you grounded and moving forward?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Explore protective factors after assessing suicidal ideation.',
      },
      responses: {
        guarded: 'My little brother and my mom. I could never do that to them.',
        open: 'My younger brother lives nearby and we grab takeout together once a week—he really looks up to me. Plus I genuinely love architectural design when I can get out of my own head.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: close relationship with younger brother & mother, career passion',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies protective factors for safety planning and confirms safe outpatient care.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you ever felt angry enough at your plastic surgeon to think about harming him or anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'What? No, I am frustrated, not violent.',
        open: 'No, never. I am disappointed and desperate for help, not trying to hurt anyone.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for violence/homicidal risk toward surgical providers (an important rare safety check in BDD).',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-reference',
      category: 'Psychosis & Trauma',
      promptText:
        'When you feel people looking at you on the train or at work, what goes through your mind—do you hear them talking about you or feel like people are plotting against you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 52,
        hint: 'Explore social distress after building initial rapport.',
      },
      responses: {
        guarded: 'No, nobody is plotting. They just glance at my nose.',
        open: 'It is not a conspiracy or voices—I just catch someone glancing in my direction on the subway and immediately assume they are thinking about how crooked my nose is.',
      },
      revealedClues: [
        {
          id: 'clue-ideas-ref-bdd',
          label: 'Appearance-specific ideas of reference without hallucinations or paranoid plots',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: ['dx-delusional'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies BDD-related ideas of reference ("they notice my flaw") versus primary psychosis or persecutory delusions.',
    },
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever heard voices when nobody was around, or seen things others couldn\'t see?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No, never heard voices or hallucinated anything.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes perceptual disturbance screen.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Were you ever teased, bullied about your looks, or through a traumatic experience growing up?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'Kids made fun of my nose a little in middle school, nothing crazy.',
        open: 'In eighth grade a group of guys kept calling me "beak" and taking side-profile photos of me in the hallway. Even after I grew into my face, I never really shook that feeling.',
      },
      revealedClues: [
        {
          id: 'clue-teasing-hx',
          label: 'Adolescent appearance bullying around age 13 preceded BDD onset',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Shoulders tense briefly while recalling middle-school teasing.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Appearance-related bullying is a common developmental precipitant in BDD.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you having paranoid delusions that your plastic surgeon purposefully deformed you?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'No—and calling me delusional is offensive.',
        open: 'No, I think he did his best and it did not heal how I wanted. Calling it a delusion makes me want to walk out.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Using confrontational psychiatric labels like "paranoid delusions" alienates patients and worsens defensiveness.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Do you use alcohol, cannabis, stimulants, or anabolic steroids to cope with stress or change your appearance?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No steroids or drugs. Just a beer once in a while.',
        open: 'Maybe one beer on a Friday at home, two cups of coffee in the morning, and zero cannabis, cocaine, or steroids.',
      },
      revealedClues: [
        {
          id: 'clue-no-substances',
          label: 'Denies substance misuse, stimulants, or anabolic steroids (rules out muscle dysmorphia/steroid overlap)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for substance coping and anabolic steroid use often co-occurring in male BDD patients.',
    },
    {
      id: 'q-med-prior-tx',
      category: 'Medical & Substance',
      promptText:
        'Have you ever tried psychiatric medication—like an SSRI—or therapy before, or have any medical conditions?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Never took psych meds or did therapy. Physically I am healthy.',
        open: 'Never tried an SSRI or therapy—I always thought fixing my nose physically was the answer. No asthma, thyroid issues, or regular medications.',
      },
      revealedClues: [
        {
          id: 'clue-tx-naive',
          label: 'Medication- and CBT-naive; medically healthy',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms patient has never had an adequate trial of first-line SSRI or CBT-BDD.',
    },
    {
      id: 'q-med-eating',
      category: 'Medical & Substance',
      promptText:
        'Do you ever restrict food, binge, or obsess over your weight or body fat alongside your nose?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, my weight is normal. It is just my nose.',
        open: 'No, I eat normal meals and never worry about my weight or calories. Everything is focused on the bridge of my nose.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes BDD from Eating Disorders (weight/shape preoccupation).',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What specific brand of facial concealer and SPF sunscreen do you use each morning?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just a drugstore stick. Why does the brand matter?',
        open: 'Just a basic pharmacy concealer. I do not see how the brand changes anything.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield product detail wastes time without informing diagnosis or treatment.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family struggle with OCD, severe anxiety, depression, or intense appearance worries?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My mom is a big worrier, nothing extreme.',
        open: 'My older sister actually takes sertraline for OCD—she used to check the stove five times—and my mom has generalized anxiety.',
      },
      revealedClues: [
        {
          id: 'clue-family-ocd',
          label: 'First-degree family history of OCD (sister responsive to sertraline) & GAD',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bdd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Family history of OCD spectrum disorders supports BDD diagnosis and predicts SSRI responsiveness.',
    },
    {
      id: 'q-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'How does your brother or family respond when you ask them about your nose, and who supports you day-to-day?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded: 'My brother gets tired of me asking, though he still checks on me.',
        open: 'My brother is really patient—he tells me it looks fine and tries to drag me out to play basketball, even when I snap at him out of frustration.',
      },
      revealedClues: [
        {
          id: 'clue-brother-support',
          label: 'Supportive brother nearby (potential collateral/family CBT ally)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies family accommodation/reassurance dynamics and social support for treatment.',
    },
    {
      id: 'q-fam-goals',
      category: 'Psychosocial & Family',
      promptText:
        'If we could lower the volume on how painful mornings feel, what part of your life would you want back first?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'Going back to my architecture job without hiding under a hat.',
        open: 'I miss designing buildings and grabbing dinner with friends without scanning every mirror we walk past. I just want my twenties back.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Connects treatment to personal values and functional recovery goals rather than debating appearance.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Addressing surgical rejection and treatment alliance',
    patientPushback:
      '"I appreciate you listening, but therapy cannot reshape bone or cartilage. Why will you not just write a note clearing me for one final rhinoplasty?"',
    options: [
      {
        id: 'close-c46-therapeutic',
        text: '"I hear how exhausting and real this distress feels every morning, and I am not dismissing your pain. Looking at your own experience, two prior surgeries brought less than a week of relief before the mirror cycle returned, so instead of risking a third surgery, let us partner on a 12-week high-dose SSRI trial and specialized exposure therapy to give you your life and job back."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Yeah... I guess after the second surgery the relief really did vanish in five days. I am skeptical, honestly, but I am tired of losing my twenties to a mirror. Let us try this plan."',
        feedback:
          'Empathic, non-argumentative framing uses his own lived post-op history to pivot from contraindicated surgery to evidence-based BDD care.',
      },
      {
        id: 'close-c46-jargon',
        text: '"Cosmetic revision is strictly contraindicated because frontostriatal-orbitofrontal perceptual circuit dysregulation cannot be corrected by somatic rhinoplasty remodeling, and serotonergic pharmacotherapy plus exposure protocols are guideline-mandated."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"So you are basically calling me crazy in medical terms. Forget it, I will just find another surgeon online."',
        feedback:
          'Heavy neurobiological jargon feels invalidating and fails to address his lived fear and treatment motivation.',
      },
      {
        id: 'close-c46-acquiescent',
        text: '"If you promise this third revision will truly be your final one and make you happy, I can send a conditional surgical clearance letter next week."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, thank you—I knew someone would finally help me get it fixed." (Reinforces harmful surgical cycle.)',
        feedback:
          'Facilitating a third rhinoplasty in active BDD is clinically contraindicated and worsens long-term morbidity.',
      },
    ],
  },
};
