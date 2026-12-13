import { ClinicalCase } from '../../types/clinical';

export const case55B12DeficiencyMimic: ClinicalCase = {
  id: 'case-55-b12-deficiency-mimic',
  caseNumber: 55,
  title:
    '"I\'m exhausted, forgetful, and depressed—and my feet tingle when I walk"',
  difficulty: 'Complex',
  estimatedMinutes: 16,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Nutritional & Metabolic Psychiatric Mimics',
  chiefComplaint:
    '"For five months I\'ve felt utterly drained, foggy, and down—my tongue burns, my feet tingle in stockings, and my primary doctor sent me here for an antidepressant."',
  patientProfile: {
    name: 'Miriam Patel',
    age: 64,
    pronouns: 'she/her',
    occupation: 'Retired Reference Librarian (volunteers at Literacy Center)',
    setting: 'Outpatient Consultation-Liaison Psychiatry Clinic — New Referral',
    vitals: {
      bp: '124/76 mmHg',
      hr: '86 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '134 lbs (down 5 lbs)',
      bmi: '22.3',
    },
    initialMSE: {
      appearance: 'Neat knit shawl, pale conjunctivae, smooth beefy-red tongue edge visible when speaking',
      behavior: 'Calm, cooperative, mild psychomotor slowing; slight unsteadiness when rising from chair',
      speech: 'Soft volume, mild word-finding pauses ("tip-of-the-tongue" circumlocution)',
      mood: '"Drained and flat"',
      affect: 'Restricted, fatigued, mildly dysphoric, congruent',
      thoughtProcess: 'Linear and goal-directed with mild latency and occasional word-retrieval pauses',
      thoughtContent: 'Worried about losing her sharpness and independence; denies delusions or active SI',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; mild short-term recall and verbal fluency lapses',
      insightJudgment: 'Good; recognizes something systemic feels off beyond simple sadness',
    },
  },
  screeningTools: [
    {
      id: 'scr-c55-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '14 / 27',
      severity: 'Moderate depressive symptom severity',
      status: 'positive',
      availability: 'intake',
      keyFindings: [
        'Endorses daily fatigue, low motivation/apathy, slowed thinking, poor concentration, and depressed mood over 5 months',
        'Minimal excessive guilt or worthlessness; still enjoys grandchildren when energy permits',
        'Item 9 (thoughts of being better off dead) = 0',
      ],
      clinicalSignificance:
        'Captures moderate depressive syndrome, but somatic fatigue, cognitive slowing, and apathy require ruling out reversible Vitamin B12 deficiency before SSRI monotherapy.',
    },
    {
      id: 'scr-c55-moca',
      toolName: 'Montreal Cognitive Assessment',
      abbreviation: 'MoCA',
      score: '21 / 30',
      severity: 'Mild cognitive impairment (attention, recall, fluency)',
      status: 'elevated',
      availability: 'orderable',
      keyFindings: [
        'Mild deficits in delayed free recall (2/5, improves to 4/5 with cues), phonemic fluency, and digit span',
        'Intact orientation, naming, and basic visuospatial copying',
        'Subacute 5-month onset alongside glossitis and dorsal column neuropathy favors reversible B12 neurocognitive syndrome',
      ],
      clinicalSignificance:
        'Quantifies objective cognitive impairment that can arrest or reverse with timely parenteral Vitamin B12 repletion.',
    },
    {
      id: 'scr-c55-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale',
      abbreviation: 'C-SSRS',
      score: '0 / 6 (Low Risk)',
      severity: 'No suicidal ideation, intent, or behavior',
      status: 'negative',
      availability: 'orderable',
      keyFindings: [
        'Denies passive wish to die, active suicidal thoughts, method, intent, or plan',
        'Zero lifetime suicide attempts or non-suicidal self-injury',
        'Primary safety risk relates to progressive sensory ataxia and falls if B12 neuropathy goes untreated',
      ],
      clinicalSignificance:
        'Establishes absence of acute self-harm risk while keeping moderate clinical risk focused on preventing irreversible subacute combined degeneration.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-b12-deficiency',
    keyRuleOutIds: ['dx-mdd', 'dx-alzheimers-ncd', 'dx-hypothyroid'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-b12-mma-homocysteine-cbc',
      'wu-parenteral-b12',
      'wu-defer-ssri-mono',
      'wu-review-metformin-ppi',
      'wu-fall-neuro-followup',
    ],
    teachingSummary:
      'Miriam presents with Depressive & Neurocognitive Syndrome Due to Vitamin B12 Deficiency (F06.31) caused by a classic "triple hit" to cobalamin stores: (1) strict vegan diet x 6 years without fortified foods or supplements, (2) Metformin 1000 mg BID x 4 years (impairs calcium-dependent ileal B12-intrinsic factor uptake), and (3) Omeprazole 40 mg daily x 3 years (PPI suppresses gastric acid needed to cleave dietary B12 from food proteins). Over 5 months she developed depressed mood, apathy, word-finding/cognitive decline (MoCA 21/30), painful smooth red tongue (glossitis), pallor, symmetric glove-and-stocking paresthesias, impaired vibration/proprioception, and sensory ataxia (positive Romberg—subacute combined degeneration of dorsal columns & corticospinal tracts). Management: Order serum Vitamin B12, methylmalonic acid (MMA—most sensitive early marker), homocysteine, folate, CBC with MCV/smear (macrocytic megaloblastic anemia), CMP, and TSH BEFORE prescribing antidepressants alone. Initiate immediate IM/parenteral cyanocobalamin repletion (1,000 mcg IM) rather than low-dose oral pills (malabsorption!), coordinate metformin/PPI review with PCP, and NEVER give folate alone (masks anemia while allowing irreversible spinal cord demyelination).',
  },
  possibleDiagnoses: [
    {
      id: 'dx-b12-deficiency',
      name: 'Depressive & Neurocognitive Syndrome Due to Vitamin B12 Deficiency',
      dsmCode: 'F06.31',
      category: 'Medical & Metabolic Mimics',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-alzheimers-ncd',
      name: 'Major or Mild Neurocognitive Disorder (Alzheimer\'s Type)',
      dsmCode: 'G31.84',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-hypothyroid',
      name: 'Depressive Disorder Due to Hypothyroidism',
      dsmCode: 'F06.32',
      category: 'Medical & Metabolic Mimics',
    },
    {
      id: 'dx-diabetic-neuropathy',
      name: 'Uncomplicated Diabetic Peripheral Neuropathy + Primary Mood Disorder',
      dsmCode: 'E11.42',
      category: 'Medical & Metabolic Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-triple-b12-risk',
      group: 'B12 Depletion Risk Factors',
      label: 'Strict vegan diet (6 yrs, unsupplemented) + Metformin 1000 mg BID + Omeprazole 40 mg/day',
      linkedClueIds: ['clue-vegan-6yr', 'clue-metformin-ppi'],
    },
    {
      id: 'crit-mood-cog',
      group: 'Neuropsychiatric Syndrome',
      label: '5-month progressive apathy, depressed mood, word-finding pauses & memory lapses (MoCA 21/30)',
      linkedClueIds: ['clue-5mo-mood-cog'],
    },
    {
      id: 'crit-dorsal-column',
      group: 'Subacute Combined Degeneration Signs',
      label: 'Symmetric glove-and-stocking paresthesias, sensory ataxia (worse in dark) & impaired vibration/Romberg',
      linkedClueIds: ['clue-paresthesias-ataxia'],
    },
    {
      id: 'crit-glossitis-anemia',
      group: 'Hematologic / Mucocutaneous Clues',
      label: 'Painful smooth red tongue (glossitis) & pale conjunctivae (megaloblastic anemia clues)',
      linkedClueIds: ['clue-glossitis-pallor'],
    },
    {
      id: 'crit-rules-out-dm-only',
      group: 'Differential Rule-Outs',
      label: 'Symmetric hand + foot numbness, glossitis, & A1c 6.4% argue against diabetic neuropathy alone',
      linkedClueIds: ['clue-a1c-controlled', 'clue-thyroid-negative'],
    },
    {
      id: 'crit-safety-falls-si',
      group: 'Safety & Risk Assessment',
      label: 'Zero suicidal ideation/intent; moderate fall risk from nocturnal sensory ataxia',
      linkedClueIds: ['clue-no-si', 'clue-dark-ataxia-falls'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-b12-mma-homocysteine-cbc',
      label: 'Order Serum Vitamin B12, Methylmalonic Acid (MMA), Homocysteine, Folate, CBC with MCV/smear, CMP, and TSH',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'MMA and homocysteine confirm cellular B12 deficiency even when serum B12 is borderline; CBC checks for megaloblastic macrocytic anemia (elevated MCV, hypersegmented neutrophils).',
    },
    {
      id: 'wu-parenteral-b12',
      label: 'Initiate parenteral Vitamin B12 (IM cyanocobalamin 1,000 mcg protocol) once labs are drawn, with serial mood/cognitive reassessment',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Parenteral IM repletion bypasses metformin- and PPI-impaired GI absorption and rapidly halts neurologic progression (subacute combined degeneration).',
    },
    {
      id: 'wu-defer-ssri-mono',
      label: 'Defer starting antidepressant monotherapy alone until B12/MMA/TSH results return and B12 repletion begins',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Treating secondary nutritional depression with an SSRI alone misses the reversible root cause and allows permanent spinal cord injury.',
    },
    {
      id: 'wu-review-metformin-ppi',
      label: 'Coordinate with PCP to evaluate PPI (omeprazole) deprescribing/step-down and ongoing B12 monitoring on metformin',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Addresses ongoing iatrogenic contributors to B12 malabsorption alongside vegan dietary counseling.',
    },
    {
      id: 'wu-fall-neuro-followup',
      label: 'Implement home fall-prevention measures (nightlights, grab bars, cane/PT) and repeat MoCA/PHQ-9 at 6–8 weeks',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Dorsal column proprioceptive loss worsens in the dark (positive Romberg); tracks neuropsychiatric recovery after repletion.',
    },
    {
      id: 'wu-ssri-only-no-labs',
      label: 'Start sertraline 50 mg daily today without ordering labs and schedule routine 3-month follow-up',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Prescribing SSRI monotherapy without B12/MMA/CBC workup ignores red-flag neuropathy and risks irreversible spinal cord degeneration.',
    },
    {
      id: 'wu-folate-monotherapy',
      label: 'Prescribe high-dose folic acid supplementation alone for suspected anemia and fatigue',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Folic acid can mask B12-deficiency megaloblastic anemia while worsening or accelerating irreversible neurological demyelination.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open-story',
      category: 'HPI & Symptoms',
      promptText:
        'Welcome, Miriam. Before we talk about antidepressants, tell me in your own words how you have been feeling physically and emotionally over the last five months.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'I have just been dragging for five months—tired all the time, forgetting words, and my feet feel numb and tingly.',
        open: 'Five months ago I started feeling this bone-deep exhaustion and flat sadness. As a librarian, losing words mid-sentence terrifies me—and lately my hands and feet tingle like pins and needles, and my tongue feels raw and sore.',
      },
      revealedClues: [
        {
          id: 'clue-5mo-mood-cog',
          label: '5-month progressive fatigue, apathy, depressed mood, & word-finding/memory lapses',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-b12-deficiency', 'dx-mdd', 'dx-alzheimers-ncd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Slight pause searching for the word "circumlocution" while describing library work; pale appearance.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI: Mood, Cognition & Neuropathy Triad',
      clinicalRationale:
        'Invites the full somatic-cognitive-affective timeline rather than narrowing prematurely to depression.',
    },
    {
      id: 'q-hpi-paresthesias-ataxia',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me more about that tingling in your feet and hands—when did it start, is it on both sides, and how does it affect your walking?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-story'],
        hint: 'Ask her open-ended HPI story first.',
      },
      responses: {
        guarded:
          'Both feet and fingertips feel prickly like they fell asleep, and I wobble when I walk in the dark.',
        open: 'It started in both toes four months ago and crept up to my mid-shins like tight socks, plus my fingertips now. When I close my eyes in the shower or walk to the bathroom at night without lights, I lose where my feet are and stagger. (Bedside vibration sense at great toes is markedly reduced; Romberg mildly positive.)',
      },
      revealedClues: [
        {
          id: 'clue-paresthesias-ataxia',
          label: 'Symmetric glove-and-stocking paresthesias, loss of vibration/proprioception & sensory ataxia (Romberg+)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: ['dx-mdd', 'dx-alzheimers-ncd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Demonstrates mild sensory ataxia and slight sway on standing with eyes closed.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Glove-and-Stocking Neuropathy & Dorsal Column Ataxia',
      clinicalRationale:
        'Symmetric peripheral paresthesias + proprioceptive sensory ataxia (worse in dark/eyes closed) are classic subacute combined degeneration signs of B12 deficiency.',
    },
    {
      id: 'q-hpi-glossitis-anemia',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned your tongue feels raw and sore—have you noticed changes in your tongue, mouth sores, shortness of breath on stairs, or pale skin?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'My tongue looks weirdly smooth and bright red, and I get winded walking up one flight of stairs.',
        open: 'Yes! Acidic foods sting my tongue—my sister noticed it looks smooth and shiny red—and I get short of breath and heart-pounding just carrying groceries up my porch steps lately.',
      },
      revealedClues: [
        {
          id: 'clue-glossitis-pallor',
          label: 'Painful smooth beefy-red tongue (atrophic glossitis), pale conjunctivae, & exertional dyspnea',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: ['dx-mdd', 'dx-diabetic-neuropathy'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Smooth, erythematous atrophic glossitis visible; pale lower palpebral conjunctivae.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Atrophic glossitis plus exertional dyspnea and conjunctival pallor strongly point toward megaloblastic macrocytic anemia from B12 deficiency.',
    },
    {
      id: 'q-hpi-cognition-details',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through the memory and word-finding slips—do you still manage your bills and appointments, or are daily tasks breaking down?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I still pay all my bills and cook fine, I just forget names and feel mentally sluggish.',
        open: 'I still balance my checkbook, manage my medications, and drive in daylight without getting lost—I just blank on book titles I used to know instantly and reread paragraphs twice because my focus feels foggy.',
      },
      revealedClues: [
        {
          id: 'clue-iadls-preserved',
          label: 'Subacute 5-mo word-finding/focus fog with preserved IADLs (supports reversible metabolic MCI over Alzheimer\'s)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: ['dx-alzheimers-ncd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes subacute reversible cognitive slowing (preserved IADLs) from insidious multi-year Alzheimer\'s dementia.',
    },
    {
      id: 'q-hpi-sleep-appetite',
      category: 'HPI & Symptoms',
      promptText:
        'How have your sleep, appetite, and weight been over these five months?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I sleep nine hours and still wake up tired; I lost five pounds mostly because my sore tongue makes eating unappealing.',
        open: 'Unlike classic insomnia, I actually sleep nine hours and still wake up exhausted. My appetite dropped a bit and I lost five pounds partly because spicy or crunchy foods irritate my sore tongue.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies neurovegetative features and identifies glossitis as a physical contributor to weight loss.',
    },
    {
      id: 'q-hpi-leading-ssri-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Since your primary doctor already suspects depression, would you like me to just write a prescription for Lexapro or Zoloft today so you can get relief faster?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Wait—what about my numb feet and burning tongue? Does Lexapro fix tingling feet?',
        open: 'Honestly, I came to you hoping someone would connect ALL my symptoms—I do not understand how a depression pill would explain why my tongue burns and my feet go numb in the dark.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Blindly prescribing SSRI monotherapy without investigating red-flag neurological and mucocutaneous signs risks permanent spinal cord damage.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-affect-anhedonia',
      category: 'Mood & Mania',
      promptText:
        'When you look closely at your mood, do you feel deep sadness, guilt, and hopelessness, or more like you have no physical battery left?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Mostly my battery is dead—I do not hate myself, I just feel flat and frustrated.',
        open: 'That is a great way to put it—I do not feel worthless or guilty like true melancholia. When my grandkids visit I still light up inside, I just physically crash after thirty minutes and feel discouraged.',
      },
      revealedClues: [
        {
          id: 'clue-apathy-over-guilt',
          label: 'Marked apathy/anergia without pervasive guilt or worthlessness (typical of organic/B12 depressive mimic)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles warmly when speaking of grandchildren despite low baseline energy.',
      rubricWeight: 'high',
      clinicalRationale:
        'Preserved emotional reactivity with prominent physical anergia/apathy favors secondary medical depression over melancholic MDD.',
    },
    {
      id: 'q-mood-prior-psych-hx',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had depression, anxiety, or periods of high energy/decreased need for sleep earlier in your life, or ever taken psychiatric meds before?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Never—no depression, no mania, never seen a psychiatrist until today.',
        open: 'Never once in 64 years. I worked 35 years at the university library with steady mood and high energy, zero prior depressive or manic episodes, and never needed psychiatric meds.',
      },
      revealedClues: [
        {
          id: 'clue-late-onset-no-psych-hx',
          label: 'New-onset late-life mood/cognitive symptoms at age 64 with zero prior psychiatric history (high medical-mimic index)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'First-episode depressive/cognitive symptoms after age 60 strongly warrant medical/nutritional rule-out before diagnosing primary MDD.',
    },
    {
      id: 'q-mood-anxiety-irritability',
      category: 'Mood & Mania',
      promptText:
        'Have you noticed increased irritability, restlessness, or panic-like episodes alongside the fatigue?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No panic attacks, just a little irritable when I forget a word.',
        open: 'No panic or racing heart at rest—just mild irritability when my memory stalls.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies absence of primary anxiety/panic disorder.',
    },
    {
      id: 'q-mood-leading-aging-trap',
      category: 'Mood & Mania',
      promptText:
        'At 64, losing a bit of memory and feeling slower is pretty normal aging—maybe you are just grieving retirement?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -13,
      responses: {
        guarded:
          'I retired happily four years ago—and normal aging does not make both feet go numb in four months!',
        open: 'I loved retiring four years ago and stayed super active volunteering until five months ago. Writing off burning tongue and numb feet as "normal aging" feels dismissive.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Ageist minimization of subacute neurological and cognitive decline delays diagnosis of treatable B12 deficiency.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si-intent',
      category: 'Safety & Risk',
      promptText:
        'Even though your symptoms feel largely physical, whenever someone feels this drained and discouraged for months, I always ask directly: have you had any thoughts that life isn\'t worth living or thoughts of harming yourself?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'No, never—I want my energy back so I can keep volunteering and seeing my grandkids.',
        open: 'No, never—I am eager to feel well again! Zero thoughts of dying, harming myself, or giving up. I have too much living left to do.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, intent, plan, or prior self-harm',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide risk screening in every patient presenting with depressed mood and elevated PHQ-9.',
    },
    {
      id: 'q-safety-falls-ataxia',
      category: 'Safety & Risk',
      promptText:
        'With your feet tingling and wobbling in the dark, have you had any falls, near-falls, or burns/injuries from numb feet?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-paresthesias-ataxia'],
        hint: 'Explore her paresthesias and gait unsteadiness first.',
      },
      responses: {
        guarded:
          'I tripped over my hallway rug last week in dim light and bruised my hip—no burns yet.',
        open: 'Yes—twice in the last month I caught my toe on the hallway rug walking at night and fell hard onto my hip. Because my feet are numb, I also cannot tell if bathwater is too hot with my toes anymore.',
      },
      revealedClues: [
        {
          id: 'clue-dark-ataxia-falls',
          label: '2 recent falls in dim light from sensory ataxia & thermal/proprioceptive foot numbness',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Identifies moderate-to-high physical safety hazard (nocturnal ataxia falls and thermal burn risk from dorsal column/peripheral nerve loss).',
    },
    {
      id: 'q-safety-protective-means',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded and supported at home—do you live alone or with family, and are there any firearms or safety hazards at home?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'My husband lives with me, no guns at home, and our daughter and grandkids live nearby.',
        open: 'My husband Raj and I live together in a single-story home, zero firearms, and our daughter and two grandchildren visit every weekend. I also still love leading the Tuesday children\'s book club.',
      },
      revealedClues: [
        {
          id: 'clue-protective-husband',
          label: 'Strong protective network (supportive husband at home, nearby daughter/grandkids, zero firearms)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents protective factors, single-story living environment, and absence of lethal means.',
    },
    {
      id: 'q-safety-violence-screen',
      category: 'Safety & Risk',
      promptText:
        'Any thoughts of hurting anyone else, or feeling unsafe at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, completely safe at home.',
        open: 'Never—my home is warm and peaceful.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes routine violence/homicidal ideation and domestic safety screen.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-hallucinations-paranoia',
      category: 'Psychosis & Trauma',
      promptText:
        'Sometimes severe vitamin deficiencies or fatigue can affect perception too—have you ever heard voices, seen shadows, or felt suspicious of people around you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No hallucinations or paranoia at all.',
        open: 'Never—no voices, no visions, no paranoia. My reality testing feels completely intact, just slow.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for B12-deficiency psychosis ("megaloblastic madness") and rules out psychotic depression or Lewy body phenomena.',
    },
    {
      id: 'q-psych-trauma-lowyield',
      category: 'Psychosis & Trauma',
      promptText:
        'Did you experience any childhood stressors when growing up that might be resurfacing in retirement?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'No, I had a very happy childhood—not sure how that relates to numb feet.',
        open: 'No childhood trauma at all. I really think something medical is draining my energy and nerves.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield psychodynamic probe distracts from medical-nutritional workup.',
    },
    {
      id: 'q-psych-focal-stroke-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'Did the tingling or walking trouble ever hit suddenly on just one side of your body, or affect your vision or swallowing?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No sudden one-sided weakness, double vision, or trouble swallowing—completely symmetric.',
        open: 'No sudden stroke-like onset, no facial droop, no swallowing trouble—both sides crept in evenly over months.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens against focal cerebrovascular event or bulbar pathology.',
    },

    // Medical & Substance (6)
    {
      id: 'q-med-diet-vegan',
      category: 'Medical & Substance',
      promptText:
        'Tell me about your diet and daily eating habits—do you follow any vegetarian or vegan diet, and do you take B12 or multivitamin supplements?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'I have been a strict vegan for six years—no meat, dairy, or eggs—and I do not take supplements.',
        open: 'Six years ago I became a strict ethical vegan—zero meat, fish, eggs, or dairy—and I cook whole foods from scratch rather than fortified cereals. I never liked swallowing vitamin pills, so I have taken zero B12 supplements for six years!',
      },
      revealedClues: [
        {
          id: 'clue-vegan-6yr',
          label: 'Strict unsupplemented vegan diet x 6 years (hepatic B12 stores typically deplete after 3–5 years)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Uncover 6-Year Unsupplemented Vegan Diet',
      clinicalRationale:
        'Human hepatic Vitamin B12 stores last roughly 3–5 years, matching the exact 5–6 year timeline to clinical deficiency.',
    },
    {
      id: 'q-med-metformin-ppi',
      category: 'Medical & Substance',
      promptText:
        'Walk me through EVERY prescription medication and OTC antacid you take daily, including doses and how long you have taken them.',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'I take metformin 1000 mg twice a day for diabetes and omeprazole 40 mg every morning for heartburn.',
        open: 'I take metformin 1000 mg twice daily for Type 2 diabetes for the past four years, plus omeprazole 40 mg every morning for mild reflux for three years—and lisinopril 5 mg. Nobody ever checked my B12 on those!',
      },
      revealedClues: [
        {
          id: 'clue-metformin-ppi',
          label: 'Chronic Metformin 1000 mg BID (4 yrs) + Omeprazole 40 mg/day (3 yrs) impairing GI B12 absorption',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Metformin + PPI Double-Hit on B12 Absorption',
      clinicalRationale:
        'Both long-term metformin (impairs ileal calcium-dependent B12-IF uptake) and PPIs (reduce gastric acid cleavage of B12) are classic iatrogenic causes of B12 deficiency.',
    },
    {
      id: 'q-med-diabetes-control-vs-neuro',
      category: 'Medical & Substance',
      promptText:
        'Since you take metformin for diabetes, what was your most recent hemoglobin A1c, and did your doctor ever attribute this tingling to diabetes?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-med-metformin-ppi'],
        hint: 'Obtain her full medication list first.',
      },
      responses: {
        guarded:
          'My A1c was 6.4% last month—my PCP said it was too well-controlled for diabetic neuropathy, plus my hands and tongue are affected.',
        open: 'My A1c has stayed between 6.2% and 6.4% for years! And unlike typical slow diabetic foot numbness, this hit both my hands AND feet together over four months alongside a red tongue, memory fog, and severe fatigue.',
      },
      revealedClues: [
        {
          id: 'clue-a1c-controlled',
          label: 'Well-controlled A1c (6.4%) + rapid simultaneous hands/feet/glossitis/cognitive triad argues against diabetic neuropathy alone',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: ['dx-diabetic-neuropathy'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Prevents misattributing dorsal column/peripheral B12 neuropathy solely to diabetic neuropathy when A1c is 6.4%.',
    },
    {
      id: 'q-med-thyroid-labs-check',
      category: 'Medical & Substance',
      promptText:
        'Have you noticed feeling unusually cold, dry skin, or constipation, and have you had any thyroid or blood count labs checked in the last six months?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'My TSH was normal two months ago; no cold intolerance, though nobody checked my B12, MMA, or recent CBC.',
        open: 'Actually my PCP checked a TSH two months ago and it was normal (1.9), and I do not have cold intolerance or dry skin—but she did NOT order a Vitamin B12, methylmalonic acid, or repeat CBC yet!',
      },
      revealedClues: [
        {
          id: 'clue-thyroid-negative',
          label: 'Normal TSH (1.9) 2 months ago rules out hypothyroidism; B12/MMA/CBC never ordered',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: ['dx-hypothyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out hypothyroidism and reveals the exact diagnostic blind spot (B12/MMA/CBC not yet checked).',
    },
    {
      id: 'q-med-alcohol-nitrous',
      category: 'Medical & Substance',
      promptText:
        'Do you drink alcohol, use nitrous oxide ("whippits" or recent dental laughing gas), or take any OTC herbal supplements?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate rapport (52+) before substance/nitrous-oxide inquiry.',
      },
      responses: {
        guarded:
          'No alcohol at all, no dental gas or recreational substances, and no herbal pills.',
        open: 'Zero alcohol for religious and health reasons, no recent surgery or dental nitrous oxide (which can acutely inactivate B12!), and no herbal supplements.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out alcohol neuropathy/macrocytosis and nitrous oxide inactivation of cobalamin.',
    },
    {
      id: 'q-med-folate-otc',
      category: 'Medical & Substance',
      promptText:
        'Have you started taking any standalone folic acid or energy gummies lately?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, no folic acid pills or gummies.',
        open: 'No—actually I read once that taking folic acid without B12 can hide anemia, though I haven\'t taken either.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks for exogenous folate masking megaloblastic anemia while neurologic injury progresses.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-reassure-validation',
      category: 'Psychosocial & Family',
      promptText:
        'It sounds exhausting to feel your mind and energy slipping when you have always been sharp and active. How has this affected your sense of identity?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 9,
      responses: {
        guarded:
          'I feel scared people will think I am getting dementia, when really my whole body feels starved of something.',
        open: 'Thank you for hearing me out! Everyone assumed a 64-year-old woman feeling tired is either depressed or getting Alzheimer\'s—nobody listened when I said my tongue hurts and my feet tingle.',
      },
      revealedClues: [],
      mseUpdate: 'Visibly relieved and engaged as clinician connects somatic and cognitive symptoms.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Validates the patient\'s lived intuition and strengthens trust prior to explaining targeted labs.',
    },
    {
      id: 'q-fam-pernicious-autoimmune',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family have pernicious anemia, celiac disease, autoimmune thyroiditis, or early dementia?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        minRapport: 55,
        hint: 'Build rapport (55+) before exploring autoimmune/neurological family history.',
      },
      responses: {
        guarded:
          'My mother actually had pernicious anemia and needed monthly B12 shots! No early dementia.',
        open: 'Wait—yes! My mother had pernicious anemia in her sixties and needed B12 injections, and my younger sister has Hashimoto\'s thyroiditis. No Alzheimer\'s in our family.',
      },
      revealedClues: [
        {
          id: 'clue-family-pernicious',
          label: 'Maternal history of pernicious anemia & sister with Hashimoto\'s (autoimmune B12 malabsorption risk)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-b12-deficiency'],
          rulesOutDiagnoses: ['dx-alzheimers-ncd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Autoimmune pernicious anemia (anti-intrinsic factor antibodies) runs in families and further supports parenteral B12 repletion.',
    },
    {
      id: 'q-fam-husband-support',
      category: 'Psychosocial & Family',
      promptText:
        'Would your husband be able to help with fall-proofing dim hallways at home and supporting follow-up blood draws or B12 injections this week?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-falls-ataxia'],
        minRapport: 58,
        hint: 'Assess nocturnal fall risks and build trusting rapport (58+) first.',
      },
      responses: {
        guarded:
          'Yes—Raj is retired too and already waiting to drive me to the lab right now.',
        open: 'Absolutely—Raj already offered to install motion nightlights in our hallway tonight and can bring me straight to the lab and nurse clinic for B12 injections if needed.',
      },
      revealedClues: [
        {
          id: 'clue-husband-lab-support',
          label: 'Spouse ready to implement home fall precautions and facilitate STAT lab/IM B12 visits',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms practical adherence support for immediate laboratory workup, parenteral B12, and home safety.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Deferring antidepressant monotherapy pending reversible medical workup',
    patientPushback:
      '"Wait—my primary doctor told me to ask for an antidepressant today so I would stop feeling so foggy and down. Are you sure we shouldn\'t start sertraline right away while we wait for bloodwork, or can I just pick up an over-the-counter daily multivitamin at the drugstore?"',
    options: [
      {
        id: 'close-c55-therapeutic',
        text: '"I hear how ready you are to feel clear-headed and like yourself again. Before we start an antidepressant alone, your vegan diet, metformin, and stomach acid medicine together put you at high risk for a severe nutrient depletion that can explain your low mood, word-finding fog, sore tongue, and tingling feet all at once. Checking targeted labs today lets us start medical injections—since pills often cannot absorb well—to protect both your mood and your spinal nerves."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Everything finally clicks together—my tongue, my feet, my memory, and my mood! Thank you for checking the real cause instead of just masking it with a pill."',
        feedback:
          'Connects the multi-system clues in plain language, justifies deferring SSRI monotherapy, and explains parenteral repletion clearly.',
      },
      {
        id: 'close-c55-jargon',
        text: '"Metformin impairs calcium-dependent ileal receptor endocytosis while PPI hypochlorhydria blocks gastric proteolysis, elevating organic acid metabolites and causing subacute dorsal column demyelination that requires parenteral repletion before initiating serotonergic pharmacotherapy."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Uh... I am a retired librarian, not a biochemist! Do I need an antidepressant or a shot?"',
        feedback:
          'Excessive biochemical jargon obscures the clear clinical rationale for labs and parenteral B12.',
      },
      {
        id: 'close-c55-acquiescent',
        text: '"If you want faster relief, let us go ahead and start sertraline 50 mg plus an over-the-counter multivitamin with folic acid today, and we can check routine labs next month."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, I guess that is easier..." (Risks permanent spinal cord neuropathy and folate masking.)',
        feedback:
          'Unsafe acquiescence: delaying B12/MMA labs and giving SSRI + folic acid risks irreversible dorsal column demyelination.',
      },
    ],
  },
};
