import { ClinicalCase } from '../../types/clinical';

export const case24Delirium: ClinicalCase = {
  id: 'case-24-delirium',
  caseNumber: 24,
  title: '"My mom suddenly started seeing bugs in the hospital room last night"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Consultation-Liaison Psychiatry & Acute Delirium',
  chiefComplaint:
    '"[Daughter Rachel]: Mom was completely herself two days ago, and then last night she suddenly started swatting at bugs on the curtain and trying to climb out of bed!"',
  patientProfile: {
    name: 'Evelyn Brooks (with daughter Rachel)',
    age: 79,
    pronouns: 'she/her',
    occupation: 'Retired Public Librarian',
    setting: 'Inpatient Orthopedic-Rehabilitation Unit — Urgent Bedside Consultation (POD #4 R Hip Arthroplasty)',
    vitals: {
      bp: '138/84 mmHg',
      hr: '98 bpm',
      rr: '20/min',
      temp: '100.8°F (38.2°C)',
      spo2: '95% RA',
      weight: '136 lbs',
      bmi: '23.4',
    },
    initialMSE: {
      appearance: 'Hospital gown, slightly disheveled hair, mildly flushed cheeks, picking at bedsheet hem',
      behavior: 'Somnolent at moments, then abruptly startled; reaches toward curtain as if brushing something off',
      speech: 'Slurred/mumbling at times, loses thread mid-sentence, briefly clear when name is spoken loudly',
      mood: '"Scared... wait, where is my purse?"',
      affect: 'Labile, bewildered, anxious when looking at the curtain',
      thoughtProcess: 'Disorganized, fragmented, fluctuates within minutes',
      thoughtContent: 'Momentary belief that beetles are crawling on curtains; disoriented to time/hospital floor',
      perceptions: 'Active visual hallucinations (small dark bugs on curtain/blanket)',
      cognition: 'Fluctuating level of consciousness; markedly impaired sustained attention and orientation',
      insightJudgment: 'Impaired acutely; unsafe impulsive attempts to get out of bed on fresh surgical hip',
    },
  },
  screeningTools: [
    {
      id: 'scr-c24-cam',
      toolName: 'Confusion Assessment Method',
      abbreviation: 'CAM',
      score: 'Positive (Features 1, 2, 3, and 4 met)',
      severity: 'Positive for acute delirium (medical emergency)',
      status: 'positive',
      keyFindings: [
        'Feature 1 positive: abrupt 36-hour onset from sharp independent baseline with waxing/waning clarity and evening sundowning',
        'Feature 2 positive: severe inattention (fails months backward after 3 items, loses thread mid-sentence)',
        'Features 3 & 4 positive: disorganized thinking, vivid visual hallucinations of bugs, and fluctuating somnolent/startled consciousness',
      ],
      clinicalSignificance:
        'Confirms acute Hyperactive/Mixed Delirium rather than Alzheimer\'s or Lewy Body Dementia, mandating immediate medical evaluation for post-op UTI (100.8°F) and iatrogenic toxicity.',
    },
    {
      id: 'scr-c24-4at',
      toolName: '4 A\'s Test (Rapid Clinical Test for Delirium)',
      abbreviation: '4AT',
      score: '10 / 12',
      severity: 'Positive for delirium (cutoff >= 4)',
      status: 'positive',
      keyFindings: [
        'Fluctuating alertness/somnolence (4/4) and disorientation to month and hospital floor on AMT4 (2/2)',
        'Attention impairment (2/2): unable to complete months of the year backward due to distractibility',
        'Acute change/fluctuating course (4/4): sudden 36-hour decline from independent library volunteer baseline',
      ],
      clinicalSignificance:
        'High positive score (>=4) corroborates acute delirium and underscores urgent fall/line-pulling precautions for her POD #4 surgical hip while avoiding benzodiazepines.',
    },
    {
      id: 'scr-c24-acb',
      toolName: 'Anticholinergic Cognitive Burden Scale',
      abbreviation: 'ACB Scale',
      score: '3 (High anticholinergic burden)',
      severity: 'Elevated high-risk exposure (score >= 3 clinically significant)',
      status: 'elevated',
      keyFindings: [
        'Diphenhydramine (Benadryl) 50 mg HS administered on two consecutive nights contributes ACB = 3 (high-potency CNS anticholinergic)',
        'Temporal link: confusion and visual hallucinations of bugs emerged within hours of the first nocturnal Benadryl dose',
        'Peripheral anticholinergic signs present: dry mouth, 4-day constipation, and urinary straining alongside home losartan/vitamin D (ACB 0)',
      ],
      clinicalSignificance:
        'Pinpoints diphenhydramine as a major reversible iatrogenic precipitant acting synergistically with post-Foley UTI, requiring immediate MAR discontinuation.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-delirium-multi',
    keyRuleOutIds: ['dx-dementia', 'dx-late-psychosis', 'dx-lewy-body'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-stat-ua-labs',
      'wu-stop-benadryl',
      'wu-nonpharm-delirium',
      'wu-fall-sitter-safety',
    ],
    teachingSummary:
      'Evelyn presents with a classic medical emergency: Hyperactive/Mixed Delirium Due to Multiple Etiologies (Infection & Anticholinergic Toxicity) (F05). Key diagnostic features separating Delirium from Dementia, Late-Onset Psychosis, and Lewy Body Dementia are (1) acute 36-hour onset from a completely sharp independent baseline, (2) fluctuating level of consciousness and severe inattention with evening sundowning, (3) visual hallucinations of bugs, and (4) dual acute medical precipitants: a probable post-op UTI (Temp 100.8°F, HR 98, dysuria, cloudy foul-smelling urine) PLUS iatrogenic diphenhydramine (Benadryl 50 mg) started two nights ago for sleep. Immediate management requires STAT UA/urine culture, CBC/CMP, discontinuing diphenhydramine, targeted antibiotic therapy, 1:1 fall/line safety precautions for her surgical hip, and non-pharmacologic reorientation—while avoiding benzodiazepines like lorazepam that worsen delirium.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-delirium-multi',
      name: 'Delirium Due to Multiple Etiologies (UTI & Anticholinergic Toxicity)',
      dsmCode: 'F05',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-dementia',
      name: 'Major Neurocognitive Disorder (Alzheimer\'s Dementia)',
      dsmCode: 'F02.80',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-late-psychosis',
      name: 'Brief Psychotic Disorder / Late-Onset Psychosis',
      dsmCode: 'F23',
      category: 'Schizophrenia Spectrum and Other Psychotic Disorders',
    },
    {
      id: 'dx-lewy-body',
      name: 'Major Neurocognitive Disorder with Lewy Bodies',
      dsmCode: 'G31.83',
      category: 'Neurocognitive Disorders',
    },
    {
      id: 'dx-postop-anxiety',
      name: 'Postoperative Adjustment / Acute Anxiety Reaction',
      dsmCode: 'F41.9',
      category: 'Anxiety Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-acute-fluctuating',
      group: 'CAM / DSM-5-TR Delirium Core',
      label: 'Acute 36-hour onset with waxing/waning course and evening sundowning',
      linkedClueIds: ['clue-36hr-acute', 'clue-waxing-waning'],
    },
    {
      id: 'crit-inattention',
      group: 'CAM / DSM-5-TR Delirium Core',
      label: 'Markedly impaired sustained attention (fails months backward, drifts mid-sentence)',
      linkedClueIds: ['clue-inattention-cam'],
    },
    {
      id: 'crit-perceptual-vis',
      group: 'CAM / DSM-5-TR Delirium Core',
      label: 'Acute visual hallucinations (bugs on curtain/sheets) & disorganized thinking',
      linkedClueIds: ['clue-visual-bugs'],
    },
    {
      id: 'crit-etiology-uti',
      group: 'Medical Etiologies (Dual Trigger)',
      label: 'Febrile (100.8°F), tachycardic (98), dysuria & cloudy foul-smelling urine (UTI)',
      linkedClueIds: ['clue-uti-symptoms'],
    },
    {
      id: 'crit-etiology-benadryl',
      group: 'Medical Etiologies (Dual Trigger)',
      label: 'Started diphenhydramine (Benadryl) 50 mg HS 2 nights ago (anticholinergic toxicity)',
      linkedClueIds: ['clue-benadryl-mar'],
    },
    {
      id: 'crit-ro-dementia-lbd',
      group: 'Differential Rule-Outs',
      label: 'Sharp independent baseline 1 week ago; no chronic cognitive decline, parkinsonism, or RBD',
      linkedClueIds: ['clue-sharp-baseline', 'clue-no-lbd-pd'],
    },
    {
      id: 'crit-safety-hip',
      group: 'Acute Bedside Safety',
      label: 'High fall/line-pulling risk on POD #4 hip arthroplasty & urgent medical sepsis screen',
      linkedClueIds: ['clue-fall-iv-risk', 'clue-uti-symptoms'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-stat-ua-labs',
      label: 'Order STAT Urinalysis with reflex Urine Culture, CBC with diff, CMP (electrolytes/renal), and vital/sepsis monitoring',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Delirium is a medical emergency; fever (100.8°F), dysuria, and foul urine require immediate infectious and metabolic evaluation.',
    },
    {
      id: 'wu-stop-benadryl',
      label: 'Immediately discontinue Diphenhydramine (Benadryl), audit MAR for all Beers Criteria anticholinergics, and initiate targeted antibiotics once UA/culture obtained',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Removing offending anticholinergic agents and treating the underlying UTI directly reverses both delirium precipitants.',
    },
    {
      id: 'wu-fall-sitter-safety',
      label: 'Order 1:1 bedside safety sitter, low bed/fall mat, hip precautions, and IV line protection while avoiding physical restraints if possible',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Prevents catastrophic hip dislocation/fall when climbing out of bed at night to escape visual hallucinations.',
    },
    {
      id: 'wu-nonpharm-delirium',
      label: 'Implement non-pharmacologic delirium bundle (reorientation board, eyeglasses/hearing aids, daytime sunlight, family presence, sleep hygiene)',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Multicomponent non-pharmacologic interventions are first-line to shorten delirium duration and reduce agitation without sedating older adults.',
    },
    {
      id: 'wu-lorazepam-prn',
      label: 'Order Lorazepam (Ativan) 1 mg IV q6h PRN for nighttime restlessness and bug hallucinations',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Benzodiazepines are strongly contraindicated in non-alcohol-withdrawal delirium—they worsen confusion, sedation, respiratory depression, and fall risk.',
    },
    {
      id: 'wu-psych-transfer-no-labs',
      label: 'Diagnose Late-Onset Psychosis, start scheduled Risperidone 2 mg BID, and request inpatient psychiatric unit transfer without medical labs',
      category: 'Safety & Disposition',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Transferring a febrile, delirious post-op geriatric patient to psychiatry before treating UTI and stopping Benadryl risks urosepsis and death.',
    },
    {
      id: 'wu-wait-and-see',
      label: 'Reassure family that confusion is normal post-anesthesia aging and re-evaluate in 72 hours',
      category: 'Collateral & Assessment',
      isRecommended: false,
      rationale:
        'Delaying evaluation of acute 36-hour febrile delirium on POD #4 risks progression to urosepsis and post-op hip fall.',
    },
  ],
  questions: [
    // HPI & Symptoms (7)
    {
      id: 'q-hpi-open-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'Hello Mrs. Brooks—and Rachel, thank you for staying at her bedside. Tell me exactly when these changes started and what you noticed first.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          '[Evelyn]: Oh, hello dear... are you the mailman? [Rachel]: It started suddenly 36 hours ago—Wednesday evening she suddenly stopped making sense.',
        open: '[Evelyn]: Look out, there are little black beetles on the hem of that curtain... [Rachel]: Doctor, two days ago she was totally clear—doing her crossword puzzle and teasing the PT! Then around 7 p.m. 36 hours ago, she suddenly became confused and started swatting at bugs on the wall.',
      },
      revealedClues: [
        {
          id: 'clue-36hr-acute',
          label: 'Abrupt 36-hour acute onset from sharp baseline (classic Delirium timeline)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: ['dx-dementia', 'dx-lewy-body'],
          isRedFlag: true,
        },
        {
          id: 'clue-visual-bugs',
          label: 'Acute vivid visual hallucinations ("little black beetles on the curtain")',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: ['dx-postop-anxiety'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Evelyn points anxiously toward the privacy curtain, then blinks and momentarily forgets who is speaking.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Acute 36-Hour Onset & Visual Hallucinations',
      clinicalRationale:
        'Establishes acute onset (36 hours) and visual hallucinations—hallmark features pointing directly to medical Delirium rather than chronic Dementia.',
    },
    {
      id: 'q-hpi-baseline-cognition',
      category: 'HPI & Symptoms',
      promptText:
        'Rachel, rewind one week before her hip surgery—how was your mom\'s memory, bill-paying, and independence at home?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-timeline'],
        hint: 'Get the acute 36-hour timeline first.',
      },
      responses: {
        guarded:
          '[Rachel]: Completely sharp. She lived alone, paid her own bills, and volunteered at the library.',
        open: '[Rachel]: She was razor-sharp! At 79 she still lived independently in her condo, managed all her own banking online, drove to book club, and read two novels a week. Zero memory trouble before this hospital stay.',
      },
      revealedClues: [
        {
          id: 'clue-sharp-baseline',
          label: 'Intact independent baseline 1 week ago (rules out underlying Dementia / LBD)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: ['dx-dementia', 'dx-lewy-body'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Premorbid Cognitive Baseline',
      clinicalRationale:
        'Collateral confirming sharp premorbid function 1 week ago decisively rules out primary Alzheimer\'s or Lewy Body Dementia.',
    },
    {
      id: 'q-hpi-fluctuation-sundown',
      category: 'HPI & Symptoms',
      promptText:
        'Has she been consistently confused like this all 36 hours, or does her clarity swing up and down between morning and evening?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open-timeline'],
        hint: 'Explore the 36-hour timeline first.',
      },
      responses: {
        guarded:
          '[Rachel]: It comes in waves—much clearer around 10 a.m., then way worse after dark.',
        open: '[Rachel]: It waxes and wanes dramatically! Yesterday at 10 a.m. she knew my name and drank tea normally for an hour, then by 2 p.m. she was drowsy and mumbling, and once the sun went down at 6 p.m. she got terrified and agitated.',
      },
      revealedClues: [
        {
          id: 'clue-waxing-waning',
          label: 'Classic waxing-and-waning course with evening sundowning',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: ['dx-late-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Fluctuating course over hours and sundowning are core CAM/DSM-5-TR features of Delirium.',
    },
    {
      id: 'q-hpi-cam-attention',
      category: 'HPI & Symptoms',
      promptText:
        'Mrs. Brooks, can you look right at me for a moment—can you tell me what month it is, where we are, and try naming the months of the year backward starting with December?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'December... November... uh, Tuesday? Wait, why is my garden hose on my arm?',
        open: 'December... November... October... wait, did I lock the library door? What were we doing? Oh, sorry dear, my head feels like cotton wool and I keep losing where we are.',
      },
      revealedClues: [
        {
          id: 'clue-inattention-cam',
          label: 'Severe inattention & fluctuating consciousness (fails months backward, disoriented)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: ['dx-dementia', 'dx-late-psychosis'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Fails months backward after 3 items; gaze drifts toward IV tubing mid-task.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'CAM Attention & Orientation Bedside Check',
      clinicalRationale:
        'Inattention is the essential gatekeeper criterion (Criterion A / CAM Feature 2) of Delirium.',
    },
    {
      id: 'q-hpi-pain-sensory',
      category: 'HPI & Symptoms',
      promptText:
        'Does she normally wear glasses or hearing aids that might be missing in the room, and how has her post-op hip pain been controlled?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          '[Rachel]: Her glasses and right hearing aid are still in her suitcase! Pain has been mild—just acetaminophen and one oxycodone yesterday.',
        open: '[Rachel]: Oh! Her reading glasses and hearing aid have been sitting in her zip bag since surgery, so she cannot see or hear clearly in here. Her hip pain itself is mild—scheduled Tylenol and just one 5 mg oxycodone yesterday morning.',
      },
      revealedClues: [
        {
          id: 'clue-sensory-deprivation',
          label: 'Missing eyeglasses & hearing aid exacerbating disorientation; minimal opioid use',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Sensory deprivation worsens hospital delirium and is an immediate modifiable non-pharmacologic target; also confirms low opioid burden.',
    },
    {
      id: 'q-hpi-surgery-course',
      category: 'HPI & Symptoms',
      promptText:
        'How did the hip surgery itself go four days ago—any big blood loss, low oxygen, or immediate confusion right in recovery?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          '[Rachel]: Surgery went smoothly; she was completely alert on Day 1 and Day 2.',
        open: '[Rachel]: The orthopedic team said surgery was routine with minimal blood loss, and she was alert and walking with physical therapy on Day 1 and Day 2—which is why Day 3 night shocked us so much.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out immediate post-anesthesia emergence delirium and points toward Day 2-3 new triggers (UTI + Benadryl).',
    },
    {
      id: 'q-hpi-leading-dementia',
      category: 'HPI & Symptoms',
      promptText:
        'At 79 years old, anesthesia often just unmasks hidden Alzheimer\'s dementia—so your mom probably already had dementia at home, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          '[Rachel]: No, she was doing her own taxes and reading two books a week literally last Monday!',
        open: '[Rachel]: That doesn\'t make any sense—she was living completely independently and sharp as a tack last week, and now she has a fever and sees bugs! Calling this "hidden Alzheimer\'s" feels like brushing off something dangerous.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing acute febrile delirium as "unmasked dementia" is a dangerous diagnostic error that delays life-saving medical workup.',
    },

    // Medical & Substance (6) — crucial etiology hunt!
    {
      id: 'q-med-uti-urinary',
      category: 'Medical & Substance',
      promptText:
        'Given her temperature of 100.8°F and heart rate of 98, has Mrs. Brooks had any burning when peeing, urinary urgency, or changes in her urine?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          '[Evelyn]: It stings down there... [Rachel]: Actually, yes! Her bedside commode urine looked cloudy and smelled really strong yesterday.',
        open: '[Evelyn]: Ouch—it burns when I go to the bathroom, my belly feels tight right here. [Rachel]: The nurse removed her Foley catheter on Day 2, and yesterday afternoon I noticed her urine in the commode was dark, cloudy, and foul-smelling, plus she started running that low fever!',
      },
      revealedClues: [
        {
          id: 'clue-uti-symptoms',
          label: 'Post-Foley UTI signs: Temp 100.8°F, HR 98, dysuria, suprapubic discomfort, cloudy foul urine',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: ['dx-late-psychosis', 'dx-postop-anxiety'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Winces mildly and presses hand over lower abdomen when asked about urination.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Post-Op UTI & Fever Etiology',
      clinicalRationale:
        'Uncovers acute urinary tract infection following Day 2 Foley removal—the #1 infectious precipitant of delirium in older hospitalized women.',
    },
    {
      id: 'q-med-mar-benadryl',
      category: 'Medical & Substance',
      promptText:
        'Let\'s check every medication she has received in the hospital over the last 72 hours—especially anything given at night for sleep, nausea, or itching.',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          '[Rachel]: Wait—the night nurse gave her Benadryl two nights ago because she couldn\'t sleep!',
        open: '[Rachel]: Yes! Two nights ago she had trouble sleeping from the noisy hallway, so the night nurse gave her 50 mg of Benadryl (diphenhydramine) at bedtime—and again last night! Within a couple hours of that first Benadryl, the confusion and bug visions started!',
      },
      revealedClues: [
        {
          id: 'clue-benadryl-mar',
          label: 'Started Diphenhydramine (Benadryl) 50 mg HS 2 nights ago (potent anticholinergic delirium trigger)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: ['dx-late-psychosis', 'dx-dementia'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Iatrogenic Diphenhydramine (MAR Review)',
      clinicalRationale:
        'Diphenhydramine is a high-risk Beers Criteria anticholinergic that precipitates acute delirium and visual hallucinations in older adults.',
    },
    {
      id: 'q-med-antichol-physical',
      category: 'Medical & Substance',
      promptText:
        'Has she also had dry mouth, constipation, difficulty emptying her bladder, or blurred vision over the past two days?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-med-mar-benadryl'],
        hint: 'Review her recent medications first.',
      },
      responses: {
        guarded:
          '[Evelyn]: My mouth feels like sandpaper... [Rachel]: And she hasn\'t had a bowel movement since surgery.',
        open: '[Evelyn]: My mouth is terribly dry, water helps for a second... [Rachel]: Yes, dry mouth, no bowel movement in four days, and she keeps straining on the commode—classic side effects from that Benadryl.',
      },
      revealedClues: [
        {
          id: 'clue-antichol-tox',
          label: 'Peripheral anticholinergic signs: xerostomia, 4-day constipation, urinary discomfort',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Corroborates central + peripheral anticholinergic burden (plus constipation contributing to delirium).',
    },
    {
      id: 'q-med-home-alcohol-meds',
      category: 'Medical & Substance',
      promptText:
        'What medications did she take regularly at home, and does she drink alcohol or take sleep/anxiety pills that she might be withdrawing from?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          '[Rachel]: Only losartan and vitamin D at home. Zero alcohol or benzodiazepines.',
        open: '[Rachel]: Just losartan 50 mg for blood pressure and vitamin D. She does not drink alcohol at all, never smokes, and never takes Xanax, Ambien, or any psychiatric pills—so no withdrawal.',
      },
      revealedClues: [
        {
          id: 'clue-no-withdrawal',
          label: 'No home alcohol, benzodiazepines, or sedatives (rules out withdrawal delirium)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out alcohol/benzodiazepine withdrawal delirium (vital before assuming lorazepam is indicated).',
    },
    {
      id: 'q-med-other-infection-dvt',
      category: 'Medical & Substance',
      promptText:
        'Any cough, shortness of breath, calf swelling, or redness/drainage at her right hip surgical incision?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          '[Rachel]: PT checked her incision and legs this morning—clean and dry, no cough or shortness of breath.',
        open: '[Rachel]: Her hip dressing is clean and dry with no redness, her lungs sound clear with no cough, and she is on prophylactic enoxaparin with no calf tenderness or swelling.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Systematic post-op fever/delirium screen (wind/water/wound/walking/wonder-drugs): clears lungs, surgical wound, and DVT/PE.',
    },
    {
      id: 'q-med-lbd-motor',
      category: 'Medical & Substance',
      promptText:
        'Before this hospitalization, had she ever had hand tremors, slow shuffling walking, unexplained falls, or sensitivity to nausea/psych meds?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          '[Rachel]: No tremors or shuffling—her hip arthritis was from an old ski injury, completely steady mind.',
        open: '[Rachel]: Never any tremors, stiffness, shuffling gait, or repeated unexplained falls—her hip replacement was purely for osteoarthritis, and she walked briskly with a cane before surgery.',
      },
      revealedClues: [
        {
          id: 'clue-no-lbd-pd',
          label: 'No prior parkinsonism, shuffling, tremors, or neuroleptic sensitivity (rules out LBD)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: ['dx-lewy-body'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates acute Delirium from Dementia with Lewy Bodies.',
    },

    // Mood & Mania (3)
    {
      id: 'q-mood-preop-mood',
      category: 'Mood & Mania',
      promptText:
        'Before surgery, how were her mood, sleep, and spirits at home—any signs of depression or unusual high-energy periods?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          '[Rachel]: Happy and upbeat—she was excited to get her hip fixed so she could garden again.',
        open: '[Rachel]: She was in great spirits—looking forward to planting tulips in the spring once her hip healed! No depression, no mania, and she slept seven hours easily at home.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out pre-existing major mood episode or manic delirium.',
    },
    {
      id: 'q-mood-affect-lability',
      category: 'Mood & Mania',
      promptText:
        'Mrs. Brooks, how are you feeling inside right now—are you feeling frightened, sad, or confused?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'A little scared... everything looks mixed up in here.',
        open: 'Honestly, sweetheart, I feel frightened and dizzy when the shadows move. Having my daughter hold my hand helps a lot.',
      },
      revealedClues: [],
      mseUpdate: 'Visibly calms briefly when reassured and holding daughter\'s hand.',
      rubricWeight: 'standard',
      clinicalRationale:
        'Validates patient\'s emotional distress during delirium and assesses affect reactivity.',
    },
    {
      id: 'q-mood-leading-anxiety',
      category: 'Mood & Mania',
      promptText:
        'Hospital rooms make lots of seniors nervous—maybe she is just having a routine post-op panic attack and needs some Ativan to sleep?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          '[Rachel]: A fever of 100.8 and seeing beetles on the wall after Benadryl is NOT a routine panic attack!',
        open: '[Rachel]: Please don\'t give her Ativan! She has a fever, cloudy urine, and didn\'t even recognize where she was—we need you to find out what is medically making her sick, not sedate her.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Misinterpreting febrile delirium as benign anxiety and proposing lorazepam is clinically dangerous and erodes family trust.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-hallucination-detail',
      category: 'Psychosis & Trauma',
      promptText:
        'Mrs. Brooks, tell me gently what you are seeing on the curtain right now—are you hearing any voices too?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Just little black beetles crawling up the pleats... no voices, just nurses in the hall.',
        open: 'Little dark bugs scurrying up the curtain folds and onto the blanket. No voices talking to me—thank goodness—just those pesky bugs. [Rachel]: She never had any hallucinations or paranoia in her entire life before Wednesday night.',
      },
      revealedClues: [
        {
          id: 'clue-visual-no-avh',
          label: 'Purely visual hallucinations (lilliputian bugs) without auditory voices or lifelong psychosis',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: ['dx-late-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Visual hallucinations of small animals/insects without prior psychiatric history strongly point to organic/toxic-metabolic delirium rather than primary psychosis.',
    },
    {
      id: 'q-psych-prior-psych-hx',
      category: 'Psychosis & Trauma',
      promptText:
        'Rachel, has your mom ever had any psychiatric diagnoses, hospitalizations, hallucinations, or delusions earlier in her life?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Never—zero psychiatric history in her 79 years.',
        open: 'None whatsoever. No psychosis, no psychiatric hospitalizations, no paranoia in 79 years.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Negative lifetime psychiatric history further refutes primary psychotic disorder.',
    },
    {
      id: 'q-psych-trauma-rem',
      category: 'Psychosis & Trauma',
      promptText:
        'Has she had any past trauma causing nightmares, or any history of acting out dreams physically in her sleep at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: '[Rachel]: No trauma, and she sleeps peacefully without thrashing or shouting.',
        open: '[Rachel]: No trauma history, and no dream-enactment, punching, or yelling in her sleep at home.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out PTSD nightmares and REM sleep behavior disorder (which is a core supportive feature of Lewy Body Dementia).',
    },
    {
      id: 'q-psych-confront-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Mrs. Brooks, look closely—there are no bugs on that curtain, you are just imagining them, so stop swatting at nothing.',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: '[Evelyn]: Don\'t tell me I\'m crazy! I can see them right there!',
        open: '[Evelyn]: Why are you scolding me?! They are right there on the cloth! [Rachel]: Arguing with her just makes her panic and try to get out of bed!',
      },
      revealedClues: [],
      mseUpdate: 'Evelyn becomes visibly agitated, gripping the bedrail when told she is imagining the bugs.',
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Confronting hallucinations directly escalates fear and agitation in a delirious patient; validate feelings ("I know that looks scary, you are safe with us") and gently redirect.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-fall-iv',
      category: 'Safety & Risk',
      promptText:
        'Rachel, what happened last night when she tried to climb out of bed—and has she pulled at her IV line or surgical dressing?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded:
          '[Rachel]: She swung her operated leg over the rail at 2 a.m. to get away from the bugs and pulled out her IV.',
        open: '[Rachel]: At 2 a.m. she swung her brand-new surgical hip over the bedrail trying to run from the bugs—the nurse caught her just before she hit the floor! She also yanked out her IV catheter twice and kept picking at her hip bandage.',
      },
      revealedClues: [
        {
          id: 'clue-fall-iv-risk',
          label: 'Acute safety emergency: climbing over bedrails on POD #4 hip & pulling IV/dressing',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Identifies imminent physical safety hazards (fall/hip prosthesis dislocation, IV dislodgement) requiring 1:1 sitter and fall precautions.',
    },
    {
      id: 'q-safety-si-distress',
      category: 'Safety & Risk',
      promptText:
        'When she is frightened or overwhelmed, has she expressed any wish to hurt herself or die, or swung out at staff?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          '[Rachel]: No self-harm thoughts, though she swatted blindly when a tech grabbed her arm in the dark.',
        open: '[Rachel]: No suicidal statements at all—she just wants to feel safe. She only pushed a tech\'s arm away at 2 a.m. because she was startled in the dark while hallucinating.',
      },
      revealedClues: [
        {
          id: 'clue-no-si-defensive',
          label: 'No SI/intent; accidental defensive swatting only when startled in dark',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes fearful self-protective agitation from intentional violence or suicidality.',
    },
    {
      id: 'q-safety-swallow-aspiration',
      category: 'Safety & Risk',
      promptText:
        'Has she been alert enough to eat and swallow water safely today without coughing or choking?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          '[Rachel]: Only when fully awake around 10 a.m.; this afternoon she was too drowsy to sip safely.',
        open: '[Rachel]: Only during her lucid morning window—this afternoon she drifted off with water in her mouth, so I stopped offering drinks until she is more awake.',
      },
      revealedClues: [
        {
          id: 'clue-aspiration-precaution',
          label: 'Fluctuating alertness limits safe oral intake during somnolent periods (needs IV/hydration eval)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Aspiration precaution is critical in fluctuating delirium and guides IV vs oral hydration during UTI recovery.',
    },
    {
      id: 'q-safety-protective-family',
      category: 'Safety & Risk',
      promptText:
        'Can you or another family member stay at bedside in shifts while we arrange a safety sitter and get these medical tests moving?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          '[Rachel]: Yes, my brother and I can rotate shifts right away—she calms down whenever family is holding her hand.',
        open: '[Rachel]: Absolutely—my brother is ten minutes away and we will trade shifts around the clock until this clears. She recognizes my voice immediately and stops climbing out when one of us is right here.',
      },
      revealedClues: [
        {
          id: 'clue-family-reorientation',
          label: 'Engaged family ready for bedside reorientation alongside 1:1 safety sitter',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Mobilizes family presence as a powerful non-pharmacologic delirium calming intervention.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-living-support',
      category: 'Psychosocial & Family',
      promptText:
        'Tell me a little about her routine at home before this surgery—what helps her feel grounded and comforted?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          '[Rachel]: Classical radio, her large-print books, and knowing the schedule for the day.',
        open: '[Rachel]: Mom loves classical radio, her blue knit shawl, and keeping a big wall calendar in sight. Bringing her shawl, glasses, and hearing aid from her bag will probably help her feel way less lost in this hospital room.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies familiar comfort objects and sensory aids for the non-pharmacologic delirium bundle.',
    },
    {
      id: 'q-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family had dementia, delirium after surgeries, or severe medication reactions?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: '[Rachel]: No family dementia; her late husband had mild confusion once during pneumonia.',
        open: '[Rachel]: No family history of Alzheimer\'s or psychiatric illness—both her parents stayed sharp into their late 80s.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Low-yield background check in the middle of an acute febrile delirium, though confirms absence of familial neurodegenerative loading.',
    },
    {
      id: 'q-fam-reassurance-plan',
      category: 'Psychosocial & Family',
      promptText:
        'Rachel, now that we see the fever, urinary symptoms, and Benadryl timing, what questions or fears do you have about what happens next?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q-med-uti-urinary', 'q-med-mar-benadryl'],
        minRapport: 55,
        hint: 'Uncover both the UTI and diphenhydramine triggers and maintain rapport (55+) before collaborative debriefing.',
      },
      responses: {
        guarded:
          '[Rachel]: Just terrified this brain fog is permanent—will she go back to normal once the infection and Benadryl clear?',
        open: '[Rachel]: I was terrified I was losing my mom forever to sudden dementia. Knowing that treating the urinary infection and stopping the Benadryl can clear this up gives me so much hope—thank you for catching both.',
      },
      revealedClues: [
        {
          id: 'clue-family-aligned',
          label: 'Family relieved and aligned with urgent medical workup, stopping Benadryl, & safety plan',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-delirium-multi'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Provides therapeutic reassurance and aligns family on reversible medical etiology and delirium recovery expectations.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Urgent bedside family alignment on acute confusion and medical triggers',
    patientPushback:
      'Daughter Rachel: "It breaks my heart seeing Mom swatting at bugs and trying to climb out of bed on her new hip. Why cannot the team just give her a strong IV calming shot like Ativan or move her to the psych unit tonight so she sleeps?"',
    options: [
      {
        id: 'close-c24-therapeutic',
        text: '"I see how frightening this sudden shift is, Rachel. Sedatives like Ativan and Benadryl actually worsen acute confusion, while her fever signals a treatable infection, so stopping Benadryl, checking urgent urine labs, and using a bedside sitter protects her hip safely."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Wait, the sleep allergy pill and an infection could be causing the bugs she is seeing? Thank goodness you caught that—please stop the Benadryl and check her urine right away while I sit beside her."',
        feedback:
          'Empathetically reassures Rachel while explaining why benzodiazepines and anticholinergics worsen Hyperactive/Mixed Delirium (F05). Prioritizes immediate medical stabilization (STAT UA/culture for post-op UTI, stopping Beers Criteria diphenhydramine) and 1:1 hip fall safety.',
      },
      {
        id: 'close-c24-jargon',
        text: '"Her positive CAM and 4AT scores reflect acute transient encephalopathy driven by synergistic post-catheter urosepsis and central muscarinic blockade from diphenhydramine, meaning GABAergic benzodiazepine administration will exacerbate paradoxical agitation and suppress respiratory drive rather than resolve the underlying etiology."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Doctor, I am terrified for my mother—please stop speaking in medical jargon and just tell me if she is going to be okay!"',
        feedback:
          'Overly technical neuropharmacological jargon heightens family panic at the bedside instead of building clear partnership around reversing the medical causes of delirium.',
      },
      {
        id: 'close-c24-acquiescent',
        text: '"If seeing her this restless is too distressing tonight, we can give a low dose of IV Ativan so she rests quietly and arrange an inpatient psychiatric transfer right away, then check routine blood and urine tests once she settles in."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, please just help her sleep tonight." (Risks worsening delirium, respiratory depression, hip fall, and missed urosepsis on a psychiatric unit.)',
        feedback:
          'Administering lorazepam (contraindicated in non-alcohol-withdrawal delirium) and transferring a febrile post-op patient to psychiatry without treating UTI/anticholinergic toxicity puts her at life-threatening sepsis and fall risk.',
      },
    ],
  },
};
