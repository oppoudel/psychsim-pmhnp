import { ClinicalCase } from '../../types/clinical';

export const case17PddDoubleDepression: ClinicalCase = {
  id: 'case-17-pdd-double-depression',
  caseNumber: 17,
  title: '"I\'ve felt gray and tired for four years—this is just my personality"',
  difficulty: 'Intermediate',
  estimatedMinutes: 16,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Chronic Depression & Diagnostic Nuance',
  chiefComplaint:
    '"My wife practically pushed me through the door—I\'ve felt gray and tired for four years, I figured it\'s just my personality, though these past six weeks got way worse."',
  patientProfile: {
    name: 'David Kowalski',
    age: 41,
    pronouns: 'he/him',
    occupation: 'Civil Engineering CAD Technician',
    setting: 'Outpatient Behavioral Health Integration Clinic — Referred by Spouse/PCP',
    vitals: {
      bp: '126/80 mmHg',
      hr: '72 bpm',
      rr: '15/min',
      temp: '98.3°F (36.8°C)',
      spo2: '99% RA',
      weight: '184 lbs (down 9 lbs in 6 weeks)',
      bmi: '26.4',
    },
    initialMSE: {
      appearance: 'Clean flannel shirt, slightly baggy jeans, tired posture, graying stubble',
      behavior: 'Polite, cooperative, minimal spontaneous movement, stares briefly at floor between answers',
      speech: 'Slow cadence, low volume, mild latency, dry self-deprecating tone',
      mood: '"Gray, flat, and worn down"',
      affect: 'Constricted, chronically dysphoric, mildly blunted, rare brief wry smile',
      thoughtProcess: 'Linear, logical, slowed',
      thoughtContent:
        'Pervasive hopelessness, low self-worth, resignation ("just how I am wired"); passive SI under evaluation',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; reports recent worsening in decision-making and focus at work',
      insightJudgment:
        'Limited regarding treatability (views 4-year depression as personality); fair willingness to attend for wife',
    },
  },
  screeningTools: [
    {
      id: 'scr-c17-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '18 / 27',
      severity: 'Moderately severe acute Major Depressive Episode (15-19 range)',
      status: 'positive',
      keyFindings: [
        'Acute 6-week worsening with pervasive anhedonia, 9-lb unintentional weight loss, and 4:30 a.m. early-morning awakening',
        'Severe indecisiveness causing missed CAD site-plan deadlines and crushing guilt toward wife and two children',
        'Item 9 (suicidal ideation) = 1 (several days; passive wish for heart to stop and fleeting overpass thought, zero intent or plan)',
      ],
      clinicalSignificance:
        'Quantifies the acute 6-week superimposed Major Depressive Episode ("Double Depression") and flags Item 9 passive SI for Stanley-Brown safety planning and 2-week follow-up.',
    },
    {
      id: 'scr-c17-qids',
      toolName: 'Quick Inventory of Depressive Symptomatology (Self-Report)',
      abbreviation: 'QIDS-SR16',
      score: '16 / 27',
      severity: 'Severe current depressive burden over >4-year chronic dysthymic baseline',
      status: 'positive',
      keyFindings: [
        'Captures >4-year chronic baseline of daily gray mood, low energy, low self-esteem, and hopelessness without >2-month remission',
        'Acute insomnia, appetite/weight drop, and psychomotor slowing compound baseline dysthymic symptomatology',
        'Clear premorbid euthymic functioning prior to age 37 refutes patient belief that chronic depression is his personality',
      ],
      clinicalSignificance:
        'Supports Persistent Depressive Disorder with Intermittent MDE (F34.1) over single-episode MDD, guiding combined SSRI pharmacotherapy and CBASP/CBT psychotherapy.',
    },
    {
      id: 'scr-c17-mdq',
      toolName: 'Mood Disorder Questionnaire',
      abbreviation: 'MDQ',
      score: '0 / 13 endorsed',
      severity: 'Negative bipolar spectrum screen (cutoff >= 7 with clustering)',
      status: 'negative',
      keyFindings: [
        'Denies lifetime episodes of elevated mood, grandiosity, decreased need for sleep, or pressured speech',
        'Longitudinal course shows continuous unipolar dysthymia since age 37 with an acute 6-week depressive drop',
        'Antidepressant-naive with minimal alcohol use (<= 1 beer/week) and zero illicit substances',
      ],
      clinicalSignificance:
        'Rules out Bipolar II Disorder before initiating first-line SSRI therapy alongside baseline medical labs (TSH, CBC, CMP, Vitamin B12, HbA1c).',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-pdd-double',
    keyRuleOutIds: ['dx-mdd-single', 'dx-hypothyroid', 'dx-gad'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-labs-tsh',
      'wu-ssri-snri',
      'wu-cbasp-cbt',
      'wu-safety-plan',
      'wu-collateral-wife',
    ],
    teachingSummary:
      'David illustrates "Double Depression": Persistent Depressive Disorder (PDD / Dysthymia, F34.1) with an Intermittent Major Depressive Episode. For >4 years (exceeding the >=2-year requirement), he experienced depressed/"gray" mood most of the day, more days than not, accompanied by chronic fatigue, low self-esteem, and hopelessness—and was never symptom-free for >2 months at a time. Over the past 6 weeks, symptoms deepened into a full superimposed MDE (marked anhedonia, 9-lb weight loss, early morning awakening, excessive guilt, and indecisiveness). Recognizing PDD prevents mislabeling chronic dysthymia as "personality" or a single-episode MDD, guides combined SSRI/SNRI + CBASP/CBT treatment, and underscores checking TSH/CBC/CMP in a 41-year-old with chronic fatigue.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-pdd-double',
      name: 'Persistent Depressive Disorder with Intermittent MDE ("Double Depression")',
      dsmCode: 'F34.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-mdd-single',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-hypothyroid',
      name: 'Depressive Disorder Due to Hypothyroidism',
      dsmCode: 'F06.32',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder, Current Episode Depressed',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit17-pdd-duration',
      group: 'Persistent Depressive Disorder (>=2 Years)',
      label: 'Depressed/"gray" mood most days for >4 years with chronic fatigue, hopelessness & low self-esteem',
      linkedClueIds: ['clue17-4yr-dysthymia', 'clue17-personality-frame'],
    },
    {
      id: 'crit17-no-2mo-remission',
      group: 'Persistent Depressive Disorder (>=2 Years)',
      label: 'Never symptom-free for >2 consecutive months across the 4-year course',
      linkedClueIds: ['clue17-no-2mo-gap'],
    },
    {
      id: 'crit17-superimposed-mde',
      group: 'Superimposed MDE ("Double Depression" >=2 Weeks)',
      label: 'Acute 6-week worsening: anhedonia, 9-lb weight loss, early-morning waking, guilt & indecisiveness',
      linkedClueIds: ['clue17-6wk-mde', 'clue17-anhedonia-guilt'],
    },
    {
      id: 'crit17-ruleouts',
      group: 'Differential Rule-Outs',
      label: 'Screened out Bipolar II hypomania, primary GAD, and overt thyroid/OSA mimics',
      linkedClueIds: ['clue17-no-hypomania', 'clue17-no-gad', 'clue17-medical-screen'],
    },
    {
      id: 'crit17-safety',
      group: 'Safety & Collateral',
      label: 'Assessed passive SI, absent intent/plan/firearms, and strong family protective anchors',
      linkedClueIds: ['clue17-passive-si', 'clue17-no-intent-plan', 'clue17-no-means', 'clue17-protective'],
    },
    {
      id: 'crit17-collateral-tx',
      group: 'Safety & Collateral',
      label: 'Verified negative substance screen, spouse collateral, family history, and treatment readiness',
      linkedClueIds: ['clue17-no-substances', 'clue17-wife-collateral', 'clue17-family-dep', 'clue17-treatment-ready'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-labs-tsh',
      label: 'Order TSH with reflex Free T4, CBC, CMP, Vitamin B12, Vitamin D, and HbA1c',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Rules out hypothyroidism, anemia, B12 deficiency, or metabolic illness contributing to 4-year fatigue and recent 9-lb weight loss.',
    },
    {
      id: 'wu-ssri-snri',
      label: 'Initiate first-line SSRI (e.g., Sertraline or Escitalopram) with psychoeducation on full 6-8 week trial',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Antidepressant pharmacotherapy treats both the acute superimposed MDE and chronic PDD symptoms; PDD often requires full therapeutic dosing and patient expectation-setting.',
    },
    {
      id: 'wu-cbasp-cbt',
      label: 'Refer for Cognitive Behavioral Analysis System of Psychotherapy (CBASP) or CBT for chronic depression',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Combined pharmacotherapy + CBASP/CBT outperforms monotherapy in chronic PDD/"double depression," directly challenging entrenched hopelessness.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete Stanley-Brown Safety Plan and schedule 2-week follow-up with PHQ-9 tracking',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Addresses passive suicidal thoughts proactively and provides early check-in during SSRI initiation.',
    },
    {
      id: 'wu-collateral-wife',
      label: 'Obtain consent for spouse collateral and engage wife in supportive recovery plan',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Spouse collateral verifies the 4-year longitudinal shift and strengthens home support and adherence.',
    },
    {
      id: 'wu-watchful-waiting',
      label: 'Reassure David that low-grade pessimism is his baseline temperament and recommend watchful waiting without treatment',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: mistaking PDD + acute MDE for "personality" leaves a severe, high-burden depressive disorder untreated and elevates suicide/disability risk.',
    },
    {
      id: 'wu-stimulant-mono',
      label: 'Prescribe Modafinil or Adderall monotherapy for daytime fatigue and poor CAD focus',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Stimulant monotherapy fails to treat underlying PDD/MDE, may worsen early-morning insomnia and weight loss, and ignores suicide risk.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q17-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in today, David. You mentioned your wife encouraged you to come—what has life felt like for you lately, and how far back does it go?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Honestly, I feel fine enough to work, just tired and flat. My wife thinks something is wrong because I stopped talking at dinner.',
        open: 'For the last four years everything has felt like gray drizzle—low energy, zero confidence, going through the motions. I figured I just turned into a grumpy middle-aged guy. Then six weeks ago the bottom dropped out and even basic days feel heavy.',
      },
      revealedClues: [
        {
          id: 'clue17-hpi-dual-course',
          label: 'Dual timeline: 4-year "gray drizzle" baseline plus acute 6-week worsening',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: ['dx-mdd-single'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Rubs back of neck slowly; offers dry, resigned shrug when saying "grumpy middle-aged guy."',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Uncover Acute-on-Chronic Timeline',
      clinicalRationale:
        'Open-ended timeline inquiry reveals both the 4-year chronic baseline and the 6-week acute decompensation ("double depression").',
    },
    {
      id: 'q17-hpi-4yr-baseline',
      category: 'HPI & Symptoms',
      promptText:
        'Let\'s look closely at those four years before this recent crash—most days of the week, what were your mood, energy, and view of yourself like?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q17-hpi-open'],
        hint: 'Start with David\'s open-ended HPI first.',
      },
      responses: {
        guarded:
          'Just dragged out, cynical, and feeling like nothing I do ever really pans out.',
        open: 'Almost every day for four years I woke up tired, felt like a mediocre employee and husband, and carried this quiet sense that nothing in the future was going to feel good again. Not sobbing—just chronically deflated.',
      },
      revealedClues: [
        {
          id: 'clue17-4yr-dysthymia',
          label: '4+ years of daily depressed mood, fatigue, low self-esteem, and hopelessness (PDD)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: ['dx-mdd-single'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Confirm >=2-Year PDD Criteria',
      clinicalRationale:
        'Confirms DSM-5-TR PDD Criteria A & B (depressed mood >2 years + fatigue, low self-esteem, hopelessness).',
    },
    {
      id: 'q17-hpi-2mo-gap',
      category: 'HPI & Symptoms',
      promptText:
        'Across those four years, did you ever have a stretch of two months or longer where the gray lifted completely and you felt back to your old self?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q17-hpi-4yr-baseline'],
        minRapport: 52,
        hint: 'Explore the 4-year baseline and build moderate rapport (52+) first.',
      },
      responses: {
        guarded: 'No, maybe a good weekend on vacation, never two months.',
        open: 'No, never. Maybe I would have two or three decent days on a camping trip, then right back to the heavy gray fog. Definitely never two whole months clear.',
      },
      revealedClues: [
        {
          id: 'clue17-no-2mo-gap',
          label: 'Never symptom-free for >2 months in 4 years (meets PDD Criterion C)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: ['dx-mdd-single'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'PDD 2-Month Remission Rule',
      clinicalRationale:
        'DSM-5-TR Criterion C for PDD specifically requires that the patient has NEVER been without symptoms for >2 months at a time during the >=2-year period.',
    },
    {
      id: 'q17-hpi-6wk-acute',
      category: 'HPI & Symptoms',
      promptText:
        'Now tell me about these past six weeks—what specifically shifted when you said "the bottom dropped out"?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q17-hpi-open'],
        hint: 'Hear his opening story first.',
      },
      responses: {
        guarded:
          'I stopped sleeping past 4:30 a.m., lost almost ten pounds, and cannot make basic decisions at my desk.',
        open: 'Six weeks ago I lost all appetite and dropped nine pounds without trying, started waking up at 4:30 a.m. staring at the ceiling, and stopped doing anything I care about. At work I stare at CAD blueprints for twenty minutes unable to click a button.',
      },
      revealedClues: [
        {
          id: 'clue17-6wk-mde',
          label: '6-week superimposed MDE: 9-lb weight loss, early-morning waking, & marked indecisiveness',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Superimposed MDE ("Double Depression")',
      clinicalRationale:
        'Establishes the acute 6-week Major Depressive Episode layered atop 4 years of PDD ("Double Depression").',
    },
    {
      id: 'q17-hpi-personality-belief',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned thinking this is just your personality—were you always like this in your twenties and early thirties, or did something shift around age thirty-seven?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'No, in my twenties I was actually pretty upbeat and loved building furniture. It started around four years ago.',
        open: 'Actually, my wife reminded me that up until my mid-thirties I coached Little League, built cabinets on weekends, and cracked jokes. Around age thirty-seven after a stressful company buyout, the gray settled in and never left.',
      },
      revealedClues: [
        {
          id: 'clue17-personality-frame',
          label: 'Clear premorbid euthymic baseline in 20s/30s (refutes lifelong "personality" trait)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Demonstrating a distinct premorbid euthymic baseline reframes "this is just my personality" as a treatable late-onset depressive illness.',
    },
    {
      id: 'q17-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Since people are naturally different temperaments, it sounds like your real issue only started six weeks ago—so we can ignore the past four years, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'I mean... maybe. That is what I kept telling myself.',
        open: 'I do not know—my wife says I have been like a ghost for four years, not just six weeks. Ignoring four years feels like missing half the problem.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing 4 years of dysthymia misses PDD ("Double Depression"), which carries higher relapse rates and requires tailored long-term management.',
    },

    // Mood & Mania (4)
    {
      id: 'q17-mood-anhedonia-guilt',
      category: 'Mood & Mania',
      promptText:
        'How have your enjoyment of hobbies and your thoughts about yourself as a husband and dad been over these past six weeks?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I quit going to my woodworking shop and feel like my family is stuck carrying dead weight.',
        open: 'I haven\'t touched my woodworking tools in six weeks—nothing sparks even a flicker of interest. Worse, I look at my wife and kids and feel crushing guilt that they are stuck with a dead-weight dad.',
      },
      revealedClues: [
        {
          id: 'clue17-anhedonia-guilt',
          label: 'Marked anhedonia & excessive guilt ("dead-weight dad") in current MDE',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Voice drops slightly; looks away with a tight jaw when calling himself "dead weight."',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents Criterion A2 (anhedonia) and A7 (excessive guilt) completing the acute MDE diagnosis.',
    },
    {
      id: 'q17-mood-sleep-appetite',
      category: 'Mood & Mania',
      promptText:
        'Compare your sleep and appetite during the four years versus these last six weeks.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Before, I just slept heavy and felt sluggish; now I wake up at 4:30 a.m. and cannot eat.',
        open: 'For four years I slept seven hours and still woke up dragging. In the past six weeks I wake up wide awake at 4:30 a.m. with dread in my stomach and force myself to choke down half a sandwich.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Highlights the qualitative neurovegetative shift (terminal insomnia, anorexia) marking acute MDE onset.',
    },
    {
      id: 'q17-mood-hypomania-screen',
      category: 'Mood & Mania',
      promptText:
        'Across your life, have you ever had several days in a row feeling unusually wired, elevated, or needing only two or three hours of sleep without feeling tired?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never. I wish I had even one week of high energy.',
        open: 'No, never in my life—no high streaks, no racing speech, no spending sprees. Just steady gray until this dip.',
      },
      revealedClues: [
        {
          id: 'clue17-no-hypomania',
          label: 'Denies lifetime hypomanic or manic episodes (rules out Bipolar II)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Mandatory bipolar screen prior to initiating SSRI/SNRI monotherapy.',
    },
    {
      id: 'q17-mood-prior-mde',
      category: 'Mood & Mania',
      promptText:
        'During the four years of feeling gray, did you have any earlier deep crashes like this six-week one, or is this the first time it got this severe?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, this six-week crash is definitely the worst it has ever been.',
        open: 'This six-week slide is the lowest I have ever dropped—for the first three-plus years it just stayed on that flat, low simmer.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies longitudinal course of PDD with a first major superimposed MDE.',
    },

    // Safety & Risk (5)
    {
      id: 'q17-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When hopelessness hangs on for years and suddenly gets heavier like this, it is common for dark thoughts to creep in—have you had thoughts of ending your life or wishing you wouldn\'t wake up?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Sometimes I think it would be a relief not to wake up, though I would not actually do anything.',
        open: 'Honestly, over the past three weeks I have thought more than once that if my heart just stopped in my sleep, it would be a relief. Driving over the overpass last Tuesday, a brief thought flashed about swerving—and that scared me enough to agree to come today.',
      },
      revealedClues: [
        {
          id: 'clue17-passive-si',
          label: 'Passive SI ("relief if heart stopped") + fleeting overpass thought without intent',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Sighs deeply and meets clinician\'s eyes while disclosing frightening overpass thought.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Chronic hopelessness plus acute MDE escalation elevates suicide risk; normalized direct inquiry uncovers critical passive SI and fleeting intrusive thought.',
    },
    {
      id: 'q17-safety-intent-plan',
      category: 'Safety & Risk',
      promptText:
        'I appreciate your honesty about that overpass thought. Do you have any intent or plan to act on those thoughts, or do they frighten you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q17-safety-si'],
        hint: 'Screen for suicidal ideation first.',
      },
      responses: {
        guarded: 'No plan and no intent at all. The thought scared me.',
        open: 'No plan and zero intent—I immediately gripped the wheel and thought of my kids. It terrified me because I do not want to die; I just cannot stand feeling broken.',
      },
      revealedClues: [
        {
          id: 'clue17-no-intent-plan',
          label: 'Denies suicidal intent or plan; ego-dystonic alarm at fleeting thought',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Differentiates alarming fleeting thoughts without intent/plan from imminent suicidal action.',
    },
    {
      id: 'q17-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Have you ever tried to harm yourself before, and do you keep any firearms or dangerous medications in the house?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q17-safety-si'],
        hint: 'Screen for SI before assessing lethal means.',
      },
      responses: {
        guarded: 'Never tried anything, and no guns in our house.',
        open: 'No past attempts, no self-harm, and zero firearms at home—I do not even keep pain pills around.',
      },
      revealedClues: [
        {
          id: 'clue17-no-means',
          label: 'No prior suicide attempts and no firearms in the home',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Completes C-SSRS means and attempt-history risk assessment.',
    },
    {
      id: 'q17-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What kept you gripping that steering wheel—what anchors you most right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q17-safety-si'],
        hint: 'Explore protective factors after SI inquiry.',
      },
      responses: {
        guarded: 'My wife Elena and our two kids. I would never leave them like that.',
        open: 'My eleven-year-old son, my eight-year-old daughter, and Elena. I grew up watching my dad shut down, and I refuse to leave my kids with that kind of wound.',
      },
      revealedClues: [
        {
          id: 'clue17-protective',
          label: 'Strong protective anchors: wife and two young children; explicit refusal to harm them',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies powerful protective factors supporting safe outpatient management with safety planning.',
    },
    {
      id: 'q17-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Any thoughts of harming anyone else, or feeling irritable to the point of losing control physically?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, never. I mostly just go quiet and turn blame onto myself.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard violence/homicidal ideation check.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q17-psych-gad-worry',
      category: 'Psychosis & Trauma',
      promptText:
        'When you\'re lying awake at 4:30 a.m., is your mind racing with catastrophic worries about disasters, money, and health—or does it feel more like empty resignation?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Not really racing worries or panic—just a flat dread about facing another heavy day.',
        open: 'I am not an anxious worrier about bills or worst-case catastrophes—our finances are actually solid. It is just heavy emptiness and beating myself up that I am wasting my life.',
      },
      revealedClues: [
        {
          id: 'clue17-no-gad',
          label: 'Lacks pervasive uncontrollable worry/hyperarousal (favors PDD/MDE over GAD)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates chronic depressive resignation (PDD) from excessive uncontrollable multi-domain worry (GAD).',
    },
    {
      id: 'q17-psych-psychosis',
      category: 'Psychosis & Trauma',
      promptText:
        'Even at your lowest points, have you ever heard voices, seen things others couldn\'t, or felt like anyone was watching or persecuting you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'No hallucinations or paranoia at all—my thinking feels painfully clear and gloomy, not out of touch with reality.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out psychotic features in severe MDE.',
    },
    {
      id: 'q17-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever experienced severe trauma or accidents that bring nightmares or flashbacks?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'No major trauma, nightmares, or flashbacks.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out trauma/PTSD comorbidity.',
    },
    {
      id: 'q17-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'After four years of feeling down without getting help, do you think part of you just prefers being pessimistic?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'If that is what you think, there is not much point talking.',
        open: 'Nobody chooses to feel dead inside for four years. I thought it was just how I was built, not something I enjoyed.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Blaming the patient for learned helplessness/chronic depression destroys rapport and worsens hopelessness.',
    },

    // Medical & Substance (4)
    {
      id: 'q17-med-thyroid-osa',
      category: 'Medical & Substance',
      promptText:
        'For four years of fatigue and recent weight loss, let\'s check medical clues: any cold intolerance, dry skin, constipation, loud snoring with gasping, or recent bloodwork?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No cold intolerance or snoring issues, though I have not had bloodwork in over three years.',
        open: 'My wife says I do not snore or gasp, no cold intolerance, dry skin, or bowel changes—but honestly I have skipped primary care bloodwork for three years, so I have no idea what my thyroid or B12 look like.',
      },
      revealedClues: [
        {
          id: 'clue17-medical-screen',
          label: 'No overt hypothyroid or OSA symptoms, but no labs in >3 years + 9-lb weight loss (needs TSH/CBC/CMP)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-hypothyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Evaluates medical mimics (hypothyroidism, sleep apnea, anemia/occult illness with weight loss) and justifies baseline lab panel.',
    },
    {
      id: 'q17-med-substances',
      category: 'Medical & Substance',
      promptText:
        'How much alcohol, coffee, nicotine, cannabis, or other substances do you use in a typical week?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Maybe one beer on Friday night and two cups of coffee in the morning. No drugs.',
        open: 'Two mugs of coffee at 7 a.m., maybe one beer on Friday—lately not even that because it sits heavy. Zero tobacco, cannabis, or street drugs.',
      },
      revealedClues: [
        {
          id: 'clue17-no-substances',
          label: 'Minimal alcohol (<=1/wk); zero cannabis or illicit substance use',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out occult alcohol use disorder or cannabis-related amotivation driving 4-year dysthymia.',
    },
    {
      id: 'q17-med-meds',
      category: 'Medical & Substance',
      promptText:
        'What medications or supplements are you currently taking, and have you ever tried an antidepressant or counseling?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just atorvastatin 10 mg for cholesterol. Never tried an antidepressant or therapy.',
        open: 'Only atorvastatin 10 mg daily for borderline cholesterol. I have never taken an antidepressant or seen a counselor before today.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms treatment-naive status and checks for depressogenic medications (e.g., beta-blockers, steroids).',
    },
    {
      id: 'q17-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Which exact version of AutoCAD software does your engineering firm use at your desk?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Civil 3D. Why?',
        open: 'AutoCAD Civil 3D—not sure how that helps my mood.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield tangential question wastes limited appointment time.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q17-fam-wife-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Your wife encouraged you to come today—what has she been noticing over these four years, and would you be okay with us looping her in?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'She says I stopped laughing four years ago and just sit staring at my plate lately. You can talk to her.',
        open: 'Elena told me gently last week, "David, you haven\'t really smiled since 2022, and this month you\'ve gone completely quiet." She loves me and drove over to sit in the parking lot—I am fine with you talking to her.',
      },
      revealedClues: [
        {
          id: 'clue17-wife-collateral',
          label: 'Spouse corroborates 4-year chronic decline + acute 6-week drop; consents to collateral',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Collateral confirms the >=2-year longitudinal timeline that chronically depressed patients often normalize.',
    },
    {
      id: 'q17-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family struggled with long-term depression, anxiety, or bipolar disorder?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My dad was pretty gloomy and withdrawn his whole life, though never diagnosed.',
        open: 'My dad worked hard, barely spoke, and seemed permanently worn down his whole adult life—never saw a doctor. My mom\'s sister takes Lexapro for depression and says it saved her.',
      },
      revealedClues: [
        {
          id: 'clue17-family-dep',
          label: 'Paternal chronic dysphoria traits; maternal aunt responsive to escitalopram',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Positive family history of unipolar depression and SSRI responsiveness supports diagnosis and pharmacotherapy choice.',
    },
    {
      id: 'q17-fam-work-impact',
      category: 'Psychosocial & Family',
      promptText:
        'How is all of this affecting your performance at the engineering firm right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'I still show up every day, though I missed two drawing deadlines this month.',
        open: 'For four years I got by on autopilot, just doing the bare minimum. In the last month I missed two municipal site-plan deadlines because my focus is shot, and my supervisor asked if everything is okay at home.',
      },
      revealedClues: [
        {
          id: 'clue17-work-impairment',
          label: 'Recent occupational deterioration (missed deadlines) during acute MDE overlay',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-pdd-double'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents functional impairment escalation distinguishing acute MDE overlay from compensated dysthymia.',
    },
    {
      id: 'q17-fam-treatment-hope',
      category: 'Psychosocial & Family',
      promptText:
        'Knowing this four-year fog isn\'t a permanent personality flaw—and actually responds well to combined medication and targeted therapy—how open are you to trying treatment?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'If there is a real chance I could feel like myself again for my kids, I will try it.',
        open: 'Honestly, hearing that it is a treatable condition and not just me turning bitter takes a weight off my chest. As long as a medication doesn\'t turn me into a zombie, I am willing to give meds and counseling a fair shot.',
      },
      revealedClues: [
        {
          id: 'clue17-treatment-ready',
          label: 'Reframed hopeless "personality" belief; agrees to combined SSRI + therapy trial',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Posture straightens slightly; gives a genuine, quiet nod of relief.',
      rubricWeight: 'high',
      clinicalRationale:
        'Psychoeducation reframing PDD as a treatable medical condition counters chronic hopelessness and builds adherence.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Reframing chronic hopelessness and engaging in combined treatment',
    patientPushback:
      '"Look, I have felt gray and flat for four years. I think this is just who I am now. Why bother with weeks of counseling and daily medication if my personality is already set?"',
    options: [
      {
        id: 'close-c17-therapeutic',
        text: '"After carrying that gray weight for four years, it is easy to assume it is just who you are, David. Because you felt well before age thirty-seven, this is treatable, and checking baseline labs alongside daily medication and structured therapy offers real relief."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Hearing you point back to how I felt before thirty-seven actually makes me pause. Maybe it really is not permanent. Let us get the bloodwork done and talk through how the medication and therapy work."',
        feedback:
          'Uses his own premorbid history to counter chronic hopelessness, avoids mislabeling Persistent Depressive Disorder with superimposed MDE ("Double Depression") as personality, and aligns labs, SSRI, and CBASP/CBT.',
      },
      {
        id: 'close-c17-jargon',
        text: '"Your four-year chronic dysphoric baseline with an acute six-week neurovegetative exacerbation reflects entrenched learned helplessness and monoaminergic dysregulation, which evidence-based guidelines treat through combined serotonergic pharmacotherapy and cognitive-behavioral analysis rather than watchful waiting."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"That sounds pretty complicated, honestly. I am not sure I follow any of that, and I still feel pretty hopeless about changing."',
        feedback:
          'Heavy clinical jargon reinforces detachment and misses the chance to connect treatment hope to his own pre-illness baseline.',
      },
      {
        id: 'close-c17-acquiescent',
        text: '"I respect that you know your own temperament best, David. If you do not want daily medication or counseling right now, we can hold off on treatment, watch things over the next few months, or try a daytime focus pill for work."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Yeah, holding off or just getting something to focus at work sounds easier." (Leaves severe PDD + MDE and passive SI untreated.)',
        feedback:
          'Validating chronic depression as mere "temperament" with watchful waiting or stimulant monotherapy is unsafe and leaves a high-burden MDE with passive SI untreated.',
      },
    ],
  },
};
