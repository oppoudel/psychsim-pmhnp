import { ClinicalCase } from '../../types/clinical';

export const case02Hyperthyroidism: ClinicalCase = {
  id: 'case-02-hyperthyroidism',
  caseNumber: 2,
  title: '"My heart races out of nowhere and I feel like I\'m losing control"',
  difficulty: 'Intermediate',
  estimatedMinutes: 16,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Medical Mimics & Endocrine-Induced Anxiety',
  chiefComplaint:
    '"My heart keeps pounding out of nowhere for the last three months. I\'m convinced I\'ve developed panic disorder and just need anxiety medication."',
  patientProfile: {
    name: 'Marcus Vance',
    age: 34,
    pronouns: 'he/him',
    occupation: 'Software Project Manager',
    setting: 'Outpatient Psychiatric Clinic — New Diagnostic Evaluation',
    vitals: {
      bp: '138/76 mmHg',
      hr: '106 bpm',
      rr: '18/min',
      temp: '99.1°F (37.3°C)',
      spo2: '99% RA',
      weight: '154 lbs (down 12 lbs over 3 months)',
      bmi: '21.5',
    },
    initialMSE: {
      appearance: 'Fitted polo shirt damp under arms, flushed neck, thin build',
      behavior: 'Fidgeting, tapping foot rapidly, visibly restless in chair',
      speech: 'Brisk rate, clear articulation, slightly tense tone',
      mood: '"Wired and terrified something is snapping"',
      affect: 'Anxious, tense, mildly irritable when discussing delays',
      thoughtProcess: 'Linear, goal-directed, slightly hurried',
      thoughtContent: 'Preoccupied with cardiac racing and fear of losing control; no delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; mild subjective distractibility',
      insightJudgment: 'Partial; attributes all somatic surges to psychological panic attacks',
    },
  },
  screeningTools: [
    {
      id: 'scr-c02-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '16 / 21',
      severity: 'Severe anxiety (cutoff >= 15)',
      status: 'positive',
      keyFindings: [
        'Scores 3 (nearly every day) on feeling nervous/on edge, trouble relaxing, and marked restlessness',
        'Reports daily irritability ("snapping at team") and sleep disruption over 3 months',
        'Premorbid worry baseline was absent until spring, pointing to secondary somatic arousal',
      ],
      clinicalSignificance:
        'Captures severe autonomic restlessness and hyperarousal but is nonspecific, requiring medical rule-out before diagnosing primary Generalized Anxiety Disorder.',
    },
    {
      id: 'scr-c02-pdss',
      toolName: 'Panic Disorder Severity Scale',
      abbreviation: 'PDSS',
      score: '12 / 28',
      severity: 'Moderate panic symptom overlap (cutoff >= 8)',
      status: 'elevated',
      keyFindings: [
        'Endorses recurrent heart-pounding surges and fear of losing control during exertion or stress',
        'Somatic jitteriness and tachycardia persist continuously at rest rather than returning to baseline',
        'No agoraphobic avoidance: continues commuting, dining out, and attempting gym workouts',
      ],
      clinicalSignificance:
        'Demonstrates moderate panic-like physical distress from adrenergic surges while highlighting continuous resting symptoms and lack of agoraphobia atypical for primary Panic Disorder.',
    },
    {
      id: 'scr-c02-waynes',
      toolName: "Wayne's Hyperthyroidism Clinical Index",
      abbreviation: "Wayne's Index",
      score: '26 (scale -25 to +45)',
      severity: 'Positive for clinical hyperthyroidism (toxic cutoff > 19)',
      status: 'positive',
      keyFindings: [
        'Resting sinus tachycardia (HR 106 bpm, +3) and visible fine bilateral hand tremor on extension (+1)',
        'Unintentional 12-lb weight loss over 3 months (+3) despite markedly increased appetite (+3)',
        'Marked heat intolerance (+5), profuse diaphoresis (+3), exertional dyspnea, and frequent loose stools',
      ],
      clinicalSignificance:
        'Exceeds the toxic thyrotoxicosis threshold (>19), strongly prioritizing Anxiety Disorder Due to Hyperthyroidism over Panic Disorder and prompting urgent TSH/Free T4 and ECG.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-anxiety-hyperthyroid',
    keyRuleOutIds: ['dx-panic', 'dx-gad', 'dx-stimulant-anxiety'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-tsh-ft4',
      'wu-ecg-cmp',
      'wu-uds',
      'wu-defer-ssri',
      'wu-pcp-endo-coord',
    ],
    teachingSummary:
      'Marcus meets DSM-5-TR criteria for Anxiety Disorder Due to Another Medical Condition (Hyperthyroidism) (F06.4). Although he reports three months of palpitations, restlessness, irritability, and insomnia and believes he has panic attacks, key physiological red flags point to thyrotoxicosis: resting sinus tachycardia (106 bpm), unintentional 12-lb weight loss despite a ravenous appetite, heat intolerance with diaphoresis, fine bilateral hand tremor, and a family history of Graves disease. Ordering TSH with reflex Free T4 and an ECG before initiating SSRIs or benzodiazepines prevents misdiagnosis and potentially dangerous adrenergic exacerbation.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-anxiety-hyperthyroid',
      name: 'Anxiety Disorder Due to Another Medical Condition (Hyperthyroidism)',
      dsmCode: 'F06.4',
      category: 'Medical Mimics',
    },
    {
      id: 'dx-panic',
      name: 'Panic Disorder',
      dsmCode: 'F41.0',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-stimulant-anxiety',
      name: 'Substance/Medication-Induced Anxiety Disorder (Stimulant/Caffeine)',
      dsmCode: 'F15.980',
      category: 'Substance-Induced Disorders',
    },
    {
      id: 'dx-bipolar2',
      name: 'Bipolar II Disorder, Hypomanic Episode',
      dsmCode: 'F31.81',
      category: 'Bipolar and Related Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-anx-symp',
      group: 'Presenting Anxiety & Hyperarousal',
      label: '3-month history of palpitations, restlessness, irritability, and insomnia',
      linkedClueIds: ['clue-hpi-3mo', 'clue-sleep-wired'],
    },
    {
      id: 'crit-thyroid-wt',
      group: 'Thyrotoxicosis Red Flags',
      label: 'Unintentional 12-lb weight loss despite markedly increased appetite',
      linkedClueIds: ['clue-wt-loss-appetite'],
    },
    {
      id: 'crit-thyroid-heat',
      group: 'Thyrotoxicosis Red Flags',
      label: 'Heat intolerance, profuse sweating, and frequent loose stools',
      linkedClueIds: ['clue-heat-diaphoresis'],
    },
    {
      id: 'crit-thyroid-tremor',
      group: 'Thyrotoxicosis Red Flags',
      label: 'Resting tachycardia (106 bpm) and visible fine bilateral hand tremor',
      linkedClueIds: ['clue-fine-tremor'],
    },
    {
      id: 'crit-ruleout-panic',
      group: 'Differential Rule-Outs',
      label: 'Symptoms persist continuously without discrete situational avoidance or primary cognitive panic',
      linkedClueIds: ['clue-continuous-physical'],
    },
    {
      id: 'crit-ruleout-stim',
      group: 'Differential Rule-Outs',
      label: 'Rules out stimulants, decongestants, and high-dose caffeine as primary driver',
      linkedClueIds: ['clue-no-stimulants'],
    },
    {
      id: 'crit-family-graves',
      group: 'Medical & Family Context',
      label: 'Family history positive for maternal thyroid disease (Graves disease)',
      linkedClueIds: ['clue-family-thyroid'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Risk',
      label: 'Assessed suicidal ideation, intent, and protective factors (low acute risk)',
      linkedClueIds: ['clue-no-si'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-tsh-ft4',
      label: 'Order STAT TSH with reflex Free T4, Free T3, and Thyroid-Stimulating Immunoglobulin (TSI)',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Essential diagnostic step to confirm overt hyperthyroidism (suppressed TSH, elevated Free T4/T3) and evaluate for Graves disease.',
    },
    {
      id: 'wu-ecg-cmp',
      label: 'Obtain 12-lead ECG, CBC, and Comprehensive Metabolic Panel (CMP)',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Evaluates resting tachycardia (106 bpm) for arrhythmia/atrial fibrillation risk and checks baseline electrolytes and hepatic function.',
    },
    {
      id: 'wu-uds',
      label: 'Order Urine Drug Screen (UDS) to verify absence of occult stimulants',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Objectively excludes amphetamines or cocaine alongside clinical substance history.',
    },
    {
      id: 'wu-defer-ssri',
      label: 'Hold initiating SSRI/SNRI or chronic benzodiazepine monotherapy pending endocrine workup',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Treating thyroid-driven hyperarousal solely with psychiatric meds misses the reversible medical etiology and SNRIs can worsen tachycardia.',
    },
    {
      id: 'wu-pcp-endo-coord',
      label: 'Coordinate urgent medical/endocrinology evaluation (and consider beta-blocker bridge with PCP)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Definitive thyroid management (antithyroid meds/endocrinology) plus symptomatic adrenergic control resolves the secondary anxiety.',
    },
    {
      id: 'wu-start-venlafaxine',
      label: 'Diagnose Panic Disorder and start Venlafaxine XR (Effexor) 75 mg daily today',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: premature psychiatric diagnosis without medical rule-out; noradrenergic activation from venlafaxine can exacerbate tachycardia and tremor.',
    },
    {
      id: 'wu-alprazolam-only',
      label: 'Prescribe Alprazolam 1 mg TID PRN for panic attacks and discharge to routine 3-month follow-up',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: masks thyrotoxicosis symptoms with a high-dependence benzodiazepine while leaving hyperthyroidism and cardiac strain untreated.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Welcome in, Marcus. Tell me in your own words what these past three months have felt like for you.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Honestly, I feel like my body is revving at 5,000 RPMs. My heart pounds out of nowhere and I cannot turn my brain off.',
        open: 'It started about three months ago out of nowhere. My heart starts hammering in my chest while I am just sitting at my laptop, I snap at my team over tiny bugs, and I barely sleep. I read online and it sounds like panic attacks, so I just want something to calm my nervous system down.',
      },
      revealedClues: [
        {
          id: 'clue-hpi-3mo',
          label: '3-month onset of unprovoked palpitations, irritability, and autonomic hyperarousal',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid', 'dx-panic', 'dx-gad'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Taps foot rapidly while describing his heart hammering at his desk.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended Symptom Timeline',
      clinicalRationale:
        'Establishes the 3-month subacute onset and lets the patient voice his attribution (panic attacks) without prematurely agreeing.',
    },
    {
      id: 'q-hpi-episode-pattern',
      category: 'HPI & Symptoms',
      promptText:
        'When you feel that heart-racing surge, does it peak and fade in ten minutes, or does your body feel revved up even between those moments?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Ask about his overall symptom story first.',
      },
      responses: {
        guarded:
          'It spikes hard sometimes, especially climbing stairs, though I honestly feel jittery most of the day.',
        open: 'That is what confuses me—sometimes it surges and scares me, like I am losing control, but even when I am calm and watching TV, my pulse feels fast and my hands feel shaky. It never really shuts off.',
      },
      revealedClues: [
        {
          id: 'clue-continuous-physical',
          label: 'Persistent baseline tachycardia/jitters even at rest (atypical for isolated panic)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid', 'dx-gad'],
          rulesOutDiagnoses: ['dx-panic'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Panic disorder features discrete surges returning to baseline; continuous resting somatic hyperarousal suggests endocrine or systemic etiology.',
    },
    {
      id: 'q-hpi-worry-domains',
      category: 'HPI & Symptoms',
      promptText:
        'Before three months ago, were you someone who worried about work, finances, or family all the time, or is this feeling brand new?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'No, I used to be pretty laid-back. Most of my worry now is about why my heart is doing this.',
        open: 'I was actually the calmest person in my office until spring. Now I worry because my chest feels weird and I get irritable so fast, not because I am obsessing over rent or bills.',
      },
      revealedClues: [
        {
          id: 'clue-no-baseline-gad',
          label: 'No premorbid chronic worry; anxiety secondary to physical surges',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'GAD requires >=6 months of pervasive worry across multiple domains; acute adult-onset somatic anxiety points toward a medical trigger.',
    },
    {
      id: 'q-hpi-sleep',
      category: 'HPI & Symptoms',
      promptText:
        'What does your sleep look like lately—are you lying awake with racing thoughts, or waking up hot and restless?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I wake up a lot at night, sweating through my T-shirt, and feel exhausted the next day.',
        open: 'I fall asleep okay because I am tired, but around 2 a.m. I wake up with my sheets damp, kicking off the blankets, and my heart thumping. By morning I feel drained, not refreshed.',
      },
      revealedClues: [
        {
          id: 'clue-sleep-wired',
          label: 'Middle insomnia with nocturnal diaphoresis and daytime exhaustion',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Nocturnal sweating and fatigue distinguish hyperthyroid sleep disruption from decreased need for sleep in hypomania.',
    },
    {
      id: 'q-hpi-avoidance',
      category: 'HPI & Symptoms',
      promptText:
        'Have these episodes caused you to avoid driving, crowded stores, or leaving your house out of fear of having another attack?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, I still go to the office and the gym, I just get winded faster at the gym.',
        open: 'Not really—I still commute, go out to dinner, and hit the gym, though lately I have to stop mid-workout because my heart rate shoots up way too fast and my legs feel weak.',
      },
      revealedClues: [
        {
          id: 'clue-no-agoraphobia',
          label: 'No agoraphobic avoidance; exercise intolerance & proximal muscle weakness',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: ['dx-panic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses agoraphobia while uncovering exertional tachycardia and thyrotoxic proximal muscle fatigue.',
    },
    {
      id: 'q-hpi-leading-panic',
      category: 'HPI & Symptoms',
      promptText:
        'Since you already read up on panic disorder and have a stressful tech job, you probably just want a fast-acting panic pill to take the edge off, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'I mean, I thought so, though it feels weird that you haven\'t checked anything physical yet.',
        open: 'I want relief, yes, but brushing off a heart rate over 100 as just tech stress feels like we might be missing something real.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Prematurely validating the patient\'s self-diagnosis of panic disorder risks anchoring bias and missing hyperthyroidism.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-irritable-vs-depressed',
      category: 'Mood & Mania',
      promptText:
        'You mentioned snapping at coworkers—aside from feeling keyed up, have you felt deeply sad, hopeless, or lost interest in things you enjoy?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Not really sad, just frustrated and short-fused because my body won\'t settle down.',
        open: 'I do not feel depressed at all—I still want to see friends, code, and play guitar, though my hands shake too much on the frets lately. It is more like constant physical tension and impatience.',
      },
      revealedClues: [
        {
          id: 'clue-no-mde',
          label: 'Intact hedonic capacity; irritability secondary to physical hyperarousal',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates irritable hyperarousal from primary Major Depressive Disorder.',
    },
    {
      id: 'q-mood-hypomania-screen',
      category: 'Mood & Mania',
      promptText:
        'During these three months, have you felt euphoric, grandiose, or gone days on two or three hours of sleep feeling unstoppable?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, not unstoppable—I feel exhausted, not superhuman.',
        open: 'Definitely not. When I wake up at 2 a.m., I am miserable and tired, not energized. I have not been spending wildly or taking reckless risks—I just feel physically jittery.',
      },
      revealedClues: [
        {
          id: 'clue-no-hypomania',
          label: 'Denies euphoria, grandiosity, or decreased need for sleep',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: ['dx-bipolar2'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Excludes bipolar hypomania, which can overlap with irritability, restlessness, and insomnia.',
    },
    {
      id: 'q-mood-concentration',
      category: 'Mood & Mania',
      promptText:
        'How is your focus at work compared to four months ago?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Pretty scattered lately because I feel so restless.',
        open: 'I have trouble sitting through long sprint reviews—my mind feels scattered because I am constantly aware of my heartbeat.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Contextualizes distractibility as acute somatic hypervigilance rather than chronic attentional deficit.',
    },
    {
      id: 'q-mood-leading-bipolar',
      category: 'Mood & Mania',
      promptText:
        'Being irritable, restless, and sleeping poorly sounds a lot like you might be in a manic phase—do you feel invincible right now?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'Manic? No, I feel scared and tired, not invincible.',
        open: 'Not even close to invincible. Honestly, that makes me feel like you are not really hearing what my body is doing.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Using diagnostic jargon ("manic phase") confrontationally undermines alliance when the patient is describing somatic distress.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Even when anxiety is driven by physical stress, it can wear anyone down—have you had any thoughts of hurting yourself or wishing you weren\'t here?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      responses: {
        guarded: 'No, nothing like that. I am scared something is wrong with my heart, not wanting to die.',
        open: 'No, never. Honestly, the whole reason I am freaked out is because I feel like my heart might give out—I want to live and get back to feeling healthy.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Explicitly denies suicidal ideation, self-harm, or death wishes',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Direct Suicide Risk Assessment',
      clinicalRationale:
        'Mandatory safety evaluation in every psychiatric intake regardless of presenting anxiety complaint.',
    },
    {
      id: 'q-safety-means-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever had any past self-harm or suicide attempts, and are there any firearms or unsafe items in your home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for current suicidal ideation first.',
      },
      responses: {
        guarded: 'No past attempts and no firearms at home.',
        open: 'Never any past attempts or self-harm. No guns in my apartment—just normal kitchen stuff and allergy pills.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents absence of historical risk factors and lethal means access.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded and motivated to get through this right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'My girlfriend and my career—I just want to figure this out.',
        open: 'My girlfriend Maya and I are planning to move in together next month, and I really enjoy my work when I feel well. I have plenty to look forward to.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: supportive partner, future housing plans, career engagement',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Establishes protective factors and future orientation confirming Low acute safety risk.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'You mentioned snapping at coworkers—have you ever had urges to physically hurt anyone or lose control violently?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never. I just raise my voice in Slack calls and apologize later.',
        open: 'No, never physical at all. I just get impatient on calls and feel terrible about it afterward.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for violence risk given chief complaint of irritability and "losing control."',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-perceptions',
      category: 'Psychosis & Trauma',
      promptText:
        'When your heart races and you feel overwhelmed, have you ever heard voices, seen things others don\'t, or felt like anyone is watching or targeting you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, nothing like that at all.',
        open: 'No hallucinations or paranoia—just my own racing awareness of my heartbeat and sweating.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms intact reality testing and excludes psychotic spectrum symptoms.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Did anything frightening, traumatic, or life-threatening happen in the months before this started?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'No major trauma. Everything was pretty normal before spring.',
        open: 'No car crashes, assaults, or traumatic events—no nightmares or flashbacks either. My body just started acting up out of the blue.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for PTSD/acute stress triggers that can cause autonomic hyperarousal.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you sure nobody at your tech company is slipping something into your coffee or spying on you?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'Uh, no. Why would you even ask me that?',
        open: 'Definitely not. Asking me if I think I am being poisoned feels pretty insulting when I came here for racing heartbeats.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Unprompted accusatory phrasing damages rapport without clinical justification.',
    },

    // Medical & Substance (6) — Core Diagnostic Clues
    {
      id: 'q-med-weight-appetite',
      category: 'Medical & Substance',
      promptText:
        'I noticed on your intake vitals that your weight is down 12 pounds over the past three months—has your appetite dropped, or are you trying to lose weight?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore his initial story before digging into vital-sign discrepancies.',
      },
      responses: {
        guarded:
          'I actually eat more than usual, weirdly enough. I thought the weight dropped just from stress.',
        open: 'That is the strangest part—I am starving all the time. I have been eating extra lunches and late-night takeout, not dieting at all, and I still lost twelve pounds since May.',
      },
      revealedClues: [
        {
          id: 'clue-wt-loss-appetite',
          label: 'Unintentional 12-lb weight loss in 3 months despite hyperphagia (increased appetite)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: ['dx-panic', 'dx-gad'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Pauses, looking genuinely puzzled as he connects his appetite to the weight loss.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Weight Loss Despite Increased Appetite',
      clinicalRationale:
        'Classic hypermetabolic hallmark of thyrotoxicosis: paradoxical weight loss with increased caloric intake.',
    },
    {
      id: 'q-med-heat-gi',
      category: 'Medical & Substance',
      promptText:
        'Have you noticed changes in how you tolerate warm rooms, sweating, your skin, or your bowel habits over these three months?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 50,
        hint: 'Build mild rapport (50+) and gather the HPI first.',
      },
      responses: {
        guarded:
          'I get really hot easily lately and sweat through shirts even in air conditioning.',
        open: 'Yes! I keep our apartment thermostat at 65 degrees and my girlfriend is freezing while I am sweating through my shirts. Also, I am going to the bathroom three or four times a day with loose stools.',
      },
      revealedClues: [
        {
          id: 'clue-heat-diaphoresis',
          label: 'Heat intolerance, profuse diaphoresis, and increased bowel frequency',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: ['dx-panic', 'dx-gad'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Heat Intolerance & GI Hypermotility',
      clinicalRationale:
        'Heat intolerance, diaphoresis, and hyperdefecation are classic systemic signs of excess thyroid hormone.',
    },
    {
      id: 'q-med-tremor-eyes',
      category: 'Medical & Substance',
      promptText:
        'You mentioned your hands shaking on guitar frets—if you hold your arms straight out right now, do your hands tremor, or have you noticed neck fullness or eye irritation?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-med-weight-appetite'],
        minRapport: 54,
        hint: 'Uncover metabolic clues and maintain rapport (54+) before focused physical symptom review.',
      },
      responses: {
        guarded:
          'Yeah, my fingers shake when I hold a coffee cup. My eyes feel a bit dry and gritty too.',
        open: 'Look—my fingertips have this constant fine buzz when I hold my hands out, and for the past few weeks my eyes feel dry and gritty like contacts are stuck in them. I had not thought to connect any of that to panic.',
      },
      revealedClues: [
        {
          id: 'clue-fine-tremor',
          label: 'Fine bilateral hand tremor and dry/gritty eyes (Graves ophthalmopathy screen)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: ['dx-panic', 'dx-gad'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Holds hands out; fine symmetrical distal tremor is clearly visible on extension.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Fine Hand Tremor & Thyroid Signs',
      clinicalRationale:
        'Objective fine resting/postural tremor plus ocular symptoms and resting HR 106 bpm clinch clinical suspicion for Graves hyperthyroidism.',
    },
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Let\'s check everything going into your body—caffeine, pre-workout powders, Adderall, decongestants, nicotine, or alcohol?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I actually cut out coffee two months ago because it made my heart pound worse. No stimulants or drugs.',
        open: 'I quit coffee and pre-workout completely two months ago thinking caffeine was causing this, and I still race at 106! No Adderall, no cocaine, no Sudafed, no nicotine, and maybe one beer on Fridays.',
      },
      revealedClues: [
        {
          id: 'clue-no-stimulants',
          label: 'Stopped all caffeine 2 months ago; denies stimulants, OTC decongestants, or alcohol misuse',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: ['dx-stimulant-anxiety'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out Substance/Medication-Induced Anxiety Disorder—tachycardia persisted months after stopping caffeine.',
    },
    {
      id: 'q-med-meds-labs',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily prescriptions, weight-loss supplements, or biotin, and when did you last see a primary care doctor for bloodwork?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No prescriptions or supplements. I have not had bloodwork in four years.',
        open: 'No prescriptions, no fat burners, no thyroid pills, and no biotin. Honestly, I moved cities three years ago and never set up a primary care doctor here, so I haven\'t had labs in four years.',
      },
      revealedClues: [
        {
          id: 'clue-no-recent-labs',
          label: 'No recent labs in 4 years; no exogenous thyroid hormone or biotin interference',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms lack of recent TSH screening and checks for biotin/exogenous levothyroxine interference before ordering labs.',
    },
    {
      id: 'q-med-diet-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Do you usually eat breakfast before 8 a.m. or prefer intermittent fasting?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'I eat whenever I wake up. Not sure why that matters.',
        open: 'I eat breakfast early because I am starving—honestly I just want to know why my heart is racing.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield meal timing question wastes session time compared to targeted endocrine screening.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-thyroid-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your biological family have anxiety, heart rhythm problems, or thyroid conditions?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 52,
        hint: 'Ask after establishing rapport (52+) and initial HPI.',
      },
      responses: {
        guarded:
          'My mom takes a thyroid pill, I think—she had an overactive thyroid in her thirties.',
        open: 'Wait—actually my mom was diagnosed with Graves disease when she was 32, right around my age! She had to get radiation treatment for it. I totally forgot about that until you asked.',
      },
      revealedClues: [
        {
          id: 'clue-family-thyroid',
          label: 'Mother diagnosed with Graves disease (hyperthyroidism) at age 32',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Eyes widen as he recalls his mother\'s Graves disease diagnosis at age 32.',
      rubricWeight: 'critical',
      clinicalRationale:
        'Strong genetic predisposition for autoimmune hyperthyroidism (Graves disease) in a first-degree relative.',
    },
    {
      id: 'q-fam-stressors',
      category: 'Psychosocial & Family',
      promptText:
        'Outside of how your body feels, has anything big changed at work, financially, or in your relationships over the past six months?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'Work has normal deadlines, nothing crazy. Things with my girlfriend are actually great.',
        open: 'Honestly, life was going really well until this hit—I got promoted last winter, my relationship with Maya is solid, and there was no breakup or layoff.',
      },
      revealedClues: [
        {
          id: 'clue-no-trigger',
          label: 'No major psychosocial stressor preceding symptom onset',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Absence of clear psychosocial precipitants further supports an organic medical cause.',
    },
    {
      id: 'q-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'How is Maya reacting to all this—do you have someone who can help you get lab work done this week?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'She is worried about me and told me to get checked out.',
        open: 'Maya has been amazing—she noticed how skinny I got and offered to drive me to a lab or urgent care whenever I get orders.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms reliable social support for urgent medical follow-up and lab completion.',
    },
    {
      id: 'q-fam-collab-plan',
      category: 'Psychosocial & Family',
      promptText:
        'Because resting heart rate over 100, weight loss, and tremor can come from a thyroid condition mimicking panic, how would you feel about getting urgent thyroid labs and an ECG before we jump to psychiatric meds?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q-med-weight-appetite'],
        minRapport: 58,
        hint: 'Uncover the metabolic weight-loss clue and build trusting rapport (58+) before collaborative medical framing.',
      },
      responses: {
        guarded: 'That actually makes a lot of sense. I\'d rather fix the root cause than mask it.',
        open: 'Thank you for actually looking at the whole picture instead of just handing me a pill. Knowing my mom had Graves disease, getting a TSH test and ECG first is a huge relief.',
      },
      revealedClues: [
        {
          id: 'clue-buys-in-labs',
          label: 'Patient agrees to urgent TSH/ECG workup prior to psychiatric pharmacotherapy',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-anxiety-hyperthyroid'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Shared decision-making ensures adherence to urgent medical rule-out and prevents premature SSRI/benzodiazepine expectations.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Collaborative medical rule-out before psychiatric medication',
    patientPushback:
      '"Hold on, I waited three weeks for this visit because my heart keeps pounding at work. Why are you asking me to get blood draws and a heart tracing instead of just prescribing something for panic today?"',
    options: [
      {
        id: 'close-c02-therapeutic',
        text: '"I hear how scary these sudden heart-pounding episodes feel at work. With your resting pulse over one hundred, twelve-pound weight loss, hand tremor, and your mother\'s history, checking thyroid labs and an ECG first ensures we treat the true cause safely."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Thank you for actually looking at my weight loss and pulse instead of brushing it off. Knowing my mom went through something similar makes getting those tests right away feel like a huge relief."',
        feedback:
          'Validates his distress while linking objective red flags (resting tachycardia, weight loss, tremor, maternal Graves history) to urgent TSH/Free T4 and ECG prior to pharmacotherapy.',
      },
      {
        id: 'close-c02-dismissive',
        text: '"I cannot responsibly hand out psychiatric prescriptions just because you decided this is panic, so you need to get the blood work and heart tracing done at urgent care before I will consider any anxiety medication."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Marcus tenses up and leans back: "Forget it—I thought you were supposed to help with anxiety, not lecture me about urgent care."',
        feedback:
          'Dismissive tone fractures rapport and misses the opportunity to educate the patient on why endocrine rule-out protects his cardiac safety.',
      },
      {
        id: 'close-c02-acquiescent',
        text: '"I understand waiting three weeks was frustrating, so we can start a daily anxiety medication plus a quick calming pill today to get you through work while you schedule those lab tests whenever you find time."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Alright, thank you—having something to calm my heart down at work sounds way easier." (Leaves an underlying medical cause of resting tachycardia and weight loss unaddressed.)',
        feedback:
          'Starting SNRIs or benzodiazepines before ruling out Hyperthyroidism masks thyrotoxicosis and risks worsening tachycardia or atrial fibrillation.',
      },
    ],
  },
};
