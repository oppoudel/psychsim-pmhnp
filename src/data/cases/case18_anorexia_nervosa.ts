import { ClinicalCase } from '../../types/clinical';

export const case18AnorexiaNervosa: ClinicalCase = {
  id: 'case-18-anorexia-nervosa',
  caseNumber: 18,
  title: '"I\'m terrified of gaining weight even though my doctor says I\'m too thin"',
  difficulty: 'Intermediate',
  estimatedMinutes: 17,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Eating Disorders & Medical Stabilization',
  chiefComplaint:
    '"Coach suspended me from track practice until I get cleared here—I feel totally fine, I just eat clean and run."',
  patientProfile: {
    name: 'Hannah Park',
    age: 19,
    pronouns: 'she/her',
    occupation: 'College Sophomore & Varsity Cross-Country Runner',
    setting: 'Outpatient Behavioral Health / Student Health Urgent Referral',
    vitals: {
      bp: '90/58 mmHg',
      hr: '46 bpm',
      rr: '14/min',
      temp: '97.1°F (36.2°C)',
      spo2: '99% RA',
      weight: '96 lbs (down 24 lbs in 8 months)',
      bmi: '16.4',
    },
    initialMSE: {
      appearance: 'Oversized sweatshirt and leggings, cachectic facial features, dry lips, pale skin, wrapped arms around torso',
      behavior: 'Polite, rigid posture, guardedly defensive when track suspension is mentioned',
      speech: 'Soft, measured, precise cadence, normal rate',
      mood: '"Fine, just annoyed about being benched"',
      affect: 'Constricted, mildly irritable when food/weight is raised, anxious beneath composure',
      thoughtProcess: 'Linear, goal-directed, rigid/perfectionistic around calories and mileage',
      thoughtContent:
        'Intense fear of weight gain, severe body image distortion (perceives self as "flabby"); denies delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; reports mild afternoon mental slowing',
      insightJudgment:
        'Poor regarding medical danger of bradycardia/BMI 16.4; minimizes starvation severity',
    },
  },
  screeningTools: [
    {
      id: 'scr-c18-scoff',
      toolName: 'SCOFF Eating Disorder Screener',
      abbreviation: 'SCOFF',
      score: '3 / 5',
      severity: 'Positive eating disorder screen (cutoff >= 2)',
      status: 'positive',
      keyFindings: [
        'Endorses severe body image distortion (perceives thighs and stomach as "flabby" at BMI 16.4)',
        'Food weighing, calorie rules (~600 kcal/day), and compulsive mileage dominate daily life and social functioning',
        'Significant weight loss (24 lbs over 8 months to 96 lbs) with denial of self-induced vomiting',
      ],
      clinicalSignificance:
        'Flags probable eating disorder and triggers urgent medical evaluation given bradycardia (HR 46 bpm), hypotension (90/58 mmHg), hypothermia (97.1 F), and orthostatic presyncope.',
    },
    {
      id: 'scr-c18-edeq',
      toolName: 'Eating Disorder Examination Questionnaire',
      abbreviation: 'EDE-Q',
      score: '4.9 / 6.0 Global',
      severity: 'Severe eating disorder psychopathology (Restricting profile)',
      status: 'positive',
      keyFindings: [
        'Extreme Dietary Restraint (~600 kcal/day measured on kitchen scale) paired with 10-mile/2-hour compulsive daily running',
        'Severe Weight and Shape Overvaluation with hourly collarbone/waist checking and panic over 0.5-lb shifts',
        'Zero binge-eating, self-induced vomiting, laxative, or diuretic episodes (confirms Restricting Type)',
      ],
      clinicalSignificance:
        'Confirms Severe Anorexia Nervosa, Restricting Type (F50.01; BMI 16.4, 7-month amenorrhea) and distinguishes it from Bulimia Nervosa and ARFID (avoidance is driven by calorie/fat fear, not sensory aversion).',
    },
    {
      id: 'scr-c18-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '11 / 27',
      severity: 'Moderate depressive and fatigue symptoms (10-14 range)',
      status: 'elevated',
      keyFindings: [
        'Endorses physical weakness, afternoon mental slowing, fragmented sleep (waking cold/hungry at 4:30 a.m.), and mealtime irritability',
        'Social withdrawal stems from avoiding campus food gatherings rather than primary anhedonia',
        'Item 9 (suicidal ideation) = 0; explicitly denies suicidal thoughts, intent, or self-harm',
      ],
      clinicalSignificance:
        'Documents starvation-induced neurovegetative fatigue rather than primary MDD and reinforces that patient-requested Bupropion is strictly contraindicated due to seizure risk in anorexia.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-anorexia-restricting',
    keyRuleOutIds: ['dx-bulimia', 'dx-arfid', 'dx-hyperthyroid-malignancy'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-ecg-labs',
      'wu-medical-stabilization',
      'wu-halt-exercise',
      'wu-fbt-cbt',
      'wu-collateral-family',
    ],
    teachingSummary:
      'Hannah meets DSM-5-TR criteria for Anorexia Nervosa, Restricting Type, Severe (F50.01; BMI 16.4 <17.0, with secondary amenorrhea x 7 months). Restriction (~600 kcal/day) plus 2 hours of compulsive running is driven by intense fear of weight gain and body image distortion—excluding ARFID (no shape/weight concern) and Bulimia Nervosa (no binge/purge episodes and low BMI). Vital signs demonstrate high medical acuity: sinus bradycardia (HR 46 bpm), hypotension (90/58 mmHg), hypothermia (97.1°F), and orthostatic presyncope. Immediate management requires 12-lead ECG, orthostatics, electrolytes/phosphorus (refeeding syndrome risk), halting strenuous exercise, medical stabilization/higher-level eating disorder care, and strictly avoiding Bupropion (contraindicated due to seizure risk).',
  },
  possibleDiagnoses: [
    {
      id: 'dx-anorexia-restricting',
      name: 'Anorexia Nervosa, Restricting Type',
      dsmCode: 'F50.01',
      category: 'Feeding and Eating Disorders',
    },
    {
      id: 'dx-bulimia',
      name: 'Bulimia Nervosa',
      dsmCode: 'F50.2',
      category: 'Feeding and Eating Disorders',
    },
    {
      id: 'dx-arfid',
      name: 'Avoidant/Restrictive Food Intake Disorder (ARFID)',
      dsmCode: 'F50.82',
      category: 'Feeding and Eating Disorders',
    },
    {
      id: 'dx-hyperthyroid-malignancy',
      name: 'Weight Loss Secondary to Hyperthyroidism or Occult Medical Illness',
      dsmCode: 'F06.30',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-ocd',
      name: 'Obsessive-Compulsive Disorder',
      dsmCode: 'F42.2',
      category: 'Obsessive-Compulsive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit18-restriction-bmi',
      group: 'DSM-5-TR Anorexia Nervosa Criteria',
      label: 'Severe caloric restriction (~600 kcal/day) leading to BMI 16.4 (24-lb loss in 8 mos)',
      linkedClueIds: ['clue18-600kcal', 'clue18-compulsive-run'],
    },
    {
      id: 'crit18-fear-bodyimage',
      group: 'DSM-5-TR Anorexia Nervosa Criteria',
      label: 'Intense fear of weight gain & distorted body perception despite BMI 16.4',
      linkedClueIds: ['clue18-fear-fat', 'clue18-body-distortion'],
    },
    {
      id: 'crit18-restricting-subtype',
      group: 'Subtype & Eating Disorder Rule-Outs',
      label: 'Restricting Type confirmed (no binge eating, vomiting, laxatives, or diuretics); rules out ARFID & Bulimia',
      linkedClueIds: ['clue18-no-binge-purge', 'clue18-not-arfid'],
    },
    {
      id: 'crit18-medical-instability',
      group: 'High Medical & Cardiac Acuity',
      label: 'Bradycardia (HR 46), hypotension (90/58), hypothermia, presyncope & 7-month amenorrhea',
      linkedClueIds: ['clue18-syncope-cardiac', 'clue18-amenorrhea'],
    },
    {
      id: 'crit18-med-safety',
      group: 'Pharmacotherapy & Medical Rule-Outs',
      label: 'Screened medical weight-loss mimics, stimulants, and bupropion seizure contraindication',
      linkedClueIds: ['clue18-no-hyperthyroid', 'clue18-bupropion-ask'],
    },
    {
      id: 'crit18-safety-si',
      group: 'Psychiatric Safety & Collateral',
      label: 'Assessed SI, means, protective anchors, and family/sports medicine collateral',
      linkedClueIds: ['clue18-no-si', 'clue18-protective', 'clue18-parents-collateral'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-ecg-labs',
      label: 'Order urgent 12-lead ECG, orthostatic vitals, CBC, CMP, Magnesium, Phosphorus, TSH/Free T4, and Urine Pregnancy Test',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Bradycardia (HR 46) and hypotension require immediate ECG (QTc/arrhythmia check) plus baseline phosphorus/electrolytes before cautious refeeding.',
    },
    {
      id: 'wu-medical-stabilization',
      label: 'Arrange urgent medical stabilization & higher level of care evaluation (inpatient medical/ED unit vs. PHP)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'HR <50 bpm, BP 90/58, hypothermia, and orthostatic presyncope meet APA/SAHM medical instability criteria requiring urgent medical monitoring.',
    },
    {
      id: 'wu-halt-exercise',
      label: 'Suspend all strenuous running/exercise immediately and initiate supervised slow nutritional rehabilitation',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Continuing 2-hour daily runs with HR 46 and BMI 16.4 risks sudden cardiac arrest; gradual supervised refeeding prevents refeeding hypophosphatemia.',
    },
    {
      id: 'wu-fbt-cbt',
      label: 'Refer to specialized Eating Disorder team (Registered Dietitian + FBT / CBT-E psychotherapy)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Nutritional restoration plus specialized eating disorder psychotherapy (FBT/CBT-E) is first-line; SSRIs have poor efficacy in acutely underweight AN.',
    },
    {
      id: 'wu-collateral-family',
      label: 'Obtain consent to coordinate with parents and college sports medicine physician',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Family involvement and unified athletic medical clearance boundaries are critical for safety and adherence in a 19-year-old student.',
    },
    {
      id: 'wu-bupropion',
      label: 'Start Bupropion XL 150 mg daily for fatigue/mood because it is weight-neutral',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: Bupropion carries an FDA boxed/clinical contraindication in Anorexia Nervosa and Bulimia Nervosa due to markedly increased seizure risk.',
    },
    {
      id: 'wu-clear-track',
      label: 'Clear Hannah to resume varsity cross-country practice with a multivitamin and 1-month follow-up',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: clearing an athlete with HR 46 bpm, BP 90/58, BMI 16.4, and presyncope for vigorous running risks fatal arrhythmia.',
    },
    {
      id: 'wu-rapid-calories',
      label: 'Instruct Hannah to immediately eat 3,500 kcal/day unsupervised at her dorm',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Aggressive unsupervised caloric loading in severe malnutrition risks life-threatening refeeding syndrome (hypophosphatemia, fluid shifts, arrhythmia).',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q18-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'I know being pulled from track practice feels frustrating, Hannah. Putting the coach\'s rule aside for a minute, how have things been going for you over these past eight months?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Honestly, I feel totally fine and everyone is overreacting because I tightened up my diet for race season.',
        open: 'I worked really hard since spring to lean out for cross-country, and honestly getting benched makes me panic because I lose control when I am not training. Everyone acts like I am sick, when I am just disciplined about clean food.',
      },
      revealedClues: [
        {
          id: 'clue18-hpi-minimization',
          label: '8-month intentional weight loss framed as "clean eating"; anxiety over losing training control',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Arms stay crossed tightly; voice softens slightly when admitting fear of losing control.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Non-Defensive Open HPI',
      clinicalRationale:
        'Validating her frustration over track suspension reduces defensiveness and uncovers control-driven restriction.',
    },
    {
      id: 'q18-hpi-intake-restriction',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through a typical day of eating from waking up to going to sleep—what and how much do you actually eat?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q18-hpi-open'],
        hint: 'Begin with Hannah\'s open-ended perspective first.',
      },
      responses: {
        guarded:
          'I eat clean—black coffee, salad, egg whites, maybe fruit. I avoid heavy carbs and fats.',
        open: 'Black coffee before my run, two egg whites and half a grapefruit around noon, plain iceberg lettuce with salsa at 4 p.m., and a small bowl of steamed broccoli before bed—about 600 calories total. I weigh everything on a kitchen scale.',
      },
      revealedClues: [
        {
          id: 'clue18-600kcal',
          label: 'Severe caloric restriction (~600 kcal/day) with rigid food weighing',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: ['dx-hyperthyroid-malignancy'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Quantify Caloric Restriction',
      clinicalRationale:
        'A concrete 24-hour dietary recall exposes severe starvation (~600 kcal/day) masked by vague phrases like "clean eating."',
    },
    {
      id: 'q18-hpi-exercise',
      category: 'HPI & Symptoms',
      promptText:
        'Now that practice is paused, how much are you still running or working out on your own each day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q18-hpi-open'],
        hint: 'Hear her opening story first.',
      },
      responses: {
        guarded:
          'I still run on the treadmill in the morning so I do not lose my conditioning.',
        open: 'Even after coach benched me, I wake up at 5 a.m. to run ten miles on an off-campus treadmill—about two hours—plus forty minutes of planks in my dorm. If I miss a workout, I feel panicked and skip dinner.',
      },
      revealedClues: [
        {
          id: 'clue18-compulsive-run',
          label: 'Compulsive 2-hour/10-mile daily running despite medical hold; food restriction if missed',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Uncovers hidden compulsive exercise compounding severe energy deficit and cardiac strain.',
    },
    {
      id: 'q18-hpi-fear-weight',
      category: 'HPI & Symptoms',
      promptText:
        'Your doctor noted your BMI is 16.4 and wants you to gain weight back—what happens inside you when you picture gaining five or ten pounds?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q18-hpi-intake-restriction'],
        minRapport: 52,
        hint: 'Quantify intake and build moderate rapport (52+) first.',
      },
      responses: {
        guarded:
          'Honestly, the thought of the scale going up makes my heart pound. I cannot do that.',
        open: 'It makes my chest lock up with pure terror. Even seeing the scale go up half a pound from water weight sends me into tears for the rest of the day—I check my collarbones and waist in the mirror every hour.',
      },
      revealedClues: [
        {
          id: 'clue18-fear-fat',
          label: 'Intense terror of weight gain even at BMI 16.4; hourly body checking',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: ['dx-arfid', 'dx-hyperthyroid-malignancy'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Voice trembles slightly and fingers trace collarbone unconsciously.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Assess Fear of Weight Gain (Criterion B)',
      clinicalRationale:
        'Confirms DSM-5-TR Criterion B (intense fear of gaining weight/becoming fat), separating Anorexia Nervosa from ARFID and medical weight loss.',
    },
    {
      id: 'q18-hpi-body-image',
      category: 'HPI & Symptoms',
      promptText:
        'When you look in the mirror right now at 96 pounds, what do you actually see?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q18-hpi-fear-weight'],
        minRapport: 55,
        hint: 'Explore her fear of weight gain and build trusting rapport (55+) first.',
      },
      responses: {
        guarded:
          'I know the doctor says I am underweight, though I still feel soft around my stomach and thighs.',
        open: 'Everyone keeps saying I look frail, which confuses me because when I look down or in the mirror, my thighs and stomach still look flabby and too big to me. I do not feel "too thin" at all.',
      },
      revealedClues: [
        {
          id: 'clue18-body-distortion',
          label: 'Marked body image distortion & lack of recognition of low-weight seriousness (Criterion C)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: ['dx-arfid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents DSM-5-TR Criterion C (disturbance in how body weight/shape is experienced and persistent lack of recognition of seriousness).',
    },
    {
      id: 'q18-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'You look dangerously emaciated—why are you starving yourself just to fit a skinny beauty ideal?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded: 'I am not starving myself for vanity. This interview is pointless.',
        open: 'That is completely insulting—it is not about looking like a model, and lecturing me like a child just makes me want to walk out.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Confrontational comments about appearance ("emaciated") and simplistic motives ("skinny ideal") provoke intense defensiveness in Anorexia Nervosa.',
    },

    // Mood & Mania (4)
    {
      id: 'q18-mood-depression-irritability',
      category: 'Mood & Mania',
      promptText:
        'How have your mood, patience, and enjoyment of college life been as your weight dropped?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'I get snappy when people nag me to eat, and I mostly stay in my room studying.',
        open: 'Honestly, I snap at my roommate over tiny things, cry when I am stressed about meals, and stopped going to campus events because everyone hangs out around pizza. Mostly I just feel numb and preoccupied with food.',
      },
      revealedClues: [
        {
          id: 'clue18-starvation-dysphoria',
          label: 'Starvation-related irritability, social withdrawal around food, and mealtime anxiety',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Recognizes secondary mood/social withdrawal effects of semi-starvation and food avoidance.',
    },
    {
      id: 'q18-mood-ocd-rigidity',
      category: 'Mood & Mania',
      promptText:
        'Outside of calories, running, and body checks, do you have obsessive rituals like washing hands, checking door locks, or counting things?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, just my food rules—like cutting food into tiny bites and eating alone.',
        open: 'No hand-washing or lock-checking rituals at all—my rigid rules are strictly about meal timing, calorie counts, and hitting exact mileage.',
      },
      revealedClues: [
        {
          id: 'clue18-not-primary-ocd',
          label: 'Rituals confined strictly to eating/weight/exercise (rules out primary OCD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: ['dx-ocd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms obsessionality is restricted to weight/shape/food rather than separate primary OCD.',
    },
    {
      id: 'q18-mood-sleep',
      category: 'Mood & Mania',
      promptText:
        'How are you sleeping at night, and what wakes you up?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'I sleep light and wake up freezing or hungry around 4:30 a.m.',
        open: 'I toss and turn from stomach growling and being freezing cold under three blankets, then wake up early anyway to get my run done before class.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies starvation-associated hypothermia and fragmented sleep.',
    },
    {
      id: 'q18-mood-hypomania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had days where you felt euphoric, grandiose, or talked rapidly on almost no sleep—separate from forcing yourself to run?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never. I push through on willpower and coffee, not high moods.',
        open: 'No, never—I actually feel physically weak and sluggish between workouts.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out bipolar hypomania driving hyperactivity.',
    },

    // Safety & Risk (5)
    {
      id: 'q18-safety-medical-syncope',
      category: 'Safety & Risk',
      promptText:
        'With a heart rate of 46 and blood pressure of 90/58, I need to check your physical safety: have you had dizziness, near-fainting, chest fluttering, shortness of breath, or feeling freezing cold?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Sometimes my vision goes gray for a second when I stand up, and my hands are always purple and cold.',
        open: 'Every morning when I stand up out of bed my vision blacks out for a few seconds and I have to grab the dresser. My chest flutters walking up dorm stairs, my hair is clogging the shower drain, and my hands stay ice-cold.',
      },
      revealedClues: [
        {
          id: 'clue18-syncope-cardiac',
          label: 'Orthostatic presyncope, exertional palpitations, acrocyanosis, & hair thinning with HR 46/BP 90/58',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Looks briefly startled hearing HR 46 connected to her morning vision blackouts.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Assess Cardiac & Medical Instability',
      clinicalRationale:
        'Anorexia Nervosa has the highest mortality rate of any psychiatric disorder (cardiac arrest + suicide). Assessing orthostatic presyncope and palpitations is critical.',
    },
    {
      id: 'q18-safety-binge-purge',
      category: 'Safety & Risk',
      promptText:
        'Have you ever had episodes where you felt out of control eating large amounts, or made yourself vomit, or used laxatives, diuretics, or diet pills?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, never. I never binge and never throw up or take laxatives.',
        open: 'No—never binged, never made myself throw up, and never touched laxatives, water pills, or fat burners. I just restrict strictly.',
      },
      revealedClues: [
        {
          id: 'clue18-no-binge-purge',
          label: 'Denies binge eating, purging, laxatives, or diuretics (Restricting Type; rules out Bulimia)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: ['dx-bulimia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates Anorexia Restricting Type from Binge-Eating/Purging Type and Bulimia Nervosa, and checks for hypokalemia/arrhythmia triggers.',
    },
    {
      id: 'q18-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When things feel heavy or out of control—especially with track paused—have you had any thoughts of hurting yourself or ending your life?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded: 'No, I do not want to kill myself. I just panic when people try to make me gain weight.',
        open: 'No, I have never thought about suicide or hurting myself intentionally. Being benched makes me feel trapped and panicky, not suicidal.',
      },
      revealedClues: [
        {
          id: 'clue18-no-si',
          label: 'Denies suicidal ideation, intent, or intentional self-harm',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Suicide is the second leading cause of mortality in Anorexia Nervosa; direct SI screening is mandatory.',
    },
    {
      id: 'q18-safety-intent-means',
      category: 'Safety & Risk',
      promptText:
        'Have you ever cut yourself or had any past suicide attempts or scares?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q18-safety-si'],
        hint: 'Ask about suicidal ideation first.',
      },
      responses: {
        guarded: 'Never any cutting or past attempts.',
        open: 'No cutting, no overdoses, no past attempts at all.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes self-harm and attempt history screening.',
    },
    {
      id: 'q18-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Outside of running, what do you love about your life right now—who and what matters most to you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q18-safety-si'],
        hint: 'Explore protective factors after safety inquiry.',
      },
      responses: {
        guarded: 'My little sister, my biology pre-med classes, and wanting to stay healthy enough for college.',
        open: 'My sixteen-year-old sister looks up to me, I love my biology labs and want to go to PA school, and honestly I am scared of ending up in the hospital or ruining my heart.',
      },
      revealedClues: [
        {
          id: 'clue18-protective',
          label: 'Protective anchors: younger sister, pre-PA academic goals, fear of cardiac harm',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies non-weight values (sister, PA school, protecting heart) to leverage in motivational interviewing.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q18-psych-arfid-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'Some people avoid food because of texture sensitivity, choking fears, or stomach pain rather than weight—how does that compare to your eating?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No problem with textures or swallowing—I actually miss pizza and bagels, I just will not let myself eat them because of calories.',
        open: 'I used to love every food—sushi, pasta, ice cream—and I have zero fear of choking or throwing up. I avoid them purely because I am terrified of calories and gaining body fat.',
      },
      revealedClues: [
        {
          id: 'clue18-not-arfid',
          label: 'Food avoidance driven purely by calorie/fat fear rather than sensory/choking aversion (rules out ARFID)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: ['dx-arfid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Cleanly differentiates Anorexia Nervosa from ARFID (which lacks shape/weight disturbance).',
    },
    {
      id: 'q18-psych-psychosis-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever heard voices, felt watched/persecuted, or been through any traumatic event that makes your body feel unsafe?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No hallucinations and no trauma history.',
        open: 'No voices, no paranoia, and never any trauma or assault.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychotic beliefs about food or trauma-driven body control.',
    },
    {
      id: 'q18-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'When you refuse food, are voices telling you that the dining hall food is poisoned?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'No! I am not hallucinating.',
        open: 'No, of course not—I know the food isn\'t poisoned. Asking me if I am hearing things makes me feel like you are not taking me seriously.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Confusing anorexic food rules with psychotic somatic delusions damages credibility and alliance.',
    },

    // Medical & Substance (5)
    {
      id: 'q18-med-amenorrhea',
      category: 'Medical & Substance',
      promptText:
        'Tell me about your menstrual periods—when was your last period, and is there any chance of pregnancy?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'My period stopped seven months ago. No chance I am pregnant.',
        open: 'My periods used to be every twenty-eight days like clockwork, and they stopped completely seven months ago after I dropped under 108 pounds. I am not sexually active, so zero chance of pregnancy.',
      },
      revealedClues: [
        {
          id: 'clue18-amenorrhea',
          label: 'Secondary amenorrhea x 7 months (hypothalamic suppression from energy deficit)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Secondary Amenorrhea & Bone Risk',
      clinicalRationale:
        'Confirms hypothalamic-pituitary-gonadal suppression (Female Athlete Triad / RED-S) signaling severe endocrine impact and osteopenia risk.',
    },
    {
      id: 'q18-med-gi-medical-ruleout',
      category: 'Medical & Substance',
      promptText:
        'To make sure nothing medical is secretly draining your weight: any chronic diarrhea, bloody stools, heat intolerance, racing pulse, fevers, or night sweats?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Only mild constipation from eating little. No diarrhea, fever, or racing heart—my pulse is super slow.',
        open: 'Just mild constipation and feeling full quickly when I eat, which makes sense on 600 calories. Zero diarrhea, fevers, tremors, or heat intolerance—the exact opposite, I am freezing and my pulse is 46.',
      },
      revealedClues: [
        {
          id: 'clue18-no-hyperthyroid',
          label: 'Denies diarrhea, fever, heat intolerance, or tachycardia (rules out hyperthyroidism/IBD/malignancy)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: ['dx-hyperthyroid-malignancy'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Excludes hyperthyroidism, celiac/IBD, and occult malignancy as alternative causes of 24-lb weight loss.',
    },
    {
      id: 'q18-med-substances-stimulants',
      category: 'Medical & Substance',
      promptText:
        'How much caffeine, Adderall, nicotine, alcohol, or appetite suppressants are you using?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just black coffee—three cups a day. No stimulants, alcohol, or vapes.',
        open: 'Three cups of black coffee a day to blunt hunger and stay awake in class. Zero Adderall, no diet pills, no nicotine, and no alcohol because of the calories.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks for occult stimulant misuse (Adderall/caffeine) driving appetite suppression or arrhythmia risk.',
    },
    {
      id: 'q18-med-meds-bupropion-check',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any prescriptions or supplements, or hoping to start any specific medication?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No medications. My friend mentioned Wellbutrin helps energy without weight gain—could I take that?',
        open: 'No prescriptions right now. A girl in my dorm takes Wellbutrin and said it boosts energy without weight gain—if I have to take something for mood, I would only want something like that.',
      },
      revealedClues: [
        {
          id: 'clue18-bupropion-ask',
          label: 'Requests Bupropion (Wellbutrin)—strictly contraindicated in Anorexia due to seizure risk',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Surfaces a high-yield board/clinical pharmacology safety trap: Bupropion is strictly contraindicated in eating disorders.',
    },
    {
      id: 'q18-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What exact brand and model of running shoes do you wear for cross-country?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Brooks Ghosts... is that relevant?',
        open: 'Brooks Ghosts—I am worried about my heart rate and track eligibility, not my shoes.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant athletic trivia wastes valuable assessment time.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q18-fam-athletic-culture',
      category: 'Psychosocial & Family',
      promptText:
        'How did this weight loss start eight months ago—was there a comment, injury, or pressure around track?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'In spring an assistant coach talked about "ideal race weight," and I went from 120 down to 96.',
        open: 'Last April an assistant coach made an offhand remark about lighter runners shaving seconds off 5K times. I weighed 120 then and started cutting 200 calories, then kept moving the goalpost down until I hit 96 pounds.',
      },
      revealedClues: [
        {
          id: 'clue18-sport-precipitant',
          label: 'Weight dropped from 120 to 96 lbs over 8 months following "race weight" remark',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-anorexia-restricting'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies athletic perfectionism and external "race weight" reinforcement as key precipitants.',
    },
    {
      id: 'q18-fam-parents-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Do your parents know about the 24-pound weight loss and getting pulled from practice—and can we involve them in supporting your medical care?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'They noticed I looked thin at Thanksgiving, though they do not know my heart rate is 46.',
        open: 'My mom got super worried at Thanksgiving when she hugged me and felt my ribs, though I brushed it off. They live ninety minutes away and love me—if I need medical tests today, yes, you can call my mom with me.',
      },
      revealedClues: [
        {
          id: 'clue18-parents-collateral',
          label: 'Supportive parents 90 min away; consents to involve mother in medical/FBT planning',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Family-based support and collateral alignment are cornerstones of recovery in transition-age youth with AN.',
    },
    {
      id: 'q18-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family struggled with eating disorders, anxiety, or depression?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My older cousin had generalized anxiety; no eating disorders.',
        open: 'My older cousin takes Lexapro for anxiety, and my dad is very perfectionistic about work, though nobody else had an eating disorder.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses familial predisposition to perfectionism and anxiety-spectrum traits.',
    },
    {
      id: 'q18-fam-motivation',
      category: 'Psychosocial & Family',
      promptText:
        'Hearing that a heart rate of 46 and morning blackouts put your heart at real risk, how open are you to getting an ECG, labs, and halting running while we stabilize you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'I hate stopping running, though the morning blackouts do scare me. I will get the ECG.',
        open: 'I did not realize 46 was dangerous—I thought low heart rate just meant I was super fit. I do not want to pass out or drop out of school, so I will do the ECG, bloodwork, and talk to the medical team today.',
      },
      revealedClues: [
        {
          id: 'clue18-agrees-medical',
          label: 'Agrees to urgent ECG, electrolyte labs, and medical stabilization consult',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Unfurls arms and nods slowly, taking a steadying breath as she agrees to urgent medical workup.',
      rubricWeight: 'high',
      clinicalRationale:
        'Motivational framing (linking athletic bradycardia myth to real presyncope/cardiac risk) secures voluntary acceptance of urgent medical workup.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Addressing athletic clearance refusal and urgent medical safety',
    patientPushback:
      '"I feel fine except for being tired, and low heart rate just means I am fit! Why cannot you clear me for track practice and just give me a weight-neutral energy pill like Wellbutrin?"',
    options: [
      {
        id: 'close-c18-therapeutic',
        text: '"I hear how deeply running means to you, Hannah. With a heart rate of forty-six, low blood pressure, and morning blackouts, your heart is strained, and Wellbutrin carries serious seizure risk, so let us prioritize an ECG, labs, and safe medical stabilization."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"I did not realize blacking out with a heart rate of forty-six meant my heart is strained, not fit. I hate sitting out track, but I do not want a seizure or cardiac problem, so I will do the ECG and labs."',
        feedback:
          'Validates her athletic identity while correcting the dangerous bradycardia-fitness myth, clearly explaining why Bupropion is FDA-contraindicated in Anorexia Nervosa (seizure risk), and securing urgent ECG, electrolytes/phosphorus, and medical stabilization.',
      },
      {
        id: 'close-c18-jargon',
        text: '"Marked starvation-induced vagal bradycardia, orthostatic hypotension, and hypothermia reflect severe metabolic decompensation with high arrhythmia and refeeding hypophosphatemia risk, while bupropion is strictly contraindicated by FDA labeling due to lowered seizure threshold in severely underweight individuals."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"You are throwing a lot of scary medical terms at me, and it still feels like everyone just wants to bench me and make me gain weight."',
        feedback:
          'Technical pathophysiology fails to address her athletic motivation and fear of weight gain, raising defensiveness.',
      },
      {
        id: 'close-c18-acquiescent',
        text: '"Since you feel steady enough today and your coach is waiting on paperwork, I can clear you for light track workouts, skip the inpatient consult, and start a low-dose weight-neutral pill for your afternoon energy while checking back next month."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank you! Coach will be relieved I can start running again this week." (Exposes severely bradycardic, hypotensive patient to fatal arrhythmia and Bupropion seizure risk.)',
        feedback:
          'Clearing a patient with HR 46 bpm, BP 90/58, BMI 16.4, and presyncope for exercise—or prescribing Bupropion in Anorexia Nervosa—is clinically contraindicated and potentially fatal.',
      },
    ],
  },
};
