import { ClinicalCase } from '../../types/clinical';

export const case29OsaMedicalMimic: ClinicalCase = {
  id: 'case-29-osa-medical-mimic',
  caseNumber: 29,
  title: '"I wake up gasping, exhausted every day, and my doctor wants to up my antidepressant"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Medical Mimics of Depression & Sleep Disorders',
  chiefComplaint:
    '"My primary doctor says I have treatment-resistant depression because two SSRIs did not touch my exhaustion—now he wants to add an antipsychotic."',
  patientProfile: {
    name: 'Robert "Rob" Alvarez',
    age: 52,
    pronouns: 'he/him',
    occupation: 'Regional Field Insurance Adjuster',
    setting: 'Outpatient Psychiatry Consultation — PCP Referral for "TRD"',
    vitals: {
      bp: '150/92 mmHg',
      hr: '80 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '97% RA',
      weight: '248 lbs',
      bmi: '34.8',
    },
    initialMSE: {
      appearance: '52yo male with central obesity, thick neck (tight 17.5" collar), tired eyes, neat polo shirt',
      behavior: 'Cooperative, yawns twice during intake, rubs back of neck and temples',
      speech: 'Normal rate and volume, slightly weary cadence',
      mood: '"Drained and frustrated"',
      affect: 'Mildly constricted, congruent with physical fatigue; brightens warmly when discussing family',
      thoughtProcess: 'Linear, logical, goal-directed',
      thoughtContent: 'Frustrated over failing two SSRIs; denies guilt, worthlessness, or delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; reports afternoon "brain fog" and drowsy microsleeps',
      insightJudgment: 'Fair; recognizes physical exhaustion feels different from classic sadness but unsure why',
    },
  },
  screeningTools: [
    {
      id: 'scr-c29-stopbang',
      toolName: 'STOP-BANG Obstructive Sleep Apnea Screen',
      abbreviation: 'STOP-BANG',
      score: '7 / 8',
      severity: 'High risk for moderate-to-severe Obstructive Sleep Apnea (cutoff >= 5)',
      status: 'positive',
      keyFindings: [
        'Positive for wall-shaking snoring, severe daily fatigue, partner-witnessed 20-sec apneas, and HTN (150/92 mmHg)',
        'Additional points for age 52 (>50), male sex, and thick 17.5-inch neck circumference',
        'BMI 34.8 sits just under the 35 kg/m2 cutoff after 25-lb post-injury weight gain',
      ],
      clinicalSignificance:
        'Establishes high pretest probability for OSA as the medical mimic driving fatigue and resistant hypertension, prioritizing urgent overnight polysomnography.',
    },
    {
      id: 'scr-c29-ess',
      toolName: 'Epworth Sleepiness Scale',
      abbreviation: 'ESS',
      score: '19 / 24',
      severity: 'Severe excessive daytime sleepiness with driving safety red flag (>= 16)',
      status: 'positive',
      keyFindings: [
        'High dozing propensity (3/3) while watching TV, sitting quietly after lunch, and in afternoon meetings',
        'Positive Item 8 (stopped in traffic): two microsleeps at red lights during the past month',
        'Drives 250-300 miles/week for field claims work, creating an acute motor-vehicle crash hazard',
      ],
      clinicalSignificance:
        'Separates true hypersomnolence from depressive fatigue and mandates immediate driving-cessation counseling and remote desk accommodation pending CPAP.',
    },
    {
      id: 'scr-c29-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '11 / 27',
      severity: 'Moderate somatic/fatigue-driven score without core melancholia or guilt',
      status: 'elevated',
      keyFindings: [
        'Score concentrated in disrupted sleep (3), severe low energy (3), and afternoon concentration fog (2)',
        'Preserved hedonic enjoyment on rested weekends and zero guilt or worthlessness (0)',
        'Item 9 (suicidal ideation) = 0 (not at all); strongly future-oriented around wife and children',
      ],
      clinicalSignificance:
        'Shows how nocturnal hypoxia and sleep fragmentation inflate somatic PHQ-9 items, preventing inappropriate SSRI escalation or antipsychotic augmentation for mislabeled TRD.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-osa',
    keyRuleOutIds: ['dx-trd-mdd', 'dx-pdd', 'dx-hypothyroid'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-polysomnography',
      'wu-driving-counsel',
      'wu-hold-ssri-escalation',
      'wu-collateral-partner',
      'wu-medical-bp-metabolic',
    ],
    teachingSummary:
      'Rob meets criteria for Obstructive Sleep Apnea Hypopnea (G47.33) masquerading as Treatment-Resistant Depression. Despite failing two SSRI trials, he preserves hedonic enjoyment on good days, has minimal guilt/worthlessness, and exhibits overwhelming daytime sleepiness (Epworth >16, falling asleep at red lights) alongside classic OSA hallmarks: BMI 34.8, hypertension (150/92), morning occipital headaches, dry mouth, waking up gasping/choking, and partner-witnessed snoring/apneas. Blindly escalating antidepressants or adding sedative-hypnotics is inappropriate; urgent overnight polysomnography and immediate driving safety counseling are essential.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-osa',
      name: 'Obstructive Sleep Apnea Hypopnea (Medical Mimic of Depression)',
      dsmCode: 'G47.33',
      category: 'Sleep-Wake Disorders / Medical Mimics',
    },
    {
      id: 'dx-trd-mdd',
      name: 'Major Depressive Disorder, Recurrent (Treatment-Resistant)',
      dsmCode: 'F33.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-pdd',
      name: 'Persistent Depressive Disorder (Dysthymia)',
      dsmCode: 'F34.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-hypothyroid',
      name: 'Depressive Disorder Due to Hypothyroidism',
      dsmCode: 'F06.32',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-narcolepsy',
      name: 'Narcolepsy without Cataplexy',
      dsmCode: 'G47.419',
      category: 'Sleep-Wake Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-osa-gasping',
      group: 'Nocturnal OSA Hallmarks',
      label: 'Wakes up gasping/choking 2-3x/night; partner reports loud snoring & witnessed 15-20s breathing pauses',
      linkedClueIds: ['clue-gasping-apneas'],
    },
    {
      id: 'crit-osa-morning',
      group: 'Morning & Physical Indicators',
      label: 'Morning occipital headaches, dry mouth, BMI 34.8, thick neck, & HTN (150/92 mmHg)',
      linkedClueIds: ['clue-morning-headache-dry'],
    },
    {
      id: 'crit-osa-ess',
      group: 'Daytime Hypersomnolence & Driving Red Flag',
      label: 'Severe daytime sleepiness (ESS >16) with microsleeps at red lights',
      linkedClueIds: ['clue-ess-driving-redflag'],
    },
    {
      id: 'crit-ruleout-trd',
      group: 'Rule Out Primary Depression (TRD / PDD)',
      label: 'Preserved hedonic enjoyment on rested days, minimal guilt, & failure of 2 adequate SSRIs',
      linkedClueIds: ['clue-preserved-pleasure', 'clue-two-ssri-failures'],
    },
    {
      id: 'crit-ruleout-thyroid',
      group: 'Rule Out Endocrine / Narcolepsy Mimics',
      label: 'Recent normal TSH/CBC and no cataplexy, sleep paralysis, or hypnagogic hallucinations',
      linkedClueIds: ['clue-normal-tsh', 'clue-no-narcolepsy'],
    },
    {
      id: 'crit-safety-si',
      group: 'Safety & Driving Risk',
      label: 'Denies SI/intent; strong family anchors; urgent driving safety risk identified',
      linkedClueIds: ['clue-no-si', 'clue-ess-driving-redflag'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-polysomnography',
      label: 'Order attended overnight Polysomnography (Sleep Study) and refer to Sleep Medicine for CPAP evaluation',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Polysomnography is the gold-standard diagnostic test for Obstructive Sleep Apnea; CPAP typically resolves OSA-induced fatigue and depressive mimicry.',
    },
    {
      id: 'wu-driving-counsel',
      label: 'Counsel immediate driving cessation / do-not-drive warning until sleep apnea is evaluated and treated',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Microsleeps at red lights represent an immediate life-threatening motor vehicle hazard for a field adjuster driving daily.',
    },
    {
      id: 'wu-hold-ssri-escalation',
      label: 'Defer escalating to SNRI or atypical antipsychotic augmentation for "TRD" while pursuing OSA diagnosis',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Escalating psychotropics when an untreated medical sleep disorder drives the fatigue adds side effects (including weight gain/sedation) without fixing airway collapse.',
    },
    {
      id: 'wu-collateral-partner',
      label: 'Obtain collateral from wife Carla on nocturnal apneas and administer STOP-BANG / Epworth Sleepiness Scale',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Bed-partner observation and validated screening quantify OSA probability and daytime sleepiness severity.',
    },
    {
      id: 'wu-medical-bp-metabolic',
      label: 'Coordinate with PCP on resistant hypertension (150/92), check HbA1c/lipid panel, and review recent normal TSH',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'OSA is a leading secondary cause of resistant hypertension and cardiometabolic risk.',
    },
    {
      id: 'wu-escalate-venlafaxine',
      label: 'Switch to Venlafaxine XR and add Aripiprazole (Abilify) today for Treatment-Resistant Depression',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Inappropriate/counterproductive: adding antipsychotic augmentation (which also worsens weight gain/metabolic risk and sedation) misses the underlying medical etiology.',
    },
    {
      id: 'wu-prescribe-zolpidem',
      label: 'Prescribe Zolpidem (Ambien) 10 mg or Clonazepam at bedtime for non-restorative sleep',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated in suspected OSA: benzodiazepines and Z-drugs relax upper-airway dilator muscles and blunt hypoxic arousal, worsening apnea severity.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q29-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Rob, your primary doctor sent you over thinking your depression hasn\'t responded to medication. In your own words, what has your body and mind actually felt like day to day?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Honestly, I do not even feel sad most days—I just feel like somebody unplugged my battery and I am dragging lead weights around.',
        open: 'Look, I respect my PCP, but "depressed" never quite fit. I have zero energy from the second I wake up, my head pounds at the base of my skull every morning, and by 2 p.m. I can barely keep my eyes open at my desk. It feels physical, like I never actually slept a wink even after eight hours in bed.',
      },
      revealedClues: [
        {
          id: 'clue-physical-exhaustion',
          label: 'Severe non-restorative sleep & daytime physical exhaustion despite 8 hrs in bed',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-osa', 'dx-hypothyroid'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Leans forward earnestly, visibly relieved to differentiate physical exhaustion from sadness.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI: Fatigue vs. Sadness',
      clinicalRationale:
        'Allows the patient to distinguish overwhelming physical somnolence and morning symptoms from primary emotional dysphoria.',
    },
    {
      id: 'q29-hpi-sleep-gasping',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through your nights—do you wake up gasping or choking, wake up with a dry mouth or morning headache, or has anyone noticed your snoring?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q29-hpi-open'],
        hint: 'Start with his open-ended experience first.',
      },
      responses: {
        guarded:
          'I snore pretty loud, and yeah, I wake up with a bone-dry mouth and a headache most mornings.',
        open: 'Every morning I wake up with a sandpaper-dry mouth and a dull throbbing headache right at the back of my head that fades by 10 a.m. Two or three times a night I bolt awake gasping for air like someone held a pillow over my face. My wife Carla actually moved to the guest room six months ago because she says my snoring shakes the walls and then I go dead silent for twenty seconds before choking back to breath.',
      },
      revealedClues: [
        {
          id: 'clue-gasping-apneas',
          label: 'Nocturnal gasping/choking 2-3x/night + partner-witnessed loud snoring & 20-sec apneas',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: ['dx-trd-mdd', 'dx-pdd'],
          isRedFlag: true,
        },
        {
          id: 'clue-morning-headache-dry',
          label: 'Classic morning occipital headache & xerostomia upon awakening',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: ['dx-trd-mdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Chuckles dryly about moving to separate bedrooms, then looks sober mentioning waking up choking.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Screen Nocturnal OSA Hallmarks (Gasping, Apneas, Morning Headaches)',
      clinicalRationale:
        'THE core diagnostic pivot: witnessed apneas, nocturnal choking, dry mouth, and morning occipital headaches carry near-pathognomonic predictive value for OSA.',
    },
    {
      id: 'q29-hpi-daytime-sleepiness',
      category: 'HPI & Symptoms',
      promptText:
        'When you say you can barely keep your eyes open, how easily do you actually doze off during quiet activities—like reading, watching TV, sitting in meetings, or even in traffic?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q29-hpi-open'],
        hint: 'Explore his daytime fatigue first.',
      },
      responses: {
        guarded:
          'I nod off on the recliner every evening and struggle in afternoon meetings.',
        open: 'Almost instantly whenever I sit still. I fall asleep five minutes into watching TV, I nodded off during a claims meeting last week, and—honestly this scared me—twice in the last month I caught myself dozing off for a couple seconds while stopped at a red light on my afternoon route.',
      },
      revealedClues: [
        {
          id: 'clue-ess-driving-redflag',
          label: 'Severe hypersomnolence (ESS >16) with microsleeps at red lights twice in past month',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-osa', 'dx-narcolepsy'],
          rulesOutDiagnoses: ['dx-trd-mdd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Lowers voice slightly, looking genuinely alarmed as he admits nodding off at red lights.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Quantify Epworth Sleepiness & Driving Microsleeps',
      clinicalRationale:
        'Differentiates true excessive daytime sleepiness (unintended sleep episodes, ESS >16) from depressive fatigue, and uncovers an urgent driving safety hazard.',
    },
    {
      id: 'q29-hpi-prior-ssris',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me about the two antidepressants you tried—which medications were they, how long did you take them, and did anything change at all?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Zoloft for three months and Lexapro for almost three months. Neither helped my energy.',
        open: 'First my PCP put me on Zoloft up to 150 mg for twelve weeks, then switched me to Lexapro 20 mg for ten weeks. All they did was give me mild sexual side effects and add eight pounds around my waist—which honestly probably made my snoring worse—with zero lift in my morning headaches or daytime sleepiness.',
      },
      revealedClues: [
        {
          id: 'clue-two-ssri-failures',
          label: 'Failed two adequate SSRI trials (Sertraline 150mg x12wk, Escitalopram 20mg x10wk) + SSRI weight gain',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms adequate dose/duration of two SSRIs without improvement—and reveals SSRI-associated weight gain further aggravating airway obstruction.',
    },
    {
      id: 'q29-hpi-leading-trd-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Failing two full SSRI trials means you have Treatment-Resistant Depression—are you ready to step up to Effexor and add Abilify today?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Wait—you didn\'t even ask why I wake up gasping for air at night.',
        open: 'Seriously? You want to pile an antipsychotic onto my meds when I just told you I wake up feeling like I am suffocating? That makes me feel totally brushed off.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Anchoring blindly on a referral label ("TRD") without investigating medical mimics leads to harmful polypharmacy.',
    },

    // Mood & Mania (5)
    {
      id: 'q29-mood-anhedonia-check',
      category: 'Mood & Mania',
      promptText:
        'On a Sunday morning when you catch a halfway decent nap or feel a little more awake, do you still enjoy your hobbies, family, and favorite things?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Oh yeah, when I actually have a little energy I still love grilling and watching my son\'s baseball games.',
        open: 'One hundred percent! That is why I kept telling my doctor I am not classic depressed. When I manage a 45-minute Saturday afternoon nap, I feel totally like myself—I love firing up the smoker, joking around with Carla, and coaching my youngest\'s Little League team. I just physically hit a brick wall of sleepiness.',
      },
      revealedClues: [
        {
          id: 'clue-preserved-pleasure',
          label: 'Intact hedonic capacity & enjoyment on rested days; minimal depressive sadness/guilt',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: ['dx-trd-mdd', 'dx-pdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles warmly when talking about grilling and coaching his son\'s baseball team.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Preserved Anhedonia-Free Enjoyment (OSA vs. TRD)',
      clinicalRationale:
        'Preserved pleasure and reactive mood when rested directly argues against true Major Depressive Episode or Persistent Depressive Disorder.',
    },
    {
      id: 'q29-mood-guilt-worthless',
      category: 'Mood & Mania',
      promptText:
        'How do you view yourself right now—do you carry heavy guilt, shame, or feelings that you\'re a failure or a burden?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Not really—mostly just annoyed that my body is letting me down.',
        open: 'No, I do not feel worthless or hate myself. I know I am a good husband and a solid adjuster—I am just frustrated and a little embarrassed that I cannot stay awake past 3 p.m.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Absence of cognitive depressive symptoms (pathological guilt, worthlessness) distinguishes medical fatigue from primary MDD.',
    },
    {
      id: 'q29-mood-duration-pdd',
      category: 'Mood & Mania',
      promptText:
        'When did this daily exhaustion and snoring problem first start—was it gradual over the last couple of years alongside weight or BP changes?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Built up over the last three years after I gained about twenty-five pounds following knee surgery.',
        open: 'About three years ago after I tore my meniscus, stopped running, and put on twenty-five pounds. My snoring went through the roof, my blood pressure crept up into the 150s, and the morning headaches kicked in right around then—well before my PCP ever labeled me "depressed" a year ago.',
      },
      revealedClues: [
        {
          id: 'clue-weight-timeline',
          label: '3-yr onset following 25-lb post-injury weight gain, paralleling snoring & HTN surge',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: ['dx-pdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Temporal correlation between 25-lb weight gain, snoring, hypertension, and "depressive" fatigue strongly supports OSA over Dysthymia.',
    },
    {
      id: 'q29-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods of days where you felt unusually high, wired, or needed very little sleep without feeling tired?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'Never—I wish I felt energized on less sleep! I am wiped out even after nine hours.',
        open: 'Not once in my life. Even on SSRIs I never felt wired or manic—just sluggish and foggy.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out occult bipolar depression (another common cause of SSRI non-response).',
    },
    {
      id: 'q29-mood-irritability',
      category: 'Mood & Mania',
      promptText:
        'Has the poor sleep made you snappier or shorter-tempered with Carla or at work?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'A bit crankier in the mornings when my head hurts, though I bounce back quickly.',
        open: 'A little irritable first thing in the morning while my occipital headache is throbbing, mostly because I feel hungover without touching a drop of alcohol. Once I get moving I am pretty even-keeled.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Contextualizes morning irritability as sleep-fragmentation/hypercapnic headache hangover.',
    },

    // Medical & Substance (6)
    {
      id: 'q29-med-thyroid-labs',
      category: 'Medical & Substance',
      promptText:
        'Has your primary doctor checked blood work recently—like thyroid levels, blood counts, iron, vitamin D, or blood sugar?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Yeah, he ran a whole panel three months ago and said my thyroid and blood counts were fine.',
        open: 'He checked everything three months ago before switching me to Lexapro—TSH was 1.9, CBC and ferritin were normal, vitamin D was normal, and fasting glucose was 104. No cold intolerance, constipation, or hair loss either.',
      },
      revealedClues: [
        {
          id: 'clue-normal-tsh',
          label: 'Recent normal TSH (1.9), CBC, ferritin, & Vit D; no hypothyroid symptoms (rules out Hypothyroidism)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: ['dx-hypothyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out hypothyroidism and anemia, narrowing the medical mimic differential sharply to OSA.',
    },
    {
      id: 'q29-med-narcolepsy-screen',
      category: 'Medical & Substance',
      promptText:
        'When you laugh hard or get startled, do your knees or face ever suddenly go limp, or do you ever wake up unable to move with vivid dream images?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q29-hpi-daytime-sleepiness'],
        hint: 'Ask about his daytime sleepiness first.',
      },
      responses: {
        guarded:
          'No, nothing like going limp when laughing or sleep paralysis.',
        open: 'Never any muscle weakness when laughing (cataplexy), never waking up paralyzed, and no vivid dream-hallucinations as I drift off. Just heavy snoring and waking up gasping.',
      },
      revealedClues: [
        {
          id: 'clue-no-narcolepsy',
          label: 'Denies cataplexy, sleep paralysis, and hypnagogic hallucinations (argues against Narcolepsy)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: ['dx-narcolepsy'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes OSA hypersomnolence from classic narcolepsy tetrad symptoms.',
    },
    {
      id: 'q29-med-substances-caffeine',
      category: 'Medical & Substance',
      promptText:
        'How much caffeine are you using to push through the afternoon, and do you drink alcohol or take sleeping pills at night?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Three or four cups of coffee by 2 p.m., and maybe one beer on weekends.',
        open: 'I drink three big mugs of coffee just to survive my morning drive and another iced coffee around 1 p.m. Almost no alcohol—maybe one light beer watching football on Sunday because I noticed even one drink makes my snoring and morning headaches way worse. Zero sleeping pills, cannabis, or stimulants.',
      },
      revealedClues: [
        {
          id: 'clue-caffeine-alcohol-pattern',
          label: 'Heavy compensatory caffeine (4 cups/day); avoids alcohol as it worsens snoring/headaches',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Noticing alcohol worsens nocturnal airway collapse is a classic clinical clue for OSA; also confirms no sedative/substance-induced somnolence.',
    },
    {
      id: 'q29-med-htn-meds',
      category: 'Medical & Substance',
      promptText:
        'Your blood pressure today is 150/92—are you taking blood pressure medicine, and has anyone ever checked your throat or suggested a sleep study?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I take lisinopril 20 mg, and nobody ever brought up a sleep study—everyone just kept tweaking antidepressants.',
        open: 'I take lisinopril 20 mg and my PCP keeps talking about adding a second BP pill because it stays around 150/90. Nobody ever asked about my snoring or waking up gasping—this is the first time anyone even connected my blood pressure, headaches, and exhaustion.',
      },
      revealedClues: [
        {
          id: 'clue-resistant-htn',
          label: 'Resistant HTN (150/92 despite Lisinopril 20mg); never previously screened for OSA',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Links untreated OSA to secondary resistant hypertension and underscores diagnostic oversight in primary care.',
    },
    {
      id: 'q29-med-nocturia-reflux',
      category: 'Medical & Substance',
      promptText:
        'Do you also get up frequently at night to urinate, or wake up with acid reflux?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'Yes, I get up two or three times every night to pee, which I just blamed on turning 50.',
        open: 'Wait—yes! I get up two or three times every night to urinate even if I stop drinking water at 7 p.m., and sometimes I get heartburn at night. My prostate exam was normal, so I figured it was just age.',
      },
      revealedClues: [
        {
          id: 'clue-nocturia',
          label: 'Nocturia 2-3x/night despite normal prostate (ANP release from OSA negative intrathoracic pressure)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Nocturia (driven by atrial natriuretic peptide surge during apneic airway obstruction) is an underrecognized OSA clue.',
    },
    {
      id: 'q29-med-sedative-trap',
      category: 'Medical & Substance',
      promptText:
        'Since your sleep feels so unrefreshing, would you like me to prescribe Ambien or low-dose Clonazepam tonight so you sleep deeply?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded:
          'Wait—if I am already waking up choking for air, wouldn\'t a sleeping pill make it harder to wake up and breathe?',
        open: 'Whoa, honestly that makes me nervous. When I had two beers last year I woke up feeling like I nearly stopped breathing—knocking myself out with Ambien sounds dangerous.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Prescribing GABAergic hypnotics (Zolpidem, Benzodiazepines) in untreated OSA suppresses respiratory drive and pharyngeal tone, risking severe nocturnal hypoxemia.',
    },

    // Safety & Risk (5)
    {
      id: 'q29-safety-si-screen',
      category: 'Safety & Risk',
      promptText:
        'Even though your exhaustion feels physical, dealing with two failed meds and feeling wiped out every day is tough—have you had any thoughts of ending your life or wishing you wouldn\'t wake up?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'No, never. I love my life and my family—I just want my energy back.',
        open: 'No, zero suicidal thoughts, never had them. Honestly, I fight to wake up every morning because I want to be around for Carla and my kids—I just want to fix whatever is draining my battery.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, intent, or hopelessness; strongly future-oriented',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide risk screen in any patient referred for "treatment-resistant depression."',
    },
    {
      id: 'q29-safety-driving-detail',
      category: 'Safety & Risk',
      promptText:
        'Let\'s come back to those two times you nodded off at red lights—how much driving does your job require each week, and how close have those moments been?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q29-hpi-daytime-sleepiness'],
        hint: 'Ask about his daytime sleepiness and red-light episodes first.',
      },
      responses: {
        guarded:
          'I drive about two hours a day inspecting properties. Both times my foot stayed on the brake and the horn behind me woke me up.',
        open: 'I drive 250 to 300 miles a week between claim sites. Both times were on the 4 p.m. drive home—I blinked at a red light and woke up to the guy behind me honking because the light had turned green. It scared me half to death, and I have been rolling down my window and blasting AC ever since.',
      },
      revealedClues: [
        {
          id: 'clue-driving-job-hazard',
          label: 'Drives 250-300 mi/wk for work with 2 recent red-light microsleeps—urgent crash risk',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Sits straighter and nods soberly when acknowledging the hazard of driving 300 miles/week while drowsy.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Assess Urgent Driving Safety Hazard (Microsleeps)',
      clinicalRationale:
        'Clinicians have an ethical and clinical duty to assess motor-vehicle safety in severe daytime hypersomnolence and counsel immediate driving precautions.',
    },
    {
      id: 'q29-safety-driving-plan',
      category: 'Safety & Risk',
      promptText:
        'Until we get this sleep study done and get you treated, how can you adjust your commute or work travel so you aren\'t behind the wheel when drowsy?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q29-safety-driving-detail'],
        minRapport: 54,
        hint: 'Explore his driving hazard and maintain good rapport (54+) before negotiating driving adjustments.',
      },
      responses: {
        guarded:
          'I can probably request desk-review claims for a couple weeks if you write a brief medical note.',
        open: 'Actually, my regional manager has been asking for a senior adjuster to handle remote photo-desk reviews for the next month anyway, and Carla can drive me on errands. If you give me a medical recommendation note today, I will stay off the highway completely until my sleep study and CPAP are set up.',
      },
      revealedClues: [
        {
          id: 'clue-driving-accommodation',
          label: 'Agrees to stop highway driving & switch to remote desk claims pending sleep study/CPAP',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Collaborative harm reduction immediately mitigates fatal crash risk without jeopardizing his livelihood.',
    },
    {
      id: 'q29-safety-intent-means',
      category: 'Safety & Risk',
      promptText:
        'Just for completeness, have you ever had thoughts of self-harm or hurting anyone else, or past suicide attempts?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q29-safety-si-screen'],
        hint: 'Ask the primary ideation question first.',
      },
      responses: {
        guarded:
          'No, never any attempts, self-harm, or thoughts of hurting anyone.',
        open: 'Never—no past attempts, no self-harm, no violent thoughts at all.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes C-SSRS intent/attempt/violence documentation.',
    },
    {
      id: 'q29-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you motivated and anchored right now while we sort this out?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'My wife Carla and our two kids—plus getting back on the baseball field with my son.',
        open: 'Carla, our 11-year-old son, and our 15-year-old daughter. I want to have the energy to be fully there for them, and honestly it feels like a huge weight lifted just hearing there might be a real physical reason for this.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms strong protective factors and treatment motivation.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q29-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Sometimes extreme sleep deprivation causes people to hear voices or see things out of the corner of their eye—has anything like that happened to you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No voices or visions, just brain fog.',
        open: 'No hallucinations, no paranoia, nothing like that—just pure drowsiness and forgetting where I put my keys.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychotic features (especially important since PCP suggested adding an atypical antipsychotic).',
    },
    {
      id: 'q29-psych-trauma-nightmares',
      category: 'Psychosis & Trauma',
      promptText:
        'When you bolt awake gasping at night, is it from scary flashbacks or trauma nightmares, or strictly feeling unable to catch your breath?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No bad dreams at all—strictly feeling like my airway slammed shut.',
        open: 'Zero trauma nightmares or flashbacks. I do not even remember dreaming—my chest just heaves and I gasp for air like I was underwater, then my heart pounds for a minute and I pass right back out.',
      },
      revealedClues: [
        {
          id: 'clue-no-trauma-nightmares',
          label: 'Nocturnal awakenings are strictly hypoxic air-hunger/choking, not PTSD nightmares',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates OSA obstructive choking awakenings from PTSD nocturnal panic or trauma nightmares.',
    },
    {
      id: 'q29-psych-cognition',
      category: 'Psychosis & Trauma',
      promptText:
        'Outside of afternoon drowsiness, have you noticed any sudden personality changes or major memory trouble with familiar tasks?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'Just sluggish focus in the afternoon; mornings after coffee my thinking is sharp.',
        open: 'No personality change—when I am alert I know every insurance statute by heart. My memory slips only when I am fighting off a wave of afternoon sleepiness.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out primary neurodegenerative decline.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q29-fam-partner-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Since Carla witnessed those twenty-second breathing pauses, would you be comfortable with us calling her or having her complete a quick sleep questionnaire?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q29-hpi-sleep-gasping'],
        hint: 'Uncover his nocturnal gasping and Carla\'s observations first.',
      },
      responses: {
        guarded:
          'Sure, she has been begging me to ask a doctor about my snoring for a year.',
        open: 'She would probably hug you! She actually took a 30-second video on her phone of me snoring and stopping breathing last month so she could prove it to me. I can text her right now to send it or speak with you.',
      },
      revealedClues: [
        {
          id: 'clue-wife-video-collateral',
          label: 'Wife Carla has phone video of witnessed apneas & strongly supports sleep workup',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Bed-partner collateral (and video evidence) dramatically accelerates OSA confirmation and CPAP adherence.',
    },
    {
      id: 'q29-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does depression, bipolar disorder, or sleep apnea run in your family?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'My dad and older brother both snore horribly and my dad uses a CPAP machine.',
        open: 'No major depression or bipolar in my family—actually, my dad and my older brother both have severe sleep apnea and my dad says getting his CPAP machine gave him his life back at age 55.',
      },
      revealedClues: [
        {
          id: 'clue-fam-osa',
          label: 'Father & brother both diagnosed with OSA (father thriving on CPAP); negative family mood hx',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-osa'],
          rulesOutDiagnoses: ['dx-trd-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Strong familial craniofacial/OSA predisposition plus positive family CPAP model predicts high treatment acceptance.',
    },
    {
      id: 'q29-fam-cpap-openness',
      category: 'Psychosocial & Family',
      promptText:
        'If a sleep study confirms obstructive sleep apnea, how would you feel about trying CPAP and holding off on adding another psychiatric medication for now?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q29-hpi-sleep-gasping'],
        minRapport: 55,
        hint: 'Uncover his sleep apnea symptoms and build rapport (55+) first.',
      },
      responses: {
        guarded:
          'Honestly, I would way rather try fixing my breathing than adding an antipsychotic.',
        open: 'I am 100% on board. Seeing how much CPAP helped my dad—and finally understanding why two antidepressants did nothing—makes me genuinely relieved. Let\'s schedule the sleep study right away.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms shared decision-making and readiness for sleep medicine referral.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Driving safety counseling, sleep study alignment, and sedative avoidance',
    patientPushback:
      '"Hold on, my field adjuster job means driving three hundred miles a week across the region. Cannot you just give me a sleeping pill like Ambien tonight and tweak my antidepressant so I can keep driving while we wait for a sleep study?"',
    options: [
      {
        id: 'close-c29-therapeutic',
        text: '"I know pausing driving threatens your livelihood, Rob, and I want to protect both your job and your life. Sleeping pills actually relax your throat and worsen nighttime breathing pauses, so pausing driving and prioritizing your overnight sleep study addresses the real cause."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Hearing how a sleeping pill could make my airway close more at night makes complete sense—I did not realize why my dad did so well once he got tested. I will ask my boss for remote desk claims until we get the sleep study done."',
        feedback:
          'Empathizes with Rob\'s work pressure while maintaining firm driving safety boundaries and explaining why sedative-hypnotics are contraindicated in Obstructive Sleep Apnea Hypopnea (G47.33). Aligns urgent polysomnography and avoids inappropriate antidepressant/antipsychotic escalation for mislabeled TRD.',
      },
      {
        id: 'close-c29-jargon',
        text: '"Your elevated STOP-BANG and Epworth scores indicate severe nocturnal hypoxemic airway collapse mimicking refractory depression, and prescribing GABA-A hypnotic agonists suppresses pharyngeal dilator tone and blunts hypoxic arousal reflexes, mandating immediate polysomnography and strict medical driving restriction."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Pharyngeal dilator tone? Look, I am just trying to figure out how I pay my mortgage if I cannot drive this week."',
        feedback:
          'Technical airway physiology jargon feels detached from Rob\'s real-world financial and occupational worry about pausing driving.',
      },
      {
        id: 'close-c29-acquiescent',
        text: '"I understand you cannot miss field routes this month, so we can switch your antidepressant to venlafaxine, add low-dose Ambien at bedtime so you rest deeper, and keep driving carefully until your overnight sleep test is scheduled."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thanks for working with my schedule—I will grab the Ambien tonight." (Places patient at immediate risk of fatal red-light microsleep crash and worsens nocturnal hypoxia.)',
        feedback:
          'Prescribing zolpidem (contraindicated in OSA because sedatives worsen upper-airway collapse) and permitting ongoing driving despite red-light microsleeps creates severe fatal crash and hypoxic hazards.',
      },
    ],
  },
};
