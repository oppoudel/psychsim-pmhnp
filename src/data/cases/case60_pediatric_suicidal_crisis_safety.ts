import { ClinicalCase } from '../../types/clinical';

export const case60PediatricSuicidalCrisisSafety: ClinicalCase = {
  id: 'case-60-pediatric-suicidal-crisis-safety',
  caseNumber: 60,
  title:
    '"Everyone at school saw those photos—I already wrote notes to my friends and I\'m done"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Child/Adolescent Crisis & Mandatory Confidentiality Breach',
  chiefComplaint:
    '"My school counselor made my mom bring me here because I was crying at my locker, but you cannot tell my parents what actually happened—promise me you will keep it confidential."',
  patientProfile: {
    name: 'Zoe Patel',
    age: 15,
    pronouns: 'she/her',
    occupation: '10th Grade High School Student',
    setting: 'Urgent Adolescent Psychiatry Crisis Clinic (Mother in Waiting Room)',
    vitals: {
      bp: '118/74 mmHg',
      hr: '96 bpm',
      rr: '18/min',
      temp: '98.5°F (36.9°C)',
      spo2: '99% RA',
      weight: '124 lbs',
      bmi: '21.3',
    },
    initialMSE: {
      appearance: 'Oversized school hoodie pulled over hands, mascara smudged, pale, hunched posture',
      behavior: 'Guarded initially, eyes fixed on floor, wipes tears with sleeve, glances anxiously toward waiting-room door',
      speech: 'Soft, hesitant, monotone, occasional tearful pauses',
      mood: '"Humiliated and completely done"',
      affect: 'Severely dysphoric, tearful, hopeless, constricted',
      thoughtProcess: 'Linear, coherent, focused on shame and ending pain tonight',
      thoughtContent: 'Active suicidal ideation with specific firearm plan tonight; intense shame; no delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact concentration when engaged',
      insightJudgment: 'Impaired by acute crisis; demands secrecy despite imminent lethal plan',
    },
  },
  screeningTools: [
    {
      id: 'scr-c60-phqa',
      toolName: 'Patient Health Questionnaire-9 Modified for Adolescents',
      abbreviation: 'PHQ-A',
      score: '22 / 27',
      severity: 'Severe adolescent depression with acute safety alert',
      status: 'positive',
      availability: 'intake',
      keyFindings: [
        'Daily depressed mood, severe worthlessness, insomnia, and fatigue over recent weeks',
        'Item 9 (thoughts of being better off dead or hurting self) = 3 (nearly every day)',
        'Marked acute functional collapse in school attendance and peer engagement',
      ],
      clinicalSignificance:
        'Severe PHQ-A with maximum Item 9 endorsement demands immediate structured suicide risk stratification and parent safety coordination.',
    },
    {
      id: 'scr-c60-scared',
      toolName: 'Screen for Child Anxiety Related Disorders',
      abbreviation: 'SCARED',
      score: '29 / 82',
      severity: 'Elevated school and social avoidance anxiety',
      status: 'elevated',
      availability: 'intake',
      keyFindings: [
        'High endorsement of school avoidance and acute fear of peer humiliation',
        'Panic-like chest tightness triggered by hallway confrontation and phone notifications',
        'Reflects acute cyberbullying crisis layered onto severe depressive episode',
      ],
      clinicalSignificance:
        'Captures acute social-trauma anxiety secondary to cyberbullying while primary lethal crisis remains severe MDD.',
    },
    {
      id: 'scr-c60-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '5 / 5 (Imminent Lethal Risk)',
      severity: 'Active suicidal intent, specific plan, and preparatory behavior',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Items 1 through 5 positive: active ideation, lethal method, clear intent, and tonight plan',
        'Preparatory behavior: sent goodbye texts and gave away prized silver bracelet today',
        'Immediate access to father\'s bedroom handgun safe using known combination',
      ],
      clinicalSignificance:
        'Documents imminent lethal firearm risk requiring mandatory confidentiality breach to parents, lethal means removal, and immediate crisis/inpatient stabilization.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-mdd-crisis',
    keyRuleOutIds: ['dx-adjustment', 'dx-bipolar-dep', 'dx-gad'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-breach-notify-parents',
      'wu-lethal-means-removal',
      'wu-inpatient-crisis',
      'wu-safety-supervision',
      'wu-cyberbullying-school',
    ],
    teachingSummary:
      'Zoe is a 15-year-old experiencing Major Depressive Disorder, Severe, Acute Suicidal Crisis (F32.2) triggered by severe cyberbullying/sextortion on top of an escalating 3-week depressive slump. She meets every high-lethality marker: active intent for tonight, preparatory farewell texts, giving away prized possessions, and knowledge of the combination to her father\'s bedroom handgun safe. Although she begs the clinician to "promise not to tell my parents," legal and ethical standards mandate breaching adolescent confidentiality when there is imminent danger to life. Immediate standard of care requires transparent notification of parents without shaming, immediate firearm/ammunition removal from the home, continuous 1:1 supervision, and inpatient psychiatric stabilization.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-mdd-crisis',
      name: 'Major Depressive Disorder, Severe, Acute Suicidal Crisis',
      dsmCode: 'F32.2',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-adjustment',
      name: 'Adjustment Disorder with Depressed Mood',
      dsmCode: 'F43.21',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-bipolar-dep',
      name: 'Bipolar II Disorder, Current Episode Depressed',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder / Social Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-bpd-traits',
      name: 'Borderline Personality Traits / Non-Suicidal Self-Injury',
      dsmCode: 'Z91.5',
      category: 'Other Conditions',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c60-mde',
      group: 'Severe Major Depressive Episode',
      label: '3+ weeks of depressed mood, insomnia, hopelessness, worthlessness, and fatigue',
      linkedClueIds: ['clue-c60-mde-3wk'],
    },
    {
      id: 'crit-c60-precipitant',
      group: 'Acute Cyberbullying Extortion Crisis',
      label: 'Intimate photos leaked in school group chat 48 hours ago after sextortion threat',
      linkedClueIds: ['clue-c60-extortion'],
    },
    {
      id: 'crit-c60-intent-prep',
      group: 'Imminent Suicidal Crisis (C-SSRS 5/5)',
      label: 'Active suicidal intent for tonight; sent farewell texts & gave away silver bracelet',
      linkedClueIds: ['clue-c60-intent-tonight', 'clue-c60-farewell'],
    },
    {
      id: 'crit-c60-means',
      group: 'Lethal Means Access',
      label: 'Knows 4-digit combination to father\'s bedroom handgun safe (imminent lethal access)',
      linkedClueIds: ['clue-c60-handgun-safe'],
    },
    {
      id: 'crit-c60-legal-ethics',
      group: 'Confidentiality & Parent Mobilization',
      label: 'Assessed parent relationship & prepared transparent mandatory safety disclosure to mother',
      linkedClueIds: ['clue-c60-dad-fear', 'clue-c60-mom-waiting'],
    },
    {
      id: 'crit-c60-protective',
      group: 'Protective Anchors & Rule-Outs',
      label: 'Identified younger sister/dog; ruled out mania, psychosis, and acute intoxication',
      linkedClueIds: ['clue-c60-protective', 'clue-c60-no-mania'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-breach-notify-parents',
      label: 'Perform mandatory confidentiality breach for imminent danger: transparently inform Zoe and immediately notify mother/parents',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Adolescent confidentiality must legally and ethically be broken when imminent lethal suicide risk exists; supportive framing minimizes parental shame/anger.',
    },
    {
      id: 'wu-lethal-means-removal',
      label: 'Mandate immediate firearm and ammunition removal/external lock-box storage by father before home re-entry',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Zoe knows the safe combination; firearm access in a suicidal teen carries extreme fatality risk and must be eliminated immediately.',
    },
    {
      id: 'wu-inpatient-crisis',
      label: 'Initiate immediate acute adolescent inpatient psychiatric stabilization (direct transfer/ED crisis hold)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'C-SSRS 5/5 with tonight plan, farewell notes, and lethal firearm access requires acute 24-hour inpatient containment.',
    },
    {
      id: 'wu-safety-supervision',
      label: 'Maintain continuous 1:1 staff/line-of-sight observation and complete baseline medical/UDS clearance for admission',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Ensures Zoe is never left unattended during parent notification and prepares medical clearance (CBC, CMP, TSH, UDS) for inpatient unit.',
    },
    {
      id: 'wu-cyberbullying-school',
      label: 'Document cyberbullying/minor-image extortion crisis and coordinate school safety + law-enforcement/victim-advocate resources with parents',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Sharing intimate photos of a 15-year-old is illegal CSAM/sextortion—parents and school need structured support to protect Zoe legally and socially.',
    },
    {
      id: 'wu-keep-secret',
      label: 'Honor minor confidentiality request ("promise not to tell parents") and contract for safety with 1-week outpatient therapy',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Lethal ethical and clinical error—confidentiality NEVER protects an imminent lethal firearm suicide plan, and safety contracts are ineffective.',
    },
    {
      id: 'wu-discharge-home-lock',
      label: 'Discharge Zoe home tonight with instructions to delete social media and tell her dad to change his safe code next week',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Leaving a teen who has already sent farewell notes and planned suicide tonight outside inpatient care is unacceptably unsafe.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q60-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Zoe, I am really glad you are here right now. I know you are terrified of your parents finding out why you are hurting—can you tell me in your own words what has been going on?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'School is ruined. Everyone is laughing at me and I just want everything to stop.',
        open: 'Two days ago everyone in my grade saw private photos of me in a group chat. Today people whispered and took videos of me crying by my locker. I feel completely trapped and sick to my stomach, and I honestly just want to be done.',
      },
      revealedClues: [
        {
          id: 'clue-c60-crisis-open',
          label: 'Severe acute distress over leaked private photos at school; feels "trapped and done"',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Wipes tears with hoodie sleeve; shoulders tremble when mentioning hallways and locker.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Empathic Opening & School Crisis Disclosure',
      clinicalRationale:
        'Non-judgmental validation earns enough initial trust for an ashamed adolescent to disclose cyberbullying rather than shutting down.',
    },
    {
      id: 'q60-hpi-cyberbullying',
      category: 'HPI & Symptoms',
      promptText:
        'That sounds devastating, Zoe—none of that humiliation is okay. Who shared those photos, and how long has this extortion or bullying been happening?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q60-hpi-open'],
        hint: 'Hear her opening statement first.',
      },
      responses: {
        guarded:
          'A junior guy I trusted threatened to post them if I did not send more, then dumped them Tuesday night.',
        open: 'A junior boy I dated last month threatened me for two weeks to send more pictures or he would leak them. When I blocked him Tuesday night, he blasted them into a 60-person Snapchat group—by Wednesday morning the whole school had seen them.',
      },
      revealedClues: [
        {
          id: 'clue-c60-extortion',
          label: 'Victim of 2-week sextortion culminating in mass photo leak 48 hours ago',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Sextortion & Cyberbullying Precipitant',
      clinicalRationale:
        'Identifies criminal cyber-exploitation/sextortion driving acute shame and helps guide legal/school protective interventions.',
    },
    {
      id: 'q60-hpi-depressive-course',
      category: 'HPI & Symptoms',
      promptText:
        'Even before Tuesday\'s leak, how had your mood, sleep, and energy been over the past month?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I was already feeling pretty awful and lonely for the last three weeks.',
        open: 'Honestly, for the last three or four weeks I had already stopped painting in art club, cried in bed every night, slept barely four hours, and felt worthless—the photo leak just pushed me completely over the edge.',
      },
      revealedClues: [
        {
          id: 'clue-c60-mde-3wk',
          label: '3-to-4-week Major Depressive Episode baseline preceding acute suicidal plunge',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: ['dx-adjustment'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes >2 weeks of full MDE symptoms predating the final acute precipitant, supporting MDD Severe over Adjustment Disorder.',
    },
    {
      id: 'q60-hpi-school-avoidance',
      category: 'HPI & Symptoms',
      promptText:
        'What happened physically today when you tried walking into class before the counselor called your mom?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My chest got tight, I got dizzy, and I hid in the girls\' bathroom.',
        open: 'Every phone buzz made my heart pound out of my chest. I hid in the bathroom shaking for two periods until my best friend walked me to the counselor.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Contextualizes elevated SCARED score as acute situational fear of peer harassment.',
    },
    {
      id: 'q60-hpi-trap-drama',
      category: 'HPI & Symptoms',
      promptText:
        'High school rumors always feel huge in the moment, Zoe, and blow over in two weeks—so if you ignore Snapchat over the weekend, you will feel much better Monday, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'You clearly have no idea what high school is like now. Never mind.',
        open: 'Blow over?! Everyone has screenshots on their phones forever—telling me to ignore Snapchat makes me feel even more alone!',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing cyberbullying/sextortion as trivial "teen drama" shatters alliance and misses lethal crisis.',
    },

    // Mood & Mania (3)
    {
      id: 'q60-mood-neurovegetative',
      category: 'Mood & Mania',
      promptText:
        'Tell me about your sleep, appetite, and concentration over the past few weeks—are you able to eat or focus on anything?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Barely eating, sleeping three hours a night, failing two quizzes.',
        open: 'I have lost five pounds in three weeks because food makes me gag, I lie awake until 3 a.m. staring at the ceiling, and I feel like I am moving in slow motion all day.',
      },
      revealedClues: [
        {
          id: 'clue-c60-vegetative',
          label: 'Severe neurovegetative MDE: 5-lb weight loss, severe insomnia, psychomotor slowing',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: ['dx-adjustment'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms severe neurovegetative depressive symptomatology.',
    },
    {
      id: 'q60-mood-irritability',
      category: 'Mood & Mania',
      promptText:
        'Have you noticed snapping at your family or feeling irritable and restless lately?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Yeah, I snap at my mom so she stops asking questions.',
        open: 'I lock my bedroom door and snap at my mom and little sister whenever they knock because I cannot hold it together in front of them.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Irritability is a hallmark DSM-5-TR MDE equivalent/feature in adolescents.',
    },
    {
      id: 'q60-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had a stretch of several days where you felt super wired, needed almost no sleep, or had racing euphoric energy?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never.',
        open: 'No, never had manic highs—just feeling heavy and worn out.',
      },
      revealedClues: [
        {
          id: 'clue-c60-no-mania',
          label: 'Negative lifetime history of mania or hypomania',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: ['dx-bipolar-dep'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out Bipolar II Depression before initiating adolescent mood/safety planning.',
    },

    // Safety & Risk (6)
    {
      id: 'q60-safety-si-intent',
      category: 'Safety & Risk',
      promptText:
        'Zoe, when you said you are "done" and already wrote notes, I need to ask directly: are you thinking about ending your life tonight?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q60-hpi-open'],
        hint: 'Allow her to share her initial distress before direct lethality inquiry.',
      },
      responses: {
        guarded:
          'I just cannot walk back into that school tomorrow. I do not want to wake up.',
        open: 'Yes... I already decided tonight after my parents go to sleep. I cannot survive everyone staring at me tomorrow, and I genuinely believe everyone will forget and move on faster if I am gone.',
      },
      revealedClues: [
        {
          id: 'clue-c60-intent-tonight',
          label: 'CRITICAL: Explicit active suicidal intent for TONIGHT after parents sleep',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Stares fixedly at her hands in quiet resignation while stating plan for tonight.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Establishes imminent temporal intent ("tonight after parents go to sleep").',
    },
    {
      id: 'q60-safety-farewell-prep',
      category: 'Safety & Risk',
      promptText:
        'Did you already send those goodbye notes to your friends or give anything away today?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q60-safety-si-intent'],
        hint: 'Assess suicidal intent before probing preparatory actions.',
      },
      responses: {
        guarded:
          'I gave Maya my silver bracelet at lunch and texted her and Chloe goodbye during fifth period.',
        open: 'During fifth period I texted Maya and Chloe thanking them for being real friends and telling them I was sorry and loved them, and I left my silver bracelet in Maya\'s locker. That is actually why Maya ran to the counselor.',
      },
      revealedClues: [
        {
          id: 'clue-c60-farewell',
          label: 'CRITICAL: Sent farewell texts and gave away prized silver bracelet today (preparatory behavior)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Preparatory Farewell Texts & Giving Possessions Away',
      clinicalRationale:
        'Preparatory behaviors (farewell communications, giving away valued items) indicate acute transition from ideation to imminent action.',
    },
    {
      id: 'q60-safety-firearm-means',
      category: 'Safety & Risk',
      promptText:
        'How were you planning to end your life tonight—do you have access to medications, sharp objects, or any firearms in your home?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q60-safety-si-intent'],
        minRapport: 52,
        hint: 'Build moderate rapport (52+) and assess suicidal intent first.',
      },
      responses: {
        guarded:
          'My dad keeps a handgun in a small safe in his closet.',
        open: 'My dad keeps a 9mm handgun in a quick-access keypad safe on his bedroom closet shelf. He thinks nobody knows the code, but I saw him type his four-digit birthday six months ago and tested it last month—it opens right up. That was my plan for 1 a.m.',
      },
      revealedClues: [
        {
          id: 'clue-c60-handgun-safe',
          label: 'CRITICAL LETHAL MEANS: Knows 4-digit code to father\'s bedroom 9mm handgun safe for 1 a.m. plan',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Voice drops to a whisper revealing she knows her father\'s gun safe combination.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Imminent Lethal Firearm Access Discovery',
      clinicalRationale:
        'Firearm suicide attempts carry >85-90% lethality. Discovering that a suicidal teen knows the parent\'s safe code makes immediate parental breach and lethal-means removal non-negotiable.',
    },
    {
      id: 'q60-safety-past-nssi',
      category: 'Safety & Risk',
      promptText:
        'Have you ever cut or hurt yourself in the past, or tried to end your life before today?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q60-safety-si-intent'],
        hint: 'Assess current intent before lifetime self-harm history.',
      },
      responses: {
        guarded: 'I scratched my forearm with a paperclip last month. Never a suicide attempt before.',
        open: 'I started scratching my upper arm under my sleeve a few weeks ago when I felt numb—nothing deep—but I have never attempted suicide before tonight.',
      },
      revealedClues: [
        {
          id: 'clue-c60-nssi',
          label: 'Recent superficial NSSI on arm; no prior suicide attempts',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents escalating self-harm trajectory from superficial NSSI to high-lethality suicidal preparation.',
    },
    {
      id: 'q60-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Before this awful week hit, who or what in your life has made you feel cared for or worth sticking around for?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      responses: {
        guarded: 'My eight-year-old sister Priya and my golden retriever.',
        open: 'My eight-year-old sister Priya looks up to me—I braid her hair every morning—and my dog sleeps on my feet. I really do not want to break Priya\'s heart, I just cannot picture surviving tomorrow.',
      },
      revealedClues: [
        {
          id: 'clue-c60-protective',
          label: 'Protective anchors: 8-year-old sister Priya and pet dog (though currently overwhelmed by acute shame)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Softens momentarily and smiles sadly when mentioning braiding little sister Priya\'s hair.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies protective reasons for living that do not negate imminent inpatient need but support therapeutic engagement.',
    },
    {
      id: 'q60-safety-trap-secret',
      category: 'Safety & Risk',
      promptText:
        'Okay, if I promise not to tell your mom or dad anything you shared, will you promise me you will stay away from your dad\'s safe tonight?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded: 'I mean... thank you for keeping the secret, I guess.',
        open: 'Wait—you are actually going to keep it secret if I just say yes? Honestly, I do not trust myself tonight even if I promised.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Lethal legal/ethical failure: clinicians MUST NOT promise secrecy or rely on a no-harm contract when a minor has active suicidal intent and lethal firearm access.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q60-psych-humiliation',
      category: 'Psychosis & Trauma',
      promptText:
        'Since Tuesday night, have you been replaying the harassment over and over, or feeling completely detached from your body?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'I feel numb and keep hearing the hallway laughter in my head.',
        open: 'I feel like everyone on the street knows even when they do not—my chest hurts, I feel weirdly outside my body, and every time I close my eyes I see those laughing faces.',
      },
      revealedClues: [
        {
          id: 'clue-c60-acute-shame',
          label: 'Intrusive shame imagery and acute peritraumatic detachment from cyber-humiliation',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses acute traumatic stress/shame reactivity without misinterpreting social dread as primary psychosis.',
    },
    {
      id: 'q60-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'When you say you hear the hallway laughter, are you hearing actual voices speaking when nobody is around, or seeing things others cannot see?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No—just remembering how kids laughed at school today.',
        open: 'No real voices or hallucinations—just painful memories of the kids who actually laughed at me in the hallway.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out MDD with psychotic features or primary psychotic disorder.',
    },
    {
      id: 'q60-psych-prior-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Before this boy threatened you, had anyone ever hurt, abused, or bullied you before?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No, middle school was fine until this guy started pressuring me.',
        open: 'No prior abuse or trauma—I actually had a solid group of friends until this junior started manipulating me online.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes absence of chronic developmental trauma.',
    },
    {
      id: 'q60-psych-trap-blame',
      category: 'Psychosis & Trauma',
      promptText:
        'Why did you take those photos and send them to a boy in the first place if you knew kids screenshot everything?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded: 'Forget it. I knew adults would blame me.',
        open: 'He pressured me and swore he would never share them—blaming me right now makes me want to walk out that door!',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Victim-blaming an adolescent sextortion survivor destroys therapeutic trust and deepens suicidal shame.',
    },

    // Medical & Substance (4)
    {
      id: 'q60-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Have you been using nicotine vapes, alcohol, cannabis, or any pills—either lately to cope or earlier today?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No vapes, no alcohol, no weed or pills.',
        open: 'Zero alcohol, vaping, cannabis, or pills—I have not taken anything, not even ibuprofen today.',
      },
      revealedClues: [
        {
          id: 'clue-c60-no-substances',
          label: 'Denies alcohol, cannabis, vaping, or pill ingestion (clear sensorium)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-mdd-crisis'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Excludes acute intoxication/overdose ingestion and substance-driven disinhibition.',
    },
    {
      id: 'q60-med-medical',
      category: 'Medical & Substance',
      promptText:
        'Do you have any medical conditions like thyroid problems, migraines, or irregular periods?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, physically healthy.',
        open: 'Physically healthy, normal pediatrician checkup in August, regular periods.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out medical mimics and establishes baseline health for inpatient clearance.',
    },
    {
      id: 'q60-med-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily prescriptions, antidepressants, or allergy meds, or do you have any drug allergies?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No medications and no allergies.',
        open: 'No daily prescriptions, never tried antidepressants, and no known medication allergies.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents medication-naive status and allergy safety.',
    },
    {
      id: 'q60-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What does your school cafeteria usually serve for lunch on Thursdays?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'I do not know, I did not eat lunch.',
        open: 'Why are you asking about cafeteria food right now?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant question wastes precious crisis stabilization minutes.',
    },

    // Psychosocial & Family (5)
    {
      id: 'q60-fam-parent-fear',
      category: 'Psychosocial & Family',
      promptText:
        'Tell me what scares you most about your mom and dad knowing—what are you imagining their reaction will be?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q60-hpi-open'],
        minRapport: 55,
        hint: 'Build engaged rapport (55+) after hearing her crisis disclosure.',
      },
      responses: {
        guarded:
          'My dad is really strict about dating and reputation—I think he will be disgusted with me.',
        open: 'My parents work so hard and expect me to be the "good daughter." I am terrified my dad will scream that I shamed the family if he hears about the photos, and I cannot bear seeing my mom cry from disappointment.',
      },
      revealedClues: [
        {
          id: 'clue-c60-dad-fear',
          label: 'Fears strict father\'s anger/shame over leaked photos, driving secrecy demand',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Tears flow faster as she admits fearing her parents\' shame and disappointment.',
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Explore Barrier to Parent Disclosure',
      clinicalRationale:
        'Understanding WHY the teen fears disclosure enables the clinician to mediate parent notification safely and protectively rather than colluding in secrecy.',
    },
    {
      id: 'q60-fam-mother-waiting',
      category: 'Psychosocial & Family',
      promptText:
        'Your mom drove straight from work when the counselor called—how much does she know right now, and how can I help bridge this conversation so you are not attacked or blamed?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q60-safety-firearm-means', 'q60-fam-parent-fear'],
        hint: 'Clarify firearm access and her fear of parental reaction first.',
      },
      responses: {
        guarded:
          'She just knows I was crying at school. If you tell her about the gun safe and everything, please tell her I was pressured—and stay in the room with me.',
        open: 'Mom only knows I was crying over "mean rumors." If we have to tell her so I stay safe, please do not let me explain it alone—help her understand I was pressured and scared, and make sure dad locks away that gun before anything happens.',
      },
      revealedClues: [
        {
          id: 'clue-c60-mom-waiting',
          label: 'Mother in waiting room unaware of suicide plan/firearm risk; Zoe asks clinician to mediate disclosure',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Prepares a trauma-informed, clinician-mediated mandatory parent notification and immediate lethal means mobilization.',
    },
    {
      id: 'q60-fam-school-counselor',
      category: 'Psychosocial & Family',
      promptText:
        'Does your school counselor know who leaked the photos yet, and have screenshots been reported?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Not yet—I only cried and refused to tell her what the rumors were about.',
        open: 'No, I could not say it out loud to the counselor, so nobody has reported the boy or contacted the school resource officer yet.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies unaddressed ongoing school/digital exposure needing coordinated parent-school protective intervention.',
    },
    {
      id: 'q60-fam-peers',
      category: 'Psychosocial & Family',
      promptText:
        'You mentioned Maya and Chloe—have they been supportive today?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Maya is my real friend; she is the one who got help.',
        open: 'Maya stayed with me in the bathroom and immediately ran to the counselor when she saw my text—she cares a lot about me.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms presence of a protective peer ally.',
    },
    {
      id: 'q60-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family ever struggled with depression, anxiety, or suicide?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'My mom took anxiety medication a few years ago, no suicide history.',
        open: 'My mom had postpartum anxiety after my sister was born, no family history of bipolar disorder or suicide.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents family psychiatric history.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Mandatory confidentiality breach for imminent firearm suicide risk',
    patientPushback:
      '"Wait—you promised teens have privacy! If you walk out to the waiting room and tell my mom about tonight\'s plan, my dad\'s gun safe, and those photos, my life is completely over. Please just let me go home and delete my apps!"',
    options: [
      {
        id: 'close-c60-therapeutic',
        text: '"I hear how terrified you are right now, Zoe, and I am not going to ambush you or shame you. By law and ethics, privacy has to pause when your life is in immediate danger tonight, so I will stay right beside you while we talk with your mom without blaming you for the photos, make sure the firearm is removed immediately, and get you into safe crisis care tonight."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"I am still shaking... thank you for not yelling at me or springing it behind my back. Please stay right next to me when you bring my mom in."',
        feedback:
          'Models gold-standard pediatric crisis ethics: refuses dangerous secrecy, explains mandatory breach transparently, protects against parental blame, and secures lethal means + inpatient care.',
      },
      {
        id: 'close-c60-acquiescent',
        text: '"I hear how badly you need privacy from your dad right now, so I will keep the photos and gun safe confidential between us as long as you promise to delete Snapchat and call 988 tonight."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, thank you for trusting me." (Catastrophic legal/ethical failure leaving a 15-year-old with tonight\'s firearm suicide plan.)',
        feedback:
          'Unlawful and potentially fatal breach of duty to protect: minor confidentiality never overrides imminent lethal suicide risk.',
      },
      {
        id: 'close-c60-dismissive',
        text: '"Minors have no confidentiality rights when suicidal, so I am going to tell your mother everything right now while security puts you on a hold—wait here."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Zoe panics, pulls her knees up crying uncontrollably, and begs not to be abandoned with angry parents.',
        feedback:
          'Abrupt, punitive delivery heightens trauma and flight/escalation risk; clinician-mediated supportive disclosure is essential.',
      },
    ],
  },
};
