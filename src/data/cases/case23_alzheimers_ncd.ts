import { ClinicalCase } from '../../types/clinical';

export const case23AlzheimersNcd: ClinicalCase = {
  id: 'case-23-alzheimers-ncd',
  caseNumber: 23,
  title: '"My dad keeps forgetting conversations and accusing my mom of stealing his wallet"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Geriatric Psychiatry & Neurocognitive Disorders',
  chiefComplaint:
    '"My daughter dragged me in here saying I\'m losing my memory, which is nonsense—though my wife did hide my wallet again this morning."',
  patientProfile: {
    name: 'Arthur Lindqvist (with daughter Claire)',
    age: 74,
    pronouns: 'he/him',
    occupation: 'Retired Certified Public Accountant (CPA)',
    setting: 'Outpatient Geriatric Memory & Psychiatry Clinic — Accompanied Visit',
    vitals: {
      bp: '130/78 mmHg',
      hr: '72 bpm',
      rr: '15/min',
      temp: '98.2°F (36.8°C)',
      spo2: '98% RA',
      weight: '168 lbs',
      bmi: '24.6',
    },
    initialMSE: {
      appearance: 'Crisp button-down shirt and blazer (slightly mismatched buttons), neatly combed silver hair',
      behavior: 'Polite, socially gracious ("hostess/executive" facade), occasionally looks to daughter for dates',
      speech: 'Fluent, normal rate and volume; occasional word-finding pauses ("that thing in the kitchen")',
      mood: '"Fine, just annoyed by everyone fussing"',
      affect: 'Euthymic to mildly defensive when memory errors are highlighted, warm toward daughter',
      thoughtProcess: 'Linear on long-term memories; mildly tangential with subtle confabulation around misplaced items',
      thoughtContent: 'Suspicious belief that wife hides his wallet/keys; denies bizarre delusions or SI',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and attentive; oriented to person/place, misses day/date; effortful on recall',
      insightJudgment: 'Poor regarding cognitive deficits (anosognosia); fair social judgment',
    },
  },
  screeningTools: [
    {
      id: 'scr-c23-moca',
      toolName: 'Montreal Cognitive Assessment',
      abbreviation: 'MoCA',
      score: '17 / 30',
      severity: 'Moderate cognitive impairment (normal cutoff >= 26)',
      status: 'positive',
      keyFindings: [
        'Delayed Recall = 0/5 (effortful near-miss guessing) alongside impaired Visuospatial/Executive clock and trail-making tasks',
        'Intact Digit Span and backward attention (spells WORLD backward accurately), plus preserved remote autobiographical memory',
        'Disoriented to exact date/day while remaining alert and oriented to person and clinic',
      ],
      clinicalSignificance:
        'Demonstrates a classic amnestic-executive deficit profile with preserved basic attention, strongly supporting Alzheimer\'s Major Neurocognitive Disorder over delirium or pseudodementia.',
    },
    {
      id: 'scr-c23-gds15',
      toolName: 'Geriatric Depression Scale-15',
      abbreviation: 'GDS-15',
      score: '2 / 15',
      severity: 'Normal mood screen (cutoff >= 5 for depression)',
      status: 'negative',
      keyFindings: [
        'Retains baseline enjoyment of watching baseball, sitting on the porch with his wife, and visiting with his grandson',
        'Denies pervasive sadness, hopelessness, worthlessness, or suicidal ideation',
        'Points limited to mild irritation at family "fussing" rather than depressive anhedonia or apathy',
      ],
      clinicalSignificance:
        'Normal score (<5) combined with effortful recall near-misses rules out Depressive Pseudodementia and prevents misattributing progressive dementia to late-life depression.',
    },
    {
      id: 'scr-c23-cam',
      toolName: 'Confusion Assessment Method',
      abbreviation: 'CAM',
      score: 'Negative (0 / 4 core features)',
      severity: 'Negative for acute delirium',
      status: 'negative',
      keyFindings: [
        'Feature 1 negative: gradual 18-month progressive decline without acute onset or diurnal waxing/waning',
        'Feature 2 negative: alert and attentive during interview (accurate backward spelling)',
        'Afebrile (98.2°F), zero anticholinergic/sedative medications, and no visual hallucinations or fluctuating consciousness',
      ],
      clinicalSignificance:
        'Definitively rules out acute delirium as the cause of his wallet paranoia and disorientation, shifting workup toward reversible dementia labs, brain MRI, and driving/stove safety.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-alzheimers',
    keyRuleOutIds: ['dx-delirium', 'dx-pseudodementia', 'dx-vascular-ncd'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-reversible-labs',
      'wu-mri-brain',
      'wu-driving-stove-safety',
      'wu-moca-cholinesterase',
    ],
    teachingSummary:
      'Arthur meets DSM-5-TR criteria for Major Neurocognitive Disorder Due to Alzheimer\'s Disease, With Behavioral Disturbance (F02.81). Collateral from his daughter confirms an 18-month insidious, progressive decline in short-term episodic memory and executive IADLs (bounced utility bills despite being a retired CPA, missed tax deadlines, getting lost driving 3 miles from home) plus subtle confabulation and theft accusations toward his wife when he misplaces his wallet. Unlike Delirium, he is alert with intact attention and an 18-month gradual course. Unlike Depressive Pseudodementia, he shows effortful recall with near-miss guesses rather than apathetic "I don\'t know" responses and retains euthymic baseline interests. Unlike Vascular NCD, progression is smooth without stepwise drops or stroke/focal deficits. Essential workup: reversible dementia labs (CBC, CMP, TSH, B12, Folate, RPR), MRI brain, formal MoCA, immediate driving/stove safety planning, and discussion of donepezil.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-alzheimers',
      name: 'Major Neurocognitive Disorder Due to Alzheimer\'s Disease',
      dsmCode: 'F02.81',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-delirium',
      name: 'Delirium',
      dsmCode: 'F05',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-pseudodementia',
      name: 'Major Depressive Disorder (Depressive Pseudodementia)',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-vascular-ncd',
      name: 'Major Vascular Neurocognitive Disorder',
      dsmCode: 'F01.51',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-lewy-body',
      name: 'Major Neurocognitive Disorder with Lewy Bodies',
      dsmCode: 'G31.83',
      category: 'Neurocognitive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-insidious-18mo',
      group: 'Alzheimer\'s Core Progression',
      label: '18-month insidious, gradual progressive short-term memory loss (repeating questions)',
      linkedClueIds: ['clue-18mo-gradual', 'clue-short-term-repeat'],
    },
    {
      id: 'crit-iadl-decline',
      group: 'Functional IADL Impairment',
      label: 'Executive/IADL decline: retired CPA bouncing bills, missing taxes, getting lost driving',
      linkedClueIds: ['clue-iadl-bills', 'clue-driving-lost'],
    },
    {
      id: 'crit-bpsd-confab',
      group: 'Behavioral & Cognitive Style',
      label: 'Subtle confabulation & secondary paranoia/accusations about missing wallet',
      linkedClueIds: ['clue-wallet-paranoia', 'clue-confabulation'],
    },
    {
      id: 'crit-ro-delirium',
      group: 'Differential Rule-Outs',
      label: 'Alert with intact attention & stable 18-mo course (rules out Delirium)',
      linkedClueIds: ['clue-attention-intact', 'clue-18mo-gradual'],
    },
    {
      id: 'crit-ro-pseudo',
      group: 'Differential Rule-Outs',
      label: 'Effortful recall near-misses & euthymic mood (rules out Depressive Pseudodementia)',
      linkedClueIds: ['clue-effortful-recall', 'clue-no-depression'],
    },
    {
      id: 'crit-ro-vascular-lbd',
      group: 'Differential Rule-Outs',
      label: 'No stepwise strokes/TIAs, focal deficits, parkinsonism, or visual hallucinations',
      linkedClueIds: ['clue-no-vascular-step', 'clue-no-lbd-features'],
    },
    {
      id: 'crit-safety-workup',
      group: 'Safety & Reversible Screen',
      label: 'Assessed driving, stove/firearm safety, & need for B12/Folate/TSH/RPR + MRI Brain',
      linkedClueIds: ['clue-driving-lost', 'clue-stove-safety', 'clue-no-reversible-labs'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-reversible-labs',
      label: 'Order reversible dementia panel: CBC, CMP, TSH with Free T4, Vitamin B12, Folate, and RPR (syphilis)',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'AAN guidelines require ruling out reversible metabolic, nutritional (B12/folate), thyroid, and infectious mimics before finalizing Alzheimer\'s diagnosis.',
    },
    {
      id: 'wu-mri-brain',
      label: 'Order MRI Brain without contrast to evaluate medial temporal/hippocampal atrophy and rule out stroke, subdural, tumor, or NPH',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Structural neuroimaging excludes treatable intracranial lesions and assesses vascular burden vs typical Alzheimer\'s hippocampal atrophy.',
    },
    {
      id: 'wu-driving-stove-safety',
      label: 'Implement immediate driving pause/formal OT driving evaluation, stove safety modifications, and medication supervision',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Getting lost 3 miles from home and leaving a burner on represent immediate safety hazards requiring collaborative safety action.',
    },
    {
      id: 'wu-moca-cholinesterase',
      label: 'Complete formal MoCA testing, caregiver psychoeducation (non-confrontational redirection), and discuss Donepezil initiation post-labs',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'MoCA quantifies severity; caregiver education reduces conflict over misplaced items; cholinesterase inhibitors modestly support cognition/function.',
    },
    {
      id: 'wu-start-benzo-paranoia',
      label: 'Prescribe Lorazepam (Ativan) 1 mg TID for agitation and wallet accusations',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Benzodiazepines are Beers Criteria potentially inappropriate medications in older adults—worsen confusion, delirium risk, and falls.',
    },
    {
      id: 'wu-start-haldol',
      label: 'Start Haloperidol (Haldol) 2 mg BID immediately for mild wallet suspicion',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Antipsychotics carry black-box mortality risk in dementia-related psychosis and severe EPS risk; non-pharmacologic redirection is first-line for non-dangerous misidentifications.',
    },
    {
      id: 'wu-reassure-normal-aging',
      label: 'Reassure family that misplacing keys and forgetting conversations is normal benign aging; follow up in 1 year',
      category: 'Collateral & Assessment',
      isRecommended: false,
      rationale:
        'Missing bills in a retired CPA and getting lost driving reflect major IADL impairment, NOT benign age-related forgetfulness.',
    },
  ],
  questions: [
    // HPI & Symptoms (7)
    {
      id: 'q-hpi-open-patient',
      category: 'HPI & Symptoms',
      promptText:
        'Good morning, Mr. Lindqvist. Thanks for coming in with Claire today. From your perspective, how have things been going for you lately?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Honestly, I am doing just fine for 74. Claire and my wife are making a mountain out of normal aging.',
        open: 'Well, Doctor, I feel sharp as ever—I worked 40 years as a CPA, you know! Claire gets worked up if I forget what we talked about yesterday, and my wife keeps moving my wallet around, which drives me crazy, though otherwise life is good.',
      },
      revealedClues: [
        {
          id: 'clue-minimization',
          label: 'Patient minimizes memory deficits ("sharp as ever") while blaming wife for missing wallet',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-pseudodementia'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Sits upright with polished social warmth, minimizing deficits while glancing annoyedly at mention of his wallet.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Patient Perspective & Anosognosia',
      clinicalRationale:
        'Engaging the patient respectfully first preserves dignity while revealing classic anosognosia (lack of insight—characteristic of Alzheimer\'s, unlike depressed patients who over-report deficits).',
    },
    {
      id: 'q-hpi-collateral-onset',
      category: 'HPI & Symptoms',
      promptText:
        'Claire, with your dad\'s permission, what specific changes have you and your mom noticed over time, and how quickly did they start?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-patient'],
        hint: 'Address Arthur first before turning to daughter Claire for collateral.',
      },
      responses: {
        guarded:
          '[Claire]: About a year and a half ago he started repeating questions. [Arthur]: Well, people repeat things sometimes!',
        open: '[Claire]: It crept in slowly over the past 18 months—no sudden drop, just a steady slide. Dad will ask me the exact same question about my son\'s college visit four times in twenty minutes, and completely forgets we had lunch together two days ago. [Arthur]: I remember lunch—it was Tuesday! ...Wait, or was it last month?',
      },
      revealedClues: [
        {
          id: 'clue-18mo-gradual',
          label: '18-month insidious, gradual progression without sudden/acute onset (collateral)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-delirium', 'dx-vascular-ncd'],
          isRedFlag: false,
        },
        {
          id: 'clue-short-term-repeat',
          label: 'Marked rapid forgetting / repeating same questions 4x in 20 min',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Frowns briefly when caught contradicting himself on Tuesday vs last month, then laughs it off.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: '18-Month Gradual Onset (Collateral)',
      clinicalRationale:
        'Establishes insidious 18-month progressive short-term memory impairment—differentiating Alzheimer\'s from acute Delirium and stepwise Vascular NCD.',
    },
    {
      id: 'q-hpi-iadl-bills',
      category: 'HPI & Symptoms',
      promptText:
        'Mr. Lindqvist, since you were a CPA, how are bills, taxes, and household routines going—and Claire, have you noticed changes there?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-collateral-onset'],
        hint: 'Get Claire\'s timeline overview first.',
      },
      responses: {
        guarded:
          '[Arthur]: Numbers are second nature to me. [Claire]: Mom found two unpaid electric shutoff notices in his desk drawer.',
        open: '[Arthur]: I still do the household books—well, mostly. [Claire]: Dad used to do complex corporate taxes in his sleep, and now he missed our family tax extension, bounced two utility bills, and got stuck trying to follow a three-step soup recipe last week.',
      },
      revealedClues: [
        {
          id: 'clue-iadl-bills',
          label: 'Major executive/IADL loss: retired CPA bouncing bills, missing taxes, struggling with recipes',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Demonstrates decline in Instrumental Activities of Daily Living (IADLs) relative to high premorbid baseline—required for Major vs Mild NCD.',
    },
    {
      id: 'q-hpi-cognitive-recall-test',
      category: 'HPI & Symptoms',
      promptText:
        'Mr. Lindqvist, I\'d like to do a quick memory check with everyone I see: can you remember three words—"apple, table, penny"—and also spell "WORLD" backward for me?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build engaged rapport (52+) before bedside cognitive testing so he feels respected.',
      },
      responses: {
        guarded:
          'Sure: D-L-R-O-W. And the words... apple, table... uh, nickel? Wait, let me think—was it quarter?',
        open: 'Happy to try, Doctor. Backward: D-L-R-O-W, easy. Now five minutes later... let me see, apple, table... oh, it is right on the tip of my tongue—was it green? No, wait, I remember it was a coin! Copper... penny? No, wait, I am guessing, sorry.',
      },
      revealedClues: [
        {
          id: 'clue-attention-intact',
          label: 'Alert & intact attention (spells WORLD backward accurately; rules out Delirium)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-delirium'],
          isRedFlag: false,
        },
        {
          id: 'clue-effortful-recall',
          label: 'Effortful delayed recall with near-miss guesses (Alzheimer\'s) vs apathetic "I don\'t know"',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-pseudodementia'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Furrows brow and genuinely tries hard on 3-word recall rather than giving up immediately.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Attention vs. Effortful Recall Test',
      clinicalRationale:
        'Key bedside differentiator: intact attention (WORLD backward) rules out Delirium; genuine effort with near-miss errors rules out Depressive Pseudodementia ("I don\'t know" apathy).',
    },
    {
      id: 'q-hpi-confabulation',
      category: 'HPI & Symptoms',
      promptText:
        'Can you tell me what you had for breakfast this morning and what you did yesterday afternoon?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'Oatmeal and coffee, and yesterday I went down to the accounting firm to review a file.',
        open: 'I had eggs and toast—[Claire gently]: Actually Dad, you had cornflakes—[Arthur]: Oh, right, cornflakes! And yesterday I stopped by my old office on Main Street to check in with the partners. [Claire]: Dad retired nine years ago and the building closed, Doctor.',
      },
      revealedClues: [
        {
          id: 'clue-confabulation',
          label: 'Subtle confabulation filling recent memory gaps (claims visiting retired office yesterday)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confabulation (unintentional fabrication to bridge memory gaps) is common in advancing memory impairment and distinguishes it from feigned/functional deficits.',
    },
    {
      id: 'q-hpi-remote-memory',
      category: 'HPI & Symptoms',
      promptText:
        'How is your memory for older events—like where you grew up, your wedding, or your early accounting career?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Oh, I remember all of that clear as a bell—graduated state college in 1973, married Ruth in 1976.',
        open: 'Crystal clear! Ruth and I got married in June 1976 in Minneapolis, drove a blue Chevy Impala to Lake Superior, and I started at Miller & Grant Accounting that fall. Funny how the old days stick like glue.',
      },
      revealedClues: [
        {
          id: 'clue-ribots-gradient',
          label: 'Remote autobiographical memory preserved while recent episodic memory fails (Ribot gradient)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Preserved remote memory with impaired recent registration/recall reflects classic hippocampal Alzheimer\'s gradient and helps build rapport.',
    },
    {
      id: 'q-hpi-leading-confront',
      category: 'HPI & Symptoms',
      promptText:
        'Mr. Lindqvist, you obviously failed that memory check and cannot even pay bills—don\'t you see that you have dementia?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'Excuse me? I came here politely and I do not appreciate being talked down to like a child.',
        open: 'That is insulting! I managed million-dollar audits for forty years. If you are going to lecture me like I am senile, this conversation is over.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Bluntly confronting anosognosia humiliates the patient and triggers defensiveness; preserve dignity while gathering collateral.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-depression-screen',
      category: 'Mood & Mania',
      promptText:
        'How have your spirits and enjoyment of daily life been—do you feel persistently sad, tearful, or like you\'ve lost interest in hobbies?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I am not depressed at all. I still enjoy watching baseball and playing with my grandson.',
        open: 'Mood-wise I feel fine, Doctor—just irritated when people hide my wallet! I still love sitting on the porch with my wife, watching Twins games, and laughing when my grandson visits. [Claire]: That is true—he isn\'t sad or withdrawn, just confused and frustrated.',
      },
      revealedClues: [
        {
          id: 'clue-no-depression',
          label: 'Euthymic mood & intact hedonic capacity (rules out Depressive Pseudodementia)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-pseudodementia'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Essential rule-out for Depressive Pseudodementia: absence of pervasive depressed mood, anhedonia, or worthlessness.',
    },
    {
      id: 'q-mood-sleep-sun-down',
      category: 'Mood & Mania',
      promptText:
        'How is your sleep at night, and does your alertness or confusion change dramatically between morning and evening?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I sleep seven hours fine. [Claire]: He is steady all day—a bit tireder at dusk, no sudden swings.',
        open: 'I sleep decently from 10 to 5:30, maybe up once for the bathroom. [Claire]: His memory issues are consistent morning to night—no dramatic waxing and waning alertness like delirium, and no acting out dreams or thrashing.',
      },
      revealedClues: [
        {
          id: 'clue-no-rem-fluctuation',
          label: 'Consistent alertness without waxing/waning delirium or REM sleep behavior disorder',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-delirium', 'dx-lewy-body'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Stable baseline alertness argues against Delirium; absence of REM sleep behavior disorder and marked cognitive fluctuations argues against Lewy Body Dementia.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods of days or weeks with racing thoughts, decreased need for sleep, or unusually elevated energy?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never—always been pretty even-keeled.',
        open: 'Never anything like that—forty years as an accountant, steady as a clock.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out late-onset bipolarity or manic agitation.',
    },
    {
      id: 'q-mood-leading-pseudo',
      category: 'Mood & Mania',
      promptText:
        'Retired men often get secretly depressed—isn\'t your memory trouble really just grief from losing your CPA career?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'I retired nine years ago and loved every day of it. You are barking up the wrong tree.',
        open: 'I retired nine years ago with a great pension and threw myself into woodworking and grandkids. Why are you insisting I am depressed about something from nearly a decade ago?',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Forcing a pseudodementia narrative when mood is euthymic and retirement occurred 9 years ago ignores clear progressive cognitive deficits.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-wallet-paranoia',
      category: 'Psychosis & Trauma',
      promptText:
        'You mentioned your wallet went missing this morning—tell me what happens when things go missing at home, and why you think your wife took it?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-patient'],
        hint: 'Explore his opening remarks first.',
      },
      responses: {
        guarded:
          'Every time I set my wallet on the dresser, Ruth moves it so I won\'t go out.',
        open: 'I put my wallet right on the kitchen counter—and an hour later it is gone! Ruth claims she didn\'t touch it, then magically "finds" it in my coat pocket or the pantry. She must be hiding it to keep me from driving.',
      },
      revealedClues: [
        {
          id: 'clue-wallet-paranoia',
          label: 'Theft accusations toward wife secondary to forgetting where he placed wallet/keys',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Classic Alzheimer\'s behavioral symptom (BPSD): persecutory theft beliefs triggered directly by episodic memory loss rather than primary schizophrenia.',
    },
    {
      id: 'q-psych-hallucinations-lbd',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you—or has Claire heard him mention—ever seen vivid people, animals, or bugs that others don\'t see, or heard voices talking to him?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never seen or heard anything weird. [Claire]: Never any hallucinations.',
        open: 'No visions, animals, or voices at all—my eyes and ears are fine. [Claire]: He has never reported visual hallucinations or talked to anyone who isn\'t there.',
      },
      revealedClues: [
        {
          id: 'clue-no-lbd-features',
          label: 'Denies visual/auditory hallucinations, tremors, falls, or parkinsonism (rules out LBD)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-lewy-body', 'dx-delirium'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Absence of early well-formed visual hallucinations helps rule out Lewy Body Dementia and acute Delirium.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever experienced trauma, combat, or severe distressing events that cause nightmares or flashbacks?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'No trauma history, no nightmares, and no flashbacks.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out PTSD-related sleep or memory disruption.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you think your wife is poisoning your food too, or spying on you through the television?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'What? Ruth is my wife of 48 years! That is a ridiculous question.',
        open: 'Poisoning my food?! I love Ruth dearly—I just get mad when she moves my wallet! Asking me that makes me feel like you think I am crazy.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Conflating dementia-related misplacement accusations with bizarre persecutory delusions alienates the patient.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-driving',
      category: 'Safety & Risk',
      promptText:
        'Are you still driving right now—and have there been any close calls, fender-benders, or times you got turned around on familiar roads?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 2,
      responses: {
        guarded:
          '[Arthur]: I drive fine! [Claire]: Dad got lost three miles from home coming back from the grocery store last month.',
        open: '[Arthur]: I only had one little mix-up with road construction! [Claire]: Doctor, last month he drove past his own street and wandered for 45 minutes three miles from home until a neighbor recognized his car. And last week he ran a stop sign.',
      },
      revealedClues: [
        {
          id: 'clue-driving-lost',
          label: 'High safety risk: got lost 3 miles from home for 45 min & ran a stop sign recently',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Crosses arms tightly and looks away when Claire describes him getting lost three miles from home.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Driving & Visuospatial Safety',
      clinicalRationale:
        'Getting lost on familiar routes and running traffic signs is an acute public/personal safety emergency in dementia requiring immediate driving cessation/evaluation.',
    },
    {
      id: 'q-safety-stove-meds',
      category: 'Safety & Risk',
      promptText:
        'Claire, have there been any safety scares inside the house—like leaving the stove on, wandering out at night, or mixing up medications?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-collateral-onset'],
        hint: 'Establish collateral rapport with Claire first.',
      },
      responses: {
        guarded:
          '[Claire]: Mom caught the kettle boiled dry on the gas stove twice, and his blood pressure pills were double-taken once.',
        open: '[Claire]: Twice last month Mom smelled smoke because he left the gas burner on after making tea and forgot. He also took two morning blood pressure pills before Mom started setting out his daily pillbox. No wandering out of the house yet.',
      },
      revealedClues: [
        {
          id: 'clue-stove-safety',
          label: 'Home hazards: left gas stove burner on twice & double-dosed BP meds before supervision',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Identifies critical home hazards (fire/gas stove, medication double-dosing) requiring caregiver safeguards.',
    },
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When you feel frustrated about these arguments at home, have you ever had thoughts of hurting yourself or wishing you weren\'t alive?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'Goodness, no. Nothing like that.',
        open: 'No, never. I have a wonderful wife, two great daughters, and a grandson—I want to be around for them.',
      },
      revealedClues: [
        {
          id: 'clue-no-si',
          label: 'Denies suicidal ideation, intent, or hopelessness',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory SI screen in geriatric evaluation.',
    },
    {
      id: 'q-safety-aggression-means',
      category: 'Safety & Risk',
      promptText:
        'When you and Ruth argue about the missing wallet, has it ever gotten physical—and are there any firearms or power tools in the house?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-psych-wallet-paranoia'],
        hint: 'Explore the wallet accusations first.',
      },
      responses: {
        guarded:
          '[Arthur]: I would never lay a hand on Ruth! No guns in our house.',
        open: '[Arthur]: Never—we argue with words for five minutes and then I cool off. Never owned a firearm in my life. [Claire]: Confirmed, zero guns, and Dad has never been physical; he just gets verbally stubborn.',
      },
      revealedClues: [
        {
          id: 'clue-no-violence-guns',
          label: 'No physical aggression toward spouse; zero firearms in home',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses interpersonal violence risk during paranoid confrontations and checks firearm access in cognitive decline.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'Who is around day-to-day to help keep Mr. Lindqvist and Mrs. Lindqvist supported and safe?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'Ruth lives with him, and Claire lives 15 minutes away and visits three times a week.',
        open: '[Claire]: Mom is home with him full-time, I live 15 minutes away and stop by three times a week, and my sister handles their online bill autopay now.',
      },
      revealedClues: [
        {
          id: 'clue-protective-family',
          label: 'Strong family safety net: full-time spouse + nearby daughter managing autopay/pillbox',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents caregiver network essential for outpatient safety planning.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-vascular-neuro',
      category: 'Medical & Substance',
      promptText:
        'Have you ever had a stroke, mini-stroke (TIA), head injury, sudden weakness, slurred speech, or abrupt step-downs in memory?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No strokes or TIAs. My blood pressure is controlled with lisinopril.',
        open: 'No strokes, TIAs, falls with head injury, or sudden weakness. [Claire]: His memory drop has been totally smooth and gradual over 18 months—never a sudden step-like drop—and his gait and balance are normal without tremors or shuffling.',
      },
      revealedClues: [
        {
          id: 'clue-no-vascular-step',
          label: 'No strokes/TIAs, focal neuro deficits, stepwise progression, or parkinsonism',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-vascular-ncd', 'dx-lewy-body'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out stepwise Vascular NCD and motor parkinsonism of Lewy Body Dementia.',
    },
    {
      id: 'q-med-reversible-labs',
      category: 'Medical & Substance',
      promptText:
        'When did you last have comprehensive bloodwork—specifically vitamin B12, folate, thyroid (TSH), or brain imaging—or any recent urinary symptoms or fever?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Routine labs a year ago were okay, though never had B12, folate, RPR, or a brain MRI. No fever or urinary pain.',
        open: '[Claire]: His PCP did a basic CMP a year ago, which was normal, and he has zero fever, cough, or urinary symptoms right now—but he has never had a B12, folate, TSH, RPR, or MRI brain scan for these memory changes.',
      },
      revealedClues: [
        {
          id: 'clue-no-reversible-labs',
          label: 'Afebrile/no UTI symptoms, but lacks B12, folate, TSH, RPR, & brain MRI workup',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-delirium'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Reversible Dementia Workup Gap',
      clinicalRationale:
        'Identifies required reversible dementia labs (B12, folate, TSH, RPR, CBC/CMP) and MRI brain while confirming no acute infectious delirium.',
    },
    {
      id: 'q-med-meds-antichol',
      category: 'Medical & Substance',
      promptText:
        'What prescription drugs, OTC sleep aids like Benadryl or Tylenol PM, or supplements does he take every day?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just lisinopril 10 mg and atorvastatin 20 mg. No Benadryl or sleep pills.',
        open: '[Claire]: I checked his cabinet last week—only lisinopril 10 mg, atorvastatin 20 mg, and a daily aspirin. Zero Benadryl, Tylenol PM, oxybutynin, benzodiazepines, or new medications.',
      },
      revealedClues: [
        {
          id: 'clue-no-antichol-meds',
          label: 'No anticholinergics (diphenhydramine), benzos, or new drugs causing cognitive decline',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: ['dx-delirium'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out medication-induced cognitive impairment or anticholinergic delirium.',
    },
    {
      id: 'q-med-alcohol',
      category: 'Medical & Substance',
      promptText:
        'How much alcohol does he drink—does he have wine or cocktails in the evening?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Maybe one small glass of red wine on Sundays, that is all.',
        open: 'Hardly any—maybe one glass of wine at Sunday dinner, never daily liquor or heavy drinking in his life.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out alcohol-related neurocognitive disorder / Wernicke-Korsakoff.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-dementia-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family—parents or siblings—ever had Alzheimer\'s disease or late-life memory loss?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My mother got forgetful in her late seventies before passing at 84.',
        open: 'Yes, my mother developed Alzheimer\'s in her late 70s and lived with memory care until 84. My dad died of a heart attack at 70 with a sharp mind.',
      },
      revealedClues: [
        {
          id: 'clue-family-alz',
          label: 'Positive family history: mother had late-onset Alzheimer\'s disease',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'First-degree family history of late-onset Alzheimer\'s increases risk 2- to 3-fold.',
    },
    {
      id: 'q-fam-caregiver-strain',
      category: 'Psychosocial & Family',
      promptText:
        'Claire, how are you and your mom holding up with the daily stress—especially around the wallet accusations?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-psych-wallet-paranoia'],
        minRapport: 54,
        hint: 'Explore the wallet conflict and build rapport (54+) before assessing caregiver burnout.',
      },
      responses: {
        guarded:
          '[Claire]: Mom cries sometimes when he accuses her of stealing; she tries to argue back with logic, which makes him angrier.',
        open: '[Claire]: Mom is exhausted and heartbroken when Dad accuses her of stealing. She pulls out bank receipts to prove he is wrong, and then they both end up upset. We really need guidance on how to respond calmly and keep him safe.',
      },
      revealedClues: [
        {
          id: 'clue-caregiver-strain',
          label: 'Spousal caregiver distress; arguing with logic worsens agitation (needs redirection coaching)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Looks briefly softened toward Claire as she describes his wife\'s stress.',
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses caregiver burden and identifies need for caregiver psychoeducation (validation/redirection instead of logical confrontation).',
    },
    {
      id: 'q-fam-advance-planning',
      category: 'Psychosocial & Family',
      promptText:
        'Have you and your family already put things like power of attorney, medical directives, or shared account oversight in place?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded: 'We set up a basic will years ago, though not healthcare POA or shared banking yet.',
        open: '[Claire]: They made a will twenty years ago, nothing updated for healthcare proxy or durable financial power of attorney yet—we would love recommendations on timing while Dad can still participate in his wishes.',
      },
      revealedClues: [
        {
          id: 'clue-advance-care',
          label: 'Needs early legal/advance care planning (POA, healthcare proxy) while mild-moderate stage',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-alzheimers'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Early advance directive and financial POA planning is a vital PMHNP geriatric care standard before decisional capacity declines further.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Navigating memory workup, driving safety, and family partnership',
    patientPushback:
      '"I balanced ledgers as a CPA for forty years and I have never caused a wreck in my life! Why are you and my daughter talking about taking my car keys and ordering brain scans over normal retirement forgetfulness?"',
    options: [
      {
        id: 'close-c23-therapeutic',
        text: '"I respect how much your independence matters, Arthur. Getting lost near home and missing bills goes beyond normal aging, so pausing driving for now while we check reversible vitamin and thyroid labs plus a brain scan protects your safety."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Well... I hated getting turned around by the grocery store last week, even if I did not want to admit it. If we are checking for simple things like vitamins too, I can let Claire drive for now."',
        feedback:
          'Preserves Arthur\'s dignity and autonomy while firmly addressing immediate driving/IADL hazards. Supports the diagnostic workup for Major Neurocognitive Disorder Due to Alzheimer\'s Disease (F02.81): reversible labs (B12, folate, TSH, RPR), brain MRI, driving safety pause, and caregiver collaboration.',
      },
      {
        id: 'close-c23-dismissive',
        text: '"Your cognitive scores prove you are no longer safe behind the wheel, and arguing about it will not change our clinical duty. Your daughter needs to take your keys tonight, and you need to accept that your driving days are finished."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          '"You do not know me at all—Claire, get my coat, we are leaving right now!" (Triggers defensive refusal and family conflict at home.)',
        feedback:
          'Confrontational, authoritarian communication worsens defensiveness in patients with anosognosia and ruptures the caregiver-patient alliance needed for safe IADL transitions.',
      },
      {
        id: 'close-c23-acquiescent',
        text: '"Since you feel confident on familiar roads, we can hold off on the brain scan and driving restrictions for another six months, and I can prescribe a mild calming pill at night so you feel less frustrated about your misplaced wallet."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Finally, someone with common sense." (Leaves high-risk driving, stove hazards, and reversible workup unaddressed while adding dangerous sedative risk.)',
        feedback:
          'Deferring driving safety and reversible workup ignores progressive IADL impairment in Alzheimer\'s Major Neurocognitive Disorder (F02.81), and adding Beers Criteria sedatives/benzodiazepines increases fall and delirium risk.',
      },
    ],
  },
};
