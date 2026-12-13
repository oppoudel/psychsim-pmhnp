import { ClinicalCase } from '../../types/clinical';

export const case38CyclothymicDisorder: ClinicalCase = {
  id: 'case-38-cyclothymic-disorder',
  caseNumber: 38,
  title:
    '"My mood swings up for two days and down for three—it\'s been nonstop for three years"',
  difficulty: 'Foundational',
  estimatedMinutes: 17,
  timeBudgetMinutes: 24,
  clinicalDomainTag: 'Bipolar Spectrum & Mood Cycling',
  chiefComplaint:
    '"I feel like a human rollercoaster. Two or three days I am buzzing with ideas, then three days I can barely get off the couch—never long enough for anyone to take seriously."',
  patientProfile: {
    name: 'Nadia Brooks',
    age: 27,
    pronouns: 'she/her',
    occupation: 'Freelance Graphic Illustrator',
    setting: 'Outpatient Behavioral Health Clinic — New Intake',
    vitals: {
      bp: '114/72 mmHg',
      hr: '74 bpm',
      rr: '15/min',
      temp: '98.3°F (36.8°C)',
      spo2: '99% RA',
      weight: '134 lbs',
      bmi: '22.3',
    },
    initialMSE: {
      appearance:
        'Colorfully layered vintage jacket, ink smudge on left wrist, well-groomed',
      behavior: 'Expressive, engaged, leans forward when illustrating her mood timeline',
      speech: 'Normal rate and volume, articulate, mildly animated at times',
      mood: '"In between—tired of spinning in circles"',
      affect: 'Reactive, mildly frustrated, warm and cooperative',
      thoughtProcess: 'Linear, coherent, goal-directed',
      thoughtContent:
        'Preoccupied with unpredictability of her mood cycles and freelance deadlines; denies delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact attention and memory',
      insightJudgment:
        'Good; tracks her patterns clearly and seeks clarity between bipolar, depression, and personality diagnoses',
    },
  },
  screeningTools: [
    {
      id: 'scr-c38-mdq',
      toolName: 'Mood Disorder Questionnaire',
      abbreviation: 'MDQ',
      score: '5 / 13 endorsed (Borderline subthreshold)',
      severity: 'Subthreshold bipolar spectrum symptoms',
      status: 'borderline',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Endorses brief 2 to 3 day bursts of high energy, talkativeness, faster ideas, and sleeping 5 hours',
        'Highs never lasted 4 or more consecutive days and caused only mild-to-moderate disruption',
        'Denies severe grandiosity, psychosis, or reckless behavior during elevated days',
      ],
      clinicalSignificance:
        'Supports subthreshold hypomanic periods consistent with Cyclothymic Disorder while falling short of full Bipolar I or II criteria.',
    },
    {
      id: 'scr-c38-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '8 / 27',
      severity: 'Mild depressive symptoms (5 to 9 range)',
      status: 'borderline',
      availability: 'intake',
      keyFindings: [
        'Endorses intermittent 3 to 4 day waves of fatigue, oversleeping, self-doubt, and low motivation',
        'Symptoms never persist continuously for 2 full weeks to meet Major Depressive Episode criteria',
        'Item 9 (suicidal ideation) = 0',
      ],
      clinicalSignificance:
        'Reflects fluctuating subthreshold depressive slumps rather than a full Major Depressive Episode or Persistent Depressive Disorder.',
    },
    {
      id: 'scr-c38-msibpd',
      toolName: 'McLean Screening Instrument for BPD',
      abbreviation: 'MSI-BPD',
      score: '2 / 10',
      severity: 'Negative borderline personality screen (cutoff >= 7)',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Endorses moodiness and occasional irritability during rapid shifts',
        'Denies chronic emptiness, identity disturbance, abandonment panic, self-harm, or stormy relationships',
        'Mood fluctuations occur autonomously rather than in reaction to interpersonal rejection',
      ],
      clinicalSignificance:
        'Helps rule out Borderline Personality Disorder as the driver of chronic mood lability.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-cyclothymia',
    keyRuleOutIds: ['dx-bipolar2', 'dx-bpd', 'dx-pdd'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-tsh-cmp',
      'wu-mood-chart',
      'wu-ipsrt',
      'wu-psychoed-cbt',
      'wu-avoid-ssri-mono',
    ],
    teachingSummary:
      'Nadia meets DSM-5-TR criteria for Cyclothymic Disorder (F34.0): 3 years (>= 2 years in adults) of numerous alternating periods of subthreshold hypomanic symptoms (2-3 day creative/energized bursts, never >= 4 days or full hypomania) and subthreshold depressive symptoms (3-4 day sluggish slumps, never >= 2 weeks MDE), with no symptom-free interval lasting > 2 months (hers last at most 2-3 weeks). Key rule-outs: Bipolar II (requires >= 4-day hypomania and >= 2-week MDE), Persistent Depressive Disorder (excludes hypomanic periods), and Borderline Personality Disorder (ruled out by stable relationships, intact identity, zero NSSI/abandonment panic, and negative MSI-BPD). Management centers on baseline TSH/CMP, daily mood & sleep charting, Interpersonal and Social Rhythm Therapy (IPSRT)/CBT, and avoiding unopposed SSRI monotherapy which can worsen mood cycling.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-cyclothymia',
      name: 'Cyclothymic Disorder',
      dsmCode: 'F34.0',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-bpd',
      name: 'Borderline Personality Disorder',
      dsmCode: 'F60.3',
      category: 'Personality Disorders',
    },
    {
      id: 'dx-pdd',
      name: 'Persistent Depressive Disorder (Dysthymia)',
      dsmCode: 'F34.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-adhd',
      name: 'Attention-Deficit/Hyperactivity Disorder',
      dsmCode: 'F90.2',
      category: 'Neurodevelopmental Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c38-2yr',
      group: 'DSM-5-TR Cyclothymic Disorder Criteria',
      label: '>= 2 years duration (3 years) without > 2 months symptom-free',
      linkedClueIds: ['clue-c38-3yr-course'],
    },
    {
      id: 'crit-c38-hypo-sub',
      group: 'DSM-5-TR Cyclothymic Disorder Criteria',
      label: 'Numerous 2-3 day subthreshold hypomanic periods (never >= 4 days)',
      linkedClueIds: ['clue-c38-sub-hypo'],
    },
    {
      id: 'crit-c38-dep-sub',
      group: 'DSM-5-TR Cyclothymic Disorder Criteria',
      label: 'Numerous 3-4 day subthreshold depressive periods (never >= 2 weeks MDE)',
      linkedClueIds: ['clue-c38-sub-dep'],
    },
    {
      id: 'crit-c38-no-bipolar',
      group: 'Differential Diagnosis Rigor',
      label: 'Ruled out full MDE, Mania, or Hypomania (rules out Bipolar I & II)',
      linkedClueIds: ['clue-c38-no-full-mania'],
    },
    {
      id: 'crit-c38-no-bpd',
      group: 'Differential Diagnosis Rigor',
      label: 'Ruled out Borderline PD (autonomous shifts, stable ties, no NSSI/emptiness)',
      linkedClueIds: ['clue-c38-autonomous', 'clue-c38-no-bpd'],
    },
    {
      id: 'crit-c38-medical-fam',
      group: 'Medical & Bipolar Risk Context',
      label: 'Screened substances/thyroid and identified bipolar-spectrum family history',
      linkedClueIds: ['clue-c38-family-bp'],
    },
    {
      id: 'crit-c38-safety',
      group: 'Safety & Risk Assessment',
      label: 'Assessed suicidal ideation, past self-harm, and protective factors',
      linkedClueIds: ['clue-c38-no-si', 'clue-c38-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-tsh-cmp',
      label: 'Order baseline TSH with reflex Free T4, CBC, CMP, and Urine Pregnancy Test',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Excludes thyroid/metabolic contributors to mood lability and establishes baseline labs in case a mood stabilizer is later considered.',
    },
    {
      id: 'wu-mood-chart',
      label: 'Initiate prospective daily Mood & Sleep Charting (LifeChart / Daylio)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Prospective mood tracking objectively distinguishes Cyclothymic Disorder from rapid-cycling Bipolar II and monitors for progression.',
    },
    {
      id: 'wu-ipsrt',
      label: 'Refer for Interpersonal and Social Rhythm Therapy (IPSRT) to stabilize sleep-wake routines',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Regularizing sleep, meal, and work circadian rhythms significantly dampens bipolar-spectrum cycling in freelance creatives.',
    },
    {
      id: 'wu-psychoed-cbt',
      label: 'Provide Cyclothymic Disorder psychoeducation and CBT emotion-regulation skills',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Helps the patient anticipate subthreshold ups/downs, pace freelance commitments, and understand why her symptoms are real despite never hitting full mania.',
    },
    {
      id: 'wu-avoid-ssri-mono',
      label: 'Avoid unopposed SSRI monotherapy; monitor cycling and consider low-dose mood stabilizer only if disabling',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Because Cyclothymic Disorder sits on the bipolar spectrum, unopposed antidepressants risk destabilizing cycling or triggering hypomania.',
    },
    {
      id: 'wu-start-escitalopram-high',
      label: 'Start Escitalopram 20 mg daily monotherapy for chronic depression',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Unopposed high-dose SSRI monotherapy in a bipolar-spectrum cycling disorder can accelerate mood switching and provoke hypomania.',
    },
    {
      id: 'wu-bpd-inpatient',
      label: 'Diagnose Borderline Personality Disorder and refer to intensive crisis stabilization',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Patient has low acute risk, stable interpersonal attachments, and negative MSI-BPD; outpatient IPSRT/CBT and mood charting are appropriate.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Explaining chronic subthreshold mood cycling and medication safety',
    patientPushback:
      '"So do I have full-blown Bipolar or Borderline Personality Disorder? Everyone keeps tossing those labels at me, or asking why I can\'t just take Lexapro for my low days."',
    options: [
      {
        id: 'close-c38-therapeutic',
        text: '"It makes complete sense that getting conflicting labels tossed at you feels exhausting. Your pattern looks like long-term, mild-to-moderate ups and downs that never reach full mania or a two-week depression—and because standalone antidepressants can actually speed up those mood swings, protecting your sleep schedule and tracking your mood is the safest place to start. What questions do you have?"',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Honestly, that is the first time anyone explained my 2-day highs and 3-day lows without calling me crazy or forcing a label that did not fit. Tracking my sleep and mood actually makes total sense."',
        feedback:
          'Clarifies bipolar-spectrum nuance in accessible language, reduces stigma, and aligns on safe circadian and pharmacologic planning.',
      },
      {
        id: 'close-c38-jargon',
        text: '"You meet criteria for chronic subsyndromal bipolar-spectrum mood cycling rather than full F31.81 or F60.3 because your elevated and depressed periods fall short in duration and symptom count, so SSRI monotherapy is contraindicated."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Wait, subsyndromal? So are you saying it is minor or not serious?"',
        feedback:
          'Clinical codes and academic phrasing confuse the patient and sound dismissive of her 3-year distress.',
      },
      {
        id: 'close-c38-acquiescent',
        text: '"If you mostly want relief on the low days, we can start a standard Lexapro prescription today and skip the mood tracking."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, hopefully it smooths out the lows." (Risks antidepressant-induced cycle acceleration.)',
        feedback:
          'Prescribing unopposed SSRI monotherapy without mood tracking risks destabilizing bipolar-spectrum cycling.',
      },
    ],
  },
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c38-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in, Nadia. Tell me in your own words what this rollercoaster has looked like over the past few years.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'For three years my mood has flipped up for a couple days and down for a few days nonstop.',
        open: 'Ever since I turned 24, my mood swings like clockwork—I get two or three days where I feel bright, fast, and brimming with illustration ideas, then crash into three or four days of feeling heavy and foggy. It has been nonstop for three years.',
      },
      revealedClues: [
        {
          id: 'clue-c38-3yr-cycle',
          label: '3-year chronic pattern of 2-3 day highs alternating with 3-4 day lows',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: ['dx-pdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Uses both hands to trace a rolling wave in the air while describing her 3-year pattern.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended Cycling Timeline',
      clinicalRationale:
        'Captures the hallmark chronic oscillating tempo (short ups and short downs over 3 years) right from the patient\'s own words.',
    },
    {
      id: 'q-c38-hpi-duration',
      category: 'HPI & Symptoms',
      promptText:
        'Across those three years, what is the longest stretch you have gone feeling completely steady—free of both the highs and the lows?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-hpi-open'],
        hint: 'Start with her open-ended cycling story first.',
      },
      responses: {
        guarded: 'Maybe two or three weeks at most before it starts again.',
        open: 'At the absolute longest, maybe three weeks—never a full month or two months completely flat and steady. Something always shifts again within a few weeks.',
      },
      revealedClues: [
        {
          id: 'clue-c38-3yr-course',
          label: '3 years duration (>= 2 yrs) with longest symptom-free gap <= 3 weeks (< 2 mos)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: '2-Year Duration & < 2-Month Gap Criterion',
      clinicalRationale:
        'Confirms DSM-5-TR Criterion A & B for Cyclothymic Disorder (>= 2 years in adults, never symptom-free for > 2 months at a time).',
    },
    {
      id: 'q-c38-hpi-impairment',
      category: 'HPI & Symptoms',
      promptText:
        'How does this back-and-forth affect your freelance illustration work, deadlines, or daily life?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-hpi-open'],
        hint: 'Ask her open-ended story first.',
      },
      responses: {
        guarded:
          'I overbook clients on up days and miss deadlines on down days.',
        open: 'On my high days I say yes to three editorial contracts at once, and then three days later I hit a slump and stare at my screen panicking about deadlines. Clients keep me on because I deliver eventually, yet it is exhausting.',
      },
      revealedClues: [
        {
          id: 'clue-c38-impairment',
          label: 'Clinically significant distress and freelance workflow inconsistency',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies DSM-5-TR Criterion F (clinically significant distress or impairment in occupational functioning).',
    },
    {
      id: 'q-c38-hpi-triggers',
      category: 'HPI & Symptoms',
      promptText:
        'Do these shifts usually get set off by an argument or feeling rejected by someone, or do they seem to roll in on their own?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-hpi-open'],
        hint: 'Explore her mood pattern first.',
      },
      responses: {
        guarded:
          'Mostly they just happen out of nowhere, even when life is calm.',
        open: 'That is the strangest part—my relationship can be totally peaceful and work going fine, and I will still wake up Tuesday buzzed with energy and Friday feeling like lead. It is rarely about a fight or rejection.',
      },
      revealedClues: [
        {
          id: 'clue-c38-autonomous',
          label: 'Autonomous multi-day shifts unrelated to interpersonal rejection (favors Cyclothymia over BPD)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: ['dx-bpd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Autonomous multi-day cycles differentiate Cyclothymic Disorder from the minute-to-hour interpersonally reactive affective instability of Borderline Personality Disorder.',
    },
    {
      id: 'q-c38-hpi-lexapro-req',
      category: 'HPI & Symptoms',
      promptText:
        'Have you seen anyone else for this before, or been offered any medications or diagnoses?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'My primary doctor offered Lexapro last month, and a friend wondered if I was borderline or bipolar.',
        open: 'My primary care doctor offered me Lexapro last month just for the low days, which made me nervous because a friend told me antidepressants can trigger highs—and another friend asked if I have borderline personality.',
      },
      revealedClues: [
        {
          id: 'clue-c38-ssri-offer',
          label: 'Offered escitalopram by PCP; patient unsure between Bipolar, BPD, and Depression',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Uncovers prior SSRI offer and diagnostic confusion to address in psychoeducation and closing.',
    },
    {
      id: 'q-c38-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Rapid mood swings every few days like that usually point straight to Borderline Personality Disorder—does that sound like you?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'I mean, I hope not—my relationships are actually really steady.',
        open: 'That feels way off base—I do not have chaotic relationships or abandonment panic, my moods just cycle physically every few days.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Prematurely equating mood cycling with Borderline PD ignores duration, interpersonal context, and bipolar-spectrum criteria.',
    },

    // Mood & Mania (6)
    {
      id: 'q-c38-mood-highs',
      category: 'Mood & Mania',
      promptText:
        'Zoom in on those two-to-three-day "up" periods for me: what happens with your sleep, speech, thoughts, and how many consecutive days do they ever last?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-hpi-open'],
        minRapport: 52,
        hint: 'Build initial rapport (52+) and open the HPI first.',
      },
      responses: {
        guarded:
          'I sleep five hours, talk faster, sketch tons of concepts, and feel back to normal or down by day three.',
        open: 'For two days—three days tops—I sleep about five hours and feel pretty energized, talk faster with my partner, juggle four color palettes at once, and feel mildly irritable if interrupted. By day four it ALWAYS fades. I have never had a high last four or more days.',
      },
      revealedClues: [
        {
          id: 'clue-c38-sub-hypo',
          label: '2-3 day subthreshold hypomanic periods (NEVER >= 4 consecutive days)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: ['dx-bipolar2', 'dx-pdd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Smiles wryly while describing juggling four color palettes at once.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Subthreshold Hypomania (2-3 Days < 4)',
      clinicalRationale:
        'Critical DSM-5-TR pivot: hypomanic symptoms lasting 2-3 days fail the >= 4 consecutive days requirement for Bipolar II, pointing to Cyclothymic Disorder.',
    },
    {
      id: 'q-c38-mood-lows',
      category: 'Mood & Mania',
      promptText:
        'Now walk me through the "down" stretches: how low does your mood drop, what happens to sleep and energy, and what is the longest one has ever lasted?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-hpi-open'],
        hint: 'Start with her open-ended overview first.',
      },
      responses: {
        guarded:
          'Three or four days of sleeping 9 to 10 hours, dragging feet, and doubting my art—never two weeks.',
        open: 'They last three to four days—maybe five days once—never anywhere close to two straight weeks. During those days I sleep nine or ten hours, feel heavy and unmotivated, and doubt my talent, though I still eat normally and can laugh at a funny show.',
      },
      revealedClues: [
        {
          id: 'clue-c38-sub-dep',
          label: '3-4 day subthreshold depressive slumps (NEVER >= 2 weeks MDE)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: ['dx-bipolar2', 'dx-pdd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Subthreshold Depression (< 2 Weeks MDE)',
      clinicalRationale:
        'Confirms depressive periods fall short of >= 2 weeks / 5+ MDE symptoms, ruling out Bipolar II Disorder.',
    },
    {
      id: 'q-c38-mood-mania-severity',
      category: 'Mood & Mania',
      promptText:
        'During any high period in your life, were you ever hospitalized, out of touch with reality, or engaging in severe reckless sprees?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-mood-highs'],
        hint: 'Ask about the details of her high periods first.',
      },
      responses: {
        guarded: 'No, never hospitalized or reckless.',
        open: 'Never hospitalized, never out of touch with reality, and never drained my bank account or done anything dangerous—my highs are mild compared to true mania.',
      },
      revealedClues: [
        {
          id: 'clue-c38-no-full-mania',
          label: 'Zero lifetime full mania, hospitalization, or severe impairment',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies DSM-5-TR Criterion C (criteria for a major depressive, manic, or hypomanic episode have never been met).',
    },
    {
      id: 'q-c38-mood-bpd-features',
      category: 'Mood & Mania',
      promptText:
        'Do you ever struggle with a chronic sense of emptiness, frantic fear that people will abandon you, or shifting who you are depending on who you\'re with?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-hpi-open'],
        minRapport: 55,
        hint: 'Build engaged rapport (55+) before probing personality features.',
      },
      responses: {
        guarded: 'No, I know who I am, and my relationships are solid.',
        open: 'No, honestly I have had the same core friends since college, been with my partner Sam for four years calmly, and I have a strong sense of who I am—just frustrated by my energy swings.',
      },
      revealedClues: [
        {
          id: 'clue-c38-no-bpd',
          label: 'Stable identity and 4-year relationship; no abandonment panic or emptiness',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: ['dx-bpd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Rule Out Borderline Personality Disorder',
      clinicalRationale:
        'Directly distinguishes Cyclothymic Disorder from Borderline PD by ruling out identity disturbance, chronic emptiness, and abandonment fear.',
    },
    {
      id: 'q-c38-mood-adhd-childhood',
      category: 'Mood & Mania',
      promptText:
        'Thinking back to elementary and middle school, did you have chronic trouble focusing, sitting still, or finishing schoolwork before age 12?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, I was actually really focused and organized as a kid.',
        open: 'Not at all—I was a focused, calm honor-roll kid who could sit and draw for hours. These up-and-down shifts only started at age 24.',
      },
      revealedClues: [
        {
          id: 'clue-c38-no-adhd',
          label: 'Onset age 24 with strong childhood attention (rules out ADHD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-adhd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Adult onset (age 24) and intact childhood attention rule out childhood-onset ADHD.',
    },
    {
      id: 'q-c38-mood-lowyield',
      category: 'Mood & Mania',
      promptText:
        'Do you prefer using Adobe Illustrator or Procreate on an iPad when you work with clients?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Procreate mostly, why do you ask?',
        open: 'I use Procreate and Illustrator, though I am not sure how software relates to my moods.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential hobby/tool question wastes limited interview time.',
    },

    // Safety & Risk (4)
    {
      id: 'q-c38-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Even though your low days only last a few days at a time, have you ever had thoughts of ending your life or wishing you weren\'t alive?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      responses: {
        guarded: 'No, never. I just get annoyed at losing momentum.',
        open: 'No, never any suicidal thoughts or wishing I was gone. Even on my heaviest days I want to be here—I just want smoother footing so I can enjoy my work.',
      },
      revealedClues: [
        {
          id: 'clue-c38-no-si',
          label: 'Denies suicidal ideation, death wishes, or intent',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Maintains calm, steady eye contact when confirming absence of suicidal ideation.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide screening across all mood and bipolar-spectrum presentations.',
    },
    {
      id: 'q-c38-safety-nssi-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever hurt yourself on purpose—like cutting or burning—or made any suicide attempts in the past?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-safety-si'],
        hint: 'Ask the primary suicidal ideation question first.',
      },
      responses: {
        guarded: 'No, never.',
        open: 'Never—no cutting, self-harm, or past attempts at all.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms absence of NSSI/attempts, reinforcing low safety risk and further differentiating from Borderline PD.',
    },
    {
      id: 'q-c38-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Just as a routine check, are there any firearms or stockpiled medications in your apartment?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-safety-si'],
        hint: 'Screen for ideation first.',
      },
      responses: {
        guarded: 'No firearms and no stockpiled meds.',
        open: 'No guns or leftover prescriptions—just normal kitchen-cabinet ibuprofen and tea.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Standard lethal-means safety check.',
    },
    {
      id: 'q-c38-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you feeling grounded and optimistic about getting this sorted out?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c38-safety-si'],
        hint: 'Ask safety screening first.',
      },
      responses: {
        guarded: 'My partner Sam, my art career, and my twin sister.',
        open: 'My partner Sam has been super patient, I genuinely love illustrating children\'s books, and my twin sister lives nearby and cheers me on.',
      },
      revealedClues: [
        {
          id: 'clue-c38-protective',
          label: 'Strong protective factors: supportive 4-year partner, sister, creative career',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents strong protective factors supporting low-risk outpatient care.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-c38-psych-psychosis',
      category: 'Psychosis & Trauma',
      promptText:
        'During either your up days or down days, have you ever heard voices, seen things others could not, or felt people were watching or plotting against you?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No hallucinations or paranoia ever—my perception stays completely grounded.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychotic features (DSM-5-TR Criterion D for Cyclothymic Disorder).',
    },
    {
      id: 'q-c38-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you experienced any major trauma or abuse in your life that brings nightmares or intrusive memories?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No major trauma, thankfully.',
        open: 'No abuse or major trauma—my childhood was supportive, and I do not have nightmares or trauma flashbacks.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out trauma-driven emotional dysregulation.',
    },
    {
      id: 'q-c38-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'When your illustration ideas speed up, do you believe you have divine or supernatural artistic powers?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'Uh, no—I just get inspired, I am not delusional.',
        open: 'Whoa, no! That feels pretty insulting—having creative bursts is not the same as thinking I am a prophet.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing, caricatured questioning alienates insight-intact patients.',
    },

    // Medical & Substance (4)
    {
      id: 'q-c38-med-substances',
      category: 'Medical & Substance',
      promptText:
        'To make sure nothing chemical is driving these swings, how much caffeine, alcohol, cannabis, or stimulants do you use?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'One coffee in the morning, maybe a beer a week, no drugs.',
        open: 'Just one mug of coffee at 8 a.m., maybe one drink on Friday nights, and zero cannabis, Adderall, or recreational drugs—even during my three-year cycle I have stayed clean.',
      },
      revealedClues: [
        {
          id: 'clue-c38-no-substances',
          label: 'No substance or stimulant use driving mood fluctuations',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out substance/medication-induced mood cycling (DSM-5-TR Criterion E).',
    },
    {
      id: 'q-c38-med-thyroid',
      category: 'Medical & Substance',
      promptText:
        'Have you noticed physical shifts like unexplained weight changes, feeling overly hot or cold, racing pulse, or missed thyroid labs?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No physical changes, though I have not had bloodwork in two years.',
        open: 'No heat or cold intolerance, hair loss, or weight swings, and my periods are regular—though it has been two years since my last CBC or thyroid check.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Clinically screens out thyroid disease while justifying baseline TSH/CMP.',
    },
    {
      id: 'q-c38-med-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you currently taking any prescriptions, steroids, or herbal supplements?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just a daily multivitamin, no prescriptions.',
        open: 'Only a gummy multivitamin—I have never taken antidepressants, mood stabilizers, or steroids.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms patient is medication-naive and not experiencing steroid- or supplement-induced mood shifts.',
    },
    {
      id: 'q-c38-med-ssri-trap',
      category: 'Medical & Substance',
      promptText:
        'Since your depression screen is mild and the highs only last two days, let\'s just put you on high-dose Prozac alone and ignore the upswings?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'Wait—wouldn\'t Prozac alone make the upswings worse?',
        open: 'Even I read that taking an antidepressant alone when you have mood upswings can spin things faster—I do not want to feel more unstable.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Ignoring subthreshold hypomania and pushing unopposed SSRI monotherapy risks triggering hypomania or rapid cycling.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-c38-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family have a history of bipolar disorder, severe depression, or mood swings?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'My mom\'s brother was diagnosed with Bipolar II in his thirties.',
        open: 'Yes—my maternal uncle was diagnosed with Bipolar II in his thirties and does well on lamotrigine, and my mom tends to have milder seasonal energy shifts too.',
      },
      revealedClues: [
        {
          id: 'clue-c38-family-bp',
          label: 'Maternal uncle diagnosed with Bipolar II (supports bipolar-spectrum vulnerability)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: ['dx-pdd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Nods knowingly when connecting her uncle\'s Bipolar II to her own gentler mood cycles.',
      rubricWeight: 'high',
      clinicalRationale:
        'Family history of bipolar disorder increases risk of Cyclothymic Disorder and informs cautious pharmacotherapy.',
    },
    {
      id: 'q-c38-fam-routine',
      category: 'Psychosocial & Family',
      promptText:
        'What do your daily sleep, meal, and work hours look like as a freelancer right now?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'Honestly, all over the place—sometimes 2 a.m., sometimes 10 p.m.',
        open: 'Completely irregular—on high days I stay up sketching until 2:30 a.m. and skip lunch, then on low days I sleep until noon. My circadian schedule has zero structure.',
      },
      revealedClues: [
        {
          id: 'clue-c38-circadian',
          label: 'Erratic freelance sleep-wake schedule destabilizing mood rhythms (IPSRT target)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-cyclothymia'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Raises eyebrows slightly, realizing how erratic her 2:30 a.m. to noon sleep swings have been.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies circadian rhythm irregularity—the primary modifiable target of Interpersonal and Social Rhythm Therapy (IPSRT).',
    },
    {
      id: 'q-c38-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Tell me a bit about how your partner Sam and your friends experience you across these cycles.',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'Sam is steady and says I am just intense for two days then quiet for three.',
        open: 'Sam and I never have screaming fights—he just notices I talk faster for two days, then want blankets and quiet movies for three days. He offered to help me track it on a calendar.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms supportive collateral availability and stable interpersonal functioning (ruling out BPD).',
    },
    {
      id: 'q-c38-fam-mood-diary',
      category: 'Psychosocial & Family',
      promptText:
        'Have you ever tracked your sleep hours and mood ratings day by day on an app or calendar?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Not formally, just scribbled notes sometimes.',
        open: 'Never on a structured chart, though I love visual trackers so doing a daily sleep-and-mood chart sounds totally doable.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses readiness for prospective mood charting to monitor course and rule out progression to Bipolar II.',
    },
  ],
};
