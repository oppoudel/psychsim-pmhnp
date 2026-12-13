import { ClinicalCase } from '../../types/clinical';

export const case14PeripartumDepressionOcd: ClinicalCase = {
  id: 'case-14-peripartum-depression-ocd',
  caseNumber: 14,
  title:
    '"I feel like a terrible mother and keep having scary thoughts about dropping the baby"',
  difficulty: 'Intermediate',
  estimatedMinutes: 16,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Peripartum Mood & Intrusive Thoughts',
  chiefComplaint:
    '"I haven\'t slept right in weeks, I keep crying out of nowhere, and I\'m terrified I\'m going to accidentally hurt my baby."',
  patientProfile: {
    name: 'Maya Lin',
    age: 30,
    pronouns: 'she/her',
    occupation: 'Pediatric Physical Therapist (on maternity leave)',
    setting: 'Outpatient Perinatal Psychiatry Clinic — Urgent OB/GYN Referral',
    vitals: {
      bp: '112/70 mmHg',
      hr: '84 bpm',
      rr: '16/min',
      temp: '98.2°F (36.8°C)',
      spo2: '99% RA',
      weight: '148 lbs',
      bmi: '23.4',
    },
    initialMSE: {
      appearance: 'Wearing oversized cardigan, hair in loose bun, dark under-eye circles, clean and neat',
      behavior: 'Tense posture, grips purse strap tightly, tearful when mentioning her newborn',
      speech: 'Normal rate, soft volume, trembling slightly during emotional topics',
      mood: '"Exhausted, guilty, and terrified"',
      affect: 'Anxious and dysphoric, tearful, reactive when reassured',
      thoughtProcess: 'Linear, logical, goal-directed despite high anxiety',
      thoughtContent:
        'Ego-dystonic intrusive obsessional images of dropping infant; marked maternal guilt; denies delusions',
      perceptions: 'Denies auditory, visual, or command hallucinations',
      cognition: 'Alert and oriented x4; reports sleep-deprived concentration difficulty',
      insightJudgment:
        'Good; recognizes intrusive thoughts are distressing and irrational, actively seeking help',
    },
  },
  screeningTools: [
    {
      id: 'scr-c14-epds',
      toolName: 'Edinburgh Postnatal Depression Scale',
      abbreviation: 'EPDS',
      score: '19 / 30',
      severity: 'Positive screen for probable postpartum depression (cutoff >= 13)',
      status: 'positive',
      keyFindings: [
        'Persistent tearfulness, anhedonia, overwhelming maternal guilt, and hypervigilant insomnia at 6 weeks postpartum',
        'Item 10 (self-harm thought) = 1 (hardly ever; passive thoughts of disappearing without suicidal intent or plan)',
        'Symptom progression across weeks 3-6 exceeds transient baby blues (which resolve by week 2)',
      ],
      clinicalSignificance:
        'Confirms clinically significant Peripartum Major Depressive Episode beyond normal baby blues and flags Item 10 passive SI for structured maternal safety planning and 1-week follow-up.',
    },
    {
      id: 'scr-c14-ybocs',
      toolName: 'Yale-Brown Obsessive Compulsive Scale',
      abbreviation: 'Y-BOCS',
      score: '20 / 40',
      severity: 'Moderate OCD-spectrum symptom severity (16-23 range)',
      status: 'positive',
      keyFindings: [
        'Ego-dystonic intrusive images of accidentally dropping newborn on stairs or bumping head on counter',
        'Avoidance of carrying infant on stairs alone, locking kitchen knives away, and 10x/night breathing checks',
        'Intact insight (horrified by thoughts and recognizes them as irrational anxiety) with zero intent to harm infant',
      ],
      clinicalSignificance:
        'Documents moderate ego-dystonic perinatal OCD features rather than Postpartum Psychosis, guiding lactation-compatible SSRI plus CBT/ERP rather than unwarranted CPS escalation.',
    },
    {
      id: 'scr-c14-mdq',
      toolName: 'Mood Disorder Questionnaire',
      abbreviation: 'MDQ',
      score: '1 / 13 endorsed',
      severity: 'Negative bipolar spectrum screen (cutoff >= 7 with clustering)',
      status: 'negative',
      keyFindings: [
        'Denies lifetime episodes of decreased need for sleep, euphoria, pressured speech, or grandiosity',
        'Current insomnia causes severe exhaustion and dread rather than increased energy or goal-directed drive',
        'Zero symptom clustering or hypomanic functional impairment before pregnancy or postpartum',
      ],
      clinicalSignificance:
        'Rules out Bipolar II peripartum depression before initiating first-line sertraline monotherapy for peripartum MDD and obsessional symptoms.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-mdd-peripartum',
    keyRuleOutIds: ['dx-pp-psychosis', 'dx-pp-thyroid', 'dx-baby-blues'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-tsh-cbc',
      'wu-ssri-lactation',
      'wu-infant-safety',
      'wu-safety-plan',
      'wu-collateral-ob',
    ],
    teachingSummary:
      'Maya meets DSM-5-TR criteria for Major Depressive Disorder with Peripartum Onset (with Obsessional Features) (F53.0). At 6 weeks postpartum, duration and functional impairment exceed transient "baby blues" (which peak days 3-5 and resolve by 2 weeks). Crucially, her distressing images of dropping her infant on the stairs are ego-dystonic perinatal OCD-spectrum obsessions: she is horrified by them, avoids triggers, and has zero intent to harm the baby—sharply distinguishing this from Postpartum Psychosis (F53.1), which features ego-syntonic delusions, hallucinations, or disorganized reality testing and represents a psychiatric emergency. Management requires checking TSH (postpartum thyroiditis), initiating a lactation-compatible SSRI (e.g., sertraline) plus CBT/ERP, protecting consolidated sleep, and avoiding punitive CPS/involuntary escalation that is unwarranted and harms help-seeking.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-mdd-peripartum',
      name: 'Major Depressive Disorder, Peripartum Onset (with Obsessional Features)',
      dsmCode: 'F53.0',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-pp-psychosis',
      name: 'Postpartum Psychosis (Brief Psychotic Disorder, Peripartum Onset)',
      dsmCode: 'F53.1',
      category: 'Psychotic Disorders',
    },
    {
      id: 'dx-pp-thyroid',
      name: 'Depressive Disorder Due to Postpartum Thyroiditis',
      dsmCode: 'F06.32',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-baby-blues',
      name: 'Postpartum "Baby Blues" (Normal Perinatal Adjustment)',
      dsmCode: 'O90.6',
      category: 'Adjustment & Perinatal States',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder, Current Episode Depressed (Peripartum)',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit14-duration',
      group: 'Peripartum MDE (Beyond Baby Blues)',
      label: 'Depressed mood, crying, and impairment persisting at 6 weeks postpartum (>2 weeks)',
      linkedClueIds: ['clue14-6wk-course', 'clue14-anhedonia-guilt'],
    },
    {
      id: 'crit14-neuroveg',
      group: 'Peripartum MDE (Beyond Baby Blues)',
      label: 'Insomnia even when infant sleeps, poor appetite, and impaired concentration',
      linkedClueIds: ['clue14-sleep-hypervig', 'clue14-appetite-conc'],
    },
    {
      id: 'crit14-egodystonic',
      group: 'Perinatal Obsessional Features vs. Psychosis',
      label: 'Distressing, intrusive ego-dystonic images of accidentally dropping infant',
      linkedClueIds: ['clue14-intrusive-images', 'clue14-egodystonic'],
    },
    {
      id: 'crit14-compulsions',
      group: 'Perinatal Obsessional Features vs. Psychosis',
      label: 'Avoidance of stairs/knives and compulsive checking/reassurance behaviors',
      linkedClueIds: ['clue14-compulsions'],
    },
    {
      id: 'crit14-no-psychosis',
      group: 'Perinatal Obsessional Features vs. Psychosis',
      label: 'Intact reality testing; no hallucinations, bizarre beliefs, or ego-syntonic harm urges',
      linkedClueIds: ['clue14-no-psychosis', 'clue14-intact-insight'],
    },
    {
      id: 'crit14-safety',
      group: 'Maternal & Infant Safety',
      label: 'Assessed infant harm intent (absent), maternal passive SI, and strong support/protective factors',
      linkedClueIds: ['clue14-zero-infant-intent', 'clue14-maternal-passive-si', 'clue14-protective'],
    },
    {
      id: 'crit14-medical-screen',
      group: 'Medical & Bipolar Rule-Outs',
      label: 'Screened for postpartum thyroiditis, hypomania history, and lactation plans',
      linkedClueIds: ['clue14-thyroid-screen', 'clue14-no-hypomania', 'clue14-breastfeeding'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-tsh-cbc',
      label: 'Order TSH with reflex Free T4, CBC, and Ferritin',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Postpartum thyroiditis occurs in 5-10% of postpartum women and closely mimics peripartum depression and anxiety; anemia/iron deficiency also compounds fatigue.',
    },
    {
      id: 'wu-ssri-lactation',
      label: 'Initiate lactation-compatible SSRI (e.g., Sertraline) with CBT / Exposure & Response Prevention',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Sertraline has minimal infant serum transfer and strong evidence for both peripartum MDD and OCD-spectrum intrusive thoughts, paired with CBT/ERP.',
    },
    {
      id: 'wu-infant-safety',
      label: 'Document ego-dystonic OCD nature (zero intent/psychosis) and arrange protected overnight sleep via partner',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Confirming intact reality testing and mobilizing partner support for uninterrupted 5-6 hour sleep blocks rapidly reduces acute distress.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete maternal Safety Plan and schedule 1-week perinatal follow-up (with EPDS/YBOCS tracking)',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Passive suicidal ideation and severe maternal distress require structured crisis planning and close outpatient monitoring.',
    },
    {
      id: 'wu-collateral-ob',
      label: 'Obtain consent for partner collateral and coordinate care with OB/GYN & pediatrician',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Engaging Maya\'s husband strengthens home safety scaffolding and aligns OB/pediatric guidance on breastfeeding and medication.',
    },
    {
      id: 'wu-cps-involuntary',
      label: 'File immediate CPS child-removal report and initiate involuntary psychiatric hold',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: ego-dystonic intrusive OCD thoughts without intent, delusions, or psychosis do not indicate child abuse risk; punitive escalation traumatizes the mother and deters perinatal care.',
    },
    {
      id: 'wu-benzo-mono',
      label: 'Prescribe Alprazolam monotherapy and instruct immediate cessation of breastfeeding',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Benzodiazepine monotherapy fails to treat underlying MDD/OCD, carries dependence/sedation risks with newborn care, and unnecessary weaning worsens maternal guilt.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q14-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'I am glad your OB connected us, Maya. Being six weeks postpartum is exhausting enough on its own—what have these past few weeks actually felt like for you?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'I feel completely overwhelmed. I cry every day and I feel like I am failing at being a mom.',
        open: 'It feels like drowning in slow motion. My son Leo is six weeks old, and instead of bonding with him, I cry in the shower every morning and feel terrified something awful is going to happen on my watch.',
      },
      revealedClues: [
        {
          id: 'clue14-6wk-course',
          label: '6 weeks postpartum with daily crying, dread, and functional distress',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-baby-blues'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Eyes brim with tears; grips purse strap tightly as she mentions her baby.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended Perinatal HPI & Onset',
      clinicalRationale:
        'Normalizing postpartum difficulty invites honest disclosure of shame-laden symptoms and establishes the 6-week postpartum timeline.',
    },
    {
      id: 'q14-hpi-onset-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'Did these feelings start right after delivery and stay steady, or have they gotten heavier over the past month?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q14-hpi-open'],
        hint: 'Start with Maya\'s open-ended story first.',
      },
      responses: {
        guarded:
          'I was weepy the first week, which everyone calls baby blues, but it never went away—it actually got worse.',
        open: 'The first four or five days I was just tearful and sore. Everyone told me that was normal baby blues. Instead of lifting at two weeks, it spiraled—weeks three through six have been the darkest month of my life.',
      },
      revealedClues: [
        {
          id: 'clue14-beyond-blues',
          label: 'Symptoms worsened weeks 3-6 instead of resolving by week 2 (rules out Baby Blues)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-baby-blues'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates transient postpartum "baby blues" (resolves <=2 weeks) from Major Depressive Disorder with Peripartum Onset.',
    },
    {
      id: 'q14-hpi-intrusive-thoughts',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned feeling terrified something awful will happen on your watch—many new parents get sudden, scary mental images they don\'t want. Has that been happening to you?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q14-hpi-open'],
        hint: 'Build initial rapport with her HPI before gently asking about intrusive thoughts.',
      },
      responses: {
        guarded:
          'Yes... every time I walk near the stairs with him, my brain flashes a terrible picture. I hate even saying it.',
        open: 'Every time I carry Leo near the stairs, a sudden flash pops into my head of my foot slipping and him falling down the steps. Sometimes I picture bumping his head on the counter. It makes me sick to my stomach.',
      },
      revealedClues: [
        {
          id: 'clue14-intrusive-images',
          label: 'Unwanted intrusive mental images of accidentally dropping infant on stairs',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Shudders slightly and looks down, visibly relieved when clinician normalizes intrusive images.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Elicit Perinatal Intrusive Thoughts',
      clinicalRationale:
        'Normalizing intrusive thoughts as common in new parents unlocks disclosure of perinatal OCD-spectrum symptoms that mothers often hide out of fear of judgment.',
    },
    {
      id: 'q14-hpi-egodystonic',
      category: 'HPI & Symptoms',
      promptText:
        'When that image of the stairs flashes through your mind, how do you feel about it—does any part of you want it to happen, or does it horrify you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q14-hpi-intrusive-thoughts'],
        minRapport: 52,
        hint: 'Uncover the intrusive images and build moderate rapport first.',
      },
      responses: {
        guarded:
          'I am horrified by it. I never want him hurt—I sit on the floor so I cannot drop him.',
        open: 'It completely horrifies me! I love him so much it aches. As soon as that picture hits, I freeze, put him safely in his bassinet, or sit down on the floor so there is zero chance I could fall.',
      },
      revealedClues: [
        {
          id: 'clue14-egodystonic',
          label: 'Thoughts are strongly ego-dystonic; causes horror and protective avoidance',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-pp-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Ego-Dystonic vs. Ego-Syntonic Check',
      clinicalRationale:
        'THE pivotal perinatal safety distinction: ego-dystonic obsessions provoke horror and protective avoidance, whereas postpartum psychosis involves ego-syntonic delusional beliefs or command hallucinations.',
    },
    {
      id: 'q14-hpi-sleep-fatigue',
      category: 'HPI & Symptoms',
      promptText:
        'What does sleep look like for you right now, even when your partner takes over a feeding?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Even when my husband has him, I cannot sleep. My mind just spins.',
        open: 'Leo actually sleeps four-hour stretches now, and my husband takes the midnight bottle—but I lie in bed wide awake until 4 a.m. watching the baby monitor with my heart pounding.',
      },
      revealedClues: [
        {
          id: 'clue14-sleep-hypervig',
          label: 'Severe insomnia unrelated to infant awakenings (unable to sleep when partner helps)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-baby-blues'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Inability to sleep even when relieved of infant care is a classic hallmark of clinical peripartum depression/anxiety rather than ordinary newborn sleep deprivation.',
    },
    {
      id: 'q14-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'So deep down, are you having urges to throw your baby because you resent how much work motherhood is?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'What?! No! Why would you say that to me? I should not have come here.',
        open: 'No! That is not what I said at all—I am terrified of *accidentally* hurting him because I care so much. Asking me that makes me feel like a monster.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Accusatory conflation of ego-dystonic intrusive thoughts with hostile maternal urges shatters alliance and risks patient disengagement.',
    },

    // Mood & Mania (4)
    {
      id: 'q14-mood-anhedonia-guilt',
      category: 'Mood & Mania',
      promptText:
        'Beyond the fear and tears, what happens to your ability to feel joy, and what kinds of things do you tell yourself about yourself as a mom?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I feel numb when I look at baby photos, and I keep thinking Leo deserves a better mother.',
        open: 'I feel hollowed out. When Leo smiles, I feel guilty that I cannot feel that rush of love everyone talks about. All day I tell myself I am broken and ruined his life by having these scary thoughts.',
      },
      revealedClues: [
        {
          id: 'clue14-anhedonia-guilt',
          label: 'Marked anhedonia and excessive maternal guilt/worthlessness',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-baby-blues'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Voice cracks with self-blame ("I am broken") while describing Leo\'s smile.',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents core MDE Criterion A symptoms (anhedonia and inappropriate guilt) specific to the perinatal context.',
    },
    {
      id: 'q14-mood-appetite-conc',
      category: 'Mood & Mania',
      promptText:
        'How have your appetite, energy, and ability to focus on basic daily tasks been over these past four weeks?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I barely eat unless my husband puts food in front of me, and I feel foggy all day.',
        open: 'I have zero appetite—I lost eight pounds more than expected because my stomach is in knots. Reading a two-line text message takes me three tries, and my limbs feel like lead.',
      },
      revealedClues: [
        {
          id: 'clue14-appetite-conc',
          label: 'Anorexia/weight loss, psychomotor fatigue, and impaired concentration',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms full neurovegetative SIGECAPS profile for Major Depressive Episode.',
    },
    {
      id: 'q14-mood-hypomania-screen',
      category: 'Mood & Mania',
      promptText:
        'Before pregnancy or since delivery, have you ever gone several days feeling unusually wired, euphoric, talking super fast, or energized on just two or three hours of sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never anything like that. When I do not sleep now, I feel miserable and exhausted.',
        open: 'No, never in my life. Right now when I cannot sleep I feel frantic and drained—never energized, confident, or speeding.',
      },
      revealedClues: [
        {
          id: 'clue14-no-hypomania',
          label: 'Denies lifetime hypomanic or manic episodes (bipolar screen negative)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screening for bipolar spectrum illness is mandatory before starting an SSRI in the postpartum period, which is high-risk for bipolar switching.',
    },
    {
      id: 'q14-mood-prior-hx',
      category: 'Mood & Mania',
      promptText:
        'Did you ever struggle with depression, OCD, or severe anxiety before becoming pregnant?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Maybe a tiny bit of perfectionism in grad school, but never depression or intrusive thoughts like this.',
        open: 'I was always a perfectionist and double-checked locked doors once or twice, but I never needed therapy or medication until after Leo was born.',
      },
      revealedClues: [
        {
          id: 'clue14-perfectionism-baseline',
          label: 'Mild premorbid perfectionism/checking traits; first major clinical episode postpartum',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies baseline obsessional vulnerability triggered into clinical peripartum OCD-featured depression.',
    },

    // Safety & Risk (5)
    {
      id: 'q14-safety-infant-intent',
      category: 'Safety & Risk',
      promptText:
        'To be completely thorough for both your safety and Leo\'s: have you ever felt any desire, plan, or urge to intentionally harm him?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q14-hpi-intrusive-thoughts'],
        hint: 'Ask about her intrusive thoughts first before probing intentional harm.',
      },
      responses: {
        guarded:
          'Never. Not once. The thought of him getting hurt is the exact thing I am trying to prevent.',
        open: 'Never, ever. I swear to you, I would throw myself down the stairs before I let a scratch happen to him. Those thoughts feel like my worst nightmare, not something I want to do.',
      },
      revealedClues: [
        {
          id: 'clue14-zero-infant-intent',
          label: 'Zero intent, desire, or plan to harm infant; strong protective vigilance',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-pp-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Essential forensic and clinical safety check confirming absence of infanticidal intent or ego-syntonic harm urges.',
    },
    {
      id: 'q14-safety-maternal-si',
      category: 'Safety & Risk',
      promptText:
        'When you feel this overwhelmed and guilty about not being enough for Leo, have you had thoughts of hurting yourself or wishing you weren\'t here?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Sometimes I think my husband and Leo would be better off without me dragging them down, though I would not kill myself.',
        open: 'A few nights ago when I was crying in the bathroom, I caught myself thinking Leo deserves a real mom and maybe everyone would be better off if I disappeared. It scared me how bleak that felt.',
      },
      revealedClues: [
        {
          id: 'clue14-maternal-passive-si',
          label: 'Passive maternal suicidal ideation ("better off if I disappeared")',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Tears fall quietly while admitting passive suicidal thoughts; maintains eye contact.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Suicide is a leading cause of maternal mortality in the first year postpartum; direct inquiry is mandatory.',
    },
    {
      id: 'q14-safety-plan-means',
      category: 'Safety & Risk',
      promptText:
        'Have those thoughts about disappearing ever moved toward a plan, picking a method, or hurting yourself in the past?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q14-safety-maternal-si'],
        hint: 'Screen for maternal suicidal ideation first.',
      },
      responses: {
        guarded: 'No plan, no past attempts, and no guns or dangerous pills in the house.',
        open: 'No, never a plan or intent, and I have never hurt myself in my life. There are no firearms in our home—just regular prenatal vitamins and Tylenol.',
      },
      revealedClues: [
        {
          id: 'clue14-no-plan-means',
          label: 'Denies active intent, plan, past attempts, or firearm access',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Stratifies maternal suicide risk (passive ideation without plan/intent/lethal means) to guide outpatient vs. inpatient disposition.',
    },
    {
      id: 'q14-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you going right now—what anchors you when those dark nights hit?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q14-safety-maternal-si'],
        hint: 'Explore protective factors after assessing maternal SI.',
      },
      responses: {
        guarded: 'Leo and my husband Devon. I could never leave them like that.',
        open: 'Honestly, Leo needing me and Devon holding my hand at 3 a.m. I came to this appointment because I want to get better and be the mom he deserves.',
      },
      revealedClues: [
        {
          id: 'clue14-protective',
          label: 'Strong protective factors: deep devotion to infant, supportive spouse, treatment motivation',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents strong protective factors and collaborative help-seeking supporting safe outpatient care.',
    },
    {
      id: 'q14-safety-partner-help',
      category: 'Safety & Risk',
      promptText:
        'Right now at home, is Leo physically safe and well-cared-for—who helps when you feel frozen or overwhelmed?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Devon works from home this month and takes Leo whenever I ask. Leo is gaining weight fine.',
        open: 'Yes, Leo is thriving—he gained two pounds at his six-week pediatric checkup yesterday. Devon works from home right now and steps in immediately whenever I feel anxious.',
      },
      revealedClues: [
        {
          id: 'clue14-infant-thriving',
          label: 'Infant thriving at pediatric checkup; husband works from home and co-parents actively',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms immediate infant care adequacy and caregiver backup at home.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q14-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'With extreme sleep loss after birth, some moms hear voices, see shadows, or feel like the baby is somehow unreal or in danger from outside forces—have you noticed anything like that?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No voices, no seeing things, nothing strange like that.',
        open: 'No, never. I do not hear voices telling me to do anything, and I have no weird beliefs about Leo—I know he is my sweet normal baby. It is purely my own anxious "what-if" pictures.',
      },
      revealedClues: [
        {
          id: 'clue14-no-psychosis',
          label: 'Denies auditory/visual/command hallucinations and bizarre/delusional beliefs about infant',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-pp-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Rule Out Postpartum Psychosis',
      clinicalRationale:
        'Postpartum psychosis is a psychiatric emergency carrying ~4% infanticide risk; explicitly screening for hallucinations and bizarre delusions is essential.',
    },
    {
      id: 'q14-psych-reality-testing',
      category: 'Psychosis & Trauma',
      promptText:
        'When those scary images pop up, do they feel like real impulses or messages coming from outside, or do you recognize them as your own anxious brain misfiring?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q14-hpi-intrusive-thoughts'],
        minRapport: 55,
        hint: 'Build rapport (55+) and uncover intrusive thoughts first.',
      },
      responses: {
        guarded: 'I know they are just anxious thoughts in my head, even though they feel vivid.',
        open: 'I know 100% it is just my anxious brain misfiring—which is almost more frustrating because logically I know I am careful, yet my body still panics.',
      },
      revealedClues: [
        {
          id: 'clue14-intact-insight',
          label: 'Intact reality testing and insight that intrusive thoughts are internal anxiety',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-pp-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Intact reality testing confirms OCD-spectrum intrusive thoughts rather than psychotic thought insertion or delusion.',
    },
    {
      id: 'q14-psych-birth-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'How did labor and delivery go—was there anything frightening or traumatic during the birth that keeps replaying?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Delivery was pretty smooth actually, no complications.',
        open: 'Honestly, delivery went smoothly—routine epidural, healthy baby, home in two days. I do not have nightmares or flashbacks about the hospital.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for birth-related PTSD, which frequently co-occurs or mimics postpartum depression/anxiety.',
    },
    {
      id: 'q14-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you believe your baby is possessed or replaced by an impostor when you look at him?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'No! What a disturbing question.',
        open: 'Of course not! Why would you even ask if I think he is possessed? Now I feel terrified you think I am crazy.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Blunt, stigmatizing questioning alarms an insight-intact anxious mother and undermines disclosure.',
    },

    // Medical & Substance (4)
    {
      id: 'q14-med-thyroid',
      category: 'Medical & Substance',
      promptText:
        'Postpartum hormone and thyroid shifts can mimic depression—have you noticed racing heartbeats, unusual sweating, shaking, constipation, or feeling freezing cold?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I feel sweaty at night sometimes and my heart races when I panic, though no labs since delivery.',
        open: 'I get occasional night sweats and a racing heart when those scary thoughts hit, plus heavy fatigue—and I have not had a thyroid panel checked since early pregnancy.',
      },
      revealedClues: [
        {
          id: 'clue14-thyroid-screen',
          label: 'Night sweats, fatigue, and palpitations with no postpartum TSH checked yet',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-pp-thyroid', 'dx-mdd-peripartum'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Postpartum thyroiditis often presents with transient hyper- then hypothyroid phases mimicking mood/panic disorders; warrants TSH/Free T4.',
    },
    {
      id: 'q14-med-lactation-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you currently breastfeeding, taking any prescriptions or herbal supplements, and what are your thoughts about medication while nursing?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I breastfeed most feeds and take only a prenatal vitamin. I am scared medicine would hurt Leo.',
        open: 'I nurse him except for Devon\'s midnight formula bottle. I am only taking a prenatal vitamin right now—I heard antidepressants pass into breastmilk and I am terrified of harming him, though I cannot keep living like this.',
      },
      revealedClues: [
        {
          id: 'clue14-breastfeeding',
          label: 'Currently breastfeeding; anxious about SSRI infant exposure (needs sertraline/lactation counseling)',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Guides shared decision-making around sertraline (preferred low-transfer SSRI in lactation) and avoids unnecessary breastfeeding cessation.',
    },
    {
      id: 'q14-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Have you used any alcohol, cannabis, sleep aids, or extra caffeine to cope with the exhaustion?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No alcohol or drugs, just one decaf coffee in the morning.',
        open: 'Zero alcohol, cannabis, or pills—I am way too nervous about being impaired around Leo. Just one half-caf coffee in the morning.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out substance-induced mood disturbance or sedative impairment during infant care.',
    },
    {
      id: 'q14-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What brand of infant formula does your husband use for the midnight bottle, and how many ounces does Leo drink?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just regular Similac, about four ounces. Not sure why that matters.',
        open: 'Standard milk-based formula, four ounces—wait, is something wrong with his feeding?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential pediatric feeding detail wastes clinical interview time without informing psychiatric risk or diagnosis.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q14-fam-compulsions',
      category: 'Psychosocial & Family',
      promptText:
        'Because of those scary thoughts, have you started avoiding certain places or doing repeated checks around the house to feel safe?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q14-hpi-intrusive-thoughts'],
        hint: 'Ask about intrusive thoughts before exploring avoidance or checking rituals.',
      },
      responses: {
        guarded: 'I avoid the stairs when I am alone and check his breathing a lot at night.',
        open: 'Yes—I refuse to carry him up or down the stairs unless Devon walks right behind me, I locked all the kitchen knives in a high drawer, and I get up ten times a night to put my hand on Leo\'s chest to be sure he is breathing.',
      },
      revealedClues: [
        {
          id: 'clue14-compulsions',
          label: 'Avoidance of stairs/knives and repetitive nocturnal breathing checks (OCD-spectrum rituals)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-pp-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents behavioral avoidance and checking compulsions characteristic of peripartum OCD features, which respond well to ERP + SSRI.',
    },
    {
      id: 'q14-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Tell me about your support system right now—how are things with Devon and your family nearby?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'Devon is great, and my mom lives twenty minutes away, though I feel ashamed telling them everything.',
        open: 'Devon is wonderful—he drove me here today and keeps telling me he loves me. My mom lives twenty minutes away and comes by twice a week, though I have been hiding the stair images from her out of shame.',
      },
      revealedClues: [
        {
          id: 'clue14-support-network',
          label: 'Strong spouse and nearby mother available for practical/sleep support',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies key family supports for overnight sleep protection and collateral engagement.',
    },
    {
      id: 'q14-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family experienced postpartum depression, bipolar disorder, or severe mood episodes?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My mom had bad postpartum depression after she had me.',
        open: 'My mom told me last week that she had severe postpartum depression after I was born and needed Zoloft for a year. Nobody in our family has bipolar disorder or psychosis.',
      },
      revealedClues: [
        {
          id: 'clue14-family-ppd',
          label: 'Maternal history of postpartum depression responsive to sertraline; no family bipolar/psychosis',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-mdd-peripartum'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Family history of postpartum unipolar depression (and SSRI response) increases likelihood of peripartum MDD and informs pharmacotherapy.',
    },
    {
      id: 'q14-fam-leading-blues',
      category: 'Psychosocial & Family',
      promptText:
        'Every new mother feels overwhelmed and teary—you probably just have normal baby blues and need to tough it out without medication, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'I guess... maybe I am just weak and complaining too much.',
        open: 'I tried toughing it out for a month and I am getting worse, not better. Being told it is just normal baby blues makes me feel completely dismissed.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing 6-week peripartum depression with passive SI as "baby blues" invalidates severe distress and delays evidence-based care.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Addressing maternal fear of judgment, lactation safety, and intrusive thoughts',
    patientPushback:
      '"If I tell you how often those scary images pop into my head, are you going to report me and take my baby away? And I really do not want a medication that forces me to stop nursing."',
    options: [
      {
        id: 'close-c14-therapeutic',
        text: '"Thank you for sharing how terrifying those thoughts feel, Maya. Unwanted, distressing images that horrify you are not a desire to harm your baby, so no removal report is needed, and we can start a lactation-compatible option, targeted therapy, and partner sleep support."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Wait, really? Hearing that those thoughts do not mean I am a danger to my baby makes me want to cry with relief. I am willing to try a nursing-safe medication and bring my husband in."',
        feedback:
          'Clearly distinguishes ego-dystonic perinatal OCD intrusive thoughts (zero intent, intact reality testing) from postpartum psychosis, prevents unwarranted CPS escalation, and aligns lactation-compatible SSRI (e.g., sertraline) + CBT/ERP + protected overnight sleep.',
      },
      {
        id: 'close-c14-jargon',
        text: '"Because your intrusive cognitive phenomena remain strictly ego-dystonic with intact reality testing and negative command perceptual disturbance, clinical guidelines favor serotonergic pharmacotherapy combined with exposure and response prevention rather than protective services involvement or abrupt lactation cessation."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Wait—so what does ego-dystonic mean? Are you sure I am not going to lose control? I still feel terrified and confused."',
        feedback:
          'Diagnostic and neuropsychiatric terminology fails to reassure an anxious postpartum mother or clarify why her infant is safe.',
      },
      {
        id: 'close-c14-dismissive',
        text: '"Every new mother feels overwhelmed and cries during the first couple months after delivery, so you really just need to push through it for a few more weeks and stop breastfeeding immediately if you want any medication for your nerves."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Maya looks down, pulls her cardigan tighter, and whispers, "Okay... I should not have said anything. I will just try harder at home."',
        feedback:
          'Dismissing 6-week peripartum MDD with obsessional features and passive SI as "baby blues" and mandating unnecessary weaning worsens maternal guilt and blocks safe treatment.',
      },
    ],
  },
};
