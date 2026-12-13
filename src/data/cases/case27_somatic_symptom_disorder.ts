import { ClinicalCase } from '../../types/clinical';

export const case27SomaticSymptomDisorder: ClinicalCase = {
  id: 'case-27-somatic-symptom-disorder',
  caseNumber: 27,
  title: '"I\'ve seen six doctors for this stomach pain and I know they missed cancer"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Somatic Symptom & Related Disorders',
  chiefComplaint:
    '"My gastroenterologist practically shoved me out the door with a psych referral, even though this burning stomach pain has been wrecking my life for three years."',
  patientProfile: {
    name: 'Sandra Kowalski',
    age: 45,
    pronouns: 'she/her',
    occupation: 'Litigation Paralegal',
    setting: 'Outpatient Behavioral Health Clinic — GI Referral Consultation',
    vitals: {
      bp: '126/78 mmHg',
      hr: '82 bpm',
      rr: '16/min',
      temp: '98.3°F (36.8°C)',
      spo2: '99% RA',
      weight: '148 lbs (stable x 3 yrs)',
      bmi: '24.6',
    },
    initialMSE: {
      appearance: 'Well-groomed 45yo woman carrying a thick color-coded binder of lab and radiology printouts',
      behavior: 'Guarded posture, arms folded initially, frequently places hand over upper abdomen',
      speech: 'Normal rate, crisp and insistent tone, detailed medical vocabulary',
      mood: '"Frustrated, scared, and exhausted from fighting doctors"',
      affect: 'Anxious, tense, tearful briefly when feeling unheard; brightens slightly when validated',
      thoughtProcess: 'Linear, organized, intensely focused on GI symptom timeline',
      thoughtContent: 'Preoccupied with conviction of missed occult pancreatic/gastric malignancy despite negative workups',
      perceptions: 'Denies hallucinations or bizarre somatic delusions (no infestation/rotting organ beliefs)',
      cognition: 'Alert and oriented x4; sharp recall of medical dates and lab values',
      insightJudgment: 'Limited regarding psychological/visceral amplification; intact reality testing and judgment in daily life',
    },
  },
  screeningTools: [
    {
      id: 'scr-c27-sss8',
      toolName: 'Somatic Symptom Scale-8',
      abbreviation: 'SSS-8',
      score: '15 / 32',
      severity: 'High somatic symptom burden (cutoff >= 12)',
      status: 'positive',
      keyFindings: [
        'Severe stomach or bowel problems (4/4) with daily 5-8/10 burning epigastric pain and bloating x 3 years',
        'Moderate-to-severe trouble sleeping (3/4) and fatigue (3/4) tied to late-night symptom researching',
        'Moderate tension headaches and back pain (2-3/4) alongside persistent GI vigilance',
      ],
      clinicalSignificance:
        'Establishes DSM-5-TR Criterion A by confirming genuine, distressing physical pain, differentiating Somatic Symptom Disorder from Illness Anxiety Disorder.',
    },
    {
      id: 'scr-c27-ssd12',
      toolName: 'Somatic Symptom Disorder-B Criteria Scale',
      abbreviation: 'SSD-12',
      score: '34 / 48',
      severity: 'Positive Criterion B cognitive, affective, and behavioral preoccupation (cutoff >= 23)',
      status: 'positive',
      keyFindings: [
        'Cognitive domain (12/16): persistent conviction of missed occult pancreatic or gastric malignancy',
        'Affective domain (11/16): intense health dread despite normal EGD, colonoscopy, and 2 contrast CTs',
        'Behavioral domain (11/16): spends 2-3 hours/day body-checking, weighing daily, and consulting 6 doctors',
      ],
      clinicalSignificance:
        'Directly validates disproportionate cognitive, affective, and behavioral health preoccupation required for Somatic Symptom Disorder and guides CBT.',
    },
    {
      id: 'scr-c27-whiteley7',
      toolName: 'Whiteley Index-7',
      abbreviation: 'Whiteley-7',
      score: '6 / 7',
      severity: 'Elevated illness worry and persistent disbelief of medical reassurance',
      status: 'elevated',
      keyFindings: [
        'Endorses persistent fear of undiagnosed cancer despite unremarkable GI labs, scopes, and tumor markers',
        'Brief 24-hour reassurance after normal CT scans rebounds quickly into catastrophic illness worry',
        'Difficulty trusting negative medical workups, anchored by uncle\'s delayed gastric cancer diagnosis',
      ],
      clinicalSignificance:
        'Quantifies health anxiety and reassurance-seeking cycles, supporting a single scheduled primary-care medical home instead of repeat ER imaging.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-ssd',
    keyRuleOutIds: ['dx-iad', 'dx-gad', 'dx-factitious'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-collaborative-pcp',
      'wu-cbt-ssd',
      'wu-validate-pain',
      'wu-ssri-snri',
      'wu-review-records',
    ],
    teachingSummary:
      'Sandra meets DSM-5-TR criteria for Somatic Symptom Disorder, Moderate (F45.1). For 3 years she has experienced genuine, distressing physical abdominal pain and bloating (Criterion A) accompanied by disproportionate catastrophic thoughts ("they missed cancer"), persistently high health anxiety, and 2-3 hours daily of symptom checking and doctor-shopping across 6 physicians (Criterion B). Her prominent physical pain differentiates SSD from Illness Anxiety Disorder (where somatic symptoms are absent or minimal), her narrow health-focused worry differentiates it from GAD, and the absence of fabrication/deception rules out Factitious Disorder.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-ssd',
      name: 'Somatic Symptom Disorder, Moderate (with Predominant Pain)',
      dsmCode: 'F45.1',
      category: 'Somatic Symptom and Related Disorders',
    },
    {
      id: 'dx-iad',
      name: 'Illness Anxiety Disorder (Care-Seeking Type)',
      dsmCode: 'F45.21',
      category: 'Somatic Symptom and Related Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-factitious',
      name: 'Factitious Disorder Imposed on Self',
      dsmCode: 'F68.10',
      category: 'Somatic Symptom and Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-real-pain',
      group: 'DSM-5-TR Criterion A (Somatic Symptoms)',
      label: 'Genuine, distressing daily upper abdominal pain & bloating for 3 years (rules out IAD)',
      linkedClueIds: ['clue-real-3yr-pain'],
    },
    {
      id: 'crit-catastrophic-thoughts',
      group: 'DSM-5-TR Criterion B (Cognitive/Behavioral)',
      label: 'Disproportionate catastrophic conviction of undiagnosed cancer despite normal EGD/CT/labs',
      linkedClueIds: ['clue-normal-workups', 'clue-cancer-conviction'],
    },
    {
      id: 'crit-time-energy',
      group: 'DSM-5-TR Criterion B (Cognitive/Behavioral)',
      label: '2-3 hours/day spent researching symptoms, checking body, and seeing 6 physicians',
      linkedClueIds: ['clue-checking-6docs'],
    },
    {
      id: 'crit-chronicity',
      group: 'DSM-5-TR Criterion C',
      label: 'Persistent symptom state lasting >6 months (3 years total)',
      linkedClueIds: ['clue-real-3yr-pain'],
    },
    {
      id: 'crit-no-deception',
      group: 'Rule-Outs (Factitious & GAD)',
      label: 'No symptom fabrication/tampering and worry is anchored to GI health (not diffuse GAD)',
      linkedClueIds: ['clue-no-fabrication', 'clue-narrow-worry'],
    },
    {
      id: 'crit-safety-assessed',
      group: 'Safety & Support',
      label: 'Assessed passive frustration vs. no SI/intent/plan; strong family protective factors',
      linkedClueIds: ['clue-no-si-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-validate-pain',
      label: 'Validate that her abdominal pain is physically real and educate on gut-brain pain amplification',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Validating real somatic distress ("pain is not imaginary") builds trust and opens willingness for integrated care.',
    },
    {
      id: 'wu-collaborative-pcp',
      label: 'Coordinate single primary-care medical home with scheduled brief visits (q4-6 wks) rather than PRN specialist shopping',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Regular time-contingent PCP visits decouple medical attention from pain escalation and reduce fragmented care.',
    },
    {
      id: 'wu-cbt-ssd',
      label: 'Refer for Cognitive Behavioral Therapy (CBT) targeting health anxiety, body checking, and pain coping',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'CBT is first-line evidence-based psychotherapy for Somatic Symptom Disorder.',
    },
    {
      id: 'wu-ssri-snri',
      label: 'Discuss trial of Duloxetine (SNRI) or SSRI for comorbid health anxiety and visceral pain modulation',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'SNRIs/SSRIs reduce central pain sensitization and hypervigilance in Somatic Symptom Disorder with predominant pain.',
    },
    {
      id: 'wu-review-records',
      label: 'Consolidate existing outside GI, EGD, and CT records into chart to prevent duplicate invasive testing',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Reviewing prior normal objective workup avoids iatrogenic radiation/procedural harm while respecting her thoroughness.',
    },
    {
      id: 'wu-repeat-ct-pet',
      label: 'Order repeat Abdominal/Pelvic CT with contrast, PET scan, and second EGD to reassure her',
      category: 'Labs & Medical',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated/harmful: repeat radiation and invasive testing after thorough negative workups temporarily lowers anxiety for hours then reinforces somatic preoccupation.',
    },
    {
      id: 'wu-confront-malingering',
      label: 'Inform patient that normal CTs prove her pain is "all in her head" and decline further medical follow-up',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Dismissive invalidation causes therapeutic rupture, worsens distress, and drives immediate doctor-shopping to urgent cares.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q27-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Sandra, I know you are frustrated being sent to a psychiatric clinic when you have real physical pain. Tell me in your own words what your stomach has been putting you through.',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 14,
      responses: {
        guarded:
          'Thank you for not immediately brushing me off. For three years I have had this gnawing, burning ache under my ribs and miserable bloating almost every single day.',
        open: 'Finally someone actually hears that it hurts. For three years—ever since a bad stomach virus—I get this deep gnawing ache right below my breastbone and painful bloating after meals. It wakes me up some nights at 4 a.m., and it is completely real, not something I am imagining.',
      },
      revealedClues: [
        {
          id: 'clue-real-3yr-pain',
          label: '3-year history of genuine, daily distressing epigastric pain & postprandial bloating',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: ['dx-iad'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Unfolds arms and sets her binder on her lap when pain is acknowledged as real.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Validate Real Pain & Establish Somatic Presence (SSD vs. IAD)',
      clinicalRationale:
        'Validating that physical pain is real disarms defensiveness AND establishes Criterion A (distressing somatic symptoms), the key feature separating SSD from Illness Anxiety Disorder.',
    },
    {
      id: 'q27-hpi-pain-quality',
      category: 'HPI & Symptoms',
      promptText:
        'Can you describe how intense the pain gets on an average day versus a bad day, and whether you\'ve noticed weight loss, vomiting blood, or black stools?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q27-hpi-open'],
        hint: 'Invite her story with empathy first.',
      },
      responses: {
        guarded:
          'Usually a 5 or 6 out of 10. No vomiting blood or black stools, and my weight has stayed around 148.',
        open: 'Most days it sits at a 5 out of 10—loud enough that I cannot stop thinking about it. On bad days after stress or heavy food it hits an 8. No fever, no vomiting blood, no black stools, and honestly my weight has not budged a pound in three years, even though I weigh myself every morning expecting a drop.',
      },
      revealedClues: [
        {
          id: 'clue-no-alarm-gi',
          label: 'Weight stable x3 yrs (148 lbs); no GI bleeding, dysphagia, or fever',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Quantifies somatic severity (Moderate SSD) while checking objective GI alarm symptoms (weight loss, GI bleed).',
    },
    {
      id: 'q27-hpi-prior-workup',
      category: 'HPI & Symptoms',
      promptText:
        'I see your binder there—walk me through the doctors you have seen and the tests that have already been done over these three years.',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q27-hpi-open'],
        hint: 'Build initial alliance before reviewing her medical binder.',
      },
      responses: {
        guarded:
          'I have seen six different doctors, including three GI specialists. Everything came back "normal," which I do not buy.',
        open: 'Six doctors—my PCP, urgent care twice, and three separate gastroenterologists. I have had an upper endoscopy, a colonoscopy, two abdominal/pelvic CTs with contrast, an ultrasound, celiac labs, H. pylori breath test, lipase, even a CA-19-9 tumor marker. Every report says "unremarkable," which scares me more because what if it is hiding in the pancreas tail?',
      },
      revealedClues: [
        {
          id: 'clue-normal-workups',
          label: '6 physicians consulted; normal EGD, colonoscopy, 2 contrast CTs, US, celiac, & tumor markers',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Flips briskly through tabbed radiology reports in her binder with visible tension.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Document Extensive Normal GI Workup & Doctor Shopping',
      clinicalRationale:
        'Extensive negative diagnostic testing across multiple specialists establishes that somatic thoughts/behaviors are disproportionate to objective pathology.',
    },
    {
      id: 'q27-hpi-checking-time',
      category: 'HPI & Symptoms',
      promptText:
        'How much of your day—hours-wise—gets eaten up checking your stomach, researching symptoms online, or thinking about what this could be?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q27-hpi-prior-workup'],
        hint: 'Review her prior medical evaluations first.',
      },
      responses: {
        guarded:
          'Quite a bit at night when I am trying to unwind—probably an hour or two.',
        open: 'Honestly, easily two to three hours every single day. I weigh myself every morning, press on my upper belly twenty times at my desk to see if I feel a lump, inspect the toilet every time, and stay up until 1 a.m. reading pancreatic cancer forums.',
      },
      revealedClues: [
        {
          id: 'clue-checking-6docs',
          label: 'Spends 2-3 hrs/day body-checking, weighing, inspecting stool, and researching cancer',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Excessive Time & Energy Devoted to Health (Criterion B3)',
      clinicalRationale:
        'Quantifying 2-3 hours/day of body-checking and medical research directly fulfills DSM-5-TR Criterion B3 for Somatic Symptom Disorder.',
    },
    {
      id: 'q27-hpi-functional-toll',
      category: 'HPI & Symptoms',
      promptText:
        'How has all of this pain and worrying affected your job as a paralegal and your time with your family?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I still work, though I miss time for appointments and I am distracted at home.',
        open: 'I have burned through almost all my PTO going to GI appointments and urgent care. When my kids tell me about school, I am half-listening while silently Googling radiology sensitivities under the table. I cancelled our summer trip because I did not want to be far from a major hospital.',
      },
      revealedClues: [
        {
          id: 'clue-functional-impairment',
          label: 'Exhausted PTO for medical visits; cancelled family vacation to stay near hospital',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes functional impairment supporting Moderate severity specifier in Somatic Symptom Disorder.',
    },
    {
      id: 'q27-hpi-dismissive-trap',
      category: 'HPI & Symptoms',
      promptText:
        'Since two CTs and an endoscopy were completely normal, don\'t you think it\'s time to admit this stomach pain is just stress in your head?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded:
          'Great—another provider telling me I am crazy. Why did I even bother coming here?',
        open: 'You sound just like doctor number four. Saying it is "in my head" does not make the burning under my ribs vanish—I am not making this up.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Telling a patient with SSD that pain is "in your head" triggers immediate rupture and worsens doctor-shopping.',
    },

    // Psychosis & Trauma (4) — evaluating illness conviction, somatic delusions, trauma
    {
      id: 'q27-psych-cancer-belief',
      category: 'Psychosis & Trauma',
      promptText:
        'When the GI doctors show you the normal scans and scopes, what goes through your mind—do you ever briefly feel reassured, or does the fear snap right back?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q27-hpi-prior-workup'],
        hint: 'Ask about her prior workup results first.',
      },
      responses: {
        guarded:
          'I feel relieved for a day or two, then the pain flares and I think they missed something tiny.',
        open: 'For maybe 24 hours after a normal CT I breathe a sigh of relief. Then my stomach cramps after dinner and my brain screams, "Early tumors hide on CT! You need an endoscopic ultrasound!" I know logically the odds are low, yet I cannot shake the dread.',
      },
      revealedClues: [
        {
          id: 'clue-cancer-conviction',
          label: 'Brief 24-hr reassurance after negative scans followed by rebound health catastrophizing (non-delusional)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Shows overvalued catastrophic health worry rather than fixed somatic delusion—and demonstrates the classic negative reinforcement cycle of repeated diagnostic testing.',
    },
    {
      id: 'q27-psych-somatic-delusion',
      category: 'Psychosis & Trauma',
      promptText:
        'Just to be thorough, do you ever feel like someone put something inside your stomach, or have unusual experiences like hearing voices or seeing things?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'No, nothing bizarre like that. I am worried about cancer, not conspiracies.',
        open: 'No, never any voices or weird ideas like parasites planted inside me. I am just terrified of an undiagnosed medical illness.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out somatic delusions or primary psychotic disorder.',
    },
    {
      id: 'q27-psych-trauma-medical',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you experienced any major trauma in your life, or watched someone close to you suffer through a missed medical diagnosis?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build warm rapport (52+) before exploring personal loss/trauma.',
      },
      responses: {
        guarded:
          'My uncle passed away from stomach cancer when I was younger, which definitely sticks with me.',
        open: 'When I was 28, my favorite uncle had "indigestion" brushed off by his doctor for a year until they found stage IV stomach cancer. He died four months later. Ever since my own stomach started hurting three years ago, that memory replays on a loop.',
      },
      revealedClues: [
        {
          id: 'clue-uncle-cancer-hx',
          label: 'Uncle died of delayed-diagnosis gastric cancer—key conditioning trigger for health catastrophizing',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Eyes moisten as she shares her uncle\'s delayed cancer diagnosis.',
      rubricWeight: 'high',
      clinicalRationale:
        'Uncovers the understandable psychological vulnerability behind her distrust of normal test results—powerful leverage for CBT formulation.',
    },
    {
      id: 'q27-psych-factitious-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever found yourself taking anything or doing anything to provoke symptoms so doctors would take your pain more seriously?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: -2,
      unlockConditions: {
        requiredQuestionIds: ['q27-hpi-open'],
        minRapport: 58,
        hint: 'Wait until solid rapport (58+) is built before gently screening for symptom induction.',
      },
      responses: {
        guarded:
          'No! Why on earth would I make myself hurt more? I hate feeling like this.',
        open: 'Absolutely not. I hate missing work, I hate paying co-pays, and I avoid medications if I can. I would give anything to just feel healthy and never set foot in another clinic.',
      },
      revealedClues: [
        {
          id: 'clue-no-fabrication',
          label: 'No symptom induction, tampering, or desire for sick role (rules out Factitious/Malingering)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: ['dx-factitious'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Rule Out Factitious Disorder & Malingering',
      clinicalRationale:
        'Confirms symptoms are genuine and ego-dystonic with no intentional falsification or external/internal sick-role seeking.',
    },

    // Mood & Mania (4)
    {
      id: 'q27-mood-gad-scope',
      category: 'Mood & Mania',
      promptText:
        'Outside of your stomach and health, do you find yourself constantly worrying about everything else—like finances, work deadlines, or everyday chores?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Honestly, I handle work and bills fine. Ninety-five percent of my worry is my stomach.',
        open: 'Not really! At work I am actually super calm and good at managing complex cases. My marriage is steady, money is fine. Literally the only thing making me anxious and sleepless is this pain and worrying that doctors missed something.',
      },
      revealedClues: [
        {
          id: 'clue-narrow-worry',
          label: 'Worry is strictly anchored to GI pain/cancer rather than generalized across life domains (rules out GAD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Differentiate SSD vs. Generalized Anxiety Disorder',
      clinicalRationale:
        'GAD involves pervasive, free-floating worry across multiple unrelated domains; Sandra\'s anxiety is specifically tethered to her somatic symptoms.',
    },
    {
      id: 'q27-mood-depressive-sx',
      category: 'Mood & Mania',
      promptText:
        'Dealing with pain for three years wears anyone down—how have your mood, energy, and enjoyment of things been when your stomach isn\'t flaring?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I get discouraged when it hurts, though on rare low-pain weekends I still enjoy my kids.',
        open: 'On the occasional afternoon when my stomach settles down, I actually feel completely like myself—I laugh with my kids, enjoy gardening, and have normal energy. I am not depressed out of nowhere; I am worn down by constant pain and fear.',
      },
      revealedClues: [
        {
          id: 'clue-no-primary-mde',
          label: 'Mood and hedonic capacity intact on low-pain days (rules out primary MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes secondary demoralization from an autonomous Major Depressive Episode.',
    },
    {
      id: 'q27-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had multi-day stretches where you needed very little sleep, felt unusually wired or euphoric, or took big risks?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'No, never anything like that.',
        open: 'No, never—if I lose sleep, it is strictly from stomach pain or reading medical journals at 1 a.m.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out bipolar spectrum illness.',
    },
    {
      id: 'q27-mood-sleep',
      category: 'Mood & Mania',
      promptText:
        'How is your sleep right now—is it pain waking you up, worry keeping you up, or both?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Mostly staying up late researching symptoms and waking up once in the night with heartburn or cramping.',
        open: 'Usually I stay up scrolling medical forums until 1 a.m. out of anxiety, then wake around 4 a.m. feeling my upper abdomen ache and worrying until my alarm goes off.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies behavioral sleep disruption driven by nocturnal symptom-checking.',
    },

    // Medical & Substance (5)
    {
      id: 'q27-med-nsaids-diet',
      category: 'Medical & Substance',
      promptText:
        'What medications, over-the-counter pain relievers like ibuprofen, antacids, or herbal supplements are you taking right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I take omeprazole in the morning, Tums, and sometimes ibuprofen if the ache gets bad.',
        open: 'Omeprazole 20 mg daily, peppermint capsules, Tums, and honestly two or three Advil a week when the cramping peaks—though my GI told me to stop the Advil last month so I stopped.',
      },
      revealedClues: [
        {
          id: 'clue-med-gi-regimen',
          label: 'Takes daily PPI and previously took occasional NSAIDs (discontinued per GI)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Checks iatrogenic/OTC contributors (NSAID gastritis) and current GI regimen.',
    },
    {
      id: 'q27-med-substances',
      category: 'Medical & Substance',
      promptText:
        'How about alcohol, caffeine, nicotine, or cannabis—have any of those helped or worsened your stomach?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'I quit coffee and wine completely two years ago because I was afraid of irritating my stomach.',
        open: 'Zero alcohol, zero caffeine, zero smoking or cannabis—I cut everything out two years ago trying to prove to myself it was not just acid reflux.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out caffeine/alcohol/cannabis hyperemesis or substance-induced GI symptoms.',
    },
    {
      id: 'q27-med-psych-med-hx',
      category: 'Medical & Substance',
      promptText:
        'Has any doctor ever suggested a gut-brain medication like a low-dose tricyclic, SSRI, or duloxetine for the pain and anxiety?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q27-hpi-open'],
        minRapport: 55,
        hint: 'Build trust by validating her pain first.',
      },
      responses: {
        guarded:
          'One GI mentioned amitriptyline once, and I refused because I did not want to mask a tumor.',
        open: 'The second GI mentioned low-dose duloxetine or amitriptyline for "visceral hypersensitivity," and I panicked thinking he was brushing me off with a psych pill. Hearing you explain it as calming hypersensitive gut nerves makes way more sense, though I still feel nervous about side effects.',
      },
      revealedClues: [
        {
          id: 'clue-open-to-gut-brain',
          label: 'Previously declined neuromodulator fearing "masking cancer"; receptive when framed as visceral pain modulation',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods thoughtfully when gut-brain nerve signaling is framed non-dismissively.',
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses prior pharmacotherapy attitudes and gauges readiness for SNRI/CBT psychoeducation.',
    },
    {
      id: 'q27-med-thyroid-gyn',
      category: 'Medical & Substance',
      promptText:
        'Any recent changes in your menstrual cycle, thyroid labs, or pelvic symptoms along with the upper abdominal discomfort?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'Periods are regular; thyroid and CMP were normal four months ago.',
        open: 'My periods are still like clockwork, and my PCP checked a TSH, CBC, and comprehensive metabolic panel four months ago—all completely normal.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms recent normal endocrine/metabolic screening.',
    },
    {
      id: 'q27-med-lowyield-diet',
      category: 'Medical & Substance',
      promptText:
        'Have you ever tried cutting out all nightshade vegetables or following a blood-type diet?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded:
          'No, and honestly I have seen six doctors already—I do not think tomatoes are my issue.',
        open: 'I tried low-FODMAP for six weeks already. Asking about blood-type diets feels a little out of left field.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Unproven fad diet questions waste limited interview time and reduce clinical credibility.',
    },

    // Safety & Risk (4)
    {
      id: 'q27-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Living with chronic pain and feeling unheard for three years is exhausting—have you ever felt so overwhelmed that you had thoughts of ending your life or wishing you wouldn\'t wake up?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'No, I do not want to die—I am literally fighting this hard because I want to stay alive for my kids.',
        open: 'No, never! Honestly, the irony is I am terrified of dying—that is why I keep chasing every scan. Some nights I cry because I am exhausted from hurting, not because I want to end my life.',
      },
      revealedClues: [
        {
          id: 'clue-no-si-protective',
          label: 'Denies suicidal ideation/intent; health anxiety reflects fear of dying & strong wish to live for children',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide risk screen in chronic pain and somatic presentations (chronic abdominal pain carries elevated suicide risk even when health-anxious).',
    },
    {
      id: 'q27-safety-intent-means',
      category: 'Safety & Risk',
      promptText:
        'Have you ever acted to harm yourself in the past, or had urges to hurt anyone—like providers who felt dismissive?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q27-safety-si'],
        hint: 'Ask the direct suicidal ideation question first.',
      },
      responses: {
        guarded:
          'Never. I get frustrated and file complaints or switch doctors, never violence or self-harm.',
        open: 'Never any self-harm and never any thoughts of hurting a doctor. When I feel brushed off, I just cry in my car and book a different specialist.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents absence of past attempts, self-harm, or violent intent.',
    },
    {
      id: 'q27-safety-iatrogenic-risk',
      category: 'Safety & Risk',
      promptText:
        'Have you been taking extra pain pills, ordering unprescribed tests online, or planning to go to the ER again this week for another CT scan?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'I actually was thinking about going to a different ER Saturday to ask for another scan.',
        open: 'To be completely honest, I was planning to drive to the university hospital ER this Saturday to beg for a third CT—partly because I felt abandoned by my GI. If you and my PCP actually stay in my corner with a real plan, I can hold off on the ER.',
      },
      revealedClues: [
        {
          id: 'clue-er-scan-plan',
          label: 'Was planning weekend ER visit for repeat CT; willing to defer if anchored in coordinated care',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies imminent iatrogenic/radiation risk and healthcare overutilization, which can be prevented via scheduled PCP follow-up.',
    },
    {
      id: 'q27-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Who and what keeps you grounded when the worry spikes late at night?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'My husband and my two teenagers. They keep me going every day.',
        open: 'My husband Dan—he is patient even when I spiral—and my 14- and 16-year-old kids. I want to be present for their high school games, not glued to my phone reading oncology abstracts.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Highlights strong family protective factors and motivational anchors for CBT.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q27-fam-husband-response',
      category: 'Psychosocial & Family',
      promptText:
        'When you are spending hours checking symptoms or booking doctor number six, how does your husband react?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'He tries to reassure me, though lately he is getting worn out by it.',
        open: 'He used to drive me to every appointment and look at my labs with me, which made me feel better for an hour. Lately he gently says, "Sandra, six doctors said your scans are clean—please talk to someone about the anxiety." He is exhausted watching me suffer.',
      },
      revealedClues: [
        {
          id: 'clue-reassurance-cycle',
          label: 'Spouse provides short-lived reassurance; relationship strained by chronic doctor-shopping',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies interpersonal reassurance-seeking cycles that maintain somatic preoccupation.',
    },
    {
      id: 'q27-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your immediate family struggle with severe anxiety, depression, or chronic unexplained pain?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'My mom was always a big worrier about medical things too.',
        open: 'My mom had terrible health anxiety her whole life—she kept a blood pressure cuff next to her chair and went to urgent care constantly. Growing up, every little stomachache in our house felt like an emergency.',
      },
      revealedClues: [
        {
          id: 'clue-fam-modeling',
          label: 'Maternal modeling of severe health anxiety & frequent urgent care utilization',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Social learning and familial health-anxiety modeling are well-established risk factors for Somatic Symptom Disorder.',
    },
    {
      id: 'q27-fam-care-plan-buyin',
      category: 'Psychosocial & Family',
      promptText:
        'If we do NOT repeat another CT today, what would a helpful, respectful partnership between me, your primary doctor, and you look like over the next month?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q27-hpi-open', 'q27-hpi-prior-workup'],
        minRapport: 60,
        hint: 'Validate her pain and review her workup with high rapport (60+) before negotiating care.',
      },
      responses: {
        guarded:
          'I just do not want to be abandoned if the pain gets worse.',
        open: 'Honestly, knowing my PCP will see me on a set schedule every month without me having to beg—and having you help me turn down the volume on my panic and pain without telling me I am crazy—I would actually try that.',
      },
      revealedClues: [
        {
          id: 'clue-care-buyin',
          label: 'Agrees to scheduled PCP medical home + behavioral pain/anxiety care without repeat CT',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ssd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Relaxes shoulders and closes binder, visibly receptive to collaborative care plan.',
      rubricWeight: 'high',
      clinicalRationale:
        'Demonstrates shared decision-making—transitioning from endless diagnostic pursuit to scheduled supportive management.',
    },
    {
      id: 'q27-fam-leading-shortcut',
      category: 'Psychosocial & Family',
      promptText:
        'If I promise to order one more MRI right now just to prove you are fine, will you agree to start therapy after that?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded:
          'Okay, sure, if you order the MRI I will come back.',
        open: 'I mean, I would take an MRI, though honestly if it is normal I will probably still worry next week when my stomach burns again.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Bargaining with unnecessary diagnostic imaging reinforces the reassurance-seeking loop and undermines evidence-based SSD care.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Validating physical pain while breaking the repeat-scan reassurance loop',
    patientPushback:
      '"Every doctor waves my normal scans in my face and tries to ship me off to therapy. If you will not order one more abdominal PET scan or repeat CT to prove they did not miss cancer, why am I even here?"',
    options: [
      {
        id: 'close-c27-therapeutic',
        text: '"Sandra, your stomach pain is completely real, and I am not dismissing it. Repeating scans after clean tests brings radiation without lasting peace, so pairing regular scheduled medical checkups with targeted therapy and pain-calming medication helps your gut-brain system actually heal."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Nobody has ever actually said my pain is real before... I guess the last two CT scans only calmed me down for a day anyway. Having regular scheduled visits with my primary doctor alongside therapy feels fairer than being brushed off."',
        feedback:
          'Validates genuine physical pain (avoiding therapeutic rupture) while gently declining iatrogenic repeat imaging. Aligns with Somatic Symptom Disorder (F45.1) best practices: scheduled time-contingent PCP visits, CBT for health anxiety/checking, and visceral pain modulation (SNRI/SSRI).',
      },
      {
        id: 'close-c27-dismissive',
        text: '"Multiple normal endoscopies and contrast CTs have already ruled out cancer, so demanding more scans is simply health anxiety talking. Until you accept that this pain is stress-related rather than a missed tumor, another imaging study would be a waste."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          '"You sound just like every other doctor who does not listen—forget it, I will find someone at urgent care who takes my pain seriously!"',
        feedback:
          'Invalidating somatic pain as "just anxiety" causes immediate therapeutic rupture and fuels doctor-shopping in Somatic Symptom Disorder (F45.1).',
      },
      {
        id: 'close-c27-acquiescent',
        text: '"I hear how terrified you are of missing something serious like your uncle had. To give you peace of mind today, I can ask your doctor to order one repeat abdominal CT and PET scan before we start any therapy."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, thank you—maybe this scan will finally prove what is wrong." (Reinforces reassurance-seeking loop and exposes patient to unnecessary radiation.)',
        feedback:
          'Ordering duplicate CT/PET imaging after thorough negative GI workups is contraindicated in Somatic Symptom Disorder (F45.1); reassurance lasts only hours before catastrophic checking rebounds.',
      },
    ],
  },
};
