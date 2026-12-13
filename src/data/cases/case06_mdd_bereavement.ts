import { ClinicalCase } from '../../types/clinical';

export const case06MddBereavement: ClinicalCase = {
  id: 'case-06-mdd-bereavement',
  caseNumber: 6,
  title: '"Ever since my mom passed 10 months ago, I\'m empty and can\'t eat"',
  difficulty: 'Foundational',
  estimatedMinutes: 16,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Major Depressive Disorder vs. Bereavement & Prolonged Grief',
  chiefComplaint:
    '"My mother died ten months ago, and my daughter thinks I am just still grieving—but I feel completely empty, I cannot eat, and I feel like a burden to everyone."',
  patientProfile: {
    name: 'Patricia Bennett',
    age: 54,
    pronouns: 'she/her',
    occupation: 'Public Library Cataloger (on medical leave)',
    setting: 'Outpatient Behavioral Health Clinic — Daughter-Accompanied Intake',
    vitals: {
      bp: '112/70 mmHg',
      hr: '68 bpm',
      rr: '14/min',
      temp: '98.1°F (36.7°C)',
      spo2: '99% RA',
      weight: '126 lbs (down 14 lbs over 4 months)',
      bmi: '20.9',
    },
    initialMSE: {
      appearance: 'Loose cardigan, hair loosely pinned back, appears thinner than chart weight',
      behavior: 'Noticeable psychomotor retardation; slow movements, stooped posture, minimal gestures',
      speech: 'Soft volume, slowed rate, 2-3 second response latency',
      mood: '"Hollow and worthless"',
      affect: 'Blunted, tearful, persistently dysphoric with little reactivity',
      thoughtProcess: 'Linear but slowed, poverty of spontaneous elaboration',
      thoughtContent: 'Preoccupied with guilt and feeling a burden; passive death wishes; no delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; slowed processing speed, mild forgetfulness',
      insightJudgment: 'Fair; uncertain whether her state is normal grief or clinical depression',
    },
  },
  screeningTools: [
    {
      id: 'scr-c06-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '19 / 27',
      severity: 'Moderately severe depression (range 15-19)',
      status: 'positive',
      keyFindings: [
        'Pervasive depressed/hollow mood, global anhedonia (even with 4-year-old granddaughter), and 14-lb weight loss',
        'Observable psychomotor retardation, 3:30 a.m. terminal insomnia, and pervasive worthlessness ("pathetic burden")',
        'Item 9 (thoughts of being better off dead) = 2 (more than half the days)',
      ],
      clinicalSignificance:
        'Establishes a moderately severe Major Depressive Episode distinguished from uncomplicated bereavement by global anhedonia, worthlessness, and severe neurovegetative decline.',
    },
    {
      id: 'scr-c06-pg13r',
      toolName: 'Prolonged Grief Disorder Revised Scale',
      abbreviation: 'PG-13-R',
      score: '26 / 50',
      severity: 'Subthreshold for primary PGD (cutoff >= 30 at >= 12 months)',
      status: 'borderline',
      keyFindings: [
        'Bereavement occurred 10 months ago, below the DSM-5-TR >= 12-month adult duration threshold for PGD',
        'Initial grief waves shifted 4 months ago into pervasive emptiness uncoupled from reminders of her mother',
        'Distress is dominated by global self-loathing and burdensomeness rather than separation yearning',
      ],
      clinicalSignificance:
        'Argues against primary Prolonged Grief Disorder on both temporal (<12 months) and phenomenological grounds, confirming Major Depressive Disorder as the primary diagnostic target.',
    },
    {
      id: 'scr-c06-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '1 / 6 (Moderate Risk)',
      severity: 'Passive suicidal ideation without active intent, plan, or lethal means',
      status: 'elevated',
      keyFindings: [
        'Item 1 positive: wishes heart would stop at 3:30 a.m. to stop hurting and burdening her daughter',
        'Items 2-6 negative: denies active suicidal thoughts, plan, intent, stockpiled pills, or lifetime attempts',
        'Home safety verified: no firearms, mother\'s hospice medications disposed; anchored by daughter and granddaughter',
      ],
      clinicalSignificance:
        'Stratifies acute safety risk as Moderate (passive SI with perceived burdensomeness), requiring a collaborative safety plan, close outpatient follow-up, and prompt antidepressant initiation.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-mdd-moderate',
    keyRuleOutIds: ['dx-prolonged-grief', 'dx-uncomplicated-grief', 'dx-hypothyroid'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-labs-tsh-b12',
      'wu-phq9-cssrs',
      'wu-antidepressant-mirtazapine-ssri',
      'wu-psychotherapy-ipt',
      'wu-safety-plan',
    ],
    teachingSummary:
      'Patricia meets DSM-5-TR criteria for Major Depressive Disorder, Single Episode, Moderate (F32.1). Although her decline began after her mother\'s death 10 months ago, key clinical markers distinguish MDE from uncomplicated bereavement and Prolonged Grief Disorder (which also requires >=12 months in adults): (1) pervasive empty mood and global anhedonia uncoupled from memories of her mother (no positive moments even with her granddaughter), (2) severe worthlessness and perceived burdensomeness ("I am useless and a burden to my daughter") rather than preserved self-esteem, (3) 14-lb unintentional weight loss, early morning awakening, and observable psychomotor retardation, and (4) passive suicidal ideation beyond mere longing to reunite. Normal TSH/CBC 2 months ago rules out hypothyroidism.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-mdd-moderate',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-prolonged-grief',
      name: 'Prolonged Grief Disorder',
      dsmCode: 'F43.81',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-uncomplicated-grief',
      name: 'Uncomplicated Bereavement',
      dsmCode: 'Z63.4',
      category: 'Other Conditions That May Be a Focus of Clinical Attention',
    },
    {
      id: 'dx-hypothyroid',
      name: 'Depressive Disorder Due to Hypothyroidism',
      dsmCode: 'F06.32',
      category: 'Medical Mimics',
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
      id: 'crit-mde-pervasive',
      group: 'MDD vs. Bereavement Differentiation',
      label: 'Persistent empty/depressed mood & global anhedonia (not just waves tied to memories of mom)',
      linkedClueIds: ['clue-global-anhedonia', 'clue-pervasive-empty'],
    },
    {
      id: 'crit-mde-worthless',
      group: 'MDD vs. Bereavement Differentiation',
      label: 'Pervasive worthlessness and guilt ("useless burden"), contrasting preserved self-esteem in normal grief',
      linkedClueIds: ['clue-worthless-burden'],
    },
    {
      id: 'crit-mde-vegetative',
      group: 'SIGECAPS Neurovegetative Signs',
      label: '14-lb weight loss with severe anorexia, early morning insomnia, and psychomotor retardation',
      linkedClueIds: ['clue-wt-loss-14', 'clue-psychomotor-slow'],
    },
    {
      id: 'crit-pgd-duration',
      group: 'Rule-Outs',
      label: 'Loss occurred 10 months ago (<12-month adult threshold for Prolonged Grief Disorder)',
      linkedClueIds: ['clue-10mo-timeline'],
    },
    {
      id: 'crit-hypo-ruleout',
      group: 'Rule-Outs',
      label: 'Recent normal TSH/CBC/CMP 2 months ago rules out hypothyroidism/anemia',
      linkedClueIds: ['clue-labs-normal'],
    },
    {
      id: 'crit-safety-si',
      group: 'Safety & Risk Assessment',
      label: 'Passive SI ("wish I didn\'t wake up") with no intent/plan/firearms; anchored by granddaughter',
      linkedClueIds: ['clue-passive-si', 'clue-no-intent-means', 'clue-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-labs-tsh-b12',
      label: 'Review recent TSH/CBC/CMP and check Vitamin B12, Folate, Vitamin D, and baseline ECG',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Confirms thyroid/hematologic clearance, screens for nutritional deficiencies after 14-lb weight loss, and checks baseline QTc if starting antidepressant.',
    },
    {
      id: 'wu-phq9-cssrs',
      label: 'Administer PHQ-9 and structured C-SSRS baseline assessments',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Documents depression severity and formal suicide risk stratification.',
    },
    {
      id: 'wu-antidepressant-mirtazapine-ssri',
      label: 'Initiate first-line antidepressant (e.g., Mirtazapine 15 mg QHS for appetite/sleep or SSRI such as Sertraline)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Evidence-based pharmacotherapy for Moderate MDD; mirtazapine specifically aids weight loss/anorexia and insomnia, or SSRIs provide well-tolerated first-line relief.',
    },
    {
      id: 'wu-psychotherapy-ipt',
      label: 'Refer for Interpersonal Psychotherapy (IPT) or CBT with behavioral activation',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'IPT directly addresses role transitions and complicated grief while CBT targets worthlessness and withdrawal.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete Stanley-Brown Safety Plan with daughter involved (with consent) and 1-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Essential for Moderate risk (passive SI + profound isolation/weight loss); close outpatient support is safe without active intent.',
    },
    {
      id: 'wu-reassure-no-tx',
      label: 'Reassure that grief takes at least a year, defer medication/therapy, and schedule 6-month follow-up',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: withholding treatment for full MDE with 14-lb weight loss, psychomotor retardation, and passive SI risks severe deterioration or suicide.',
    },
    {
      id: 'wu-benzo-sleep',
      label: 'Prescribe Lorazepam 1 mg TID for bereavement distress without antidepressant therapy',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: benzodiazepines do not treat MDD, worsen psychomotor slowing/falls, and increase disinhibition/suicide risk.',
    },
  ],
  questions: [
    // HPI & Symptoms (7)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'I am so sorry for the loss of your mother, Patricia. In your own words, what have these past ten months felt like for you?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Empty. Everything just slowed down after Mom died ten months ago, and lately I barely get off the couch.',
        open: 'The first few months after Mom passed in February, I cried in waves whenever I saw her sweater or heard her favorite song. But over the last four months, the crying stopped and turned into this dead, heavy emptiness. Food tastes like cardboard, I took leave from the library, and I cannot even get out of my robe most mornings.',
      },
      revealedClues: [
        {
          id: 'clue-10mo-timeline',
          label: 'Mother passed 10 months ago; shifted 4 months ago from grief waves into pervasive emptiness',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: ['dx-prolonged-grief'],
          isRedFlag: false,
        },
        {
          id: 'clue-pervasive-empty',
          label: 'Persistent emptiness uncoupled from bereavement reminders (favors MDE over normal grief)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: ['dx-uncomplicated-grief'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Speaks slowly after a 3-second pause; shoulders sag as she describes feeling "dead, heavy emptiness."',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Grief Evolution vs. Pervasive MDE Onset',
      clinicalRationale:
        'Traces how acute bereavement evolved into a persistent, pervasive depressive syndrome (<12 months since loss, shifting 4 months ago).',
    },
    {
      id: 'q-hpi-anhedonia-waves',
      category: 'HPI & Symptoms',
      promptText:
        'In normal grief, people still sometimes smile with family or enjoy a warm moment between waves of sadness. What happens right now when your granddaughter visits or you try things you used to love?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore her bereavement story first.',
      },
      responses: {
        guarded:
          'Nothing lifts it anymore, not even when my granddaughter comes over.',
        open: 'That is what scares me—even when my four-year-old granddaughter climbs in my lap with a storybook, I feel nothing inside. I used to garden and read every night; now I just stare at the wall all day. There are no good pockets anymore.',
      },
      revealedClues: [
        {
          id: 'clue-global-anhedonia',
          label: 'Global, non-reactive anhedonia even with granddaughter (distinguishes MDE from Bereavement)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: ['dx-uncomplicated-grief', 'dx-prolonged-grief'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Global Anhedonia vs. Grief Waves',
      clinicalRationale:
        'Key DSM-5-TR distinction: uncomplicated bereavement features preserved capacity for positive emotion and humor; MDE causes pervasive global anhedonia.',
    },
    {
      id: 'q-hpi-self-esteem-guilt',
      category: 'HPI & Symptoms',
      promptText:
        'When you think about yourself right now—outside of missing your mom—what kind of thoughts run through your mind about your own worth?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 50,
        hint: 'Build warm rapport (50+) before probing self-worth.',
      },
      responses: {
        guarded:
          'I feel like I am useless and just in my daughter\'s way.',
        open: 'I feel completely worthless—like a hollow shell taking up space. My daughter has to bring me groceries and check on me, and I keep thinking I am a pathetic burden on her and should just disappear.',
      },
      revealedClues: [
        {
          id: 'clue-worthless-burden',
          label: 'Pervasive worthlessness & self-loathing ("pathetic burden") vs. preserved self-esteem in grief',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: ['dx-uncomplicated-grief', 'dx-prolonged-grief'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Eyes fill slowly with tears while calling herself "a pathetic burden"; gaze drops to lap.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Worthlessness vs. Preserved Self-Esteem',
      clinicalRationale:
        'In normal grief, self-esteem is preserved (guilt focuses only on perceived failures toward the deceased). Pervasive worthlessness signals MDD.',
    },
    {
      id: 'q-hpi-weight-appetite',
      category: 'HPI & Symptoms',
      promptText:
        'Your chart shows you have lost 14 pounds over the past four months—what has eating been like day to day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I have zero appetite. Sometimes I only eat half a piece of toast all day.',
        open: 'Nothing tastes like food anymore—my stomach just feels shut off. Half a cup of tea and a few crackers is all I manage unless my daughter sits with me and makes me eat.',
      },
      revealedClues: [
        {
          id: 'clue-wt-loss-14',
          label: 'Severe anorexia with 14-lb (>10%) unintentional weight loss over 4 months',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Quantifies significant weight loss (>5% in a month or >10% over 4 months), guiding antidepressant selection (e.g., mirtazapine consideration).',
    },
    {
      id: 'q-hpi-sleep-psychomotor',
      category: 'HPI & Symptoms',
      promptText:
        'How are you sleeping at night, and does your body feel physically heavy or slowed down during the day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I wake up at 3:30 every morning and my arms and legs feel like lead.',
        open: 'I wake up around 3:30 a.m. every single night and lie there in the dark until dawn. Even brushing my teeth or walking to the kitchen feels like moving underwater—my mind and body are both in slow motion.',
      },
      revealedClues: [
        {
          id: 'clue-psychomotor-slow',
          label: 'Early morning awakening (3:30 a.m.) and marked subjective/objective psychomotor retardation',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: ['dx-uncomplicated-grief'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Moves hands slowly to lap; delayed speech latency consistent with psychomotor retardation.',
      rubricWeight: 'high',
      clinicalRationale:
        'Observable psychomotor retardation and terminal insomnia strongly indicate biological Major Depressive Episode.',
    },
    {
      id: 'q-hpi-memory-focus',
      category: 'HPI & Symptoms',
      promptText:
        'What happened at the library before you took leave—were you having trouble concentrating or remembering things?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'I couldn\'t focus to catalog books anymore and kept forgetting steps.',
        open: 'I have been a cataloger for twenty years, and suddenly I couldn\'t track call numbers or finish a single tray. My supervisor gently suggested medical leave.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents functional impairment at work (MDD Criterion B) and depressive pseudodementia-like concentration slowing.',
    },
    {
      id: 'q-hpi-leading-normal-grief',
      category: 'HPI & Symptoms',
      promptText:
        'Losing a mother is huge, so feeling this way at ten months is just completely normal grief that needs more time, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'That is what people keep telling me, so I feel stupid even coming in.',
        open: 'Everyone tells me "just give it time," which makes me feel even more broken and alone—because I am losing weight, wishing I wouldn\'t wake up, and cannot even feel joy around my granddaughter.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing clinical MDD as normal bereavement invalidates severe pathology and delays life-saving treatment.',
    },

    // Mood & Mania (3)
    {
      id: 'q-mood-hypomania-screen',
      category: 'Mood & Mania',
      promptText:
        'Looking back across your whole adult life, have you ever had stretches of days where you felt unusually wired, euphoric, talked nonstop, or barely needed sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never. Before Mom got sick last year, I was steady and quiet my whole life—never had high periods or severe lows before this.',
      },
      revealedClues: [
        {
          id: 'clue-no-bipolar',
          label: 'Denies lifetime mania, hypomania, or prior depressive episodes (single episode MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Bipolar II before starting antidepressant pharmacotherapy.',
    },
    {
      id: 'q-mood-yearning-vs-guilt',
      category: 'Mood & Mania',
      promptText:
        'When you think about your mom right now, is the pain mostly longing to have her back, or do you beat yourself up over things you think you did wrong?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'Both, though mostly I just feel like I am failing everyone who is still alive.',
        open: 'I miss her deeply, of course, yet I know I took good care of her before she passed. What eats at me now is feeling like I am failing my daughter and wasting air.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms distress has generalized beyond separation yearning to global self-deprecation.',
    },
    {
      id: 'q-mood-leading-snap-out',
      category: 'Mood & Mania',
      promptText:
        'If you just forced yourself to go back to the library next week and stay busy, wouldn\'t that snap you out of this?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'I tried forcing myself for two months. I just sat at my desk crying silently.',
        open: 'I already tried pushing through for months—it is not laziness. Telling me to snap out of it makes me feel like you think I am choosing this.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Prescribing "stay busy" willpower to a patient with psychomotor retardation deepens shame and damages alliance.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When you feel that hollow emptiness and think about being a burden, have you had thoughts about wishing you were dead, or thoughts of ending your life?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Listen to her story before conducting direct suicide screening.',
      },
      responses: {
        guarded:
          'Sometimes I wish I wouldn\'t wake up in the morning.',
        open: 'Yes... lately at 3:30 in the morning I think it would be a relief if my heart just stopped in my sleep—not even just to be with Mom, just to stop hurting and stop weighing down my daughter.',
      },
      revealedClues: [
        {
          id: 'clue-passive-si',
          label: 'Passive suicidal ideation ("relief if my heart stopped" to stop burdening daughter)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Nods slowly with quiet tears while acknowledging wishing her heart would stop in her sleep.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Suicide Risk Screen (Grief vs. Worthlessness SI)',
      clinicalRationale:
        'In uncomplicated grief, death thoughts focus on joining the deceased; here SI is driven by hopelessness and perceived burdensomeness, signaling Moderate risk.',
    },
    {
      id: 'q-safety-intent-plan',
      category: 'Safety & Risk',
      promptText:
        'Thank you for sharing that honestly. Have you thought about a specific way to end your life, gathered pills, or felt any active intent to act on those thoughts?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Ask about suicidal ideation first.',
      },
      responses: {
        guarded: 'No, no plan or intent. I wouldn\'t actually do something to hurt myself.',
        open: 'No, never a plan and no intent to act. I have not stockpiled anything or written notes—I just feel passively tired of waking up.',
      },
      revealedClues: [
        {
          id: 'clue-no-intent-means',
          label: 'Denies active intent, specific plan, or preparatory behavior',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Distinguishes passive death wishes from active suicidal intent/planning.',
    },
    {
      id: 'q-safety-means-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever had a past suicide attempt, and do you have firearms or old prescription medications—like from your mom\'s care—in your house?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Follow up on lethal means after screening for SI.',
      },
      responses: {
        guarded: 'No past attempts and no firearms. Hospice cleared out Mom\'s meds after she passed.',
        open: 'Never any past attempts or self-harm. No guns in my home, and hospice properly disposed of all of Mom\'s medications ten months ago—I just have a bottle of ibuprofen.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Crucial clinical check in bereaved caregivers: verifying whether deceased parent\'s opioids/sedatives remain in the home.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you hanging on right now even on the heaviest mornings?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Explore protective factors after SI screening.',
      },
      responses: {
        guarded: 'My daughter Claire and my granddaughter Lily. I would never scar them like that.',
        open: 'My daughter Claire and little Lily. Losing me to suicide would shatter them—and deep down I want to be well enough to enjoy Lily growing up.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: daughter Claire and 4-year-old granddaughter Lily',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents strong relational protective factors supporting safe outpatient care with close follow-up.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Any thoughts of harming anyone else?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, never at all.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes violence risk screen.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Sometimes after losing someone close, people briefly sense their presence or hear their name—have you had anything like that, or heard voices telling you you\'re guilty or should hurt yourself?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No voices, and no visions.',
        open: 'No, nothing like that—no voices criticizing me, no visions, and no delusions. Just my own quiet painful thoughts.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for MDD with psychotic features (mood-congruent guilty hallucinations) while normalizing transient bereavement phenomena.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Was your mother\'s passing sudden or traumatic, or do you get intrusive flashbacks of medical emergencies?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, she passed peacefully at home in hospice at age 82.',
        open: 'She had heart failure and passed peacefully at 82 with hospice and family around her—it was sad, not sudden or violent, and I do not have flashbacks or nightmares.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out acute traumatic bereavement / PTSD.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you think the hospice nurses or doctors intentionally caused your mother\'s death?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'No! The hospice nurses were angels.',
        open: 'Goodness, no! They gave my mom so much comfort. Why would you ask that?',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Insensitive, ungrounded paranoia question damages rapport with a grieving caregiver.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-thyroid-labs',
      category: 'Medical & Substance',
      promptText:
        'Because low energy, weight changes, and slowed movement can overlap with medical conditions like thyroid disease or anemia, have you seen your doctor for bloodwork lately?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Yes, my primary doctor ran labs two months ago because of the weight loss—all normal.',
        open: 'My PCP checked a full workup two months ago when she saw I lost weight—thyroid TSH, blood counts, liver/kidney panel, and even an age-appropriate cancer screen were all completely normal, which is why she sent me here.',
      },
      revealedClues: [
        {
          id: 'clue-labs-normal',
          label: 'Normal TSH, CBC, CMP, and medical weight-loss workup 2 months ago (rules out Hypothyroidism)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: ['dx-hypothyroid'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Excludes hypothyroidism, anemia, and occult medical causes of unintentional 14-lb weight loss in a 54-year-old.',
    },
    {
      id: 'q-med-physical-sxs',
      category: 'Medical & Substance',
      promptText:
        'Have you noticed cold intolerance, constipation, dry skin, or hair loss lately?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No cold sensitivity or skin changes.',
        open: 'No unusual coldness, dry skin, or hair changes—just no energy and no appetite.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clinical review of systems for hypothyroidism.',
    },
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Have you been using any alcohol, sleeping pills, or anything else to get through the nights since your mom died?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No alcohol or sleeping pills at all.',
        open: 'None—alcohol upsets my stomach and I haven\'t had a drink in a year. Just occasional chamomile tea and a daily multivitamin.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out late-onset alcohol or sedative misuse worsening depression.',
    },
    {
      id: 'q-med-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you on any daily prescription medications—like blood pressure pills or steroids—and have you ever taken an antidepressant?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just hydrochlorothiazide 12.5 mg for blood pressure. Never took psychiatric meds.',
        open: 'Only low-dose hydrochlorothiazide 12.5 mg for blood pressure, no beta-blockers or steroids, and I have never taken an antidepressant before.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Checks medication-induced depression (e.g., steroids/beta-blockers) and baseline electrolyte considerations (HCTZ + SSRI hyponatremia monitoring!).',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What brand of chamomile tea do you drink at night?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just regular grocery store tea.',
        open: 'Just a supermarket tea bag—I am not sure that matters much.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant detail wastes limited interview time.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Did anyone in your family—parents or siblings—ever experience clinical depression or take medication for mood?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My younger brother was treated for depression in his forties.',
        open: 'My younger brother had a major depressive episode in his forties after a divorce and recovered completely on sertraline. No bipolar disorder in the family.',
      },
      revealedClues: [
        {
          id: 'clue-fam-mdd',
          label: 'Brother had MDD that responded well to sertraline; no family bipolar history',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-mdd-moderate'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Positive family history of SSRI-responsive MDD informs treatment selection.',
    },
    {
      id: 'q-fam-daughter-collateral',
      category: 'Psychosocial & Family',
      promptText:
        'Your daughter brought you in today—what has she been noticing, and would you be comfortable with us involving her in your support plan?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded: 'She is worried because I stopped answering calls and lost weight. Yes, she can help.',
        open: 'Claire actually works ten minutes away and brings groceries twice a week. She was the one who noticed I hadn\'t opened my blinds in days. I trust her completely and would love her involved.',
      },
      revealedClues: [
        {
          id: 'clue-daughter-support',
          label: 'Supportive daughter Claire nearby, actively monitoring and willing to join safety/care plan',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Engages reliable local family support for safety monitoring and nutrition/medication adherence.',
    },
    {
      id: 'q-fam-isolation',
      category: 'Psychosocial & Family',
      promptText:
        'Outside of Claire stopping by, how isolated are your days right now?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Pretty isolated. I haven\'t talked to my library friends in months.',
        open: 'Very isolated—I stopped going to church and book club three months ago because I feel ashamed of how broken I seem.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies behavioral withdrawal maintaining depression and targets for IPT/behavioral activation.',
    },
    {
      id: 'q-fam-collab-plan',
      category: 'Psychosocial & Family',
      promptText:
        'Because your grief turned into clinical depression affecting your weight, sleep, and sense of worth—and it is not something you just have to suffer through alone—how do you feel about starting gentle therapy and an antidepressant that can also help your appetite and sleep?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-anhedonia-waves', 'q-hpi-self-esteem-guilt'],
        minRapport: 58,
        hint: 'Uncover global anhedonia and worthlessness with trusting rapport (58+) before framing MDD treatment.',
      },
      responses: {
        guarded: 'If it helps me eat, sleep, and be present for Lily again, I am willing to try.',
        open: 'Hearing that this is treatable clinical depression—and not me just failing at grieving—gives me the first sliver of relief I have felt in months. I want to feel alive for Claire and Lily again.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Psychoeducation relieves shame and builds collaborative adherence to antidepressant + therapy.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Clarifying treatable mood decline versus normal grieving',
    patientPushback:
      '"My daughter keeps saying I just need more time to mourn Mom, and I hate the idea of taking a pill for sadness. Can I not just wait a couple more months—or maybe just get a sleeping pill?"',
    options: [
      {
        id: 'close-c06-therapeutic',
        text: '"Missing your mother is deeply painful, and honoring that naturally makes sense. Because the past four months brought fourteen-pound weight loss, feeling worthless, and early-morning waking, counseling plus an appetite-and-sleep-supporting medication can help you feel present for Lily again."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Hearing that wanting to feel present for Lily does not mean erasing my mom—and that this medication can actually help my appetite and sleep—makes me willing to start today."',
        feedback:
          'Validates grief warmly while distinguishing treatable Major Depressive Disorder (global anhedonia, worthlessness, 14-lb weight loss, passive SI) from uncomplicated bereavement and aligning on antidepressant therapy, IPT/CBT, and safety planning.',
      },
      {
        id: 'close-c06-jargon',
        text: '"Your neurovegetative SIGECAPS profile, observable psychomotor retardation, and pervasive self-reproach exceed uncomplicated mourning reactions and fall outside twelve-month separation criteria, warranting immediate serotonergic or noradrenergic pharmacotherapy rather than sedative-hypnotic monotherapy."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"I am sorry, I am too tired to follow all of those big clinical words—are you saying something is broken in my brain?"',
        feedback:
          'Technical diagnostic jargon overwhelms a cognitively slowed patient and fails to relieve her shame about feeling "broken" or burdensome.',
      },
      {
        id: 'close-c06-acquiescent',
        text: '"Since mourning takes everyone a different amount of time and you feel uncomfortable starting a daily antidepressant, we can hold off for six months and just prescribe a gentle sleeping pill like lorazepam for those three-thirty nights."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank you, sleeping through the night sounds easier than starting another medication." (Leaves worsening weight loss, psychomotor slowing, and passive suicidal ideation untreated.)',
        feedback:
          'Withholding antidepressant care or prescribing benzodiazepine monotherapy for Moderate MDD with passive SI and 14-lb weight loss risks severe clinical deterioration.',
      },
    ],
  },
};
