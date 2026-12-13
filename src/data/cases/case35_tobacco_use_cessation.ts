import { ClinicalCase } from '../../types/clinical';

export const case35TobaccoUseCessation: ClinicalCase = {
  id: 'case-35-tobacco-use-cessation',
  caseNumber: 35,
  title:
    '"My surgeon won\'t clear my hernia repair until I quit vaping and cigarettes"',
  difficulty: 'Foundational',
  estimatedMinutes: 15,
  timeBudgetMinutes: 23,
  clinicalDomainTag: 'Tobacco Use Disorder & Pharmacologic Cessation Planning',
  chiefComplaint:
    '"I need a ventral hernia surgery next month, and my surgeon said I have to be nicotine-free for at least four weeks before he\'ll operate—but every time I try to quit cold turkey I turn into a wreck."',
  patientProfile: {
    name: 'Derek Kowalski',
    age: 35,
    pronouns: 'he/him',
    occupation: 'Commercial HVAC Technician',
    setting:
      'Outpatient Primary Care / Behavioral Health Consultation — Pre-Surgical Referral',
    vitals: {
      bp: '134/84 mmHg',
      hr: '82 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '97% RA',
      weight: '198 lbs',
      bmi: '27.6',
    },
    initialMSE: {
      appearance:
        '35yo male in clean work polo, resting nicotine pod vape in shirt pocket, faint tobacco odor',
      behavior:
        'Cooperative, candid, shifts posture occasionally from mild abdominal hernia discomfort',
      speech: 'Normal rate, conversational, slightly frustrated discussing failed quit attempts',
      mood: '"Annoyed about the delay, motivated to get surgery done"',
      affect: 'Euthymic to mildly frustrated, congruent, engaged',
      thoughtProcess: 'Linear, pragmatic, goal-directed',
      thoughtContent:
        'Focused on passing pre-op nicotine clearance and avoiding withdrawal irritability; denies SI/HI',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact memory and judgment',
      insightJudgment:
        'Good; recognizes heavy dual nicotine dependence and wants evidence-based help',
    },
  },
  screeningTools: [
    {
      id: 'scr-c35-ftnd',
      toolName: 'Fagerstrom Test for Nicotine Dependence',
      abbreviation: 'FTND',
      availability: 'orderable',
      turnCost: 1,
      score: '8 / 10',
      severity: 'High / severe physical nicotine dependence',
      status: 'positive',
      keyFindings: [
        'First cigarette or 5% nicotine vape hit within 5 minutes of waking (3 points)',
        'Smokes 20 cigarettes daily plus continuous indoor pod vaping (1 pod every 2 days)',
        'Hardest cigarette to give up is first one in morning; continues using even when ill with bronchitis',
      ],
      clinicalSignificance:
        'Confirming severe physical dependence predicts intense withdrawal if quitting unassisted and strongly supports first-line pharmacotherapy (varenicline) plus behavioral counseling.',
    },
    {
      id: 'scr-c35-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      availability: 'intake',
      score: '4 / 27',
      severity: 'Minimal depressive symptoms',
      status: 'negative',
      keyFindings: [
        'Mild situational frustration over delayed hernia repair without depressed mood or anhedonia',
        'Prior irritability and insomnia occurred strictly during 48-hour nicotine withdrawal attempts',
        'Item 9 (suicidal ideation) = 0',
      ],
      clinicalSignificance:
        'Establishes stable baseline mood without Major Depressive Disorder, confirming clinical safety for varenicline initiation per EAGLES trial evidence.',
    },
    {
      id: 'scr-c35-auditc',
      toolName: 'Alcohol Use Disorders Identification Test-C',
      abbreviation: 'AUDIT-C',
      availability: 'orderable',
      turnCost: 1,
      score: '3 / 12',
      severity: 'Negative hazardous drinking screen (men cutoff >= 4)',
      status: 'negative',
      keyFindings: [
        'Consumes 2-3 light beers on occasional Saturday afternoons watching football',
        'Denies morning drinking, blackouts, binge episodes, or alcohol withdrawal',
      ],
      clinicalSignificance:
        'Rules out comorbid Alcohol Use Disorder as a relapse trigger or seizure/withdrawal risk factor.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-c35-tobacco-severe',
    keyRuleOutIds: ['dx-c35-mdd', 'dx-c35-aud', 'dx-c35-gad'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu35-varenicline-start',
      'wu35-behavioral-quitline',
      'wu35-avoid-bupropion-seizure',
      'wu35-cotinine-nrt-counsel',
      'wu35-followup-2wk',
    ],
    teachingSummary:
      'Derek meets DSM-5-TR criteria for Tobacco Use Disorder, Severe (F17.200) with dual daily nicotine delivery (1 pack/day cigarettes for 15 years plus 5% nicotine pod vaping indoors), first morning hit within 5 minutes of waking (FTND = 8/10), 4 failed cold-turkey quit attempts, tolerance, continued use despite surgical wound-healing risk, and classic nicotine withdrawal (irritability, restlessness, insomnia, brain fog, appetite surge). Two critical clinical pearls guide pharmacotherapy: (1) Derek had an unprovoked tonic-clonic seizure at age 21, making Bupropion SR CONTRAINDICATED due to seizure-threshold lowering; and (2) his surgeon requires a negative urine cotinine test 4 weeks pre-op, meaning Nicotine Replacement Therapy (patches/gum) would keep urine cotinine positive! Therefore, Varenicline (alpha4-beta2 nicotinic partial agonist—highest monotherapy quit rate, non-nicotine, EAGLES-validated safe in stable mood) paired with CBT/1-800-QUIT-NOW coaching and trigger management is the optimal first-line treatment.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-c35-tobacco-severe',
      name: 'Tobacco Use Disorder, Severe',
      dsmCode: 'F17.200',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-c35-mdd',
      name: 'Major Depressive Disorder',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-c35-aud',
      name: 'Alcohol Use Disorder',
      dsmCode: 'F10.20',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-c35-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-c35-stimulant',
      name: 'Cannabis or Stimulant Use Disorder',
      dsmCode: 'F12.10',
      category: 'Substance-Related and Addictive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit35-heavy-dual-use',
      group: 'DSM-5-TR Tobacco Use Disorder (Severe >= 6)',
      label: 'Dual heavy use: 1 PPD cigarettes x15 yrs + 5% nicotine vape pod q2d; first hit <= 5 min of waking',
      linkedClueIds: ['clue35-dual-nicotine', 'clue35-ttfc-5min'],
    },
    {
      id: 'crit35-failed-quits',
      group: 'DSM-5-TR Tobacco Use Disorder (Severe >= 6)',
      label: '4 failed cold-turkey quits, strong cravings, tolerance, & use despite surgical risk',
      linkedClueIds: ['clue35-failed-quits-craving'],
    },
    {
      id: 'crit35-withdrawal',
      group: 'DSM-5-TR Tobacco Use Disorder (Severe >= 6)',
      label: 'Stereotyped nicotine withdrawal (irritability, restlessness, insomnia, brain fog within 24 hrs)',
      linkedClueIds: ['clue35-withdrawal-syndrome'],
    },
    {
      id: 'crit35-seizure-contraind',
      group: 'Pharmacotherapy Safety Screen',
      label: 'History of unprovoked seizure at age 21 (CONTRAINDICATES Bupropion SR)',
      linkedClueIds: ['clue35-seizure-hx'],
    },
    {
      id: 'crit35-cotinine-surgical',
      group: 'Surgical Clearance Requirement',
      label: 'Surgeon requires negative urine cotinine 4 wks pre-op (favors Varenicline over NRT)',
      linkedClueIds: ['clue35-cotinine-req'],
    },
    {
      id: 'crit35-differential-ruleouts',
      group: 'Differential Rule-Outs',
      label: 'Stable baseline mood/no MDD, negative AUDIT-C, & zero THC/stimulant use',
      linkedClueIds: ['clue35-no-mdd-gad', 'clue35-no-aud-other-subs'],
    },
    {
      id: 'crit35-safety-check',
      group: 'Safety & Protective Anchors',
      label: 'Denies SI/HI; supportive fiancee and clear surgical recovery motivation',
      linkedClueIds: ['clue35-no-si-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu35-varenicline-start',
      label: 'Initiate Varenicline (Chantix) standard titration (0.5 mg daily x3d, 0.5 mg BID x4d, then 1 mg BID with food/water) targeting quit date Day 8',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Highest monotherapy smoking cessation efficacy; non-nicotine alpha4-beta2 partial agonist reduces craving/withdrawal while allowing negative pre-op urine cotinine.',
    },
    {
      id: 'wu35-avoid-bupropion-seizure',
      label: 'Avoid Bupropion SR/XL (contraindicated due to prior unprovoked seizure history at age 21)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Bupropion lowers the seizure threshold in a dose-dependent manner and is strictly contraindicated in any patient with lifetime seizure history.',
    },
    {
      id: 'wu35-behavioral-quitline',
      label: 'Pair pharmacotherapy with behavioral cessation coaching (5 As, urge-surfing/trigger replacement, & 1-800-QUIT-NOW referral)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Combining medication with structured behavioral support significantly outperforms either modality alone.',
    },
    {
      id: 'wu35-cotinine-nrt-counsel',
      label: 'Coordinate surgical timeline & counsel why NRT (patches/gum) stays urine-cotinine positive vs. Varenicline clearance',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Prevents unexpected surgical cancellation by aligning cessation pharmacotherapy with surgeon\'s cotinine clearance protocol.',
    },
    {
      id: 'wu35-followup-2wk',
      label: 'Schedule 1- to 2-week follow-up to monitor quit progress, GI/dream tolerability, and mood stability',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Supports adherence through early withdrawal peak and monitors tolerability.',
    },
    {
      id: 'wu35-bupropion-prescribe',
      label: 'Prescribe Bupropion SR 150 mg BID for smoking cessation and weight-gain prevention',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Patient has a documented history of unprovoked seizure at age 21, creating an unacceptable seizure risk with Bupropion.',
    },
    {
      id: 'wu35-cold-turkey-only',
      label: 'Advise quitting cold turkey with willpower alone and rechecking urine cotinine in 4 weeks',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Cold turkey fails >90% of the time in severe dependence (FTND 8/10) and leaves him at high risk of relapse and delayed hernia repair.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q35-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in, Derek. Tell me what your surgeon asked for and what your smoking and vaping look like on a normal day.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'I smoke about a pack a day and hit my vape at work, and my surgeon paused my hernia operation until I quit.',
        open: 'My ventral hernia aches every time I lift an HVAC unit, so I really want this surgery. Yesterday my surgeon told me nicotine wrecks wound healing and canceled my OR slot until I stay nicotine-free for four weeks. I smoke a full pack of cigarettes a day—15 years now—AND I started using a 5% nicotine pod vape indoors two years ago to "cut down," which actually doubled how much nicotine I take in.',
      },
      revealedClues: [
        {
          id: 'clue35-dual-nicotine',
          label: 'Dual heavy use: 1 PPD cigarettes x15 yrs plus 5% nicotine vape pod (1 pod every 2 days)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c35-tobacco-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Taps chest pocket holding his vape pod reflexively while explaining surgical cancellation.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Dual Nicotine Burden & Surgical Context',
      clinicalRationale:
        'Captures total nicotine intake across both combustible cigarettes and high-concentration salt-nicotine pods, plus surgical urgency.',
    },
    {
      id: 'q35-hpi-morning-ttfc',
      category: 'HPI & Symptoms',
      promptText:
        'How soon after your eyes open in the morning do you reach for that first cigarette or vape hit?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q35-hpi-open'],
        hint: 'Ask about his overall smoking/vaping pattern first.',
      },
      responses: {
        guarded:
          'Within five minutes—honestly before my coffee even finishes brewing.',
        open: 'Within two to five minutes of sitting up in bed. My vape is literally on my nightstand, and I light a cigarette on the porch right after. That morning hit is the absolute hardest one to skip.',
      },
      revealedClues: [
        {
          id: 'clue35-ttfc-5min',
          label: 'Time to first cigarette/vape <= 5 minutes of waking (high physical dependence)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c35-tobacco-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Time to First Morning Nicotine (FTND Core)',
      clinicalRationale:
        'Time to first nicotine <= 5 minutes is the single strongest clinical indicator of severe physical nicotine dependence.',
    },
    {
      id: 'q35-hpi-past-quits-withdrawal',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through what happens when you have tried to quit before—what made you go back?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I tried cold turkey four times and caved by day three because I was super irritable and couldn\'t sleep.',
        open: 'I tried cold turkey four times over the past five years—longest I lasted was 48 hours. Within half a day I turn into an irritable wreck, snap at my fiancee, cannot focus on wiring diagrams, toss and turn all night, and crave a smoke so hard my chest feels empty.',
      },
      revealedClues: [
        {
          id: 'clue35-failed-quits-craving',
          label: '4 failed cold-turkey attempts, intense craving, & continued use despite hernia delay',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c35-tobacco-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
        {
          id: 'clue35-withdrawal-syndrome',
          label: 'Classic DSM-5-TR nicotine withdrawal (irritability, insomnia, poor concentration, craving)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c35-tobacco-severe'],
          rulesOutDiagnoses: ['dx-c35-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents repeated unsuccessful quit attempts, craving, and full nicotine withdrawal syndrome.',
    },
    {
      id: 'q35-hpi-surgical-clearance-rule',
      category: 'HPI & Symptoms',
      promptText:
        'Did your surgeon mention how they test whether you are nicotine-free—like a breath carbon monoxide check or a urine test?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q35-hpi-open'],
        hint: 'Explore his surgical referral first.',
      },
      responses: {
        guarded:
          'He said they run a urine nicotine test at pre-op clearance, so I have to be clean of all nicotine.',
        open: 'Good question—yes, his nurse specifically told me they check a urine cotinine test four weeks out, and it has to be completely negative—meaning even nicotine patches or gum would fail the screen!',
      },
      revealedClues: [
        {
          id: 'clue35-cotinine-req',
          label: 'Surgeon requires negative urine cotinine 4 wks pre-op (NRT patches/gum would test positive)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c35-tobacco-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Urine Cotinine Clearance Requirement (NRT vs. Varenicline)',
      clinicalRationale:
        'Critical prescribing pearl: urine cotinine detects nicotine metabolites from patches/gum/lozenges, making non-nicotine pharmacotherapy (Varenicline) essential for surgical clearance.',
    },
    {
      id: 'q35-hpi-triggers',
      category: 'HPI & Symptoms',
      promptText:
        'Besides first thing in the morning, what moments in your day trigger the strongest automatic urge to smoke or vape?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Driving my work van, right after meals, and when stressed on job sites.',
        open: 'Driving between HVAC service calls, right after lunch, and whenever a job runs behind schedule. My hand literally reaches for the vape before I even realize it.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies behavioral conditioning cues for stimulus-control cessation coaching.',
    },
    {
      id: 'q35-hpi-leading-willpower-trap',
      category: 'HPI & Symptoms',
      promptText:
        'If you really want this hernia surgery next month, shouldn\'t that be enough motivation to just throw the packs and vapes in the trash today?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -13,
      responses: {
        guarded:
          'If throwing them in the trash worked, I would have had surgery six months ago.',
        open: 'Look, I already threw away four full packs over the years and bought another one at 7-Eleven two days later. Telling me I just lack willpower makes me feel like walking out.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Treating severe physiological nicotine addiction as a willpower failure alienates patients and ignores 1st-line pharmacotherapy evidence.',
    },

    // Mood & Mania (4)
    {
      id: 'q35-mood-depression-screen',
      category: 'Mood & Mania',
      promptText:
        'When you are smoking and vaping normally—not trying to quit—how have your day-to-day mood, sleep, and enjoyment of life been?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Pretty good actually—my mood is fine except for being ticked off about delaying surgery.',
        open: 'Honestly pretty solid. I sleep 7 hours fine, love grilling on weekends with my fiancee, and enjoy my work. The irritability and insomnia ONLY hit when I try to quit nicotine.',
      },
      revealedClues: [
        {
          id: 'clue35-no-mdd-gad',
          label: 'Euthymic baseline mood and sleep when nicotine-replete (rules out primary MDD & GAD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c35-tobacco-severe'],
          rulesOutDiagnoses: ['dx-c35-mdd', 'dx-c35-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms mood/sleep symptoms were nicotine withdrawal rather than underlying Major Depressive Disorder or GAD, and clears baseline mood for varenicline.',
    },
    {
      id: 'q35-mood-past-psych',
      category: 'Mood & Mania',
      promptText:
        'Have you ever been treated for depression, anxiety, panic attacks, or bipolar disorder in the past?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never saw a psychiatrist or took mental health meds before.',
        open: 'Never—no past depressive episodes, no panic attacks, no bipolar symptoms, and never needed psychiatric medications.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents negative psychiatric history prior to cessation pharmacotherapy.',
    },
    {
      id: 'q35-mood-readiness-confidence',
      category: 'Mood & Mania',
      promptText:
        'On a scale of 1 to 10, how important is quitting right now—and how confident do you feel if we actually treat the withdrawal cravings?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Importance is a 10 because of my hernia; confidence without help is maybe a 2, with real meds maybe an 8.',
        open: 'Importance is honestly a 10 out of 10—I want my hernia fixed and I want to quit before we think about having kids. Confidence alone is a 2, because cold turkey wrecked me, but with a real game plan I feel like an 8.',
      },
      revealedClues: [],
      mseUpdate: 'Sits up straighter and nods decisively when rating importance at 10/10.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Applies Motivational Interviewing (Importance/Confidence ruler) to leverage intrinsic change talk.',
    },
    {
      id: 'q35-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods of days where you barely slept yet felt hyper, invincible, or had racing thoughts?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, never anything like that.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard mood-elevation screening.',
    },

    // Safety & Risk (4)
    {
      id: 'q35-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Whenever we talk about stopping nicotine or starting cessation medications, I check in directly: have you ever had thoughts of hurting yourself or ending your life?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      responses: {
        guarded: 'No, never had any thoughts like that.',
        open: 'Never, not even close. I have a great fiancee, solid job, and a rescue lab—I am just trying to get healthy for surgery and life.',
      },
      revealedClues: [
        {
          id: 'clue35-no-si-protective',
          label: 'Denies lifetime suicidal ideation/attempts; strong protective ties (fiancee, career, dog)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Baseline Suicide Risk Screen (Pre-Varenicline)',
      clinicalRationale:
        'Establishes Low acute risk and documents negative baseline suicidality prior to starting varenicline.',
    },
    {
      id: 'q35-safety-hi-withdrawal',
      category: 'Safety & Risk',
      promptText:
        'When you got super irritable during past cold-turkey quits, did it ever get close to physical fights or unsafe driving?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never physical—just short-tempered talking.',
        open: 'Never physical or dangerous—just grumpy one-word answers and pacing around the living room.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out aggression/violence risk during nicotine withdrawal.',
    },
    {
      id: 'q35-safety-fire-hvac',
      category: 'Safety & Risk',
      promptText:
        'Do you ever smoke near oxygen, flammable refrigerants on HVAC jobs, or inside the house?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'Never near refrigerants or torches—only outside, and I vape inside.',
        open: 'Definitely never around refrigerants or brazing torches at work—only outdoors on breaks, though I sneak vape puffs inside bathrooms and my van.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens occupational fire safety and indoor secondhand exposure.',
    },
    {
      id: 'q35-safety-scare-trap',
      category: 'Safety & Risk',
      promptText:
        'You know smoking plus a hernia means your surgical wound could split open and get horribly infected—are you actually taking that seriously?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -11,
      responses: {
        guarded:
          'Yeah, obviously I take it seriously—that is why I booked this appointment.',
        open: 'Dude, my surgeon already showed me the complication rates. Scaring me does not take away the cravings—I came here for medical help to actually get off the nicotine.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Confrontational scare tactics trigger defensiveness rather than supporting collaborative cessation.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q35-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you experienced any major trauma, combat, or severe accidents in your life that still cause nightmares or flashbacks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No trauma or nightmares.',
        open: 'No trauma history—just normal stress around work deadlines and paying for our wedding next fall.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out PTSD driving self-medication smoking.',
    },
    {
      id: 'q35-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever heard voices or seen things others couldn\'t see, or felt suspicious paranoia?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, never anything like that.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes baseline perceptual screen.',
    },
    {
      id: 'q35-psych-lowyield-brand',
      category: 'Psychosis & Trauma',
      promptText:
        'What exact flavor of vape pod do you usually buy at the gas station?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Mint. Does flavor change the plan?',
        open: 'Cool mint 5%, though honestly I am more worried about how to quit it in time for surgery.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield detail wastes OSCE time without changing pharmacotherapy selection.',
    },

    // Medical & Substance (5)
    {
      id: 'q35-med-seizure-eating',
      category: 'Medical & Substance',
      promptText:
        'Before we pick any quit-smoking medication, I always check medical safety: have you ever had a seizure, serious head injury, or eating disorder like bulimia?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Actually, yes—I had a seizure once when I was 21, nothing since then.',
        open: 'Whoa, glad you asked—when I was 21 I had an unprovoked grand mal seizure out of nowhere and ended up in the ER. Neuro did an MRI and EEG, everything looked okay, and I have been seizure-free for 14 years without meds—no eating disorders.',
      },
      revealedClues: [
        {
          id: 'clue35-seizure-hx',
          label: 'History of unprovoked tonic-clonic seizure at age 21 (STRICTLY CONTRAINDICATES Bupropion)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-c35-tobacco-severe'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate:
        'Raises eyebrows slightly when realizing his old seizure at age 21 matters for choosing quit meds.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Seizure History Screen (Bupropion Contraindication)',
      clinicalRationale:
        'THE critical pharmacologic safety pivot: screening for seizure history uncovers a prior unprovoked seizure, strictly contraindicating Bupropion SR/XL.',
    },
    {
      id: 'q35-med-alcohol-other-drugs',
      category: 'Medical & Substance',
      promptText:
        'How much alcohol do you drink—and do you ever use THC vapes, cannabis, stimulants, or any other drugs?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Just two or three light beers on Saturdays; zero THC vapes or other drugs.',
        open: 'Only 2-3 light beers on occasional Saturday afternoons watching football—never weekday drinking, never bingeing. Zero THC, zero weed vapes, zero stimulants because I get random DOT/commercial safety checks at work.',
      },
      revealedClues: [
        {
          id: 'clue35-no-aud-other-subs',
          label: 'Low-risk occasional beer (AUDIT-C 3/12); zero THC vapes or illicit drugs',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-c35-tobacco-severe'],
          rulesOutDiagnoses: ['dx-c35-aud', 'dx-c35-stimulant'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Alcohol Use Disorder (important both diagnostically and for seizure/relapse risk) and confirms vape pods contain nicotine only.',
    },
    {
      id: 'q35-med-renal-cardiac-cough',
      category: 'Medical & Substance',
      promptText:
        'How are your kidneys, heart, and breathing—any morning smoker\'s cough, chest pain, or kidney disease?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Mild morning cough with clear phlegm, normal kidneys and heart on pre-op labs.',
        open: 'I do hack up a morning smoker\'s cough for five minutes every day, which bugs me. Otherwise my pre-op CMP/creatinine and ECG last week were completely normal—no chest pain or kidney issues.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms normal renal clearance (relevant for varenicline dosing) and documents tobacco-related respiratory irritation.',
    },
    {
      id: 'q35-med-meds-allergies',
      category: 'Medical & Substance',
      promptText:
        'Do you take any prescription medications, blood pressure pills, caffeine heavy loads, or have any drug allergies?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No daily prescriptions, two cups of black coffee, and no drug allergies.',
        open: 'No daily prescriptions, just occasional ibuprofen for my hernia ache, two morning coffees (important to cut back slightly as nicotine leaves!), and zero drug allergies.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Notes caffeine intake (important pearl: smoking induces CYP1A2, so quitting raises caffeine levels—cutting caffeine in half prevents jitters mistaken for withdrawal!).',
    },
    {
      id: 'q35-med-prior-nrt',
      category: 'Medical & Substance',
      promptText:
        'Have you ever tried nicotine patches, gum, Chantix (varenicline), or Wellbutrin (bupropion) in any of your past quits?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Never tried any of those—just cold turkey every time.',
        open: 'Never tried any quit medications at all! Every single attempt was raw cold turkey because I figured I had to muscle through it.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms he is pharmacotherapy-naive and has strong potential to succeed with first-line medication.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q35-fam-home-support',
      category: 'Psychosocial & Family',
      promptText:
        'Does your fiancee smoke or vape, and how is she feeling about helping you get through these next four weeks?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'She does not smoke and really wants me to quit—she hides out when I get grumpy though.',
        open: 'She has never smoked in her life and is my biggest cheerleader. If I warn her I am starting a real quit med instead of white-knuckling cold turkey, she will gladly keep sugar-free gum and sparkling water stocked in the house.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses smoke-free home environment and mobilizes partner support.',
    },
    {
      id: 'q35-fam-work-coworkers',
      category: 'Psychosocial & Family',
      promptText:
        'At HVAC job sites, do coworkers smoke on breaks with you—and what could you swap in for those five-minute break routines?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Two guys on my crew smoke at lunch, so that will be tough.',
        open: 'Two guys on my crew light up after lunch. I could eat in the cab for the first two weeks, chew cinnamon gum or toothpicks while driving, and toss all spare pods and lighters out of the van before my quit day.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes concrete behavioral cue replacement and environmental clearing.',
    },
    {
      id: 'q35-fam-varenicline-concerns',
      category: 'Psychosocial & Family',
      promptText:
        'Now that we know your seizure history rules out bupropion and urine testing rules out nicotine patches, what questions or worries do you have about starting Varenicline (Chantix)?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q35-med-seizure-eating', 'q35-hpi-surgical-clearance-rule'],
        minRapport: 54,
        hint: 'Screen seizure history and surgical cotinine rules before discussing Varenicline.',
      },
      responses: {
        guarded:
          'I heard from a buddy that Chantix gives crazy dreams and nausea, plus I worry about gaining weight.',
        open: 'Honestly, my buddy at work said Chantix gave him super vivid dreams and stomach nausea—and I do not want to pack on 20 pounds before my hernia surgery. If there are ways around that, I am all ears.',
      },
      revealedClues: [],
      mseUpdate:
        'Leans back thoughtfully, visibly open to hearing practical strategies for side effects.',
      rubricWeight: 'high',
      clinicalRationale:
        'Elicits specific tolerability misconceptions so clinician can counsel taking varenicline with food/water and dosing the evening tablet earlier.',
    },
    {
      id: 'q35-fam-quit-date',
      category: 'Psychosocial & Family',
      promptText:
        'Because Varenicline builds up over the first week while you taper down, picking a target quit day around Day 8 works great—how does next Thursday look for your official quit date?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Next Thursday gives me a full four weeks before the surgeon\'s recheck—let\'s lock it in.',
        open: 'Next Thursday is right before a lighter weekend schedule and leaves plenty of cushion for that negative 4-week urine test before my pre-op check! Let\'s put it on the calendar.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Applies concrete quit-date setting (Day 8 of Varenicline titration) aligned with surgical timeline.',
    },
  ],
  closingPrompt: {
    contextLabel:
      'Varenicline tolerability counseling vs. Bupropion/NRT contraindications',
    patientPushback:
      '"Look, my buddy took Chantix and had weird dreams, plus I don\'t want to gain 20 pounds—can\'t you just give me Wellbutrin or tell my surgeon nicotine patches are basically the same as quitting?"',
    options: [
      {
        id: 'close35-therapeutic',
        text: '"I hear your concerns about vivid dreams and weight gain, and it is smart to bring them up now. Because of your past seizure, Wellbutrin is unsafe, and nicotine patches would still show up on your pre-op urine test—so if we use varenicline, taking it with food and taking the second pill earlier in the evening helps prevent dreams while quitline coaching supports your weight and quit date."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay, nobody ever explained the seizure thing or the urine test part like that. Taking it with dinner to dodge weird dreams makes total sense—let\'s start the starter pack today."',
        feedback:
          'Integrates medication safety (contraindicated Bupropion), surgical cotinine logistics, practical side-effect mitigation, and behavioral counseling in clear plain language.',
      },
      {
        id: 'close35-jargon',
        text: '"Because Bupropion inhibits norepinephrine-dopamine reuptake and lowers epileptic threshold while transdermal NRT elevates urinary cotinine metabolites, alpha4-beta2 partial agonism via Varenicline is pharmacologically mandatory."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Whoa, slow down—what does half of that mean for my dreams and my stomach?"',
        feedback:
          'Dense receptor and pharmacokinetic jargon fails to answer his practical worries about side effects and adherence.',
      },
      {
        id: 'close35-acquiescent',
        text: '"If you feel more comfortable trying Wellbutrin since your seizure was fourteen years ago, I can prescribe a low dose today and hope it works fine."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Cool, thanks!" (Exposes patient to serious preventable seizure risk with a contraindicated medication.)',
        feedback:
          'Prescribing Bupropion in a patient with a history of unprovoked seizure violates medication safety standards.',
      },
    ],
  },
};
