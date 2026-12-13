import { ClinicalCase } from '../../types/clinical';

export const case33SpecificPhobiaMedical: ClinicalCase = {
  id: 'case-33-specific-phobia-medical',
  caseNumber: 33,
  title:
    '"I pass out whenever I see a needle, so I\'ve been skipping my prenatal bloodwork"',
  difficulty: 'Foundational',
  estimatedMinutes: 15,
  timeBudgetMinutes: 23,
  clinicalDomainTag: 'Specific Phobia (BII Type) & Perinatal Behavioral Medicine',
  chiefComplaint:
    '"My OB referred me because I walked out of the lab twice and haven\'t done my prenatal blood draws or upcoming glucose screen—I literally faint every time a needle comes near me."',
  patientProfile: {
    name: 'Priya Nair',
    age: 28,
    pronouns: 'she/her',
    occupation: 'UX Product Designer (16 Weeks Pregnant, G1P0)',
    setting:
      'Integrated Ob/Gyn Behavioral Health Clinic — Urgent Prenatal Consultation',
    vitals: {
      bp: '112/70 mmHg',
      hr: '76 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '136 lbs',
      bmi: '23.3',
    },
    initialMSE: {
      appearance:
        '28yo pregnant female in casual maternity cardigan, well-groomed, resting hand lightly over 16-week abdomen',
      behavior:
        'Cooperative, calm when discussing pregnancy; noticeably tenses shoulders and rubs forearms when lab slips are mentioned',
      speech: 'Normal rate, articulate, slightly rapid only when recalling past fainting in labs',
      mood: '"Embarrassed and nervous about the baby\'s labs"',
      affect: 'Warm, euthymic overall, sharply anxious when discussing venipuncture',
      thoughtProcess: 'Linear, logical, goal-directed',
      thoughtContent:
        'Preoccupied with fear of fainting/losing control during blood draws and IV placement; denies SI/HI',
      perceptions: 'Denies hallucinations or perceptual disturbances',
      cognition: 'Alert and oriented x4; intact attention and recall',
      insightJudgment:
        'Good; recognizes prenatal labs are vital for baby\'s health yet overwhelmed by vasovagal syncope',
    },
  },
  screeningTools: [
    {
      id: 'scr-c33-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      availability: 'intake',
      score: '5 / 21',
      severity: 'Mild situational anxiety',
      status: 'borderline',
      keyFindings: [
        'Mild tension and worry endorsed solely on days approaching OB lab appointments',
        'Denies daily uncontrollable worry across work, finances, or relationships',
        'No chronic restlessness or sleep disturbance outside medical scheduling weeks',
      ],
      clinicalSignificance:
        'Borderline GAD-7 reflects circumscribed anticipatory anxiety around prenatal needle procedures rather than primary Generalized Anxiety Disorder.',
    },
    {
      id: 'scr-c33-pdss',
      toolName: 'Panic Disorder Severity Scale',
      abbreviation: 'PDSS',
      availability: 'orderable',
      turnCost: 1,
      score: '3 / 28',
      severity: 'Negative for primary Panic Disorder',
      status: 'negative',
      keyFindings: [
        'Zero unexpected or out-of-the-blue panic attacks reported',
        'Autonomic symptoms occur exclusively when exposed to needles, blood tubes, or venipuncture cues',
        'No agoraphobic avoidance of transit, crowds, grocery stores, or non-medical settings',
      ],
      clinicalSignificance:
        'Rules out Panic Disorder and Agoraphobia by confirming symptoms are strictly stimulus-bound to blood-injection-injury cues.',
    },
    {
      id: 'scr-c33-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      availability: 'intake',
      score: '3 / 27',
      severity: 'Minimal depressive symptoms',
      status: 'negative',
      keyFindings: [
        'Intact mood, pleasure, and enthusiasm about first pregnancy',
        'Mild transient guilt over missing routine bloodwork, without pervasive worthlessness',
        'Item 9 (suicidal ideation) = 0',
      ],
      clinicalSignificance:
        'Rules out antenatal Major Depressive Disorder.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-c33-specific-phobia-bii',
    keyRuleOutIds: ['dx-c33-panic-disorder', 'dx-c33-gad', 'dx-c33-orthostatic-syncope'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu33-applied-tension',
      'wu33-graded-exposure-cbt',
      'wu33-ob-supine-protocol',
      'wu33-avoid-benzo-preg',
      'wu33-medical-clearance-ecg',
    ],
    teachingSummary:
      'Priya meets DSM-5-TR criteria for Specific Phobia, Blood-Injection-Injury (BII) Type (F40.230). She exhibits a lifelong (>= 6 mos; onset age 8) immediate, disproportionate fear response exclusively cued by needles/blood draws, characterized by the pathognomonic biphasic vasovagal response (brief heart rate surge followed by sudden bradycardia, blood pressure drop, tunnel vision, and syncope). Avoidance has created serious clinical consequences by delaying 16-week prenatal labs and threatening her upcoming glucose screen and delivery IV. Absence of uncued panic attacks rules out Panic Disorder; absence of non-medical worry rules out GAD; and absence of non-needle fainting rules out cardiac/orthostatic syncope. Treatment centers on Applied Tension (Ost technique—tensing major skeletal muscles to maintain cerebral perfusion and prevent fainting, unlike standard relaxation which worsens BP drop!) combined with graded exposure CBT and supine phlebotomy.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-c33-specific-phobia-bii',
      name: 'Specific Phobia, Blood-Injection-Injury Type',
      dsmCode: 'F40.230',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-c33-panic-disorder',
      name: 'Panic Disorder',
      dsmCode: 'F41.0',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-c33-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-c33-agoraphobia',
      name: 'Agoraphobia',
      dsmCode: 'F40.00',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-c33-orthostatic-syncope',
      name: 'Orthostatic Hypotension / Cardiac Syncope of Pregnancy',
      dsmCode: 'O99.41',
      category: 'Medical Mimics',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit33-stimulus-fear',
      group: 'Specific Phobia BII Core (>= 6 mos)',
      label: 'Immediate, marked fear cued specifically by needles, blood, and venipuncture since age 8',
      linkedClueIds: ['clue33-lifelong-needle-phobia'],
    },
    {
      id: 'crit33-biphasic-vasovagal',
      group: 'Specific Phobia BII Core (>= 6 mos)',
      label: 'Classic biphasic vasovagal syncope (initial heart race then sudden BP drop, gray-out, fainting)',
      linkedClueIds: ['clue33-biphasic-vasovagal'],
    },
    {
      id: 'crit33-avoidance-impairment',
      group: 'Specific Phobia BII Core (>= 6 mos)',
      label: 'Active avoidance causing missed 16-week prenatal labs & dread of glucose screen/delivery IV',
      linkedClueIds: ['clue33-missed-prenatal-labs'],
    },
    {
      id: 'crit33-panic-ruleout',
      group: 'Differential Rule-Outs',
      label: 'Zero unexpected out-of-the-blue panic attacks or agoraphobia (rules out Panic Disorder)',
      linkedClueIds: ['clue33-no-uncued-panic'],
    },
    {
      id: 'crit33-gad-ruleout',
      group: 'Differential Rule-Outs',
      label: 'Calm across work, marriage, and daily pregnancy outside needle visits (rules out GAD)',
      linkedClueIds: ['clue33-no-diffuse-gad'],
    },
    {
      id: 'crit33-cardiac-ruleout',
      group: 'Differential Rule-Outs',
      label: 'Never faints with standing, exercise, or heat; normal OB vitals/ECG (rules out cardiac syncope)',
      linkedClueIds: ['clue33-no-orthostatic-syncope'],
    },
    {
      id: 'crit33-safety-check',
      group: 'Perinatal Safety & Protective Factors',
      label: 'Denies SI/self-harm; joyful about baby and strong partner support',
      linkedClueIds: ['clue33-no-si-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu33-applied-tension',
      label: 'Teach Applied Tension Technique (10-15 sec rhythmic skeletal muscle tensing to counter vasovagal BP drop)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Evidence-based first-line behavioral intervention unique to BII phobia; elevates blood pressure and cerebral perfusion during needle exposure.',
    },
    {
      id: 'wu33-graded-exposure-cbt',
      label: 'Initiate brief perinatal CBT with graded in vivo needle/lab exposure hierarchy (1-4 sessions)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Rapidly builds mastery ahead of 24-28 week gestational diabetes screening and delivery IV placement.',
    },
    {
      id: 'wu33-ob-supine-protocol',
      label: 'Coordinate OB lab accommodations: reclining/supine blood draw, hydration, topical lidocaine cream, & butterfly needle',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Supine positioning protects maternal/fetal cerebral perfusion and removes injury risk if presyncope occurs.',
    },
    {
      id: 'wu33-medical-clearance-ecg',
      label: 'Confirm prior normal baseline ECG/orthostatic vitals in OB chart to rule out arrhythmia',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Documents absence of primary cardiac syncope prior to completing exposure exercises.',
    },
    {
      id: 'wu33-avoid-benzo-preg',
      label: 'Provide psychoeducation on avoiding routine benzodiazepines in pregnancy and why slow relaxation breathing worsens fainting',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Clarifies fetal medication risks and prevents iatrogenic vagal hypotension from deep relaxation alone.',
    },
    {
      id: 'wu33-alprazolam-prn',
      label: 'Prescribe Alprazolam 1 mg before every prenatal blood draw without behavioral exposure',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED: Unnecessary fetal benzodiazepine exposure in pregnancy, does not prevent vasovagal syncope, and blocks exposure habituation.',
    },
    {
      id: 'wu33-pmr-breathing-only',
      label: 'Instruct patient to practice slow deep-breathing and progressive muscle relaxation (total body drop) during blood draws',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'CONTRAINDICATED IN BII PHOBIA: Parasympathetic relaxation lowers blood pressure and accelerates vasovagal fainting.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q33-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in today, Priya, and congratulations on your pregnancy. Walk me through what happened at the OB lab visits recently.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'I feel awful about it—I got to the lab chair twice and walked right back out before they could draw my blood.',
        open: 'I am 16 weeks pregnant and so excited for this baby, which makes me feel even more guilty. Twice now I sat in the lab chair, saw the tourniquet and needle tray, felt my vision start graying out, and bolted out the door. Now I am behind on my prenatal labs and terrified about the glucose test and delivery IV.',
      },
      revealedClues: [
        {
          id: 'clue33-missed-prenatal-labs',
          label: 'Walked out of lab twice; missed 16-wk prenatal labs & fears glucose screen/IV',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c33-specific-phobia-bii'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate:
        'Laughs nervously while rubbing both forearms; visibly embarrassed about leaving the lab.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Prenatal Avoidance Impact',
      clinicalRationale:
        'Establishes immediate clinical stakes (delayed prenatal labs during pregnancy) and validates her shame early.',
    },
    {
      id: 'q33-hpi-vasovagal-sequence',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me step-by-step what your body feels like from the second you see a needle or blood—does your heart stay racing, or does something else happen right before you faint?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q33-hpi-open'],
        hint: 'Hear her story about the lab visits first.',
      },
      responses: {
        guarded:
          'My heart jumps for a few seconds, then I get super sweaty and nauseous and black out.',
        open: 'It happens in two weird waves: first my heart pounds fast for maybe ten seconds and my stomach flips, then suddenly it feels like the floor drops out—my face goes cold and clammy, my ears ring, tunnel vision closes in, and if I do not lie flat I pass out cold for 20 seconds.',
      },
      revealedClues: [
        {
          id: 'clue33-biphasic-vasovagal',
          label: 'Pathognomonic biphasic vasovagal syncope (brief sympathetic surge then sudden BP drop/fainting)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c33-specific-phobia-bii'],
          rulesOutDiagnoses: ['dx-c33-panic-disorder'],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Swallows hard and wraps arms briefly around torso while describing feeling cold and clammy.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Biphasic Vasovagal Response (BII Phobia)',
      clinicalRationale:
        'Identifies the classic biphasic autonomic shift unique to Blood-Injection-Injury phobia, which directly dictates using Applied Tension rather than relaxation.',
    },
    {
      id: 'q33-hpi-onset-lifelong',
      category: 'HPI & Symptoms',
      promptText:
        'How far back does this needle and blood reaction go—is it new with pregnancy, or has it been with you since childhood?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Ever since I was a kid—I fainted getting shots in elementary school too.',
        open: 'Since age eight! I passed out after a strep throat finger-prick and again during my college tetanus shot. Even seeing a realistic blood draw on TV or smelling rubbing alcohol makes my knees weak. Pregnancy just removed my ability to keep avoiding doctors.',
      },
      revealedClues: [
        {
          id: 'clue33-lifelong-needle-phobia',
          label: 'Lifelong (>6 mos, onset age 8) immediate fear/syncope triggered by needles, blood, & alcohol swabs',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c33-specific-phobia-bii'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms DSM-5-TR duration (>= 6 months) and lifelong stimulus specificity.',
    },
    {
      id: 'q33-hpi-prior-coping',
      category: 'HPI & Symptoms',
      promptText:
        'Have you ever tried relaxation tricks like slow deep breathing when sitting in the lab chair—and what happened when you did?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q33-hpi-vasovagal-sequence'],
        hint: 'Ask about her physical fainting sequence first.',
      },
      responses: {
        guarded:
          'Deep breathing actually seemed to make me dizzy faster.',
        open: 'Yes! A nurse told me to close my eyes and take slow, deep belly breaths to relax—and ten seconds later I hit the floor! That is why I stopped trusting coping tips.',
      },
      revealedClues: [
        {
          id: 'clue33-relaxation-worsens',
          label: 'Slow deep breathing worsened presyncope/fainting (paradoxical vagal hypotension)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-c33-specific-phobia-bii'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods emphatically with widened eyes when recalling fainting during deep breathing.',
      rubricWeight: 'high',
      clinicalRationale:
        'Demonstrates why standard anxiety relaxation backfires in BII phobia and prepares rationale for Applied Tension.',
    },
    {
      id: 'q33-hpi-specific-fears',
      category: 'HPI & Symptoms',
      promptText:
        'Beyond the needle itself, what part feels scariest right now—pain, seeing the blood, fainting in front of people, or worrying the fainting could hurt the baby?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Honestly, I am terrified that if I pass out and drop my blood pressure, I will hurt the baby.',
        open: 'Pain does not even bother me much—I stub my toe fine. It is the sight of a vein needle plus the terrifying feeling of losing consciousness and hurting my baby if I fall or my blood pressure crashes.',
      },
      revealedClues: [],
      mseUpdate:
        'Places protective hand gently over abdomen when expressing fear of fainting hurting the baby.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Clarifies catastrophic cognitions (fetal harm from fainting) to target in CBT psychoeducation.',
    },
    {
      id: 'q33-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Every pregnant woman has to get blood draws—don\'t you think if you just looked away and toughed it out for thirty seconds you\'d get over it?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'I have tried looking away my whole life. If willpower worked, I would not be here.',
        open: 'Wow, that sounds just like the phlebotomist who rolled her eyes at me. I am literally passing out involuntarily—telling me to tough it out makes me feel ashamed and unheard.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing involuntary vasovagal syncope as a lack of willpower invalidates a physiological reflex and undermines care.',
    },

    // Mood & Mania (4)
    {
      id: 'q33-mood-panic-uncued',
      category: 'Mood & Mania',
      promptText:
        'Outside of medical offices, needles, or seeing blood, do you ever get sudden out-of-the-blue panic attacks—like while driving, grocery shopping, or sitting at home?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No, never out of nowhere. Only when needles or blood are involved.',
        open: 'Never! I fly for work, ride crowded subways, present to executives, and go to concerts completely fine. Zero unexpected panic attacks anywhere outside medical blood/needle triggers.',
      },
      revealedClues: [
        {
          id: 'clue33-no-uncued-panic',
          label: 'Zero unexpected panic attacks or agoraphobia; symptoms strictly cued by blood/needles',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c33-specific-phobia-bii'],
          rulesOutDiagnoses: ['dx-c33-panic-disorder', 'dx-c33-agoraphobia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Differentiate Specific Phobia vs. Panic Disorder',
      clinicalRationale:
        'Panic Disorder requires recurrent unexpected (uncued) panic attacks; purely stimulus-bound episodes confirm Specific Phobia.',
    },
    {
      id: 'q33-mood-gad-daily',
      category: 'Mood & Mania',
      promptText:
        'In your day-to-day life right now—work, marriage, preparing for the baby—do you feel constantly worried or on edge most days?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No, I actually feel really happy and steady except on lab days.',
        open: 'Honestly, no! I love my UX design job, my husband and I are thrilled setting up the nursery, and I sleep great—except the night before a scheduled blood draw.',
      },
      revealedClues: [
        {
          id: 'clue33-no-diffuse-gad',
          label: 'Euthymic, calm daily baseline outside lab scheduling days (rules out GAD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-c33-specific-phobia-bii'],
          rulesOutDiagnoses: ['dx-c33-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Generalized Anxiety Disorder (which requires pervasive worry across multiple domains for >= 6 months).',
    },
    {
      id: 'q33-mood-depression-perinatal',
      category: 'Mood & Mania',
      promptText:
        'How have your mood, energy, and enjoyment of normal life been during the first 16 weeks of pregnancy?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Really good overall, just mild morning fatigue earlier on that already improved.',
        open: 'Really good! My first-trimester nausea cleared up at week 12, my appetite is back, and I genuinely enjoy picking baby names and walking with my husband.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of antenatal depression.',
    },
    {
      id: 'q33-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods of days where you barely slept yet felt overly energized, talked super fast, or took big impulsive risks?',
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
        'Completes baseline mood spectrum screen.',
    },

    // Safety & Risk (4)
    {
      id: 'q33-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Even though you feel excited about the baby, I ask everyone I meet: have you had any thoughts of hurting yourself or wishing you weren\'t alive?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 3,
      responses: {
        guarded: 'No, definitely not.',
        open: 'No, never at all. I want to stay healthy for myself, my husband, and our baby—that is literally why I came for help today.',
      },
      revealedClues: [
        {
          id: 'clue33-no-si-protective',
          label: 'Denies SI/self-harm; strong protective bonds with husband and unborn baby',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Perinatal Safety & Ideation Screen',
      clinicalRationale:
        'Mandatory perinatal psychiatric safety assessment; establishes Low acute risk.',
    },
    {
      id: 'q33-safety-fetal-medical-risk',
      category: 'Safety & Risk',
      promptText:
        'Which specific prenatal tests or vaccinations has your OB said are most urgent right now, and have you had any fainting falls where you hit your head or belly?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No falls while pregnant because I walked out before they drew blood. I still need my anemia, blood-type/Rh, and infection panel, plus the glucose test later.',
        open: 'Thankfully I have not fainted onto the floor during pregnancy because I walked out before the needle went in. My OB needs my baseline CBC/iron, blood type/Rh, thyroid, and infection screening done this week—and then the 24-week glucose test and eventual delivery IV.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses indirect safety risk (fall trauma during syncope and delayed prenatal screening for Rh/anemia/GDM).',
    },
    {
      id: 'q33-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you had any thoughts of harming anyone else, or feeling unsafe at home with your partner?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, my husband is super gentle and supportive.',
        open: 'Not at all—I feel completely safe at home and my husband offered to drive me to every lab appointment.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes perinatal IPV and violence risk screening.',
    },
    {
      id: 'q33-safety-abrupt-trap',
      category: 'Safety & Risk',
      promptText:
        'If you keep refusing bloodwork, doesn\'t that put your baby in danger—aren\'t you worried people might question your readiness for labor?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -13,
      responses: {
        guarded:
          'Please do not say that—I already feel terrible enough.',
        open: 'Wait, I am sitting here asking for help because I care about my baby! Guilt-tripping me about being a bad mom before my baby is even born is really hurtful.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Shaming a pregnant patient over phobia-driven medical avoidance heightens distress and drives healthcare avoidance.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q33-psych-childhood-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Did something particularly frightening happen during that needle experience at age eight—and do you have nightmares or flashbacks outside medical clinics?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q33-hpi-onset-lifelong'],
        hint: 'Explore childhood onset first.',
      },
      responses: {
        guarded:
          'They held me down when I panicked at age eight, which was awful, though I do not have nightmares.',
        open: 'Yes, when I was eight a clinic nurse pinned my arm down after I got dizzy, and I fainted right there. Still, I do not get intrusive nightmares, flashbacks, or hypervigilance in daily life—just intense fear around needles and blood.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies conditioning event from childhood medical restraint while confirming absence of PTSD.',
    },
    {
      id: 'q33-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever heard voices, seen things others couldn\'t see, or felt paranoid thoughts?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, never—completely grounded except when my blood pressure drops at a lab.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out psychotic symptoms.',
    },
    {
      id: 'q33-psych-other-phobias',
      category: 'Psychosis & Trauma',
      promptText:
        'Are there other situations you avoid—like heights, elevators, flying, spiders, or crowded rooms?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, just needles, blood draws, and medical IVs.',
        open: 'None at all. I love hiking, flying, and going to the dentist for cleanings (as long as there is no injection!).',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms circumscribed BII phobia specifier rather than multiple phobias or Agoraphobia.',
    },
    {
      id: 'q33-psych-lowyield-nursery',
      category: 'Psychosis & Trauma',
      promptText:
        'What color theme and furniture brand are you planning for your baby\'s nursery?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Sage green and wood—though I am mostly here to fix the blood draw issue.',
        open: 'Sage green with oak furniture, which is fun, though I really want to focus on how to survive my bloodwork next week.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Off-topic small talk consumes limited OSCE interview time.',
    },

    // Medical & Substance (4)
    {
      id: 'q33-med-nonneedle-syncope',
      category: 'Medical & Substance',
      promptText:
        'Have you ever fainted or felt dizzy at times completely unrelated to needles or blood—like standing up quickly, in hot showers, climbing stairs, or when hungry?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No, never when standing up or exercising—strictly only around needles and blood.',
        open: 'Never! I do prenatal yoga and brisk 3-mile walks without a hint of dizziness, and I had a normal ECG at my preconception physical last year. Fainting ONLY happens with blood or needle cues.',
      },
      revealedClues: [
        {
          id: 'clue33-no-orthostatic-syncope',
          label: 'Zero non-needle syncope with standing/exercise; prior normal ECG (rules out cardiac/orthostatic syncope)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-c33-specific-phobia-bii'],
          rulesOutDiagnoses: ['dx-c33-orthostatic-syncope'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Essential medical differential: rules out pregnancy-related orthostatic hypotension, vasovagal non-phobic syncope, or cardiac arrhythmia.',
    },
    {
      id: 'q33-med-ob-history',
      category: 'Medical & Substance',
      promptText:
        'How is the pregnancy itself going so far—normal ultrasounds, normal blood pressure, and any prenatal vitamins or medications?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Normal 12-week ultrasound and normal blood pressure; just taking a prenatal vitamin.',
        open: 'Ultrasounds at 8 and 12 weeks looked great with a strong heartbeat! Blood pressure has stayed around 112/70, and I take only a daily prenatal vitamin with folic acid and DHA.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms uncomplicated obstetric course and absence of confounding medications.',
    },
    {
      id: 'q33-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Since finding out you were pregnant—and even before—have you used any alcohol, nicotine, cannabis, or caffeine?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'Zero alcohol, zero nicotine or cannabis; just one decaf coffee in the morning.',
        open: 'Zero alcohol, vaping, or cannabis since before conception, and I switched to decaf coffee—no substances at all.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes standard perinatal substance screen.',
    },
    {
      id: 'q33-med-allergies-lidocaine',
      category: 'Medical & Substance',
      promptText:
        'Do you have any medication allergies—including local numbing creams like lidocaine—or any bleeding disorders?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No allergies and no bleeding issues.',
        open: 'No drug allergies at all, including lidocaine, and no bleeding or clotting disorders.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clears topical lidocaine/EMLA option as part of needle-exposure accommodations.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q33-fam-vasovagal-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone else in your family—parents or siblings—also faint at the sight of blood or needles?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Actually yes, my dad passed out once giving blood and hates needles too.',
        open: 'Yes! My dad and my younger brother both get lightheaded around blood draws—my dad famously fainted in the hallway when I scraped my knee badly as a kid. Nobody has panic disorder or depression, though.',
      },
      revealedClues: [
        {
          id: 'clue33-fam-bii-trait',
          label: 'Strong familial BII vasovagal trait (father & brother also faint around blood)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-c33-specific-phobia-bii'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'BII Specific Phobia has the highest heritability/familial vasovagal clustering of all specific phobias.',
    },
    {
      id: 'q33-fam-partner-support',
      category: 'Psychosocial & Family',
      promptText:
        'Can your husband come with you during practice sessions or the upcoming lab draw, and what kind of support from him actually helps?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'He wants to help, he just usually gets nervous seeing me turn pale.',
        open: 'He is super willing to come! He works remotely and can hold my hand or coach me through a step-by-step plan—he just did not know what to do besides look worried.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Engages partner as a calm exposure coach rather than an anxious bystander.',
    },
    {
      id: 'q33-fam-applied-tension-openness',
      category: 'Psychosocial & Family',
      promptText:
        'If I taught you a simple muscle-tensing trick that keeps your blood pressure up so you physically cannot faint, plus arranged a reclined blood draw with your OB, would you be open to practicing that together?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q33-hpi-prior-coping'],
        minRapport: 54,
        hint: 'Explore her past deep-breathing failure and build rapport (54+) before introducing Applied Tension.',
      },
      responses: {
        guarded:
          'Wait—tensing muscles instead of relaxing stops the fainting? I would definitely try that.',
        open: 'Wait, seriously?! Nobody ever told me deep breathing drops blood pressure! If there is an actual physical technique that stops my vision from graying out, I am 100% ready to learn it today.',
      },
      revealedClues: [],
      mseUpdate:
        'Leans forward visibly relieved and engaged upon hearing the physiological rationale for Applied Tension.',
      rubricWeight: 'high',
      clinicalRationale:
        'Builds treatment expectancy and collaboration around Applied Tension + supine graded exposure.',
    },
    {
      id: 'q33-fam-work-flexibility',
      category: 'Psychosocial & Family',
      promptText:
        'Does your job give you schedule flexibility over the next two weeks to do brief exposure sessions before your OB recheck?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Yes, I work flexible remote hours and can come in twice a week.',
        open: 'Yes, my UX team has flexible remote blocks, so I can easily fit in two brief coaching visits this week before my 17-week lab draw.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms logistical feasibility for rapid brief CBT before prenatal labs.',
    },
  ],
  closingPrompt: {
    contextLabel:
      'Perinatal benzodiazepine request vs. Applied Tension and graded exposure',
    patientPushback:
      '"Can\'t you just prescribe one or two Xanax or Ativan pills to knock me out for my blood draw next week? Honestly, every time someone tells me to breathe and relax I just faint faster."',
    options: [
      {
        id: 'close33-therapeutic',
        text: '"It makes total sense why slow breathing backfired—deep relaxation actually drops your blood pressure faster during a blood draw. Sedatives are unsafe in pregnancy and do not stop fainting, so instead I can teach you a simple muscle-squeezing technique to keep blood flowing to your brain alongside lying flat for your prenatal labs."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"That finally makes total biological sense! Knowing why deep breathing made me pass out—and having a muscle trick plus lying down—actually makes me feel brave enough to book the lab."',
        feedback:
          'Correctly pairs empathetic validation with accurate vasovagal physiology, perinatal medication safety, and first-line BII behavioral care.',
      },
      {
        id: 'close33-jargon',
        text: '"Per perinatal psychopharmacology guidelines, benzodiazepines are relatively contraindicated due to teratogenicity and neonatal considerations, and vasovagal needle reactions require Ost\'s Applied Tension to counteract parasympathetic rebound."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Wait—teratogenicity? Are you saying I am stuck fainting? That sounded way scarier than helpful."',
        feedback:
          'Clinical jargon alarms an expectant mother instead of giving clear, reassuring, actionable skills.',
      },
      {
        id: 'close33-acquiescent',
        text: '"Since you are only taking it once before a lab draw, I can write a small prescription for Lorazepam 1 mg today so you do not have to feel nervous."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, thank you!" (Patient remains at risk of vasovagal syncope, avoids learning exposure mastery before labor IVs, and receives unnecessary fetal sedative exposure.)',
        feedback:
          'Yielding to an unnecessary perinatal benzodiazepine request fails to prevent vasovagal hypotension and leaves delivery IV phobia unresolved.',
      },
    ],
  },
};
