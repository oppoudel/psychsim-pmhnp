import { ClinicalCase } from '../../types/clinical';

export const case40IllnessAnxietyDisorder: ClinicalCase = {
  id: 'case-40-illness-anxiety-disorder',
  caseNumber: 40,
  title:
    '"I\'m convinced this tiny freckle is stage-4 melanoma even after two dermatologists cleared it"',
  difficulty: 'Foundational',
  estimatedMinutes: 17,
  timeBudgetMinutes: 23,
  clinicalDomainTag: 'Somatic Symptom & Related Disorders',
  chiefComplaint:
    '"My primary doctor sent me here instead of ordering a PET scan, even though I know this spot on my arm is hiding stage-4 melanoma."',
  patientProfile: {
    name: 'Hannah Lindqvist',
    age: 39,
    pronouns: 'she/her',
    occupation: 'High School History Teacher',
    setting: 'Outpatient Behavioral Health Clinic — Primary Care Referral',
    vitals: {
      bp: '122/76 mmHg',
      hr: '82 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '144 lbs',
      bmi: '23.2',
    },
    initialMSE: {
      appearance:
        'Professional blouse with left sleeve pushed up slightly, tiny 3-mm flat uniform tan freckle visible on left forearm, well-groomed',
      behavior:
        'Alert, tense, glances repeatedly at left forearm and pulls out phone gallery showing macro photos',
      speech: 'Normal volume, slightly urgent cadence when describing dermatology visits',
      mood: '"Terrified something is being missed"',
      affect: 'Anxious, earnest, brightens briefly when discussing her students',
      thoughtProcess: 'Linear, organized, focused on health threat probability',
      thoughtContent:
        'Intense preoccupation with undiagnosed melanoma despite negative checks; acknowledges medical reassurance temporarily; denies bizarre delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact memory and judgment outside health worry',
      insightJudgment:
        'Fair; intellectually recognizes two biopsies/doctors cleared it, yet emotionally feels unable to stop checking',
    },
  },
  screeningTools: [
    {
      id: 'scr-c40-whiteley7',
      toolName: 'Whiteley Index-7 Health Anxiety Scale',
      abbreviation: 'Whiteley-7',
      score: '6 / 7',
      severity: 'Clinically severe health anxiety (cutoff >= 4)',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Endorses intense preoccupation with having a serious undiagnosed cancer for 9 months',
        'High illness conviction resistance: medical reassurance calms fear for only hours',
        'Frequent body checking and catastrophic interpretation of benign skin findings',
      ],
      clinicalSignificance:
        'Confirms severe illness anxiety driving care-seeking behavior across multiple specialists.',
    },
    {
      id: 'scr-c40-sss8',
      toolName: 'Somatic Symptom Scale-8',
      abbreviation: 'SSS-8',
      score: '2 / 32',
      severity: 'Minimal somatic symptom burden (0 to 3 range)',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Denies pain, fatigue, dizziness, GI distress, headache, or cardiopulmonary symptoms',
        'Mild score of 2 reflects only intermittent sleep restlessness from late-night health searching',
        'Skin spot itself is painless, flat, non-bleeding, and completely asymptomatic',
      ],
      clinicalSignificance:
        'Critical differential finding: minimal physical symptom burden distinguishes Illness Anxiety Disorder from Somatic Symptom Disorder (which requires distressing physical symptoms).',
    },
    {
      id: 'scr-c40-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '12 / 21',
      severity: 'Moderate anxiety symptoms',
      status: 'elevated',
      availability: 'intake',
      keyFindings: [
        'Endorses difficulty controlling worry, restlessness, and dread over the past 9 months',
        'Worry items are exclusively anchored to fear of undiagnosed melanoma rather than broad life domains',
      ],
      clinicalSignificance:
        'Quantifies anxiety distress secondary to health preoccupation rather than primary Generalized Anxiety Disorder.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-iad',
    keyRuleOutIds: ['dx-ssd', 'dx-gad', 'dx-delusional-somatic'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-cbt-health-anxiety',
      'wu-pcp-scheduled-visits',
      'wu-limit-checks',
      'wu-ssri-consider',
      'wu-psychoed-reassurance',
    ],
    teachingSummary:
      'Hannah meets DSM-5-TR criteria for Illness Anxiety Disorder, Care-Seeking Type (F45.21). For 9 months (>= 6 months required), she has experienced intense preoccupation with having undiagnosed stage-4 melanoma paired with excessive checking (measuring her forearm freckle with a millimeter ruler, taking macro photos, nightly cyberchondria) and repeated specialist care-seeking. The core DSM-5-TR differentiator from Somatic Symptom Disorder (F45.1) is that physical symptoms are MINIMAL OR ABSENT (SSS-8 = 2/32; the 3-mm nevus is flat, painless, and non-bleeding, cleared by two dermatologists and a benign pathology report). Fair insight (acknowledging doctors might be right) rules out Delusional Disorder, Somatic Type, and narrow illness-only worry rules out GAD. Management relies on scheduled primary care visits (not symptom-contingent urgent scans), limiting unnecessary repeat biopsies/PET scans, CBT for health anxiety, and optional SSRI therapy.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-iad',
      name: 'Illness Anxiety Disorder, Care-Seeking Type',
      dsmCode: 'F45.21',
      category: 'Somatic Symptom and Related Disorders',
    },
    {
      id: 'dx-ssd',
      name: 'Somatic Symptom Disorder',
      dsmCode: 'F45.1',
      category: 'Somatic Symptom and Related Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-delusional-somatic',
      name: 'Delusional Disorder, Somatic Type',
      dsmCode: 'F22',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-ocd',
      name: 'Obsessive-Compulsive Disorder',
      dsmCode: 'F42.2',
      category: 'Obsessive-Compulsive and Related Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c40-6mo',
      group: 'DSM-5-TR Illness Anxiety Disorder Criteria',
      label: 'Preoccupation with having a serious illness for >= 6 months (9 months)',
      linkedClueIds: ['clue-c40-9mo-fear'],
    },
    {
      id: 'crit-c40-minimal-sx',
      group: 'DSM-5-TR Illness Anxiety Disorder Criteria',
      label: 'Somatic symptoms are minimal or absent (rules out Somatic Symptom Disorder)',
      linkedClueIds: ['clue-c40-no-physical-sx'],
    },
    {
      id: 'crit-c40-checking',
      group: 'DSM-5-TR Illness Anxiety Disorder Criteria',
      label: 'High health anxiety and excessive checking (ruler, photos, cyberchondria)',
      linkedClueIds: ['clue-c40-checking'],
    },
    {
      id: 'crit-c40-care-seeking',
      group: 'DSM-5-TR Illness Anxiety Disorder Criteria',
      label: 'Care-Seeking Type: repeated specialist visits & transient reassurance',
      linkedClueIds: ['clue-c40-care-seeking'],
    },
    {
      id: 'crit-c40-insight',
      group: 'Differential Diagnosis Rigor',
      label: 'Fair non-delusional insight (rules out Delusional Disorder) & illness-only worry (rules out GAD)',
      linkedClueIds: ['clue-c40-fair-insight', 'clue-c40-narrow-worry'],
    },
    {
      id: 'crit-c40-safety',
      group: 'Safety & Risk Assessment',
      label: 'Confirmed zero suicidal ideation/skin self-injury and strong protective factors',
      linkedClueIds: ['clue-c40-no-si', 'clue-c40-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-cbt-health-anxiety',
      label: 'Refer for Cognitive Behavioral Therapy (CBT) targeting health anxiety & exposure/response prevention',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'CBT for health anxiety specifically targets body-checking rituals, cyberchondria, and intolerance of medical uncertainty.',
    },
    {
      id: 'wu-pcp-scheduled-visits',
      label: 'Coordinate regular time-contingent primary care check-ins (rather than urgent symptom-driven visits)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Scheduled brief PCP visits provide reliable medical continuity while decoupling care from panic-driven doctor shopping.',
    },
    {
      id: 'wu-limit-checks',
      label: 'Collaborate on fading daily freckle measuring, macro photos, and late-night cancer searches',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Checking and cyberchondria temporarily soothe fear while reinforcing the brain\'s false threat alarm.',
    },
    {
      id: 'wu-ssri-consider',
      label: 'Discuss optional SSRI trial (e.g., Fluoxetine or Sertraline) if CBT alone leaves persistent anxiety',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'SSRIs have strong evidence in Illness Anxiety Disorder as an adjunct or alternative when health anxiety remains severe.',
    },
    {
      id: 'wu-psychoed-reassurance',
      label: 'Provide psychoeducation on the reassurance-seeking loop (and involve spouse in reducing checking)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Helps both patient and spouse understand why repeated reassurance lasts only hours and how to replace it with coping skills.',
    },
    {
      id: 'wu-pet-biopsy',
      label: 'Order whole-body PET-CT scan and a third dermatology excision biopsy for reassurance',
      category: 'Labs & Medical',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Medically unindicated invasive testing/radiation after two dermatology clearances and benign pathology reinforces illness anxiety and risks iatrogenic harm.',
    },
    {
      id: 'wu-antipsychotic',
      label: 'Initiate Risperidone 2 mg daily for Somatic Delusional Disorder',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Patient retains non-delusional insight ("what if 0.1% missed" rather than fixed bizarre conviction); antipsychotics are unindicated.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Declining unindicated PET-CT scan while validating real anxiety',
    patientPushback:
      '"So if you won\'t order a PET scan or send me to a third dermatologist, are you saying my fear is all in my head and I just have to wait until cancer spreads?"',
    options: [
      {
        id: 'close-c40-therapeutic',
        text: '"Your fear feels genuinely terrifying, and I want you to know your distress is very real—not made up. Two dermatology exams and a benign biopsy have already given us the clearest medical answer, while extra scans only keep your alarm system ringing—so let\'s pair scheduled primary care check-ins with therapy aimed at breaking this checking cycle."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Hearing that you believe how scared I feel—without calling me crazy—actually makes me breathe easier. Okay, I can see how checking it with a ruler ten times a day keeps me trapped. Let\'s try the CBT plan."',
        feedback:
          'Balances firm stewardship against unnecessary medical testing with warm validation and practical behavioral follow-through.',
      },
      {
        id: 'close-c40-jargon',
        text: '"Because your SSS-8 is 2/32 and pathology was benign, you present with cognitive health preoccupation without significant somatic burden rather than F45.1, so diagnostic imaging is medically futile and reinforces operant reassurance-seeking."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Operant reassurance-seeking? It sounds like you are lecturing me from a textbook instead of hearing how terrified I am."',
        feedback:
          'Technical jargon feels invalidating and defensive when a patient fears a fatal illness.',
      },
      {
        id: 'close-c40-acquiescent',
        text: '"Okay, I hear how anxious you are—I will ask your primary doctor to order one more dermatology consult and scan just to settle your mind once and for all."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank you, I am sure this third scan will finally calm me down." (Perpetuates care-seeking reassurance loop and iatrogenic risk.)',
        feedback:
          'Ordering unindicated tests "just for reassurance" fails clinically because relief lasts only hours in Illness Anxiety Disorder.',
      },
    ],
  },
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c40-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Hannah, thank you for coming in. In your own words, what has been happening over the past several months that led your doctor to refer you here?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Nine months ago I noticed a freckle on my arm and became convinced it is melanoma, even though doctors say it is fine.',
        open: 'Nine months ago a cousin\'s friend died of melanoma at forty-one. Two days later I spotted this tiny brown freckle on my left forearm, and ever since I have been terrified it is stage-4 melanoma—even after two dermatologists cleared it. My whole life now revolves around that fear.',
      },
      revealedClues: [
        {
          id: 'clue-c40-9mo-fear',
          label: '9-month preoccupation (>= 6 mos) with having stage-4 melanoma',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-iad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Pushes left sleeve up slightly and points directly to a tiny 3-mm flat freckle on her forearm.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: '9-Month Illness Preoccupation & Trigger',
      clinicalRationale:
        'Establishes the >= 6-month DSM-5-TR duration criterion and identifies the grief/exposure trigger behind her health fear.',
    },
    {
      id: 'q-c40-hpi-physical-sx',
      category: 'HPI & Symptoms',
      promptText:
        'Focusing on your body itself—does that spot itch, ache, bleed, or ooze, or are you having physical pain, fatigue, or weight loss elsewhere?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c40-hpi-open'],
        hint: 'Start with her open-ended story first.',
      },
      responses: {
        guarded:
          'No pain, bleeding, or weight loss—it just sits there flat and quiet.',
        open: 'Honestly, no—the spot never hurts, itches, bleeds, or crusts, and physically I feel energetic, have zero pain, and my weight has not budged an ounce. What tortures me is the thought of what could be growing silently.',
      },
      revealedClues: [
        {
          id: 'clue-c40-no-physical-sx',
          label: 'Minimal/absent somatic symptoms (flat painless nevus; rules out Somatic Symptom Disorder)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-iad'],
          rulesOutDiagnoses: ['dx-ssd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Absent Somatic Symptoms (IAD vs. SSD)',
      clinicalRationale:
        'THE key DSM-5-TR differentiator: Illness Anxiety Disorder has absent or minimal somatic symptoms, whereas Somatic Symptom Disorder requires distressing physical symptoms.',
    },
    {
      id: 'q-c40-hpi-checking-cyber',
      category: 'HPI & Symptoms',
      promptText:
        'Day to day, what kinds of things do you find yourself doing to check the freckle or research melanoma?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c40-hpi-open'],
        hint: 'Ask about her core health worry first.',
      },
      responses: {
        guarded:
          'I measure it with a ruler, take phone photos, and look up dermatology sites at night.',
        open: 'I measure it with a clear millimeter ruler four times a day, have over two hundred zoomed-in macro photos on my phone, and stay up until midnight reading melanoma survival statistics on medical forums.',
      },
      revealedClues: [
        {
          id: 'clue-c40-checking',
          label: 'Excessive health behaviors: 4x/day ruler checks, 200+ macro photos, nightly cyberchondria',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-iad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Unlocks phone briefly to show a folder of zoomed-in forearm photos, then sets phone face down.',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents DSM-5-TR Criterion D (excessive health-related behaviors / repeated body checking).',
    },
    {
      id: 'q-c40-hpi-reassurance-loop',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through all the medical visits you have had for this spot—and how long the relief lasts after a doctor clears it.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c40-hpi-open'],
        hint: 'Open her story before reviewing specialist visits.',
      },
      responses: {
        guarded:
          'Two dermatologists, urgent care, and my PCP all said it is normal, yet relief fades within hours.',
        open: 'I saw two different board-certified dermatologists, went to urgent care once, and had a benign shave check four months ago. Leaving the office I feel relieved for maybe three hours—then by dinner my brain whispers, "What if the lab slide missed a tiny cell?"',
      },
      revealedClues: [
        {
          id: 'clue-c40-care-seeking',
          label: 'Care-Seeking Type: multiple dermatology/PCP visits with < 3-hr reassurance relief',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-iad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Care-Seeking Type & Transient Reassurance',
      clinicalRationale:
        'Establishes the Care-Seeking specifier (F45.21) and illustrates why medical reassurance fails to extinguish health anxiety.',
    },
    {
      id: 'q-c40-hpi-pet-request',
      category: 'HPI & Symptoms',
      promptText:
        'What were you hoping could happen at today\'s visit—what feels most urgent to you right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I was hoping you might support a third dermatology opinion or a full-body scan.',
        open: 'Part of me knows my doctor sent me for anxiety, yet another loud part of me was hoping you would agree to a whole-body PET scan or a third specialist just so I can finally be 100% certain.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Uncovers her expectation for a PET scan / third referral early to prepare a compassionate, firm closing plan.',
    },
    {
      id: 'q-c40-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Two dermatologists already proved it is a harmless freckle, so why can\'t you just delete the photos and stop worrying about it?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'If I could just turn my brain off, I obviously would have.',
        open: 'Trust me, I tell myself that twenty times a day—hearing "just stop worrying" makes me feel dismissed and misunderstood.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Simplistic reassurance or telling a patient with Illness Anxiety Disorder to "just stop worrying" worsens alliance and fails clinically.',
    },

    // Mood & Mania (4)
    {
      id: 'q-c40-mood-gad-scope',
      category: 'Mood & Mania',
      promptText:
        'Outside of your health and that freckle, do you find yourself worrying constantly about finances, your kids\' school, driving, or everyday chores?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'No, almost all my worry is locked onto melanoma and my health.',
        open: 'Not really—before this started I was pretty laid-back about money, lesson plans, and daily life. Even now, 95% of my worry is strictly locked onto cancer and missing signs on my skin.',
      },
      revealedClues: [
        {
          id: 'clue-c40-narrow-worry',
          label: 'Anxiety restricted strictly to serious illness (rules out Generalized Anxiety Disorder)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-iad'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Illness-Specific Worry (IAD vs. GAD)',
      clinicalRationale:
        'Differentiates Illness Anxiety Disorder (health-restricted preoccupation) from Generalized Anxiety Disorder (broad multi-domain worry).',
    },
    {
      id: 'q-c40-mood-dep',
      category: 'Mood & Mania',
      promptText:
        'How have your overall mood, enjoyment of teaching, and sleep felt during these nine months?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I feel tense and stay up late searching online, though I still love teaching.',
        open: 'I get worn down from staying up until midnight Googling, yet once I walk into my AP History classroom and debate history with my students, I actually feel energized and happy until I look at my arm again.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms preserved mood reactivity and rules out a primary Major Depressive Episode.',
    },
    {
      id: 'q-c40-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had multi-day periods of feeling overly euphoric, talking unusually fast, or feeling rested on just a few hours of sleep?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never.',
        open: 'No, never—when I lose sleep it is purely from anxious searching, and I feel tired the next day.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out bipolar spectrum disorders.',
    },
    {
      id: 'q-c40-mood-lowyield',
      category: 'Mood & Mania',
      promptText:
        'Which specific SPF brand of sunscreen do you keep in your glove compartment?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'SPF 50 mineral lotion, not sure how that helps.',
        open: 'Just standard SPF 50—Wait, are you hinting I didn\'t use enough sunscreen?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential question wastes OSCE time and inadvertently triggers guilt over sun exposure.',
    },

    // Safety & Risk (4)
    {
      id: 'q-c40-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When the fear of cancer feels exhausting day after day, have you ever had thoughts of ending your life or wishing you weren\'t here?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      responses: {
        guarded:
          'No, definitely not—I am terrified of dying, I want to live.',
        open: 'Never—the whole irony is that I am terrified of dying early and missing my kids grow up. I have zero suicidal thoughts, intent, or plans.',
      },
      revealedClues: [
        {
          id: 'clue-c40-no-si',
          label: 'Denies suicidal ideation, intent, or plan (fear is centered on premature death)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Gives a small, self-aware half-smile noting the irony of fearing death so intensely.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide safety assessment in all outpatient psychiatric intakes.',
    },
    {
      id: 'q-c40-safety-excoriation',
      category: 'Safety & Risk',
      promptText:
        'When you check the spot so closely, have you ever scratched, picked, or tried to dig or cut the freckle out yourself?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-c40-safety-si'],
        hint: 'Complete the primary safety screen first.',
      },
      responses: {
        guarded: 'No, I never pick or cut at it—I am scared of hurting my skin.',
        open: 'Never—I only measure it gently with a ruler and take photos. I would never scratch or try to remove it myself.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out excoriation/self-inflicted skin injury or self-harm.',
    },
    {
      id: 'q-c40-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Are there any firearms or stockpiled prescription medications in your home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c40-safety-si'],
        hint: 'Ask suicidal ideation screening first.',
      },
      responses: {
        guarded: 'No firearms and no stockpiled medications.',
        open: 'No firearms at home, and only normal household Advil and allergy pills.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Standard lethal-means safety check.',
    },
    {
      id: 'q-c40-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What matters most to you right now—who keeps you grounded when anxiety spikes?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c40-safety-si'],
        hint: 'Assess suicidal ideation before protective factors.',
      },
      responses: {
        guarded: 'My husband Eric, our two teenagers, and my students.',
        open: 'My husband Eric, our fourteen- and sixteen-year-old kids, and coaching the school debate team—I love my life and just want my peace of mind back.',
      },
      revealedClues: [
        {
          id: 'clue-c40-protective',
          label: 'Strong protective anchors: supportive spouse, teenage children, teaching career',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms strong protective factors and low-risk outpatient profile.',
    },

    // Psychosis & Trauma (5)
    {
      id: 'q-c40-psych-insight',
      category: 'Psychosis & Trauma',
      promptText:
        'In your calmer moments, do you believe it is 100% certain the biopsies were faked or wrong, or can part of you see that your mind might be exaggerating the risk?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c40-hpi-open'],
        minRapport: 52,
        hint: 'Build initial rapport (52+) and open her story first.',
      },
      responses: {
        guarded:
          'Logically I know two dermatologists are probably right, I just cannot shake the "what if."',
        open: 'Logically, I know two board-certified dermatologists and a benign pathology report are 99.9% likely right—nobody is conspiring or faking labs. My brain just gets hijacked by the 0.1% "what if" until I panic.',
      },
      revealedClues: [
        {
          id: 'clue-c40-fair-insight',
          label: 'Intact non-delusional insight (acknowledges doctors likely right; rules out Delusional Disorder)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-iad'],
          rulesOutDiagnoses: ['dx-delusional-somatic'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Sighs and nods honestly, admitting her brain gets hijacked by the 0.1% "what if."',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Non-Delusional Insight (IAD vs. Somatic Delusion)',
      clinicalRationale:
        'Critical differential pivot: patients with Illness Anxiety Disorder recognize the possibility that their fear is exaggerated, whereas Delusional Disorder (Somatic Type) involves fixed unshakeable conviction.',
    },
    {
      id: 'q-c40-psych-ocd-diff',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you have other repetitive rituals unrelated to health—like counting, checking locks, symmetry, or intrusive taboo thoughts?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, none of those—only checking my skin and medical articles.',
        open: 'Not at all—I never check locks or stoves repeatedly, no counting or contamination fears. Every single ritual is strictly tied to checking this freckle.',
      },
      revealedClues: [
        {
          id: 'clue-c40-no-ocd',
          label: 'No non-health obsessions or compulsions (favors IAD over OCD)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-iad'],
          rulesOutDiagnoses: ['dx-ocd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes illness-focused checking in Illness Anxiety Disorder from broader obsessive-compulsive themes in OCD.',
    },
    {
      id: 'q-c40-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever heard voices, seen things others could not, or felt strange sensations crawling under your skin?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never.',
        open: 'No hallucinations or weird skin crawling sensations at all.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out tactile/formication hallucinations or psychotic disorders.',
    },
    {
      id: 'q-c40-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you experienced personal life-threatening trauma in the past that causes flashbacks or nightmares?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No personal violence or trauma, just losing my cousin\'s friend to cancer.',
        open: 'No personal trauma—watching my cousin\'s friend pass away at forty-one shocked me deeply because she was near my age, though I do not have PTSD flashbacks.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Contextualizes health-threat salience without misclassifying as PTSD.',
    },
    {
      id: 'q-c40-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you seeing cancer cells moving underneath your skin right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'What? No—of course I cannot see microscopic cells.',
        open: 'No, I am a history teacher, not delusional—asking it like that makes me feel mocked.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Conflating health anxiety with visual hallucinations alienates patients.',
    },

    // Medical & Substance (4)
    {
      id: 'q-c40-med-records',
      category: 'Medical & Substance',
      promptText:
        'Can you walk me through the exact dermatology exams, pathology results, and bloodwork you have had over the past nine months?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Two dermoscopies, one benign nevus shave check, and normal CBC/CMP three months ago.',
        open: 'Dermoscopy in August and November both read benign junctional nevus, a shallow shave check in November came back completely benign with zero atypia, and my CBC, CMP, and TSH in December were totally normal.',
      },
      revealedClues: [
        {
          id: 'clue-c40-benign-workup',
          label: 'Benign pathology, x2 normal dermoscopy, and normal CBC/CMP/TSH documented',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-iad'],
          rulesOutDiagnoses: ['dx-ssd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies thorough prior medical clearance so the clinician avoids ordering redundant invasive tests.',
    },
    {
      id: 'q-c40-med-substances',
      category: 'Medical & Substance',
      promptText:
        'How much caffeine, alcohol, cannabis, or stimulant medication do you use day to day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'One cup of coffee in the morning, rare wine, no drugs.',
        open: 'One cup of coffee at 7 a.m., maybe half a glass of wine once a month, and zero cannabis, nicotine, or stimulants.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out caffeine/stimulant-induced anxiety amplification.',
    },
    {
      id: 'q-c40-med-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily prescriptions, supplements, or have you ever tried an SSRI for anxiety?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No daily meds, never tried anxiety medication.',
        open: 'No prescriptions at all—just vitamin D—and I have never tried therapy or an SSRI before.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes treatment-naive baseline for CBT and optional SSRI discussion.',
    },
    {
      id: 'q-c40-med-biopsy-trap',
      category: 'Medical & Substance',
      promptText:
        'To give you true peace of mind today, would you like me to ask radiology for a whole-body PET-CT scan and a third biopsy?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'Yes please—Wait, my PCP said PET scans have radiation and won\'t fix the worry.',
        open: 'Honestly, part of me wants to say yes, even though deep down I know a PET scan would only calm me down for two days before I worried about the radiation itself.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Promising unindicated high-radiation imaging or repeat biopsies worsens iatrogenic risk and reinforces health-anxiety reassurance loops.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-c40-fam-impact',
      category: 'Psychosocial & Family',
      promptText:
        'How has all this checking, googling, and medical appointments been affecting your marriage, family time, and finances?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'We spent a lot on copays, and my husband gets frustrated repeating that I am healthy.',
        open: 'I have spent over $1,400 on out-of-pocket dermatology copays, I duck into the faculty bathroom between classes to check my arm, and my husband Eric and I argue because no matter how many times he reassures me, I ask him again an hour later.',
      },
      revealedClues: [
        {
          id: 'clue-c40-functional-toll',
          label: '$1,400+ copays, school-day checking, and marital strain from reassurance loops',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-iad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Looks rueful when acknowledging how repetitive reassurance asks strain her marriage.',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents functional/relational impairment and interpersonal reassurance loops that family-inclusive CBT can break.',
    },
    {
      id: 'q-c40-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your immediate family have a history of melanoma, or a history of anxiety disorders?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No skin cancer in my family; my dad had generalized anxiety.',
        open: 'Zero melanoma or serious skin cancer in my parents or siblings, though my dad struggled with chronic worry and was treated successfully with CBT in his forties.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies absence of familial melanoma risk while noting positive familial response to CBT.',
    },
    {
      id: 'q-c40-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Would your husband Eric be open to joining a session later if it helped both of you handle those reassurance moments differently?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'Yes, he really wants to help without making things worse.',
        open: 'Definitely—Eric actually asked how he is supposed to respond when I hold out my arm for the fifth time in an evening without feeding the panic.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Engages spouse as a supportive ally in fading unhelpful reassurance loops.',
    },
    {
      id: 'q-c40-fam-cbt-openness',
      category: 'Psychosocial & Family',
      promptText:
        'If we kept regular scheduled check-ins with your primary doctor while working on skills to calm the checking cycle, how would that feel?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Knowing my doctor is still keeping scheduled eye checks helps me feel safer trying therapy.',
        open: 'Honestly, knowing my primary doctor will still do regular scheduled annual skin checks—rather than abandoning my physical health—makes me feel much safer trying CBT for the anxiety cycle.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses readiness for evidence-based collaborative primary care + CBT management.',
    },
  ],
};
