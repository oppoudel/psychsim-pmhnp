import { ClinicalCase } from '../../types/clinical';

export const case36BulimiaNervosa: ClinicalCase = {
  id: 'case-36-bulimia-nervosa',
  caseNumber: 36,
  title:
    '"I binge after class and make myself throw up so nobody notices my weight changing"',
  difficulty: 'Foundational',
  estimatedMinutes: 16,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Eating Disorders & Medical Risk',
  chiefComplaint:
    '"I finally came in because my cheeks look puffy, my heart fluttered during clinicals yesterday, and I cannot stop this cycle on my own."',
  patientProfile: {
    name: 'Maya Patel',
    age: 22,
    pronouns: 'she/her',
    occupation: 'Senior BSN Nursing Student',
    setting: 'University Student Health Behavioral Clinic — New Intake',
    vitals: {
      bp: '104/66 mmHg',
      hr: '64 bpm',
      rr: '16/min',
      temp: '98.2°F (36.8°C)',
      spo2: '99% RA',
      weight: '128 lbs (5\'5")',
      bmi: '21.4',
    },
    initialMSE: {
      appearance:
        'Neat oversized cardigan, slight bilateral cheek/parotid fullness, small healed abrasion over right second knuckle',
      behavior:
        'Cooperative, polite, sits with arms folded across abdomen, avoids eye contact when eating habits are mentioned',
      speech: 'Normal rate and articulation, soft volume when discussing purging',
      mood: '"Ashamed and worn out"',
      affect: 'Anxious, mildly constricted, tearful when describing secrecy',
      thoughtProcess: 'Linear, organized, goal-directed',
      thoughtContent:
        'Preoccupied with body shape, calorie compensation, and fear of weight gain; denies delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; reports occasional afternoon lightheadedness',
      insightJudgment:
        'Fair; recognizes behavior is unhealthy and worries about cardiac risk, though hopes to avoid weight gain',
    },
  },
  screeningTools: [
    {
      id: 'scr-c36-scoff',
      toolName: 'SCOFF Eating Disorder Screener',
      abbreviation: 'SCOFF',
      score: '4 / 5',
      severity: 'Positive eating disorder screen (cutoff >= 2)',
      status: 'positive',
      availability: 'intake',
      keyFindings: [
        'Endorses making herself sick because she feels uncomfortably full',
        'Reports losing control over how much she eats during evening episodes',
        'Believes she looks heavy despite normal BMI (21.4) and reports food dominates her life',
      ],
      clinicalSignificance:
        'Strongly flags an active eating disorder at intake and warrants detailed evaluation of binge/purge frequency, medical stability, and weight history.',
    },
    {
      id: 'scr-c36-edeq',
      toolName: 'Eating Disorder Examination Questionnaire',
      abbreviation: 'EDE-Q',
      score: '4.4 / 6.0 Global',
      severity: 'Clinically significant bulimic psychopathology',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Documents 18 objective binge-eating episodes and 19 self-induced vomiting episodes over the past 28 days (4 to 5 times weekly)',
        'Markedly elevated Weight Concern (5.1) and Shape Concern (5.3) subscales',
        'Daytime dietary restraint between evening binge-purge cycles',
      ],
      clinicalSignificance:
        'Confirms Moderate Bulimia Nervosa (4 to 7 compensatory episodes per week) over 8 months and rules out Binge-Eating Disorder due to regular purging.',
    },
    {
      id: 'scr-c36-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '9 / 27',
      severity: 'Mild depressive symptoms (5 to 9 range)',
      status: 'borderline',
      availability: 'intake',
      keyFindings: [
        'Endorses fatigue, guilt after purging episodes, and mild sleep restlessness',
        'Maintains academic motivation and enjoyment with close friends when not triggered by food',
        'Item 9 (thoughts of self-harm or being better off dead) = 0',
      ],
      clinicalSignificance:
        'Reflects secondary shame and physical depletion rather than severe primary MDD; critical reminder that bupropion is contraindicated despite her weight-neutral antidepressant request.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-bulimia-moderate',
    keyRuleOutIds: ['dx-bed', 'dx-anorexia-bp', 'dx-mdd'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-bmp-ecg',
      'wu-cbte',
      'wu-fluoxetine',
      'wu-dental-nutrition',
      'wu-safety-plan',
    ],
    teachingSummary:
      'Maya meets DSM-5-TR criteria for Bulimia Nervosa, Moderate (F50.2): recurrent episodes of binge eating with loss of control paired with inappropriate compensatory self-induced vomiting 4 to 5 times per week for 8 months (4-7 episodes/week = Moderate), driven by overvaluation of body shape and weight. Normal BMI (21.4) and regular menses rule out Anorexia Nervosa (Binge-Eating/Purging Type), while regular purging rules out Binge-Eating Disorder. Physical clues include bilateral parotid gland hypertrophy, Russell\'s sign on the dorsal knuckles, dental sensitivity, and palpitations. Immediate workup requires a Basic Metabolic Panel (checking for hypokalemia and metabolic alkalosis) and 12-lead ECG, evidence-based CBT-E plus high-dose fluoxetine (target 60 mg/day), and strictly avoiding bupropion due to elevated seizure risk in patients who purge.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-bulimia-moderate',
      name: 'Bulimia Nervosa, Moderate',
      dsmCode: 'F50.2',
      category: 'Feeding and Eating Disorders',
    },
    {
      id: 'dx-bed',
      name: 'Binge-Eating Disorder',
      dsmCode: 'F50.81',
      category: 'Feeding and Eating Disorders',
    },
    {
      id: 'dx-anorexia-bp',
      name: 'Anorexia Nervosa, Binge-Eating/Purging Type',
      dsmCode: 'F50.02',
      category: 'Feeding and Eating Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Mild',
      dsmCode: 'F32.0',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-gerd',
      name: 'Gastroesophageal Reflux / Functional Vomiting',
      dsmCode: 'K21.9',
      category: 'Medical Mimics',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c36-binge',
      group: 'DSM-5-TR Bulimia Nervosa Criteria',
      label: 'Recurrent binges (large food volume in < 2 hrs) with sense of loss of control',
      linkedClueIds: ['clue-c36-binge'],
    },
    {
      id: 'crit-c36-purge',
      group: 'DSM-5-TR Bulimia Nervosa Criteria',
      label: 'Recurrent compensatory self-induced vomiting to prevent weight gain',
      linkedClueIds: ['clue-c36-purge-freq'],
    },
    {
      id: 'crit-c36-duration',
      group: 'DSM-5-TR Bulimia Nervosa Criteria',
      label: 'Occurs 4-5x/week for 8 months (>= 1x/wk for >= 3 mos; Moderate severity)',
      linkedClueIds: ['clue-c36-purge-freq'],
    },
    {
      id: 'crit-c36-shape',
      group: 'DSM-5-TR Bulimia Nervosa Criteria',
      label: 'Self-evaluation unduly influenced by body shape and weight; normal BMI (21.4)',
      linkedClueIds: ['clue-c36-shape', 'clue-c36-normal-bmi'],
    },
    {
      id: 'crit-c36-signs',
      group: 'Medical Complications & Differential',
      label: 'Physical sequelae: parotid fullness, Russell\'s sign, dental sensitivity, palpitations',
      linkedClueIds: ['clue-c36-parotid-russell', 'clue-c36-palpitations'],
    },
    {
      id: 'crit-c36-bupropion',
      group: 'Medical Complications & Differential',
      label: 'Recognized bupropion request as contraindicated (seizure risk with purging)',
      linkedClueIds: ['clue-c36-bupropion-req'],
    },
    {
      id: 'crit-c36-safety',
      group: 'Safety & Risk Assessment',
      label: 'Assessed suicidal ideation, medical red flags, and protective factors',
      linkedClueIds: ['clue-c36-no-si', 'clue-c36-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-bmp-ecg',
      label: 'Order Basic Metabolic Panel (BMP: K+, Na+, Cl-, HCO3-), Mg2+, and 12-lead ECG today',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Frequent vomiting causes hypokalemia and hypochloremic metabolic alkalosis, predisposing to QT prolongation and potentially fatal arrhythmias.',
    },
    {
      id: 'wu-cbte',
      label: 'Refer for Enhanced Cognitive Behavioral Therapy (CBT-E) for Eating Disorders',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'CBT-E is the first-line psychotherapy for Bulimia Nervosa, targeting dietary restraint, binge-purge triggers, and shape overvaluation.',
    },
    {
      id: 'wu-fluoxetine',
      label: 'Discuss Fluoxetine (titrated toward 60 mg/day target) if pharmacotherapy is added',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Fluoxetine is the only FDA-approved SSRI for Bulimia Nervosa and reduces binge-purge frequency independently of depressive symptoms.',
    },
    {
      id: 'wu-dental-nutrition',
      label: 'Coordinate registered dietitian meal-structuring and dental enamel protection counseling',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Regular structured meals prevent rebound bingeing; rinsing with water/baking soda (rather than immediate brushing) limits acid enamel erosion.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Establish medical red-flag precautions (syncope/chest pain ED plan) and 1-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Outpatient care is appropriate while medically stable, provided electrolyte/ECG monitoring and clear urgent return precautions are in place.',
    },
    {
      id: 'wu-bupropion',
      label: 'Start Bupropion XL 150 mg daily as requested for weight-neutral mood support',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Strictly contraindicated in Bulimia Nervosa due to markedly increased seizure risk, especially with purging-related electrolyte shifts.',
    },
    {
      id: 'wu-inpatient',
      label: 'Admit immediately to an involuntary inpatient psychiatric unit',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Patient is normotensive, normal BMI (21.4), cooperative, and denies suicidal intent or plan; outpatient medical workup and CBT-E are appropriate unless labs/ECG show severe instability.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Medication safety (bupropion contraindication) and collaborative care plan',
    patientPushback:
      '"Wait, why can\'t I just take Wellbutrin like my friend does? I really do not want a medication that makes me gain weight, and honestly I feel fine except for that brief flutter yesterday."',
    options: [
      {
        id: 'close-c36-therapeutic',
        text: '"I hear how scary the thought of weight gain feels, especially when you feel mostly okay day to day. Because regular vomiting shifts your electrolytes, Wellbutrin significantly raises the risk of a dangerous seizure—so today I would like to check a quick blood panel and heart tracing to make sure you are medically safe while we build a weight-neutral recovery plan together."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Oh... nobody explained the seizure risk with throwing up before. I definitely do not want a seizure on the nursing floor. Let\'s check my labs today and set up the therapy referral."',
        feedback:
          'Balances empathetic validation of body-image fears with clear, non-shaming medical safety education and shared decision-making.',
      },
      {
        id: 'close-c36-jargon',
        text: '"Per FDA black-box contraindications, bupropion lowers the epileptogenic threshold in patients with frequent purging secondary to hypokalemic alkalosis, so fluoxetine 60 mg and CBT-E are guideline-mandated."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Okay, I mean I learned some of those terms in pharmacology, but you did not really hear what I am terrified of."',
        feedback:
          'Heavy clinical jargon feels cold and misses the emotional distress driving her fear of weight gain.',
      },
      {
        id: 'close-c36-acquiescent',
        text: '"Since your BMI is normal and you feel mostly fine, we can try a low dose of Wellbutrin for a month and hold off on bloodwork unless you faint."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Great, thank you for trusting me." (Leaves patient exposed to life-threatening seizure and hypokalemic arrhythmia risk.)',
        feedback:
          'Prescribing a contraindicated medication or deferring BMP/ECG in active purging compromises patient safety.',
      },
    ],
  },
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c36-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thank you for coming in today, Maya. It takes real courage to talk about this—what has your eating and day-to-day routine been like over the past several months?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'I have been under a lot of stress in senior nursing clinicals, and I got into a bad habit with food after class.',
        open: 'After clinicals or exams, I lock my bedroom door, eat a huge amount of food until my stomach hurts, and then make myself throw up in the bathroom with the shower running so my roommate does not hear.',
      },
      revealedClues: [
        {
          id: 'clue-c36-secret-cycle',
          label: 'Secretive post-class binge-purge cycle hidden from roommate',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: ['dx-gerd'],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Drops gaze slightly and wraps cardigan tighter around waist as she describes hiding behind the running shower.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Secretive Cycle',
      clinicalRationale:
        'Warm, non-judgmental opening lowers shame and elicits the secretive binge-purge pattern without triggering defensiveness.',
    },
    {
      id: 'q-c36-hpi-binge',
      category: 'HPI & Symptoms',
      promptText:
        'When those episodes after class happen, walk me through what and how much you eat—and what it feels like in your head while you are eating.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-hpi-open'],
        hint: 'Start with her open-ended story first.',
      },
      responses: {
        guarded:
          'I usually eat snacks and takeout fast, and it feels hard to stop once I start.',
        open: 'Within an hour I can eat a whole sleeve of cookies, two bowls of cereal, and leftover pasta—way more than normal—and my mind goes blank like I am on autopilot and literally cannot stop until I feel sick.',
      },
      revealedClues: [
        {
          id: 'clue-c36-binge',
          label: 'Discrete < 2-hr binges of large food quantities with loss of control',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bulimia-moderate', 'dx-bed'],
          rulesOutDiagnoses: ['dx-gerd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Objective Binge & Loss of Control',
      clinicalRationale:
        'Distinguishes a true DSM-5-TR binge (objectively large volume in a discrete window plus loss of control) from subjective overeating.',
    },
    {
      id: 'q-c36-hpi-purge',
      category: 'HPI & Symptoms',
      promptText:
        'How often are you making yourself throw up in a typical week, and how many months has this pattern been going on?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-hpi-open'],
        minRapport: 52,
        hint: 'Build initial rapport (52+) and open the HPI before asking frequency specifics.',
      },
      responses: {
        guarded:
          'Probably a few times a week for most of this school year.',
        open: 'It happens four or five evenings every single week, and it has been going on for about eight months now, ever since my junior Med-Surg rotation started.',
      },
      revealedClues: [
        {
          id: 'clue-c36-purge-freq',
          label: 'Self-induced vomiting 4-5x/week x 8 months (Moderate severity)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: ['dx-bed'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Purging Frequency & Duration (Severity)',
      clinicalRationale:
        'Establishes both the >= 3-month duration threshold and the 4-7 episodes/week Moderate severity specifier while ruling out Binge-Eating Disorder.',
    },
    {
      id: 'q-c36-hpi-shape',
      category: 'HPI & Symptoms',
      promptText:
        'How much do your body shape and the number on the scale affect how you feel about yourself as a person?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-hpi-open'],
        hint: 'Explore her eating story first.',
      },
      responses: {
        guarded:
          'I check the scale a lot and worry about gaining weight.',
        open: 'Honestly, if the scale goes up half a pound, my whole day is ruined—I feel gross and undisciplined, even if I got an A on a care plan. I weigh myself every morning and wear baggy sweaters so nobody notices.',
      },
      revealedClues: [
        {
          id: 'clue-c36-shape',
          label: 'Self-evaluation unduly driven by body shape and daily scale weight',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: ['dx-gerd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies DSM-5-TR Criterion D (self-evaluation unduly influenced by body shape and weight).',
    },
    {
      id: 'q-c36-hpi-other-comp',
      category: 'HPI & Symptoms',
      promptText:
        'Besides throwing up, have you ever used laxatives, water pills, fasting all day, or intense exercise to compensate after eating?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-hpi-purge'],
        hint: 'Ask about vomiting frequency first.',
      },
      responses: {
        guarded:
          'No pills or laxatives. I mostly skip breakfast and lunch before class.',
        open: 'I skip breakfast and lunch most days trying to stay "clean," which is probably why I am starving by 5 p.m., and I walk extra laps on campus, though I have never touched laxatives or diuretics.',
      },
      revealedClues: [
        {
          id: 'clue-c36-restraint',
          label: 'Daytime fasting/restraint fueling evening binges; denies laxatives/diuretics',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Maps the restrict-binge-purge cycle and rules out additional purgatives (laxative/diuretic abuse) that worsen electrolyte shifts.',
    },
    {
      id: 'q-c36-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'So this is basically just normal nursing-school stress eating rather than an actual eating disorder, since your weight is healthy?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Maybe... I mean, I am not underweight, so maybe I am overreacting.',
        open: 'Throwing up five nights a week in secret does not feel like normal stress eating to me, even if I look normal on the outside.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Equating normal BMI with absence of an eating disorder invalidates the patient and misses Moderate Bulimia Nervosa.',
    },

    // Mood & Mania (4)
    {
      id: 'q-c36-mood-dep',
      category: 'Mood & Mania',
      promptText:
        'Living with a secret like that sounds exhausting—how have your mood, sleep, and energy been outside of those evening episodes?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I feel guilty after throwing up, and I am tired, though I still make it to class and hang out with friends.',
        open: 'Right after purging I feel awful—ashamed and drained—but during the day with my study group or at clinicals I still laugh and care about my patients. Mostly I just want the urge to stop and maybe try something like Wellbutrin to keep me steady.',
      },
      revealedClues: [
        {
          id: 'clue-c36-secondary-guilt',
          label: 'Episodic guilt/fatigue without pervasive anhedonia; requests Wellbutrin',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Shoulders relax slightly when talking about caring for patients in clinicals.',
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates primary MDD from eating-disorder-linked shame and reveals her specific request for Wellbutrin.',
    },
    {
      id: 'q-c36-mood-bupropion-req',
      category: 'Mood & Mania',
      promptText:
        'You mentioned Wellbutrin—what made you think of that medication, and what are your main hopes or worries about starting a medicine?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-mood-dep'],
        hint: 'Explore her mood and medication mention first.',
      },
      responses: {
        guarded:
          'A classmate takes it and said she did not gain weight on it.',
        open: 'Honestly, I heard Wellbutrin does not cause weight gain like other antidepressants, and I am terrified a regular pill would make me gain weight and trigger worse purging.',
      },
      revealedClues: [
        {
          id: 'clue-c36-bupropion-req',
          label: 'Requests bupropion to avoid weight gain (CONTRAINDICATED in bulimia)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Uncovers the patient\'s weight-gain fear driving her bupropion request so the clinician can address seizure risk safely.',
    },
    {
      id: 'q-c36-mood-hypo',
      category: 'Mood & Mania',
      promptText:
        'Have you ever gone through multi-day stretches where you needed very little sleep, felt unusually wired, or talked much faster than normal?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, when I get less sleep it is just from studying late, and I feel completely wiped out the next day.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out underlying bipolar spectrum mood episodes that can accompany disordered eating.',
    },
    {
      id: 'q-c36-mood-lowyield',
      category: 'Mood & Mania',
      promptText:
        'Which exact nursing textbook or NCLEX prep app does your cohort prefer for pharmacology?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'UWorld mostly, though I am not sure how that connects.',
        open: 'We use UWorld and ATI, sorry, is that relevant to my eating?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Off-topic small talk consumes limited OSCE time without advancing assessment.',
    },

    // Safety & Risk (5)
    {
      id: 'q-c36-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When the shame after an episode feels really heavy, have you ever had thoughts of hurting yourself or wishing you wouldn\'t wake up?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      responses: {
        guarded:
          'No, I do not want to die. I just feel disgusted with myself sometimes.',
        open: 'I get really mad at myself after purging, and sometimes I cry on the bathroom floor, but I have never wanted to end my life or hurt myself. I actually want to feel healthy again.',
      },
      revealedClues: [
        {
          id: 'clue-c36-no-si',
          label: 'Denies suicidal ideation or wish to die despite post-purge shame',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Eyes water briefly when describing crying on the bathroom floor, then steady eye contact.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Suicidal Ideation & Self-Harm Screen',
      clinicalRationale:
        'Mandatory suicide risk evaluation in eating disorders, which carry elevated lifetime suicide and medical mortality risk.',
    },
    {
      id: 'q-c36-safety-intent-plan',
      category: 'Safety & Risk',
      promptText:
        'Just to be thorough, have you ever had any self-harm urges like cutting, or any past suicide attempts or plans?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-safety-si'],
        hint: 'Ask the primary suicidal ideation question first.',
      },
      responses: {
        guarded: 'No, never any cutting or attempts.',
        open: 'Never—no cutting, burning, or past attempts. I am scared of hurting my body permanently, which is why that heart flutter yesterday scared me into coming here.',
      },
      revealedClues: [
        {
          id: 'clue-c36-no-nssi',
          label: 'Denies lifetime NSSI, suicide attempts, or active intent/plan',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms absence of active intent, plan, or non-suicidal self-injury.',
    },
    {
      id: 'q-c36-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Do you keep any firearms, stockpiled medications, or emetics like ipecac in your apartment?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-safety-si'],
        hint: 'Complete initial safety screen first.',
      },
      responses: {
        guarded: 'No guns, no ipecac, just regular Advil.',
        open: 'No firearms or stockpiled pills—just ibuprofen and a multivitamin in the kitchen. I have never bought ipecac or diet pills.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents absence of lethal means and dangerous emetic agents such as ipecac (cardiomyopathy risk).',
    },
    {
      id: 'q-c36-safety-medical-redflags',
      category: 'Safety & Risk',
      promptText:
        'You mentioned your heart fluttered during clinicals yesterday—tell me more about that, and whether you have had fainting, chest pain, or blood in your vomit.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-hpi-purge'],
        hint: 'Establish purging history before assessing medical purging red flags.',
      },
      responses: {
        guarded:
          'I felt two skipped beats and got dizzy standing up after morning med pass, no chest pain or blood.',
        open: 'Yesterday morning after purging the night before, my heart did this weird flip-flop for a few seconds and my vision grayed out when I stood up quickly. No chest pain or blood in vomit, thankfully, but it terrified me.',
      },
      revealedClues: [
        {
          id: 'clue-c36-palpitations',
          label: 'Palpitations and orthostatic lightheadedness post-purging (hypokalemia/ECG risk)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Identifies acute medical risk (arrhythmia/hypokalemia red flags) requiring same-day BMP and 12-lead ECG.',
    },
    {
      id: 'q-c36-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded and motivated to recover right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-safety-si'],
        hint: 'Assess safety ideation before exploring protective factors.',
      },
      responses: {
        guarded: 'Graduating in May and my family.',
        open: 'Graduating with my BSN in May, my younger brother who looks up to me, and wanting to be a nurse who actually takes care of herself too.',
      },
      revealedClues: [
        {
          id: 'clue-c36-protective',
          label: 'Strong protective factors: upcoming BSN graduation, family ties, treatment motivation',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents protective factors supporting outpatient care once electrolytes and ECG are cleared.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-c36-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever gone through any painful or traumatic experiences—like bullying, abuse, or something frightening—that still stick with you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Teasing in middle school about being chubby, nothing abusive or violent.',
        open: 'Nothing violent or abusive, though in middle school some girls teased me relentlessly about my thighs, and I think that perfectionism stuck around once college got stressful.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses trauma history respectfully without assuming PTSD when subclinical appearance teasing is present.',
    },
    {
      id: 'q-c36-psych-psychosis',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever felt like food was contaminated or poisoned, or heard voices talking to you when nobody was there?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'No, never—I know food is safe, I just panic about calories and losing control.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychotic beliefs driving food refusal or vomiting.',
    },
    {
      id: 'q-c36-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you hearing a demon or voice inside your head commanding you to throw up every night?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'What? No! Why would you ask me that?',
        open: 'No, I do not hear voices. That felt really jarring—I am already embarrassed enough.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing, abrupt psychosis phrasing damages alliance in a non-psychotic eating disorder presentation.',
    },

    // Medical & Substance (5)
    {
      id: 'q-c36-med-physical-signs',
      category: 'Medical & Substance',
      promptText:
        'Have you noticed physical changes like puffy cheeks, sore knuckles, tooth sensitivity, or acid reflux over these eight months?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c36-hpi-purge'],
        minRapport: 55,
        hint: 'Build engaged rapport (55+) after confirming purging frequency.',
      },
      responses: {
        guarded:
          'My jaw looks swollen sometimes and cold drinks hurt my teeth.',
        open: 'Yes—my cheeks stay puffy right below my ears, cold water zings my back molars, and I have this stubborn callus on my right knuckle from using my fingers to gag. I have been putting Band-Aids on it in lab.',
      },
      revealedClues: [
        {
          id: 'clue-c36-parotid-russell',
          label: 'Bilateral parotid swelling, dental enamel sensitivity, and Russell\'s sign on knuckles',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: ['dx-bed'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Glances self-consciously at the healed callus over her right second knuckle.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Classic Physical Signs of Purging',
      clinicalRationale:
        'Elicits classic pathognomonic stigmata of self-induced vomiting (sialadenosis/parotid fullness, Russell\'s sign, perimylolysis).',
    },
    {
      id: 'q-c36-med-substances',
      category: 'Medical & Substance',
      promptText:
        'How much caffeine, energy drinks, alcohol, nicotine, or non-prescribed stimulants do you use during clinical weeks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just coffee in the morning and occasional wine on weekends.',
        open: 'One iced coffee before 7 a.m. clinicals—sometimes two if we have a care-plan due—a glass of wine twice a month, and no nicotine, cannabis, or Adderall.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out stimulant misuse or alcohol-driven vomiting contributing to palpitations or purging.',
    },
    {
      id: 'q-c36-med-menses-weight',
      category: 'Medical & Substance',
      promptText:
        'What has your weight done over the last year, and have your menstrual periods stayed regular?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My weight stays around 128, and my periods are every month.',
        open: 'My weight has stayed within three pounds of 128 lbs all year—BMI right around 21—and my periods come like clockwork every 29 days.',
      },
      revealedClues: [
        {
          id: 'clue-c36-normal-bmi',
          label: 'Stable normal weight (BMI 21.4) and regular menses (rules out Anorexia Nervosa)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: ['dx-anorexia-bp'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Normal BMI (21.4) distinguishes Bulimia Nervosa from Anorexia Nervosa, Binge-Eating/Purging Type.',
    },
    {
      id: 'q-c36-med-meds-labs',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily prescriptions or supplements right now, and when did you last have bloodwork or an ECG?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just a multivitamin. No bloodwork in over a year.',
        open: 'Only a daily multivitamin and seasonal loratadine. I have not had a metabolic panel or ECG since my nursing-school physical two years ago.',
      },
      revealedClues: [
        {
          id: 'clue-c36-needs-bmp',
          label: 'No BMP or ECG in 2 years despite active purging and palpitations',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of recent electrolyte or cardiac monitoring, reinforcing immediate BMP and ECG orders.',
    },
    {
      id: 'q-c36-med-shaming-trap',
      category: 'Medical & Substance',
      promptText:
        'As a senior nursing student, don\'t you already know that vomiting causes hypokalemia and cardiac arrest?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded: 'Yes, I know the textbook risks. That does not magically stop the urge.',
        open: 'Knowing the pathophysiology in lecture is totally different from being stuck in this cycle—hearing it thrown back at me just makes me want to shut down.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Shaming or lecturing healthcare-student patients about medical risks worsens secrecy and resistance.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-c36-fam-triggers',
      category: 'Psychosocial & Family',
      promptText:
        'What usually happens right before an evening binge—what triggers it on a typical day?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'Mostly feeling drained and starving after holding back all day.',
        open: 'I skip lunch during 12-hour clinicals, get critical feedback or feel behind on studying, come home exhausted and lonely, and once I start eating one "forbidden" snack, I feel like the day is already blown.',
      },
      revealedClues: [
        {
          id: 'clue-c36-triggers',
          label: 'All-or-nothing dietary rules and clinical exhaustion trigger evening binges',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bulimia-moderate'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods thoughtfully, recognizing the link between skipping lunch and evening binges.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies cognitive-behavioral maintenance factors (all-or-nothing rules, restriction, negative affect) targeted by CBT-E.',
    },
    {
      id: 'q-c36-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family struggled with eating issues, anxiety, or depression?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My mom diets a lot, and my aunt had anxiety.',
        open: 'Growing up my mom was constantly on low-carb diets and commented on calories, and my maternal aunt was treated for generalized anxiety. No diagnosed eating disorders that I know of.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Contextualizes family weight-talk and mild genetic anxiety predisposition.',
    },
    {
      id: 'q-c36-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Who in your life feels safe to lean on right now if you decide to share what you are working through?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded: 'My roommate Chloe is really kind, even though I have been hiding this.',
        open: 'My roommate Chloe is my best friend—I know she would not judge me if I opened up, and my older cousin Priya in town has been my biggest cheerleader.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies trustworthy peer and family supports to reduce isolation during outpatient recovery.',
    },
    {
      id: 'q-c36-fam-school',
      category: 'Psychosocial & Family',
      promptText:
        'How has this cycle been affecting your nursing classes, friendships, or finances?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My grades are still okay, though I spend too much on takeout and cancel dinners.',
        open: 'I spend way too much money on binge foods, turn down dinner invites with classmates because I am scared of restaurant portions, and feel exhausted during afternoon lectures.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents functional and social impairment despite preserved academic grades.',
    },
  ],
};
