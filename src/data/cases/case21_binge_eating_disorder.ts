import { ClinicalCase } from '../../types/clinical';

export const case21BingeEatingDisorder: ClinicalCase = {
  id: 'case-21-binge-eating-disorder',
  caseNumber: 21,
  title: '"I eat until I\'m painfully full in secret, then I hate myself"',
  difficulty: 'Intermediate',
  estimatedMinutes: 16,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Feeding & Eating Disorders',
  chiefComplaint:
    '"I feel completely out of control around food two or three nights a week—I eat in secret until my stomach hurts, and the shame afterward is eating me alive."',
  patientProfile: {
    name: 'Maya Patel',
    age: 33,
    pronouns: 'she/her',
    occupation: 'Senior UX Researcher',
    setting: 'Outpatient Behavioral Health Clinic — Initial Evaluation',
    vitals: {
      bp: '126/82 mmHg',
      hr: '78 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '189 lbs (+18 lbs in 6 mo)',
      bmi: '31.4',
    },
    initialMSE: {
      appearance: 'Neat oversized cardigan, well-groomed, fidgets with sleeves over hands',
      behavior: 'Polite, guarded eye contact when discussing food, guardedly tense posture',
      speech: 'Normal rate, soft when describing eating episodes, articulate',
      mood: '"Ashamed and frustrated with myself"',
      affect: 'Self-conscious, mildly dysphoric when discussing binges, brightens when discussing work/friends',
      thoughtProcess: 'Linear, logical, goal-directed',
      thoughtContent: 'Preoccupied with secrecy and guilt after binge episodes; denies delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact memory and attention',
      insightJudgment: 'Good; recognizes eating feels out of control and voluntarily sought care',
    },
  },
  screeningTools: [
    {
      id: 'scr-c21-bes',
      toolName: 'Binge Eating Scale',
      abbreviation: 'BES',
      score: '31 / 46',
      severity: 'Severe binge eating pathology (cutoff >= 27)',
      status: 'positive',
      keyFindings: [
        'Strong sense of loss of control during discrete evening eating episodes (2-3x/week for 6 months)',
        'Endorses rapid eating until painfully full, eating without physical hunger, and eating alone in secrecy',
        'Intense post-binge disgust, guilt, and preoccupation with eating habits following 1,100-kcal crash diet onset',
      ],
      clinicalSignificance:
        'Quantifies severe behavioral and cognitive binge-eating pathology (>=27 cutoff), supporting DSM-5-TR Binge-Eating Disorder, Moderate severity.',
    },
    {
      id: 'scr-c21-edeq',
      toolName: 'Eating Disorder Examination Questionnaire',
      abbreviation: 'EDE-Q',
      score: 'Global 3.6 / 6 (10-12 OBEs / 28 days)',
      severity: 'Elevated eating disorder psychopathology without compensatory purging',
      status: 'positive',
      keyFindings: [
        'Reports 10-12 objective binge episodes (2-3x/week) over the past 28 days with clear loss of control',
        'Zero self-induced vomiting, laxative/diuretic misuse, prolonged fasting, or driven compensatory exercise (0/28 days)',
        'Elevated Eating Concern and Shape/Weight Concern subscales paired with irregular daytime lunch skipping',
      ],
      clinicalSignificance:
        'Differentiates Binge-Eating Disorder from Bulimia Nervosa by documenting frequent objective binge episodes alongside complete absence of compensatory behaviors.',
    },
    {
      id: 'scr-c21-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '9 / 27',
      severity: 'Mild-to-moderate depressive distress secondary to binge shame',
      status: 'borderline',
      keyFindings: [
        'Endorses episodic guilt/self-disgust after binges and sporadic post-binge reflux sleep disruption',
        'Preserved daytime hedonic capacity (enjoys work, friends, hobbies), normal energy, and intact concentration',
        'Item 9 (suicidal ideation) = 0; denies SI, intent, plan, or NSSI despite post-binge shame',
      ],
      clinicalSignificance:
        'Confirms mood distress is circumscribed around binge episodes rather than Major Depressive Disorder with Atypical Features, guiding focus toward CBT-E and lisdexamfetamine.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-bed',
    keyRuleOutIds: ['dx-bulimia', 'dx-mdd-atypical', 'dx-hypothyroid'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-metabolic-labs',
      'wu-cbte',
      'wu-vyvanse-discuss',
      'wu-avoid-crash-diet',
    ],
    teachingSummary:
      'Maya meets DSM-5-TR criteria for Binge-Eating Disorder, Moderate (F50.81): recurrent binge episodes (2-3x/week for 6 months, matching Moderate severity of 1-3 episodes/week) characterized by discrete large intake with clear loss of control, rapid eating, eating until painfully full, eating without physical hunger, eating alone due to embarrassment, and intense post-binge disgust/guilt. Crucially, she denies ALL compensatory behaviors (vomiting, laxatives, diuretics, fasting, or excessive exercise), ruling out Bulimia Nervosa. Her distress is circumscribed around binge episodes with preserved daytime hedonic capacity (ruling out Major Depressive Disorder with Atypical Features), and she denies hypothyroid symptoms. Workup includes metabolic screening (HbA1c, fasting lipids, CMP, TSH), first-line CBT-E (or IPT), and shared decision-making around FDA-approved lisdexamfetamine (Vyvanse), while avoiding restrictive crash diets that fuel the restriction-binge cycle.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-bed',
      name: 'Binge-Eating Disorder, Moderate',
      dsmCode: 'F50.81',
      category: 'Feeding and Eating Disorders',
    },
    {
      id: 'dx-bulimia',
      name: 'Bulimia Nervosa',
      dsmCode: 'F50.2',
      category: 'Feeding and Eating Disorders',
    },
    {
      id: 'dx-mdd-atypical',
      name: 'Major Depressive Disorder, With Atypical Features',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-hypothyroid',
      name: 'Hypothyroidism Presenting with Weight Gain & Fatigue',
      dsmCode: 'E03.9',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-nonclinical-overeating',
      name: 'Non-Disordered Overeating / Stress Eating',
      dsmCode: 'E66.9',
      category: 'Differential Non-Pathologic',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-bed-loc',
      group: 'DSM-5-TR Binge Criteria',
      label: 'Discrete large food intake with sense of loss of control (2-3x/week for 6 months)',
      linkedClueIds: ['clue-binge-freq', 'clue-loss-of-control'],
    },
    {
      id: 'crit-bed-features',
      group: 'DSM-5-TR Binge Criteria',
      label: 'Rapid eating, eating until painfully full, not physically hungry, eating in secret',
      linkedClueIds: ['clue-binge-features', 'clue-binge-secret'],
    },
    {
      id: 'crit-bed-distress',
      group: 'DSM-5-TR Binge Criteria',
      label: 'Marked distress, self-disgust, and shame following binge episodes',
      linkedClueIds: ['clue-binge-shame'],
    },
    {
      id: 'crit-ro-bulimia',
      group: 'Compensatory Rule-Out',
      label: 'Absence of purging, laxatives, diuretics, fasting, or driven compensatory exercise',
      linkedClueIds: ['clue-no-purging', 'clue-no-exercise-fasting'],
    },
    {
      id: 'crit-ro-mdd',
      group: 'Mood & Medical Rule-Outs',
      label: 'Intact daytime mood/enjoyment & absence of pervasive MDE or mania',
      linkedClueIds: ['clue-no-mde', 'clue-no-mania'],
    },
    {
      id: 'crit-ro-hypothyroid',
      group: 'Mood & Medical Rule-Outs',
      label: 'Denies overt hypothyroid symptoms; needs baseline metabolic/thyroid labs',
      linkedClueIds: ['clue-metabolic-gap', 'clue-no-thyroid-sx'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Risk',
      label: 'Assessed suicidal ideation, self-harm, and protective factors despite intense shame',
      linkedClueIds: ['clue-no-si', 'clue-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-metabolic-labs',
      label: 'Order HbA1c, fasting lipid panel, CMP, CBC, and TSH with reflex Free T4',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Screens for insulin resistance/prediabetes, dyslipidemia, hepatic steatosis, and thyroid disease given 18-lb weight gain and BMI 31.4.',
    },
    {
      id: 'wu-cbte',
      label: 'Refer for Cognitive Behavioral Therapy for Eating Disorders (CBT-E) with regular structured eating plan',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'CBT-E (or IPT) is first-line psychotherapy for BED, targeting dietary restriction triggers, binge cues, and body/shame cognitions.',
    },
    {
      id: 'wu-vyvanse-discuss',
      label: 'Discuss FDA-approved pharmacotherapy options (Lisdexamfetamine [Vyvanse]) alongside cardiovascular & substance screening',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Lisdexamfetamine is the only FDA-approved medication for moderate-to-severe BED in adults (after confirming normal BP/cardiac status and no stimulant misuse).',
    },
    {
      id: 'wu-avoid-crash-diet',
      label: 'Provide psychoeducation to avoid skipped lunches/restrictive crash dieting and monitor with food-mood log',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Daytime restriction directly precipitates evening biological and psychological rebound bingeing; structured meals reduce binge frequency.',
    },
    {
      id: 'wu-crash-diet',
      label: 'Prescribe a strict 1,000-calorie/day weight-loss meal plan and weigh-ins twice weekly',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Severe caloric restriction worsens binge-eating frequency and shame; weight-loss-first regimens are contraindicated in active eating disorders.',
    },
    {
      id: 'wu-bupropion-blind',
      label: 'Start Bupropion XL 300 mg immediately for weight control without further eating disorder therapy',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Bupropion is contraindicated in eating disorders with purging risk and is not an evidence-based standalone treatment for BED.',
    },
    {
      id: 'wu-inpatient-ed',
      label: 'Admit to inpatient residential eating disorder unit for medical stabilization',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Vital signs are stable, no purging/electrolyte derangement or acute suicidality is present; outpatient CBT-E +/- pharmacotherapy is appropriate.',
    },
  ],
  questions: [
    // HPI & Symptoms (7)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thank you for trusting me with something so personal, Maya. What has been happening with your eating over the past six months?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 11,
      responses: {
        guarded:
          'I have been having these episodes two or three times a week where I just eat way too much and feel terrible afterward.',
        open: 'For about six months now, two or three times a week, something just flips in me after work. I will eat way more than I ever meant to—fast, almost on autopilot—until my stomach aches, and then I sit there hating myself.',
      },
      revealedClues: [
        {
          id: 'clue-binge-freq',
          label: 'Recurrent binge episodes 2-3x/week for 6 months (Moderate BED threshold)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bed', 'dx-bulimia'],
          rulesOutDiagnoses: ['dx-nonclinical-overeating'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Shoulders tense slightly; briefly averts gaze before exhaling with visible relief.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Binge Frequency & 6-Month Timeline',
      clinicalRationale:
        'Warm, non-shaming opening reduces stigma and establishes DSM-5-TR frequency/duration (>=1x/week for 3 months; 1-3x/week = Moderate).',
    },
    {
      id: 'q-hpi-loss-of-control',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through one of those evenings—what does it feel like inside your head while you are eating, and how much food is usually involved?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Invite her open narrative first.',
      },
      responses: {
        guarded:
          'A lot—like a whole pizza or two pints of ice cream and chips in under an hour. Once I start, I cannot stop.',
        open: 'Last Tuesday I stopped for drive-thru burgers, fries, and two pints of gelato on the way home, ate it all within 45 minutes in the kitchen, and then kept digging into cereal. It feels like my brakes are cut—even when I tell myself to put the spoon down, I physically cannot stop.',
      },
      revealedClues: [
        {
          id: 'clue-loss-of-control',
          label: 'Discrete large intake (<1 hr) with marked sense of loss of control ("brakes cut")',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bed', 'dx-bulimia'],
          rulesOutDiagnoses: ['dx-nonclinical-overeating'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Loss of Control & Discrete Intake',
      clinicalRationale:
        'Subjective loss of control over a discrete large amount of food is the defining core criterion separating BED from ordinary overeating.',
    },
    {
      id: 'q-hpi-binge-features',
      category: 'HPI & Symptoms',
      promptText:
        'During those episodes, are you eating because you are physically hungry, and how fast or uncomfortable does it get?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-loss-of-control'],
        hint: 'Explore the binge episode narrative first.',
      },
      responses: {
        guarded:
          'I am not even hungry half the time. I eat super fast until my stomach physically hurts.',
        open: 'Half the time I am not even hungry—I had dinner two hours earlier. I shovel food down so fast I barely taste it, and I only stop when the bag is empty or my stomach feels painfully stretched and nauseous.',
      },
      revealedClues: [
        {
          id: 'clue-binge-features',
          label: 'Eats rapidly, when not physically hungry, and until uncomfortably/painfully full',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Captures three behavioral indicators of DSM-5-TR Criterion B (rapid eating, until uncomfortably full, without physical hunger).',
    },
    {
      id: 'q-hpi-secrecy-shame',
      category: 'HPI & Symptoms',
      promptText:
        'Do these episodes happen around other people, and what emotions hit you right afterward?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build engaged rapport (52+) before asking about eating secrecy and shame.',
      },
      responses: {
        guarded:
          'Always alone—usually late at night or in my car. Afterward I just feel disgusted with myself.',
        open: 'Never in front of anyone. Sometimes I literally sit in my parked car behind my apartment building so my roommate won\'t see the wrappers, then hide the trash under coffee grounds. Afterward I lie in bed flooded with disgust, guilt, and self-hatred.',
      },
      revealedClues: [
        {
          id: 'clue-binge-secret',
          label: 'Eats alone in parked car/late night and hides wrappers due to embarrassment',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
        {
          id: 'clue-binge-shame',
          label: 'Intense post-binge disgust, guilt, and marked distress',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: ['dx-nonclinical-overeating'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Voice drops to a whisper when admitting she hides wrappers in her car.',
      rubricWeight: 'high',
      clinicalRationale:
        'Completes Criterion B4/B5 (eating alone from embarrassment; feeling disgusted/guilty afterward) and Criterion C (marked distress).',
    },
    {
      id: 'q-hpi-purging-screen',
      category: 'HPI & Symptoms',
      promptText:
        'Right after an episode—or the next morning—have you ever tried to make up for it by making yourself throw up, or using laxatives, water pills, or diet pills?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-loss-of-control'],
        hint: 'Establish binge episodes before screening for purging.',
      },
      responses: {
        guarded: 'No, never. I have never thrown up or taken laxatives.',
        open: 'No, never. I hate throwing up, and I have never touched laxatives, diuretics, or diet pills. I just sit with the full stomach and the guilt.',
      },
      revealedClues: [
        {
          id: 'clue-no-purging',
          label: 'Denies self-induced vomiting, laxatives, diuretics, or diet pills',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: ['dx-bulimia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Purging & Compensatory Screen',
      clinicalRationale:
        'THE key diagnostic pivot distinguishing Binge-Eating Disorder from Bulimia Nervosa (purging type).',
    },
    {
      id: 'q-hpi-nonpurging-comp',
      category: 'HPI & Symptoms',
      promptText:
        'What about non-purging ways of compensating—like fasting for a full day afterward, skipping meals to "earn" food back, or working out for hours to burn it off?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-purging-screen'],
        hint: 'Follow up after asking about vomiting/laxatives.',
      },
      responses: {
        guarded:
          'I skip lunch at work sometimes when busy, and maybe try to eat a salad the next morning, not extreme fasting or hours at the gym.',
        open: 'I definitely do not do marathon workouts or 24-hour fasts. Sometimes when work gets hectic I accidentally skip lunch and just grab coffee—which honestly leaves me starving by 6 p.m.—but I am not punishing myself with extreme exercise or fasting.',
      },
      revealedClues: [
        {
          id: 'clue-no-exercise-fasting',
          label: 'No driven compensatory exercise or prolonged fasting (rules out non-purging Bulimia); irregular lunch skips trigger evening hunger',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: ['dx-bulimia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out non-purging Bulimia Nervosa (recurrent fasting or excessive exercise) while uncovering daytime meal-skipping as a behavioral trigger.',
    },
    {
      id: 'q-hpi-leading-willpower',
      category: 'HPI & Symptoms',
      promptText:
        'Have you tried just keeping junk food out of the house and sticking to strict portion control for a few weeks?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Yes, obviously I have tried that. If willpower worked, I would not be sitting here.',
        open: 'Every time I make strict "forbidden food" rules, I end up driving to the store at 9 p.m. anyway. Hearing "just use portion control" makes me feel even more defective.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Shaming or oversimplifying loss-of-control eating as a willpower/portion problem invalidates neurobehavioral pathology and damages alliance.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-mdd-screen',
      category: 'Mood & Mania',
      promptText:
        'Outside of those binge episodes and the guilt right after, how is your day-to-day mood—do you still enjoy your work, friends, or hobbies?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'During the day I am actually okay—I like my design team and still hang out with friends on weekends.',
        open: 'That is the confusing part: at work I feel sharp, I genuinely enjoy leading user interviews, and on Saturdays I laugh with my friends at brunch. I do not walk around feeling persistently depressed—the self-hatred flares up specifically around food and my weight.',
      },
      revealedClues: [
        {
          id: 'clue-no-mde',
          label: 'Euthymic daytime baseline & preserved hedonic capacity (rules out primary MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: ['dx-mdd-atypical'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles warmly for the first time when mentioning Saturday brunch with friends.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'BED vs. Atypical Depression',
      clinicalRationale:
        'Differentiates primary BED from Major Depressive Disorder with atypical features (hyperphagia/weight gain within a pervasive 2-week MDE).',
    },
    {
      id: 'q-mood-sleep-energy',
      category: 'Mood & Mania',
      promptText:
        'How have your sleep, energy, and morning mood been—are you sleeping ten hours a day or feeling heavy like your limbs are weighed down?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No, I sleep about seven hours, wake up fine for work, and my energy is normal.',
        open: 'My sleep is solid—seven hours a night unless a late binge gives me heartburn. No oversleeping, no heavy leaden feeling in my arms or legs, and my energy during the workday is completely normal.',
      },
      revealedClues: [
        {
          id: 'clue-no-atypical-vegetative',
          label: 'Normal 7-hr sleep & daytime energy; no hypersomnia or leaden paralysis',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: ['dx-mdd-atypical', 'dx-hypothyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Directly checks atypical depression symptoms (hypersomnia, leaden paralysis) and hypothyroid fatigue.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had multi-day stretches of feeling unusually wired, grandiose, talking nonstop, or needing barely any sleep?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never had manic highs, racing speech, or decreased need for sleep.',
      },
      revealedClues: [
        {
          id: 'clue-no-mania',
          label: 'Denies lifetime hypomania or mania',
          domain: 'Mood & Mania',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Important before considering lisdexamfetamine (stimulant) or antidepressant therapy to rule out occult bipolarity.',
    },
    {
      id: 'q-mood-triggers',
      category: 'Mood & Mania',
      promptText:
        'When you look back at the nights a binge happens, what usually happened right before—stress, loneliness, skipping meals, or something else?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Ask about her binge episodes first.',
      },
      responses: {
        guarded:
          'Usually stressful workdays where I skipped lunch and came home drained and alone.',
        open: 'Almost every time, it is the same combo: I skip lunch during back-to-back meetings, get harsh feedback or feel lonely at 6 p.m., tell myself I will "just have a snack," and once I start eating it numbs everything out until the shame hits.',
      },
      revealedClues: [
        {
          id: 'clue-binge-triggers',
          label: 'Binge triggers: daytime meal-skipping, interpersonal stress, & emotion-numbing cycle',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Maps the CBT-E functional formulation (restriction + negative affect -> binge -> temporary numbing -> shame).',
    },
    {
      id: 'q-mood-leading-bulimia',
      category: 'Mood & Mania',
      promptText:
        'Most people who binge like that and hate their body are secretly throwing up—are you sure you aren\'t hiding purging from me?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-purging-screen'],
        hint: 'Follow-up after purging screen.',
      },
      responses: {
        guarded: 'I already told you no. Why would I admit eating out of a trash bag in my car and lie about throwing up?',
        open: 'That honestly hurts. I just worked up the courage to tell you my deepest secret—I am not lying to you about vomiting.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Accusing a patient of lying after vulnerable disclosure destroys therapeutic trust.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When that wave of self-hatred hits after a binge, have you ever had thoughts that you don\'t want to be alive or thoughts of hurting yourself?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'No, I do not want to die—I just feel mad at myself.',
        open: 'No, never thoughts of ending my life or hurting myself. When I say "I hate myself," it is intense frustration with the cycle, not wanting to die. I actually want to feel healthy and free of this.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, intent, plan, or non-suicidal self-injury despite shame',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory safety assessment—intense shame and "I hate myself" statements must always be probed for suicidal ideation or NSSI.',
    },
    {
      id: 'q-safety-nssi-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever had a history of cutting, burning, or any past suicide attempts—or thoughts of harming anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for current SI first.',
      },
      responses: {
        guarded: 'No, never.',
        open: 'Never any cutting, self-harm, past attempts, or thoughts of hurting anyone else.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes lifetime self-harm, attempt, and violence risk screening.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you motivated and anchored—who or what matters most to you right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My sister lives nearby, my close friends, and my career.',
        open: 'My older sister Priya—she lives twenty minutes away and we talk almost daily—plus my close college friends and mentoring junior designers at work.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: close sister nearby, supportive friends, career engagement',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents social support and protective anchors.',
    },
    {
      id: 'q-safety-medical-redflags',
      category: 'Safety & Risk',
      promptText:
        'Have you noticed any dizziness, fainting, chest pain, or severe abdominal pain or vomiting after eating?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No fainting or chest pain—just bloated stomach discomfort and mild heartburn after big binges.',
        open: 'No fainting, palpitations, or chest pain. After a big binge I get uncomfortable fullness and occasional reflux, which goes away by morning.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for medical complications of eating disorders (syncope, arrhythmias, acute gastric dilatation) and confirms outpatient stability.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-dissociation-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'When you say it feels like "autopilot," have you ever experienced severe trauma, unwanted sexual experiences, or periods where you completely black out and lose time?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        minRapport: 54,
        hint: 'Build engaged rapport (54+) before trauma screening.',
      },
      responses: {
        guarded:
          'No trauma like that, and I do not black out—I remember everything I eat, unfortunately.',
        open: 'No history of abuse or trauma, and no true blackouts—when I say autopilot, I just mean tuning out stress while eating. I remember every bite afterward.',
      },
      revealedClues: [
        {
          id: 'clue-no-trauma-dissoc',
          label: 'No trauma/PTSD or true dissociative amnesia; remembers binge episodes clearly',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies emotional "numbing/autopilot" vs dissociative amnesia/PTSD, as trauma is a common comorbidity in eating disorders.',
    },
    {
      id: 'q-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever heard voices commenting on your eating or body, or had unusual beliefs about your food being poisoned or controlled?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, just my own harsh inner critic—not an actual voice.',
        open: 'No real voices or paranoia at all. When I beat myself up, it is just my own self-critical thoughts, never a hallucination.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes ego-dystonic self-criticism from auditory hallucinations or somatic/persecutory delusions.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you believe someone else is slipping extra calories into your food or forcing you to eat against your will?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -11,
      responses: {
        guarded: 'What? No—why would you ask that?',
        open: 'No, of course not. That feels bizarre to ask when I am being completely straightforward with you.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Bizarre, abrupt phrasing damages rapport without clinical utility.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-metabolic-labs',
      category: 'Medical & Substance',
      promptText:
        'Have you had bloodwork recently—like blood sugar, A1c, cholesterol, or thyroid tests—and have you noticed weight or period changes?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I gained about 18 pounds in six months. No bloodwork in over two years; my periods are regular.',
        open: 'I have put on about 18 pounds since this started six months ago, which scares me because my dad has type 2 diabetes. I have not had labs—no A1c, lipids, or thyroid check—in over two years. My periods are still regular.',
      },
      revealedClues: [
        {
          id: 'clue-metabolic-gap',
          label: '+18 lb weight gain (BMI 31.4), family hx of T2DM, no labs (A1c/lipids/TSH) in >2 yrs',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Looks worried when mentioning her father\'s type 2 diabetes and 18-lb weight gain.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Metabolic & Endocrine Screening',
      clinicalRationale:
        'Binge-eating disorder significantly elevates risk for metabolic syndrome, T2DM, and dyslipidemia; baseline HbA1c, lipids, CMP, and TSH are essential.',
    },
    {
      id: 'q-med-thyroid-pcos',
      category: 'Medical & Substance',
      promptText:
        'Any physical symptoms like feeling freezing cold all the time, hair shedding, severe constipation, or new acne and facial hair?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No cold intolerance, hair loss, or constipation.',
        open: 'No cold sensitivity, dry skin, hair thinning, constipation, or PCOS signs like irregular cycles or extra hair growth.',
      },
      revealedClues: [
        {
          id: 'clue-no-thyroid-sx',
          label: 'Denies cold intolerance, hair thinning, constipation, or oligomenorrhea',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-hypothyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens clinically for hypothyroidism and PCOS while still ordering confirmatory TSH.',
    },
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'How much alcohol, cannabis, caffeine, or stimulant medication do you use—especially on evenings when binges happen?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Two coffees in the morning, maybe a glass of wine on weekends. No cannabis or drugs.',
        open: 'Two cups of coffee by 10 a.m., zero cannabis or edibles (no "munchies" trigger), maybe one drink every other weekend, and never any cocaine, Adderall, or non-prescribed stimulants.',
      },
      revealedClues: [
        {
          id: 'clue-no-subs-cardiac',
          label: 'No cannabis/alcohol-driven binges; no stimulant misuse history',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out cannabis-induced hyperphagia and confirms absence of substance misuse prior to discussing lisdexamfetamine.',
    },
    {
      id: 'q-med-medications',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily prescriptions, steroids, birth control, or supplements right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just a progestin IUD and vitamin D. No steroids or psych meds.',
        open: 'Just a hormonal IUD and daily vitamin D. Never taken antipsychotics, steroids, mirtazapine, or any weight-increasing prescriptions.',
      },
      revealedClues: [
        {
          id: 'clue-no-iatrogenic-wt',
          label: 'No orexigenic medications (steroids, SGAs, mirtazapine) explaining weight gain',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out medication-induced hyperphagia and verifies contraception status if pharmacotherapy is considered.',
    },
    {
      id: 'q-med-cardiac-screen',
      category: 'Medical & Substance',
      promptText:
        'Before we talk about treatment options, have you ever had high blood pressure, heart rhythm problems, or a family history of sudden cardiac issues?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-med-substances'],
        hint: 'Complete substance history first.',
      },
      responses: {
        guarded: 'No heart issues or arrhythmias, and no family sudden cardiac history.',
        open: 'No personal heart conditions, palpitations, or syncope, and no family history of structural heart disease or sudden unexplained death.',
      },
      revealedClues: [
        {
          id: 'clue-cardiac-clear',
          label: 'Negative personal/family cardiac screen (safe baseline if considering lisdexamfetamine)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Required cardiovascular screen before considering FDA-approved lisdexamfetamine (Vyvanse) for moderate-to-severe BED.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-onset-history',
      category: 'Psychosocial & Family',
      promptText:
        'What changed in your life around six months ago when this started—or have you struggled with dieting and weight in the past?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I went through a stressful breakup and started an intense low-carb diet six months ago, which backfired.',
        open: 'Six months ago my five-year relationship ended, and to "reinvent" myself I went on a rigid 1,100-calorie keto diet. After three weeks of starving all day, I snapped one night and binged—and the restrict-then-binge cycle never stopped even after I quit keto.',
      },
      revealedClues: [
        {
          id: 'clue-diet-precipitant',
          label: 'Triggered 6 mo ago by post-breakup 1,100-kcal crash diet -> rebound binge cycle',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods slowly with insight as she connects her crash diet six months ago to the start of the binges.',
      rubricWeight: 'high',
      clinicalRationale:
        'Explains why restrictive dieting perpetuates BED and reinforces why CBT-E prioritizes regular non-restrictive eating.',
    },
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Anyone in your family with eating disorders, depression, anxiety, or diabetes?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Dad has type 2 diabetes; mom used to yo-yo diet, though never diagnosed.',
        open: 'My dad has type 2 diabetes and high cholesterol. My mom was always on crash diets when I was growing up and talked constantly about "good vs. bad foods," though nobody had a formal psychiatric diagnosis.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Captures familial metabolic risk and developmental food/body messaging.',
    },
    {
      id: 'q-fam-treatment-goals',
      category: 'Psychosocial & Family',
      promptText:
        'What are you hoping treatment can help you with most right now—therapy skills, medication options, or both?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 55,
        hint: 'Build engaged rapport (55+) before collaborative treatment planning.',
      },
      responses: {
        guarded:
          'Mostly I just want to stop feeling out of control at night—open to therapy or whatever actually helps.',
        open: 'I really want therapy tools to break the shame and nighttime autopilot—I never knew there was specialized CBT for binge eating—and I am open to hearing about medical options too if my bloodwork or symptoms make sense for it.',
      },
      revealedClues: [
        {
          id: 'clue-tx-ready',
          label: 'Engaged and motivated for evidence-based CBT-E and shared decision-making on Vyvanse',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bed'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes collaborative treatment readiness for CBT-E and shared decision-making regarding lisdexamfetamine.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Shared decision-making on structured eating, labs, and weight-loss pressure',
    patientPushback:
      '"I appreciate you listening without judging me, but honestly I just want this extra weight off fast. Why cannot I go right back on a strict 1,000-calorie diet or take a quick appetite-suppressing pill instead of doing therapy and blood tests?"',
    options: [
      {
        id: 'close-c21-therapeutic',
        text: '"I hear how urgently you want relief from the weight gain and shame. Severe daytime restriction actually drives evening rebound eating, so pairing regular meals with targeted therapy, baseline metabolic labs, and a heart-safe medication review gives you lasting control."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"That actually explains why my crash diet blew up at night. Focusing on steady meals, getting my labs checked, and talking through safe treatment options feels much less overwhelming than starving myself again."',
        feedback:
          'Validates Maya\'s distress around weight and shame while explaining the restriction-binge cycle in plain language. Aligns with evidence-based Binge-Eating Disorder, Moderate (F50.81) care: CBT-E, metabolic screening, and cardiovascular safety review before lisdexamfetamine rather than contraindicated crash dieting or blind bupropion.',
      },
      {
        id: 'close-c21-jargon',
        text: '"Neurobiologically, hypocaloric restriction disinhibits mesolimbic dopaminergic reward circuitry and precipitates loss-of-control hyperphagia. Evidence-based guidelines therefore mandate cognitive restructuring of dietary restraint alongside baseline cardiometabolic screening before initiating any catecholaminergic pharmacotherapy targeting compulsive ingestive episodes."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Wait, are you saying my brain is broken? Honestly, all those medical terms just make me feel more ashamed and confused about what I am supposed to eat tonight."',
        feedback:
          'Dense neurobiological jargon alienates a patient already carrying intense shame and fails to explain how regular daytime eating prevents evening binge episodes.',
      },
      {
        id: 'close-c21-acquiescent',
        text: '"If rapid weight loss feels like your top priority right now, we can hold off on therapy and labs, start a 1,000-calorie daily meal plan, and add bupropion today to help curb your evening appetite right away."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, thank goodness—I really just want the scale to drop fast." (Sets up severe caloric deprivation and rebound binge escalation without metabolic or eating-disorder care.)',
        feedback:
          'Acquiescing to a 1,000-calorie crash diet and prescribing standalone bupropion is contraindicated in Binge-Eating Disorder (F50.81); severe restriction directly fuels rebound binges.',
      },
    ],
  },
};
