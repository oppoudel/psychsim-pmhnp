import { ClinicalCase } from '../../types/clinical';

export const case16BorderlinePd: ClinicalCase = {
  id: 'case-16-borderline-pd',
  caseNumber: 16,
  title: '"Every relationship blows up and I feel completely hollow inside"',
  difficulty: 'Intermediate',
  estimatedMinutes: 16,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Personality Disorders & Affective Instability',
  chiefComplaint:
    '"Every relationship blows up, I feel completely hollow inside, and someone told me I probably have bipolar disorder."',
  patientProfile: {
    name: 'Chloe Bennett',
    age: 26,
    pronouns: 'she/her',
    occupation: 'Freelance Social Media Coordinator',
    setting: 'Outpatient Behavioral Health Clinic — Self-Referred',
    vitals: {
      bp: '118/76 mmHg',
      hr: '86 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '134 lbs',
      bmi: '21.6',
    },
    initialMSE: {
      appearance: 'Stylish layered jacket, neatly applied eyeliner, long sleeves pulled over wrists',
      behavior: 'Expressive, leans forward intensely, shifts rapidly between warmth and guarded tension',
      speech: 'Animated, normal rate, occasional sharp inflection when describing relationship conflict',
      mood: '"Exhausted, raw, and empty"',
      affect: 'Labile, intense, mood-reactive within the session',
      thoughtProcess: 'Linear and articulate, though emotionally preoccupied with recent argument',
      thoughtContent:
        'Preoccupied with fears of rejection/abandonment; chronic emptiness; denies fixed delusions',
      perceptions: 'Denies persistent hallucinations; brief stress-related depersonalization under investigation',
      cognition: 'Alert and oriented x4; intact memory and attention',
      insightJudgment:
        'Fair; recognizes destructive relationship patterns and seeks skills, though impulsive under abandonment distress',
    },
  },
  screeningTools: [
    {
      id: 'scr-c16-msibpd',
      toolName: 'McLean Screening Instrument for Borderline Personality Disorder',
      abbreviation: 'MSI-BPD',
      score: '9 / 10',
      severity: 'Positive BPD screen (cutoff >= 7)',
      status: 'positive',
      keyFindings: [
        'Endorses frantic abandonment avoidance (28 texts, preemptive breakup threats), idealization/devaluation, and chronic emptiness since age 18',
        'Positive for recurrent superficial NSSI since age 19, multi-area impulsivity (spending, reckless driving, weekend binge drinking), and intense anger',
        'Confirms transient stress-related depersonalization and brief reactive suspiciousness resolving within hours',
      ],
      clinicalSignificance:
        'Provides high sensitivity and specificity support for Borderline Personality Disorder (F60.3) and indicates referral to comprehensive DBT skills therapy.',
    },
    {
      id: 'scr-c16-bsl23',
      toolName: 'Borderline Symptom List-23',
      abbreviation: 'BSL-23',
      score: 'Mean 2.48 / 4.0 (Total 57 / 92)',
      severity: 'High borderline symptom distress',
      status: 'positive',
      keyFindings: [
        'Marked acute endorsement of abandonment panic, hollow emptiness, self-criticism, and affective dysregulation',
        'Behavioral items reflect monthly-to-bimonthly superficial cutting for tension relief and one age-21 Benadryl gesture',
        'Distress spikes rapidly around perceived rejection and attenuates with supportive interpersonal contact',
      ],
      clinicalSignificance:
        'Quantifies affective dysregulation and NSSI-related distress, guiding collaborative safety planning (DBT TIPP skills, blade disposal) and longitudinal treatment tracking.',
    },
    {
      id: 'scr-c16-mdq',
      toolName: 'Mood Disorder Questionnaire',
      abbreviation: 'MDQ',
      score: '3 / 13 endorsed (No >= 4-day clustering)',
      severity: 'Negative for Bipolar II hypomania (cutoff >= 7 with clustering)',
      status: 'negative',
      keyFindings: [
        'Endorses irritability and impulsive spending, but mood shifts last hours rather than >= 4 consecutive autonomous days',
        'Denies sustained decreased need for sleep (feels exhausted and groggy after late-night interpersonal conflicts)',
        'Affective state remains mood-reactive and brightens quickly with positive social connection',
      ],
      clinicalSignificance:
        'Rules out Bipolar II Disorder by distinguishing reactive hours-long affective instability from episodic >= 4-day hypomania, preventing inappropriate mood-stabilizer or benzodiazepine prescribing.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-bpd',
    keyRuleOutIds: ['dx-bipolar2', 'dx-ptsd', 'dx-mdd'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-dbt-skills',
      'wu-safety-plan',
      'wu-labs-baseline',
      'wu-psychoed-bpd',
      'wu-collateral-prior',
    ],
    teachingSummary:
      'Chloe meets DSM-5-TR criteria for Borderline Personality Disorder (F60.3), presenting with a pervasive pattern across early adulthood of frantic efforts to avoid abandonment, unstable intense relationships (idealization/devaluation), identity disturbance, impulsivity, recurrent superficial NSSI for emotional regulation, chronic emptiness, intense anger, and transient stress-related dissociation. Crucially, her mood shifts last hours and are triggered by interpersonal rejection—unlike Bipolar II hypomania, which requires autonomous sustained mood/energy elevation for >=4 consecutive days with decreased need for sleep. Dialectical Behavior Therapy (DBT) is the gold-standard first-line treatment; benzodiazepine PRNs are contraindicated due to disinhibition and dependence risk.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-bpd',
      name: 'Borderline Personality Disorder',
      dsmCode: 'F60.3',
      category: 'Personality Disorders',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-ptsd',
      name: 'Posttraumatic Stress Disorder',
      dsmCode: 'F43.10',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Recurrent',
      dsmCode: 'F33.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-adhd',
      name: 'Attention-Deficit/Hyperactivity Disorder, Combined Presentation',
      dsmCode: 'F90.2',
      category: 'Neurodevelopmental Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit16-abandonment',
      group: 'Interpersonal & Identity (BPD Criteria)',
      label: 'Frantic efforts to avoid real or imagined abandonment (panic/28 texts over delayed reply)',
      linkedClueIds: ['clue16-abandonment'],
    },
    {
      id: 'crit16-idealize-devalue',
      group: 'Interpersonal & Identity (BPD Criteria)',
      label: 'Unstable intense relationships alternating between idealization and devaluation',
      linkedClueIds: ['clue16-splitting', 'clue16-relationship-hx'],
    },
    {
      id: 'crit16-identity-empty',
      group: 'Interpersonal & Identity (BPD Criteria)',
      label: 'Identity disturbance & chronic feelings of emptiness',
      linkedClueIds: ['clue16-emptiness-identity'],
    },
    {
      id: 'crit16-affect-hours',
      group: 'Affective Instability vs. Bipolar II',
      label: 'Reactive hours-long mood shifts triggered by rejection (no >=4-day hypomania)',
      linkedClueIds: ['clue16-hours-reactive', 'clue16-no-digfast'],
    },
    {
      id: 'crit16-impulsivity-anger',
      group: 'Impulsivity, NSSI & Transient Dissociation',
      label: 'Impulsivity (spending/speeding/alcohol), intense anger, & transient dissociation',
      linkedClueIds: ['clue16-impulsivity-anger', 'clue16-transient-dissoc'],
    },
    {
      id: 'crit16-nssi-safety',
      group: 'Safety & Treatment Readiness',
      label: 'Recurrent superficial NSSI for affect regulation; assessed SI, past scare, means & protective factors',
      linkedClueIds: ['clue16-nssi-reg', 'clue16-passive-si', 'clue16-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-dbt-skills',
      label: 'Refer to comprehensive Dialectical Behavior Therapy (DBT: individual therapy + skills group)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'DBT is the gold-standard evidence-based treatment for BPD, directly targeting emotional dysregulation, distress tolerance, NSSI reduction, and interpersonal effectiveness.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete collaborative Safety Plan incorporating DBT TIPP/distress-tolerance skills and safe blade storage',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Replaces NSSI cutting with physiological regulation skills and establishes crisis contacts without over-hospitalizing.',
    },
    {
      id: 'wu-labs-baseline',
      label: 'Order baseline TSH, CBC, CMP, and Urine Pregnancy Test',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Standard baseline medical rule-out for mood lability and fatigue prior to any adjunctive pharmacotherapy.',
    },
    {
      id: 'wu-psychoed-bpd',
      label: 'Provide non-stigmatizing psychoeducation distinguishing BPD affective reactivity from Bipolar II',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Clarifying hours-long interpersonal reactivity vs. >=4-day autonomous hypomania prevents inappropriate mood-stabilizer polypharmacy and empowers engagement.',
    },
    {
      id: 'wu-collateral-prior',
      label: 'Request prior therapy/PCP records and schedule 1-week outpatient follow-up',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Continuity of care and consistent boundaries support longitudinal stability in BPD.',
    },
    {
      id: 'wu-benzo-prn',
      label: 'Prescribe Alprazolam (Xanax) PRN for acute abandonment panic and interpersonal distress',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: benzodiazepines carry high risk of behavioral disinhibition, worsened impulsivity/self-harm, and rapid dependence in BPD.',
    },
    {
      id: 'wu-lithium-titration',
      label: 'Diagnose Rapid-Cycling Bipolar II and initiate Lithium monotherapy without psychotherapy',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Misinterprets reactive hours-long BPD shifts as bipolar hypomania and omits psychotherapy, the primary evidence-based intervention.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q16-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in, Chloe. You mentioned relationships blowing up and feeling hollow—what pushed you to reach out this week?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'I had a huge fight with my boyfriend two nights ago and basically destroyed it like I destroy everything else.',
        open: 'Two nights ago my boyfriend took three hours to text me back and I completely spiraled—screaming, crying, accusing him of cheating, then begging him not to leave. Afterward I felt totally hollow and scared of myself.',
      },
      revealedClues: [
        {
          id: 'clue16-hpi-crisis',
          label: 'Acute interpersonal crisis triggered by 3-hour delayed text; post-fight hollowness',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Eyes narrow briefly recalling argument, then shoulders slump with visible exhaustion.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open HPI & Precipitant',
      clinicalRationale:
        'Inviting her story uncovers the interpersonal trigger and emotional dysregulation sequence right away.',
    },
    {
      id: 'q16-hpi-abandonment',
      category: 'HPI & Symptoms',
      promptText:
        'Take me inside those three hours when he didn\'t text back—what was going through your mind and body?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q16-hpi-open'],
        hint: 'Hear her opening story first.',
      },
      responses: {
        guarded:
          'I felt like he was pulling away and dumping me, so I texted him nonstop until he answered.',
        open: 'It felt like pure physical panic—like oxygen left the room. My brain screamed "he hates you, he is already with someone else," so I sent twenty-eight texts in an hour and threatened to break up first just so he couldn\'t leave me.',
      },
      revealedClues: [
        {
          id: 'clue16-abandonment',
          label: 'Frantic efforts to avoid imagined abandonment (28 texts, preemptive breakup threat)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Abandonment Sensitivity',
      clinicalRationale:
        'Captures intense abandonment terror and reactive clinging/preemptive rejection characteristic of BPD.',
    },
    {
      id: 'q16-hpi-idealize-devalue',
      category: 'HPI & Symptoms',
      promptText:
        'How does your view of someone close to you shift between calm days and moments when you feel let down?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q16-hpi-abandonment'],
        minRapport: 52,
        hint: 'Explore her abandonment fear and build moderate rapport (52+) first.',
      },
      responses: {
        guarded:
          'One minute I think someone is amazing, and the next minute I cannot stand them.',
        open: 'Week one, he is my soulmate who understands my soul. Then he forgets one coffee date or sounds distracted on the phone, and a switch flips—suddenly I think he is cold, selfish garbage and I want him out of my life.',
      },
      revealedClues: [
        {
          id: 'clue16-splitting',
          label: 'Polarized idealization/devaluation ("soulmate" to "selfish garbage" over minor slight)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-bipolar2', 'dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents splitting (unstable, polarized interpersonal perception) supporting Criterion 2 of BPD.',
    },
    {
      id: 'q16-hpi-emptiness-identity',
      category: 'HPI & Symptoms',
      promptText:
        'You used the word "hollow"—when you\'re alone without a relationship or crisis happening, what is your sense of who you are?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I do not really know who I am. I feel empty unless I am around someone I am obsessed with.',
        open: 'Honestly, I feel like a chameleon with nothing inside. When I date a musician I dress like a rocker and want to move to Austin; when I date a fitness guy I overhaul my whole life. Alone in my apartment, I feel painfully blank.',
      },
      revealedClues: [
        {
          id: 'clue16-emptiness-identity',
          label: 'Chronic emptiness & unstable identity/values mirroring romantic partners',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-bipolar2', 'dx-ptsd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Voice softens and slows as she describes feeling like "a chameleon with nothing inside."',
      rubricWeight: 'high',
      clinicalRationale:
        'Elicits BPD Criterion 3 (identity disturbance) and Criterion 7 (chronic emptiness), distinguishing BPD from episodic mood disorders.',
    },
    {
      id: 'q16-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Sending twenty-eight texts and threatening to break up sounds pretty manipulative—were you trying to control your boyfriend?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Wow. Okay. I guess I am just a manipulative monster then. Forget it.',
        open: 'That is not fair! I wasn\'t trying to play games—I was literally terrified out of my mind. Everyone calls me manipulative when I am actually panicking.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Pejorative labeling ("manipulative") reinforces stigma, triggers shame/defensiveness, and derails therapeutic alliance.',
    },

    // Mood & Mania (5)
    {
      id: 'q16-mood-duration-trigger',
      category: 'Mood & Mania',
      promptText:
        'Since someone mentioned bipolar disorder to you, let\'s check the timing carefully: when your mood swings, how long does a high or low last, and does something usually trigger it?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'My moods flip back and forth in the same day—usually after someone ignores me or makes me mad.',
        open: 'It flips in hours, not weeks! I can be sobbing on the bathroom floor at noon because a friend canceled lunch, and by 6 p.m. I am laughing at dinner because someone complimented my work. It almost always tracks how people treat me.',
      },
      revealedClues: [
        {
          id: 'clue16-hours-reactive',
          label: 'Mood shifts last hours and are interpersonally reactive (vs. >=4-day autonomous episodes)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Hours-Long Reactivity vs. Bipolar II',
      clinicalRationale:
        'THE key diagnostic pivot: BPD affective instability shifts over hours in response to interpersonal cues, whereas Bipolar II requires >=4 consecutive days of sustained hypomania.',
    },
    {
      id: 'q16-mood-sleep-digfast',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had four or more consecutive days where you needed only two or three hours of sleep, felt wildly euphoric, and stayed revved up regardless of what happened around you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q16-mood-duration-trigger'],
        hint: 'Ask about the timing and triggers of her mood shifts first.',
      },
      responses: {
        guarded: 'No, never four days like that. When I lose sleep, I am exhausted the next day.',
        open: 'No—never four straight days of feeling energized on three hours of sleep. If I stay up crying or arguing until 3 a.m., I feel completely wrecked and groggy the next morning.',
      },
      revealedClues: [
        {
          id: 'clue16-no-digfast',
          label: 'No >=4-day decreased need for sleep or autonomous hypomania (rules out Bipolar II)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Confirms absence of sustained DIGFAST hypomanic episodes, definitively ruling out Bipolar II.',
    },
    {
      id: 'q16-mood-anger-impulsivity',
      category: 'Mood & Mania',
      promptText:
        'When your emotions surge like that, what happens with anger or impulsive behaviors—like spending, driving, eating, or sex?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I snap and say brutal things I regret, and sometimes I blow money online or drive way too fast.',
        open: 'I get this white-hot flash of rage and say cruel things—then feel sick with guilt ten minutes later. When I feel rejected, I also drop $500 on clothes I cannot afford, drive 90 on the highway, or hook up with someone random just to stop feeling empty.',
      },
      revealedClues: [
        {
          id: 'clue16-impulsivity-anger',
          label: 'Inappropriate intense anger & multi-area impulsivity (spending, reckless driving, risky sex)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes BPD Criteria 4 (impulsivity in >=2 self-damaging areas) and 8 (intense, poorly controlled anger).',
    },
    {
      id: 'q16-mood-baseline-dep',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had a continuous two-week-plus stretch of constant heavy depression, slowed movement, and inability to enjoy anything at all, even when things were calm with friends?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Not really continuous like that. If a friend invites me out, my mood usually lifts right away.',
        open: 'No, if a friend calls and makes me feel wanted, I instantly brighten up and feel normal for the evening. It is emptiness and spikes of pain, not a solid multi-week depressive wall.',
      },
      revealedClues: [
        {
          id: 'clue16-mood-reactive-not-mde',
          label: 'Mood fully brightens with positive interpersonal contact (rules out classic pervasive MDE)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates BPD chronic emptiness/reactivity from a pervasive autonomous Major Depressive Episode.',
    },
    {
      id: 'q16-mood-leading-bipolar',
      category: 'Mood & Mania',
      promptText:
        'Mood swings that happen multiple times a day are basically rapid-cycling bipolar disorder, so we should probably put you on mood stabilizers right away, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'Wait—is that true? Everyone tells me something different.',
        open: 'I mean, I came here because someone guessed bipolar, though honestly pills never touched why I freak out when someone pulls away.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Confusing ultradian/hours-long BPD reactivity with "rapid-cycling bipolar" (defined as >=4 full mood episodes per YEAR) is a classic diagnostic pitfall leading to over-medication.',
    },

    // Safety & Risk (5)
    {
      id: 'q16-safety-nssi',
      category: 'Safety & Risk',
      promptText:
        'Many people who feel intense emotional pain look for a physical outlet to quiet the noise. Have you ever cut, burned, or hurt yourself without wanting to die?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q16-hpi-open'],
        minRapport: 50,
        hint: 'Build initial rapport (50+) before asking about self-injury.',
      },
      responses: {
        guarded:
          'Yeah... sometimes I scratch or cut my upper arm when I am panicking, just to calm down.',
        open: 'Since I was nineteen, maybe once every month or two during a bad fight, I make shallow cuts on my upper arm or thigh with a razor. I am not trying to die—it feels like popping a pressure valve when my chest is exploding.',
      },
      revealedClues: [
        {
          id: 'clue16-nssi-reg',
          label: 'Recurrent superficial NSSI cutting since age 19 for acute affect regulation (no lethal intent)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Pulls sleeve slightly down over forearm, visibly relieved by non-judgmental framing.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Assess NSSI Function & Intent',
      clinicalRationale:
        'Distinguishing NSSI used for affect regulation ("popping a pressure valve") from lethal suicidal intent is vital for accurate risk stratification and DBT safety planning.',
    },
    {
      id: 'q16-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Separate from the cutting, have you had thoughts of ending your life or wishing you weren\'t alive—especially this week?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          'During the fight two nights ago I thought "I wish I could vanish," but I do not want to kill myself today.',
        open: 'In the middle of a meltdown I sometimes think I cannot bear living like this and wish I could disappear—like two nights ago. Today I feel bruised and tired, not actively suicidal, and I have no plan.',
      },
      revealedClues: [
        {
          id: 'clue16-passive-si',
          label: 'Crisis-linked passive SI ("wish I could disappear" during fights); denies active intent/plan today',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Differentiates acute crisis-bound passive SI from sustained suicidal intent/plan.',
    },
    {
      id: 'q16-safety-past-attempts',
      category: 'Safety & Risk',
      promptText:
        'Have you ever made an actual suicide attempt in the past, or taken pills hoping not to wake up?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q16-safety-si'],
        hint: 'Ask about suicidal ideation first.',
      },
      responses: {
        guarded:
          'Once at twenty-one I swallowed six Benadryl after a breakup, then freaked out and called my cousin.',
        open: 'When I was twenty-one after a brutal breakup, I impulsively swallowed six Benadryl—not really sure if I wanted to sleep or disappear—then panicked ten minutes later and called my cousin. Never hospitalized or repeated.',
      },
      revealedClues: [
        {
          id: 'clue16-past-impulsive-scare',
          label: 'One impulsive Benadryl gesture at age 21 after breakup; no medical hospitalization',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Captures lifetime impulsive self-harm history without over-pathologizing current chronic-on-acute outpatient risk.',
    },
    {
      id: 'q16-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Do you have firearms or stockpiled medications at your apartment, and would you be willing to remove loose razor blades for a safety plan?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q16-safety-si'],
        hint: 'Follow up after checking SI.',
      },
      responses: {
        guarded: 'No guns, no stockpiled pills, and yeah, I can throw out the loose razors.',
        open: 'No firearms anywhere, just normal ibuprofen, and yes—I am willing to toss the spare razor blades and try ice water or holding ice cubes instead when I panic.',
      },
      revealedClues: [
        {
          id: 'clue16-means-collaborative',
          label: 'No firearms/stockpiles; agrees to discard loose blades and use DBT TIPP alternatives',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses lethal means and collaborative readiness for DBT distress-tolerance replacements.',
    },
    {
      id: 'q16-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you anchored when things feel rocky—who or what matters most to you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q16-safety-si'],
        hint: 'Explore protective factors after SI inquiry.',
      },
      responses: {
        guarded: 'My cousin Jenna, my rescue cat, and wanting to finally figure out why this happens.',
        open: 'My cousin Jenna is always one text away without judging me, my cat Olive relies on me, and honestly I am tired of ruining good things—I actually want real tools to fix this.',
      },
      revealedClues: [
        {
          id: 'clue16-protective',
          label: 'Strong protective anchors: non-judgmental cousin, pet, genuine motivation for skills',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies genuine protective factors supporting outpatient DBT disposition.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q16-psych-dissociation-paranoia',
      category: 'Psychosis & Trauma',
      promptText:
        'At the peak of an argument or panic, do you ever feel detached from your body like you\'re watching yourself, or briefly convinced everyone is out to get you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Sometimes during a big fight I feel foggy and disconnected, like watching a movie of myself.',
        open: 'Yes! Right before I cut or during a massive fight, my body goes numb and it feels like I am floating outside myself watching a movie. Sometimes I briefly feel convinced everyone hates me and is plotting to drop me—then an hour later I realize that was panic.',
      },
      revealedClues: [
        {
          id: 'clue16-transient-dissoc',
          label: 'Transient stress-related depersonalization and brief suspiciousness resolving within hours',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents BPD Criterion 9 (transient, stress-related paranoid ideation or severe dissociative symptoms).',
    },
    {
      id: 'q16-psych-trauma-ptsd',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever experienced trauma—physical, sexual, or emotional—that leaves you with nightmares, flashbacks, or avoiding reminders of an event?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'My stepdad yelled a lot growing up, though I do not get nightmares or flashbacks about one specific event.',
        open: 'My stepdad had a hair-trigger temper and screamed every week, and my mom ignored me when I cried. No assaults or PTSD nightmares/flashbacks—my triggers are all about people pulling away in the present.',
      },
      revealedClues: [
        {
          id: 'clue16-invalidating-not-ptsd',
          label: 'Emotionally invalidating/volatile childhood without Criterion A trauma nightmares/flashbacks',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-ptsd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates BPD rooted in chronic childhood emotional invalidation from PTSD (re-experiencing flashbacks/nightmares to a specific trauma).',
    },
    {
      id: 'q16-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you ever hear voices talking when nobody is there, or see things others don\'t?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never voices or hallucinations.',
        open: 'No, never heard voices or seen things—just my own self-critical voice tearing me apart.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out true hallucinations or primary psychotic process.',
    },
    {
      id: 'q16-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'When you feel like a chameleon, do you mean you have multiple personalities taking over your body?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'No... why are you twisting what I said?',
        open: 'No! I meant I lose my sense of what I like because I want people to like me—not split personalities.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Confusing BPD identity disturbance with dissociative identity disorder alarms the patient and reflects poor diagnostic precision.',
    },

    // Medical & Substance (4)
    {
      id: 'q16-med-substances',
      category: 'Medical & Substance',
      promptText:
        'How do alcohol, cannabis, or other substances fit into the picture—especially when you feel lonely or upset?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I drink a bit on weekends when I feel lonely, maybe four drinks, and vape nicotine. No hard drugs.',
        open: 'If I am spiraling on a Friday night I might down four or five tequila sodas to numb out, though I do not drink on weekdays or get withdrawal shakes. No cannabis, cocaine, or pills—just a nicotine vape.',
      },
      revealedClues: [
        {
          id: 'clue16-episodic-binge-etoh',
          label: 'Episodic weekend binge drinking (4-5 drinks) to numb rejection; no daily dependence/stimulants',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens for substance-induced mood lability while recognizing episodic binge drinking as part of BPD impulsivity/affect regulation.',
    },
    {
      id: 'q16-med-meds-prior',
      category: 'Medical & Substance',
      promptText:
        'Have you ever tried psychiatric medications or therapy before, and what happened?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'A primary doctor gave me Zoloft two years ago for three weeks, and I quit it.',
        open: 'A clinic gave me Zoloft two years ago—I took it for three weeks, felt zero change during a breakup, and stopped cold. I tried general talk therapy twice, which felt like just venting without tools.',
      },
      revealedClues: [
        {
          id: 'clue16-prior-tx-no-dbt',
          label: 'Brief 3-week SSRI trial & unstructured talk therapy without skills; never had DBT',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Explains why medication alone failed and sets up structured DBT skills therapy as a fresh, targeted modality.',
    },
    {
      id: 'q16-med-thyroid-medical',
      category: 'Medical & Substance',
      promptText:
        'Any physical symptoms like heat intolerance, palpitations at rest, weight swings, seizures, or missed periods?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, physically I am healthy and my labs last year were normal.',
        open: 'No thyroid symptoms, no fainting or seizures, regular periods, and my annual checkup labs last year were completely normal.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out endocrine/neurologic mimics of mood instability.',
    },
    {
      id: 'q16-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Which exact social media scheduling software do your freelance clients prefer?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Later and Buffer... is that part of the eval?',
        open: 'Usually Sprout Social, though I am not sure what that has to do with my relationships blowing up.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant occupational detail wastes limited interview time.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q16-fam-relationship-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Stepping back across your twenties, how long has this pattern of intense highs, sudden blowups, and painful endings been going on?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Since high school or college—every relationship follows the exact same crash.',
        open: 'Ever since age eighteen, I have had four intense relationships that start with moving in emotionally within two weeks and end in explosive breakups within a year. Same thing with two close roommates.',
      },
      revealedClues: [
        {
          id: 'clue16-relationship-hx',
          label: 'Longstanding pattern since age 18 of intense, unstable romantic & roommate relationships',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms enduring, pervasive pattern beginning by early adulthood—a core diagnostic requirement for Personality Disorders.',
    },
    {
      id: 'q16-fam-early-env',
      category: 'Psychosocial & Family',
      promptText:
        'Growing up, how did your family respond when you were upset, hurt, or crying?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'They told me I was "too sensitive" and walked away unless I was screaming.',
        open: 'If I cried quietly, my mom told me to stop being dramatic and shut my door. The only time anyone paid attention was when I slammed doors or melted down completely.',
      },
      revealedClues: [
        {
          id: 'clue16-invalidating-env',
          label: 'Childhood invalidating environment reinforcing emotional escalation to be heard',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Aligns with Linehan\'s biosocial model of BPD (biological emotional vulnerability + invalidating environment).',
    },
    {
      id: 'q16-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family been diagnosed with bipolar disorder, depression, or substance use problems?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My mom drank heavily and had intense moodiness, no formal bipolar diagnosis.',
        open: 'My mom struggled with alcohol and volatile moods, though nobody in my family was ever diagnosed with bipolar disorder or schizophrenia.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Reviews family psychiatric vulnerability; absence of family bipolar disorder further lowers Bipolar II likelihood.',
    },
    {
      id: 'q16-fam-dbt-readiness',
      category: 'Psychosocial & Family',
      promptText:
        'If there were a structured skills program—Dialectical Behavior Therapy—focused specifically on calming intense emotional waves and keeping relationships steady, how would you feel about trying it?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded: 'If it teaches actual practical steps instead of just nodding at me, I would try it.',
        open: 'Honestly, that sounds like the first thing anyone has suggested that actually fits what happens to me. I do not want a label to excuse hurting people—I want real skills so I stop feeling like this.',
      },
      revealedClues: [
        {
          id: 'clue16-dbt-motivated',
          label: 'Strong engagement and motivation for structured DBT skills therapy',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-bpd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Leans forward earnestly; affect brightens with genuine relief and engagement.',
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses collaborative readiness for gold-standard DBT while using validating, non-stigmatizing framing.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Setting safe boundaries around sedatives while validating emotional pain',
    patientPushback:
      '"Therapy groups take months to work, and when someone pulls away from me at midnight the panic feels unbearable. Why cannot you just give me a fast-acting anti-anxiety pill for emergencies?"',
    options: [
      {
        id: 'close-c16-therapeutic',
        text: '"I hear how unbearable that midnight panic feels, Chloe, and wanting immediate relief makes sense. Because fast-acting sedatives can backfire by lowering inhibition and worsening urges, let us build practical crisis-reset skills today alongside a structured skills program."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Wait, they can actually make impulsive urges worse? Nobody ever explained why, they just said no. Learning crisis-reset skills for midnight panic actually sounds useful."',
        feedback:
          'Balances warm validation of midnight abandonment panic with clear pharmacotherapy safety boundaries (avoiding benzodiazepine disinhibition in BPD) and active engagement in DBT TIPP/distress-tolerance skills.',
      },
      {
        id: 'close-c16-jargon',
        text: '"Because interpersonal rejection triggers acute limbic hyperreactivity and affective dysregulation rather than an autonomous episodic mood shift, prescribing PRN benzodiazepines is contraindicated due to behavioral disinhibition, whereas comprehensive dialectical skills training directly targets emotional vulnerability."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Okay, so you are basically labeling me and brushing off how awful I feel with textbook words. Never mind."',
        feedback:
          'Neurobiological and diagnostic jargon feels cold and invalidating, undermining alliance before explaining how skills therapy works.',
      },
      {
        id: 'close-c16-acquiescent',
        text: '"Since that panic hits so hard late at night and you have been waiting months for relief, I can prescribe a small supply of fast-acting Xanax strictly for relationship emergencies while you decide whether you want to join a skills group."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Finally, thank you. Having Xanax in my purse will help me stop freaking out." (Increases disinhibition, NSSI/impulsivity, and dependence risk.)',
        feedback:
          'Prescribing PRN benzodiazepines in BPD is contraindicated due to behavioral disinhibition, elevated self-harm risk during interpersonal crises, and rapid dependence.',
      },
    ],
  },
};
