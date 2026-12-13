import { ClinicalCase } from '../../types/clinical';

export const case52LithiumToxicity: ClinicalCase = {
  id: 'case-52-lithium-toxicity',
  caseNumber: 52,
  title:
    '"I\'ve had a stomach bug, took ibuprofen for body aches, and now I can\'t walk straight"',
  difficulty: 'Complex',
  estimatedMinutes: 17,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Mood Stabilizer Toxicology & Drug Interactions',
  chiefComplaint:
    '"I\'ve had a stomach bug since Tuesday, took ibuprofen for the body aches, and since this morning my words are slurring and I can\'t walk straight."',
  patientProfile: {
    name: 'Robert Vance',
    age: 51,
    pronouns: 'he/him',
    occupation: 'High School History Teacher',
    setting: 'Outpatient Behavioral Health Urgent Visit — Unsteady & Nauseated',
    vitals: {
      bp: '102/64 mmHg (orthostatic drop from 126/78)',
      hr: '104 bpm',
      rr: '18/min',
      temp: '98.6°F (37.0°C)',
      spo2: '99% RA',
      weight: '176 lbs (down 6 lbs in 4 days)',
      bmi: '25.2',
    },
    initialMSE: {
      appearance: 'Pale, dry mucous membranes, fatigued, gripping exam table edge for balance',
      behavior: 'Mild psychomotor slowing; prominent coarse bilateral resting/postural hand tremor; broad-based unsteady gait',
      speech: 'Noticeably slurred (dysarthric), mildly slowed cadence, normal volume',
      mood: '"Exhausted and dizzy"',
      affect: 'Fatigued, mildly blunted, anxious about balance',
      thoughtProcess: 'Mildly slowed latency, occasionally loses thread mid-sentence, redirectable',
      thoughtContent: 'Preoccupied with nausea and imbalance; denies suicidal intent or delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert to person and place; mild inattention on serial subtractions and mildly slowed recall',
      insightJudgment: 'Fair; realizes something is wrong physically but unaware lithium + dehydration + ibuprofen caused toxicity',
    },
  },
  screeningTools: [
    {
      id: 'scr-c52-ymrs',
      toolName: 'Young Mania Rating Scale',
      abbreviation: 'YMRS',
      score: '3 / 60',
      severity: 'Euthymic (no active mania or hypomania)',
      status: 'negative',
      availability: 'orderable',
      keyFindings: [
        'Speech is slowed and slurred (dysarthria) rather than rapid or pressured',
        'No grandiosity, decreased need for sleep, or flight of ideas',
        'Patient reports stable mood for 6 years prior to current 4-day stomach illness',
      ],
      clinicalSignificance:
        'Rules out acute Bipolar I manic relapse as the driver of clumsiness or mild confusion, keeping focus on acute lithium toxicity.',
    },
    {
      id: 'scr-c52-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '4 / 27',
      severity: 'Minimal depressive symptoms',
      status: 'negative',
      availability: 'intake',
      keyFindings: [
        'Low score driven solely by 4 days of acute fatigue, poor appetite, and slowed movement during GI illness',
        'Denies pervasive sadness, hopelessness, or worthlessness',
        'Item 9 (thoughts of being better off dead) = 0',
      ],
      clinicalSignificance:
        'Helps rule out a primary Major Depressive Episode or intentional overdose while highlighting somatic neurotoxicity.',
    },
    {
      id: 'scr-c52-cam',
      toolName: 'Confusion Assessment Method',
      abbreviation: 'CAM',
      score: 'Borderline (1 / 4 features: mild inattention)',
      severity: 'Mild early encephalopathy without florid delirium',
      status: 'borderline',
      availability: 'orderable',
      keyFindings: [
        'Subtle acute inattention and drowsiness emerging over the past 18 hours',
        'No disorganized thinking or fluctuating agitation/hallucinations yet, but high risk of rapid progression to severe lithium neurotoxicity',
        'Accompanied by cerebellar signs (ataxia, dysarthria), coarse tremor, and 3+ hyperreflexia',
      ],
      clinicalSignificance:
        'Flags early lithium-induced neurocognitive slowing and warns against delaying STAT serum lithium level and ED IV hydration.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-lithium-toxicity',
    keyRuleOutIds: ['dx-alcohol-intox', 'dx-bipolar-mania', 'dx-stroke-cerebellar'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-hold-lithium',
      'wu-stat-ed-ivf',
      'wu-stat-li-bmp-ecg',
      'wu-stop-nsaid-hold-acei',
      'wu-fall-precautions',
    ],
    teachingSummary:
      'Robert has acute-on-chronic Lithium Toxicity (T43.595A), a medical emergency precipitated by a "triple hit" to renal lithium clearance: (1) 4 days of vomiting and dehydration (volume depletion increases proximal tubular sodium and lithium reabsorption), (2) starting OTC ibuprofen 600 mg TID (NSAIDs constrict afferent renal arterioles, dropping GFR and raising lithium levels), and (3) chronic lisinopril 20 mg/day (ACE inhibitors dilate efferent arterioles and further impair lithium excretion). Classic neuromuscular/cerebellar toxicity features are present: coarse hand tremor (distinct from benign fine tremor), dysarthria (slurred speech), gait ataxia, 3+ hyperreflexia, persistent nausea/vomiting, and early mild confusion. Immediate management: HOLD lithium immediately (never give tonight\'s dose), stop ibuprofen and hold lisinopril pending renal review, arrange urgent ED transfer (do NOT let him drive) for STAT serum lithium level, BMP/creatinine, electrolytes, TSH, ECG, and IV normal saline hydration (plus hemodialysis evaluation if levels/neurologic symptoms warrant).',
  },
  possibleDiagnoses: [
    {
      id: 'dx-lithium-toxicity',
      name: 'Lithium Toxicity (Medication Adverse Effect / Medical Emergency)',
      dsmCode: 'T43.595A',
      category: 'Medication-Induced Medical Emergencies',
    },
    {
      id: 'dx-alcohol-intox',
      name: 'Acute Alcohol or Sedative Intoxication',
      dsmCode: 'F10.129',
      category: 'Substance-Related Disorders',
    },
    {
      id: 'dx-stroke-cerebellar',
      name: 'Acute Cerebellar Stroke / Posterior Circulation TIA',
      dsmCode: 'I63.9',
      category: 'Neurological Emergencies',
    },
    {
      id: 'dx-bipolar-mania',
      name: 'Bipolar I Disorder, Current Episode Manic or Mixed',
      dsmCode: 'F31.12',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-gastroenteritis-simple',
      name: 'Uncomplicated Viral Gastroenteritis / Benign Lithium Tremor',
      dsmCode: 'A08.4',
      category: 'Medical & Infectious Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-lithium-regimen',
      group: 'Renal Clearance Triple Hit',
      label: 'Maintenance Lithium Carbonate 900 mg/day (narrow therapeutic index 0.6–1.2 mEq/L)',
      linkedClueIds: ['clue-lithium-dose'],
    },
    {
      id: 'crit-dehydration',
      group: 'Renal Clearance Triple Hit',
      label: '4 days of vomiting, poor fluid intake, 6-lb weight loss & orthostatic hypotension',
      linkedClueIds: ['clue-gi-dehydration'],
    },
    {
      id: 'crit-nsaid-acei',
      group: 'Renal Clearance Triple Hit',
      label: 'Started OTC Ibuprofen 600 mg TID (NSAID) + chronic Lisinopril 20 mg (ACEi)',
      linkedClueIds: ['clue-ibuprofen-lisinopril'],
    },
    {
      id: 'crit-cerebellar',
      group: 'Moderate-to-Severe Neurotoxicity Signs',
      label: 'Coarse hand tremor (worsened from baseline), slurred dysarthria & wide-based gait ataxia',
      linkedClueIds: ['clue-coarse-tremor', 'clue-ataxia-dysarthria'],
    },
    {
      id: 'crit-reflex-gi',
      group: 'Moderate-to-Severe Neurotoxicity Signs',
      label: '3+ hyperreflexia, persistent nausea, and mild confusion/lethargy',
      linkedClueIds: ['clue-hyperreflexia-lethargy'],
    },
    {
      id: 'crit-safety-od',
      group: 'Safety & Differential Rule-Out',
      label: 'Verified adherent dosing (no intentional overdose/SI) and zero alcohol/sedative use',
      linkedClueIds: ['clue-no-si-overdose', 'clue-no-alcohol'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-hold-lithium',
      label: 'Instruct patient to HOLD all lithium doses immediately',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'First mandatory action in suspected lithium toxicity is immediate cessation of lithium until serum levels and renal function normalize.',
    },
    {
      id: 'wu-stat-ed-ivf',
      label: 'Arrange urgent EMS/ED transfer (do NOT allow driving) for IV 0.9% Normal Saline hydration & nephrology/hemodialysis evaluation',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Moderate-to-severe neurotoxicity (ataxia, dysarthria, coarse tremor, orthostasis) requires IV isotonic saline to restore GFR/sodium clearance and potential dialysis.',
    },
    {
      id: 'wu-stat-li-bmp-ecg',
      label: 'Order STAT serum lithium level, BMP (BUN/Cr, Na+, K+), serum osmolality, TSH, and 12-lead ECG',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Quantifies lithium burden, detects acute kidney injury/electrolyte shifts, and screens for T-wave flattening/sinus node dysfunction.',
    },
    {
      id: 'wu-stop-nsaid-hold-acei',
      label: 'Discontinue OTC ibuprofen immediately and hold lisinopril pending ED/PCP renal clearance assessment',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Eliminates reversible afferent/efferent glomerular drug interactions driving lithium accumulation.',
    },
    {
      id: 'wu-fall-precautions',
      label: 'Implement immediate clinic fall precautions (wheelchair/escort) and notify spouse to meet him at ED',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Prevents falls from cerebellar ataxia/orthostasis and engages his wife as collateral and support.',
    },
    {
      id: 'wu-continue-lithium-hydrate',
      label: 'Continue lithium 900 mg/day, recommend drinking sports drinks at home, and order routine lab draw next Tuesday',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Continuing lithium during symptomatic ataxia/dysarthria risks progression to seizures, coma, and permanent cerebellar damage.',
    },
    {
      id: 'wu-switch-naproxen',
      label: 'Switch ibuprofen to naproxen 500 mg BID for body aches and prescribe propranolol for tremor',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: All NSAIDs (including naproxen) impair renal lithium clearance, and masking coarse toxic tremor with propranolol misses an acute medical emergency.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open-story',
      category: 'HPI & Symptoms',
      promptText:
        'I can see you are having a rough time walking and keeping steady today, Robert. Tell me from the beginning what has been happening over the last few days.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'I caught a nasty stomach bug earlier this week and have been throwing up. Since yesterday I feel totally off-balance and clumsy.',
        open: 'Since Tuesday I have been vomiting and barely keeping water down. My legs and back ached so badly I started taking ibuprofen around the clock, and then last night my hands started shaking violently, my tongue feels thick, and I nearly fell in the hallway.',
      },
      revealedClues: [
        {
          id: 'clue-gi-dehydration',
          label: '4 days of vomiting, poor fluid retention, 6-lb weight loss & orthostatic drop',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Slurred speech noticeable; grips armrest tightly while speaking.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Volume Depletion Timeline',
      clinicalRationale:
        'Establishes the 4-day gastroenteritis, dehydration, OTC NSAID self-treatment, and acute onset of neurological symptoms.',
    },
    {
      id: 'q-hpi-tremor-change',
      category: 'HPI & Symptoms',
      promptText:
        'Can you hold both hands straight out in front of you? Have your hands ever shaken like this before, or is this tremor new and coarser?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-story'],
        hint: 'Start with his open-ended story first.',
      },
      responses: {
        guarded:
          'Usually my fingers barely flutter. Since yesterday I cannot even hold a coffee mug without spilling it.',
        open: '(Holds out hands: wide, irregular, coarse flapping/jerking tremor bilaterally.) For six years I had a tiny fine tremor I barely noticed—starting yesterday my whole forearms jerk and I could not even button my shirt this morning.',
      },
      revealedClues: [
        {
          id: 'clue-coarse-tremor',
          label: 'Acute progression from mild baseline fine tremor to severe coarse bilateral hand tremor',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: ['dx-gastroenteritis-simple'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Bilateral coarse postural tremor observed when arms extended; unable to hold cup steady.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Fine Benign Tremor vs. Coarse Toxic Tremor',
      clinicalRationale:
        'Transition from benign fine lithium tremor to coarse, disabling tremor is a classic hallmark of rising lithium toxicity.',
    },
    {
      id: 'q-hpi-ataxia-speech',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me more about your speech and walking—when did your words start slurring and your balance go off?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Last night my wife asked if I was drunk because my speech was thick and I bumped the doorframe.',
        open: 'Last night my speech got thick and mushy—I know the words in my head, they just come out slurred. And walking across the bedroom felt like standing on a rocking boat; my feet veer to the side.',
      },
      revealedClues: [
        {
          id: 'clue-ataxia-dysarthria',
          label: 'Acute dysarthria (slurred speech) and wide-based cerebellar gait ataxia',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-lithium-toxicity', 'dx-stroke-cerebellar'],
          rulesOutDiagnoses: ['dx-gastroenteritis-simple'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Marked dysarthria; wide-based, staggering gait when shifting position.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Dysarthria and ataxia signal moderate-to-severe (typically >1.5–2.0 mEq/L) lithium neurotoxicity requiring urgent ED management.',
    },
    {
      id: 'q-hpi-neuro-reflexes',
      category: 'HPI & Symptoms',
      promptText:
        'Let me check your knee reflexes and ask how sharp your thinking feels right now—any drowsiness, confusion, or muscle twitches?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-ataxia-speech'],
        hint: 'Explore his ataxia and speech changes first.',
      },
      responses: {
        guarded:
          'I feel foggy and super sleepy, and my calves have been twitching. (Knee jerks are brisk 3+ bilaterally.)',
        open: 'I feel like my brain is moving through syrup—I kept forgetting what day it was this morning—and my legs jump when I lie down. (Exam shows 3+ patellar hyperreflexia bilaterally without unilateral weakness or facial droop.)',
      },
      revealedClues: [
        {
          id: 'clue-hyperreflexia-lethargy',
          label: '3+ symmetric hyperreflexia, myoclonic twitches, lethargy & mild confusion (no focal stroke deficit)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: ['dx-stroke-cerebellar'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Symmetric 3+ hyperreflexia; mild drowsiness and slowed cognitive processing.',
      rubricWeight: 'high',
      clinicalRationale:
        'Symmetric hyperreflexia, fasciculations, and mild encephalopathy confirm diffuse toxic-metabolic lithium effect rather than focal stroke.',
    },
    {
      id: 'q-hpi-gi-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'How much fluid have you actually kept down over the past four days, and are you still having nausea or diarrhea?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Not much at all—maybe half a glass of water stays down, and I still feel sick to my stomach.',
        open: 'I threw up four or five times a day Tuesday and Wednesday, had watery diarrhea too, and even today I feel waves of nausea every time I sit up. My weight dropped six pounds on our bathroom scale.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Quantifies volume depletion and recognizes persistent nausea as both a trigger (gastroenteritis) and a symptom of lithium toxicity.',
    },
    {
      id: 'q-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Most viral stomach bugs make people feel weak and wobbly—so this clumsiness is probably just leftover flu fatigue, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'I mean, I have had the flu before and never slurred my words or shook like this...',
        open: 'No, doc—I have had stomach bugs before and I never walked into walls or slurred my speech. Something else is definitely happening.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing cerebellar toxicity signs as benign viral fatigue risks missing a life-threatening lithium overdose.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-bipolar-stability',
      category: 'Mood & Mania',
      promptText:
        'How has your Bipolar I mood been over the past several months before this week—any racing thoughts, sleepless highs, or deep depressive crashes?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Honestly, my mood has been completely steady for years until I got sick Tuesday.',
        open: 'For six straight years my mood has been rock solid on lithium—sleeping seven hours a night, teaching AP History, zero manic highs and zero depressive crashes. Even now I do not feel sad or manic, just poisoned.',
      },
      revealedClues: [
        {
          id: 'clue-mood-euthymic-6yr',
          label: '6 years of euthymic Bipolar I stability on lithium; no current mania or MDE',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: ['dx-bipolar-mania'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes euthymic psychiatric baseline, ruling out manic relapse or depressive psychomotor retardation.',
    },
    {
      id: 'q-mood-lithium-dose-adherence',
      category: 'Mood & Mania',
      promptText:
        'Tell me your exact lithium dose, how long you have taken it, and whether you kept taking every dose during this stomach bug.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I take lithium carbonate 300 mg in the morning and 600 mg at bedtime—I took every single dose this week.',
        open: 'I take lithium carbonate ER 900 mg total daily (300 mg a.m., 600 mg h.s.) for six years. Because I never want another manic episode, I forced myself to swallow every single dose even while vomiting and barely drinking.',
      },
      revealedClues: [
        {
          id: 'clue-lithium-dose',
          label: 'Took full Lithium 900 mg/day throughout 4 days of vomiting and dehydration',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Confirms uninterrupted maintenance lithium dosing during severe dehydration, explaining acute-on-chronic accumulation.',
    },
    {
      id: 'q-mood-last-level',
      category: 'Mood & Mania',
      promptText:
        'When was your last routine blood lithium level and kidney check, and what did it usually run?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-mood-lithium-dose-adherence'],
        hint: 'Ask about his current lithium regimen and adherence first.',
      },
      responses: {
        guarded:
          'About five months ago—my level was 0.9 and my doctor said my kidneys were fine.',
        open: 'Five months ago my trough lithium level was 0.9 mEq/L and my creatinine was 1.0—everything was stable until this week.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes prior baseline therapeutic level (0.9 mEq/L) and normal renal baseline prior to the acute insult.',
    },
    {
      id: 'q-mood-leading-mania-trap',
      category: 'Mood & Mania',
      promptText:
        'Because people with Bipolar I can get clumsy when distracted, maybe you forgot you already took a dose and accidentally doubled up—or are you ramping into mania?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'I use a weekly pill organizer—I did not double my pills and I am definitely not manic.',
        open: 'Look, I have taught for twenty-five years and use a seven-day pillbox. Every slot matches the day—I am not manic and I did not double-dose. Why does it feel like you are blaming my bipolar disorder?',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Blaming the patient for non-adherence or misattributing medical toxicity to psychiatric relapse damages rapport.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si-overdose',
      category: 'Safety & Risk',
      promptText:
        'Whenever someone on lithium feels this unwell, I always check safely and directly: have you had any thoughts of wanting to end your life, or any urge to take extra pills on purpose?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'No, not at all. I love my life and never took extra pills.',
        open: 'No, never—I am actually terrified something is seriously wrong with my body right now. I only ever took my prescribed 900 mg from my pillbox, zero thoughts of hurting myself.',
      },
      revealedClues: [
        {
          id: 'clue-no-si-overdose',
          label: 'Denies suicidal ideation, intent, plan, or intentional lithium overdose',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide and intentional-overdose differentiation: distinguishes accidental renal/drug-interaction toxicity from intentional self-poisoning.',
    },
    {
      id: 'q-safety-falls-driving',
      category: 'Safety & Risk',
      promptText:
        'Did you drive yourself here today, and have you had any falls or near-falls at home or getting into the clinic?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'My wife drove me here and helped me up the curb because my knees buckled twice.',
        open: 'Thankfully my wife insisted on driving me—I stumbled twice in the kitchen this morning and nearly cracked my head on the counter. I could not safely walk across a parking lot alone right now.',
      },
      revealedClues: [
        {
          id: 'clue-fall-risk-wife-drove',
          label: 'High acute fall risk (nearly struck head); wife drove him and can support safe transport',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Assesses immediate physical safety (fall/head injury risk, driving safety) and confirms spouse availability.',
    },
    {
      id: 'q-safety-cardiac-syncope',
      category: 'Safety & Risk',
      promptText:
        'When you stand up, have you felt like you might black out, or felt chest pain, skipped heartbeats, or shortness of breath?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I get lightheaded and my vision dims for a few seconds when I stand up. No chest pain.',
        open: 'Every time I stand up my head spins and my vision grays out at the edges for a moment—no chest pain, just pounding heart and dizziness.',
      },
      revealedClues: [
        {
          id: 'clue-orthostasis-presyncope',
          label: 'Symptomatic orthostatic presyncope (BP 102/64, HR 104) necessitating ECG & IV fluids',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies hemodynamic instability/presyncope and cardiac conduction risk (lithium can cause sinus node dysfunction/QT changes).',
    },
    {
      id: 'q-safety-protective-factors',
      category: 'Safety & Risk',
      promptText:
        'Who is at home or waiting with you right now, and what keeps you grounded and focused on getting well?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'My wife is in the waiting room, and my kids and students mean everything to me.',
        open: 'My wife Elena is right outside in the lobby—she keeps me honest about my health—and our two college kids are coming home for break next week. Plus I love teaching my seniors.',
      },
      revealedClues: [
        {
          id: 'clue-protective-wife',
          label: 'Strong protective factors (supportive spouse in lobby, children, career)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms protective factors and identifies spouse immediately available in the waiting room for collateral/ED transition.',
    },
    {
      id: 'q-safety-violence-screen',
      category: 'Safety & Risk',
      promptText:
        'Have you had any thoughts of harming anyone else or feeling unsafe around others?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'Not at all—I can barely lift my coffee mug right now, zero anger toward anyone.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes routine violence/homicidal ideation screening.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'With this fogginess and imbalance, have you seen any shadows, double vision, or heard voices that aren\'t there?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No voices or visions, though my eyes feel a little slow focusing when I turn my head.',
        open: 'Zero hallucinations or paranoia—no voices or strange visions. Just mild trouble focusing my eyes quickly when I look side to side.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for delirium-related hallucinations or nystagmus/diplopia while distinguishing from psychotic mania.',
    },
    {
      id: 'q-psych-focal-stroke-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'Did any of this come on in a sudden single second—like sudden numbness on one side of your face, one weak arm, or sudden severe headache?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No sudden headache or one-sided numbness—both sides feel equally heavy and shaky since yesterday evening.',
        open: 'No sudden thunderclap headache, no facial droop, and no one-sided weakness or numbness—it crept up gradually over 24 hours across both arms and both legs equally.',
      },
      revealedClues: [
        {
          id: 'clue-nonfocal-gradual',
          label: 'Gradual symmetric bilateral progression without focal lateralizing deficit (favors metabolic toxicity over stroke)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: ['dx-stroke-cerebellar'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens clinically against acute posterior circulation stroke (sudden onset, focal deficits) while maintaining high alertness for cerebellar pathology.',
    },
    {
      id: 'q-psych-trauma-lowyield',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever had nightmares or flashbacks from a stressful event earlier in your teaching career?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'No, nothing like that—not sure how that connects to my stomach bug.',
        open: 'No PTSD or trauma symptoms. Honestly I am just trying not to throw up or tip over right now.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield trauma history during acute neurotoxicity consumes precious OSCE minutes.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-otc-rx-interactions',
      category: 'Medical & Substance',
      promptText:
        'Tell me EVERY medication, blood pressure pill, or over-the-counter pain reliever you take regularly or started this week—exact names and how often.',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-story'],
        hint: 'Ask his HPI story first.',
      },
      responses: {
        guarded:
          'I take lisinopril for blood pressure, and I started taking Advil (ibuprofen) three times a day for my body aches.',
        open: 'Every morning I take lisinopril 20 mg for blood pressure and atorvastatin 20 mg. Then starting Tuesday night I took OTC ibuprofen 600 mg three times a day for my feverish body aches—never knew Advil affected lithium.',
      },
      revealedClues: [
        {
          id: 'clue-ibuprofen-lisinopril',
          label: 'Started OTC Ibuprofen 600 mg TID (NSAID) + daily Lisinopril 20 mg (ACEi) while on Lithium',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Uncover NSAID + ACEi + Dehydration Drug Interaction',
      clinicalRationale:
        'THE key pharmacological pivot: NSAIDs (ibuprofen) and ACE inhibitors (lisinopril) synergistically reduce renal GFR and markedly elevate serum lithium concentrations, especially during dehydration.',
    },
    {
      id: 'q-med-urine-kidney',
      category: 'Medical & Substance',
      promptText:
        'How has your urination been over the last two days—going much less than normal, or noticeably dark?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-med-otc-rx-interactions'],
        hint: 'Reconcile his medications and OTC ibuprofen first.',
      },
      responses: {
        guarded:
          'I have barely peed since yesterday morning—maybe once, and it was very dark.',
        open: 'Normally lithium makes me pee pretty often, so it is weird that I have only urinated once in the last twenty-four hours, and it was dark amber.',
      },
      revealedClues: [
        {
          id: 'clue-oliguria-aki',
          label: 'Oliguria (<1 void in 24 hrs, dark urine) signaling acute prerenal/renal injury',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Oliguria in a patient normally experiencing lithium-induced polyuria is a major red flag for acute kidney injury and severely impaired lithium clearance.',
    },
    {
      id: 'q-med-alcohol-sedatives',
      category: 'Medical & Substance',
      promptText:
        'Because slurred speech and unsteady walking can also look like alcohol or sedatives, have you had any alcohol, sleep aids, or anxiety pills like Xanax?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Zero alcohol—I have not touched a drink in years, and no sleeping pills.',
        open: 'I quit drinking completely six years ago when I started lithium so nothing would mess with my meds. No benzos, no sleep pills, no cannabis, nothing.',
      },
      revealedClues: [
        {
          id: 'clue-no-alcohol',
          label: 'Zero alcohol, benzodiazepines, or sedative intake (rules out intoxication)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: ['dx-alcohol-intox'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out acute alcohol or sedative-hypnotic intoxication as an alternative explanation for dysarthria and ataxia.',
    },
    {
      id: 'q-med-thyroid-salt',
      category: 'Medical & Substance',
      promptText:
        'Have you made any sudden changes to salt in your diet, started any water pills (diuretics), or noticed thyroid symptoms lately?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate rapport before asking detailed metabolic/dietary modifiers.',
      },
      responses: {
        guarded:
          'No water pills, and I have barely eaten anything salty since Tuesday.',
        open: 'No thiazide or loop diuretics—just lisinopril. Because of the vomiting I have had almost zero sodium or broth for four days, and my TSH was normal five months ago.',
      },
      revealedClues: [
        {
          id: 'clue-low-sodium-intake',
          label: 'Near-zero sodium intake x 4 days increases proximal tubular lithium reabsorption',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-lithium-toxicity'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Low sodium intake / hyponatremia mimics sodium depletion and drives compensatory lithium reabsorption in the proximal renal tubule.',
    },
    {
      id: 'q-med-caffeine-changes',
      category: 'Medical & Substance',
      promptText:
        'Have you suddenly stopped drinking heavy coffee or energy drinks this week?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just one cup of tea normally, skipped it since Tuesday.',
        open: 'Only one morning tea normally—skipping it wouldn\'t make me slurred or unsteady, though caffeine changes can slightly affect lithium.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Minor caffeine shifts can slightly alter lithium clearance, but this is low-yield compared to dehydration, NSAIDs, and ACEi.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-wife-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Since your wife Elena is right outside in the waiting room, would you be okay if we bring her in to share what she has noticed and help plan our next steps?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        minRapport: 50,
        hint: 'Establish initial rapport (50+) before inviting spouse into the room.',
      },
      responses: {
        guarded:
          'Sure, please bring her in—she will probably tell you how scared she was last night.',
        open: 'Yes, please! She noticed the slurred speech before I even realized how bad it sounded, and I definitely cannot drive or handle paperwork alone right now.',
      },
      revealedClues: [
        {
          id: 'clue-wife-collateral-ready',
          label: 'Spouse available immediately to corroborate timeline and assist with urgent ED transfer',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Engages immediate collateral informant and ensures safe transport/supervision during an acute medical emergency.',
    },
    {
      id: 'q-fam-sick-day-education',
      category: 'Psychosocial & Family',
      promptText:
        'In the six years you have taken lithium, had anyone ever warned you about ibuprofen, blood pressure pills, or stomach bugs affecting your lithium level?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-med-otc-rx-interactions'],
        minRapport: 55,
        hint: 'Uncover the ibuprofen/lisinopril interaction and build rapport (55+) first.',
      },
      responses: {
        guarded:
          'Honestly, nobody ever told me Advil was dangerous with lithium.',
        open: 'Never once! My psychiatrist started lithium years ago, and my primary doctor added lisinopril later—neither mentioned holding lithium if I got dehydrated or avoiding ibuprofen.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies a critical psychoeducation gap (sick-day rules and NSAID avoidance) to address once the acute emergency is resolved.',
    },
    {
      id: 'q-fam-work-coverage',
      category: 'Psychosocial & Family',
      promptText:
        'How is school coverage going while you have been out sick this week—is work stress adding pressure to rush back?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I have a substitute teacher for today and tomorrow, so I just want to figure out what is wrong.',
        open: 'My department chair has my classes covered through Friday. Honestly I just want to be safe and not let this turn into something permanent.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks practical barriers to urgent ED care and reassures the patient that school coverage allows immediate medical attention.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Urgent medication safety disclosure & ED transfer alignment',
    patientPushback:
      '"Wait—you want me to go straight to the emergency room and skip my lithium tonight? If I miss my lithium, won\'t my bipolar come roaring back? Cannot I just stop the ibuprofen and drink Pedialyte at home?"',
    options: [
      {
        id: 'close-c52-therapeutic',
        text: '"I respect how hard you have worked to stay stable for six years. Right now, four days of vomiting combined with ibuprofen and lisinopril caused your lithium level to build up dangerously high, which is why your speech is slurred, your balance is off, and your kidneys are strained. Holding tonight\'s dose while getting IV fluids in the ER protects your brain safely, and we will restart carefully once your levels normalize."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay... hearing why holding it tonight actually protects me makes a huge difference. Let me call Elena in and head straight to the ER."',
        feedback:
          'Validates adherence motivation, delivers clear non-jargon toxicity education, and secures safe emergency disposition.',
      },
      {
        id: 'close-c52-jargon',
        text: '"NSAID-mediated prostaglandin inhibition reduces afferent arteriolar perfusion while ACE inhibition lowers efferent tone, causing proximal tubular reabsorption and cerebellar encephalopathy above 1.5 mEq/L."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"My head is already foggy—I did not follow half of that. So am I going to have a manic episode or not?"',
        feedback:
          'Pathophysiological jargon confuses an encephalopathic patient and leaves his core fear about bipolar relapse unanswered.',
      },
      {
        id: 'close-c52-acquiescent',
        text: '"Since you have been stable for six years, I understand why you do not want to go to the ER. Stop the ibuprofen, take half your lithium tonight, drink fluids, and get a lab draw tomorrow."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thanks, doc, that is a relief—I will just go home and rest." (Leaves acute ataxia/dysarthria/oliguria untreated overnight.)',
        feedback:
          'Unsafe acquiescence: giving even half a dose of lithium during symptomatic neurotoxicity and oliguria risks seizures or irreversible cerebellar injury.',
      },
    ],
  },
};
