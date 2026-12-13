import { ClinicalCase } from '../../types/clinical';

export const case07Ocd: ClinicalCase = {
  id: 'case-07-ocd',
  caseNumber: 7,
  title: '"I can\'t leave the house without checking the stove ten times"',
  difficulty: 'Foundational',
  estimatedMinutes: 15,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Obsessive-Compulsive Disorder vs. GAD, OCPD & Psychosis',
  chiefComplaint:
    '"I am exhausted and almost got fired for being late every day because I cannot leave my apartment without checking the stove and locks over and over."',
  patientProfile: {
    name: 'Samira Patel',
    age: 27,
    pronouns: 'she/her',
    occupation: 'UX Researcher',
    setting: 'Outpatient Behavioral Health Clinic — New Intake',
    vitals: {
      bp: '118/74 mmHg',
      hr: '80 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '128 lbs',
      bmi: '21.3',
    },
    initialMSE: {
      appearance: 'Neat casual sweater, dry chapped knuckles, looks embarrassed',
      behavior: 'Fidgets with phone, glances downward when mentioning checking behaviors',
      speech: 'Normal rate, soft and hesitant on intrusive thoughts',
      mood: '"Ashamed, exhausted, and trapped"',
      affect: 'Anxious, constricted, becomes visibly tense when discussing stove rituals',
      thoughtProcess: 'Linear, coherent, goal-directed',
      thoughtContent: 'Intrusive ego-dystonic harm/fire images; no delusions or homicidal intent',
      perceptions: 'Denies hallucinations; distinguishes internal intrusive images from external voices',
      cognition: 'Alert and oriented x4',
      insightJudgment: 'Good; fully recognizes beliefs/rituals are excessive and irrational',
    },
  },
  screeningTools: [
    {
      id: 'scr-c07-ybocs',
      toolName: 'Yale-Brown Obsessive Compulsive Scale',
      abbreviation: 'Y-BOCS',
      score: '26 / 40',
      severity: 'Severe OCD (range 24-31)',
      status: 'positive',
      keyFindings: [
        'Obsessions Subtotal 13/20: intrusive, ego-dystonic fire/harm imagery causing marked distress and work warnings',
        'Compulsions Subtotal 13/20: 3-4 hours/day checking stove knobs in sets of four, photographing dials, and re-locking doors',
        'Insight Item 11 = 0 (good insight): fully recognizes beliefs and rituals are irrational and unwanted',
      ],
      clinicalSignificance:
        'Establishes severe OCD with good insight (>1 hr/day threshold) and differentiates ego-dystonic rituals from OCPD and psychosis, guiding ERP therapy and OCD-target-dose SSRI.',
    },
    {
      id: 'scr-c07-ocir',
      toolName: 'Obsessive-Compulsive Inventory-Revised',
      abbreviation: 'OCI-R',
      score: '31 / 72',
      severity: 'Positive OCD screen (cutoff >= 21)',
      status: 'positive',
      keyFindings: [
        'Markedly elevated Checking subscale (repeating stove, appliance, and deadbolt checks 10+ times)',
        'Elevated Obsessing and Washing subscales (intrusive harm flashes and post-stove handwashing causing chapped knuckles)',
        'Low Hoarding and Ordering scores, contrasting with ego-syntonic perfectionism seen in OCPD',
      ],
      clinicalSignificance:
        'Corroborates checking, obsessing, and washing symptom clusters while excluding OCPD rigidity and providing a self-report metric to track ERP response.',
    },
    {
      id: 'scr-c07-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '9 / 27',
      severity: 'Mild secondary depressive distress (range 5-9)',
      status: 'borderline',
      keyFindings: [
        'Endorses fatigue, shame, and frustration from losing 3-4 hours/day and receiving work tardiness warnings',
        'Preserved mood reactivity and enjoyment at dinner or museums with friends once out of the apartment',
        'Item 9 (suicidal ideation) = 0: denies self-harm; intrusive harm thoughts carry zero violent intent',
      ],
      clinicalSignificance:
        'Identifies mild secondary demoralization without a primary Major Depressive Episode and confirms low suicide and violence risk prior to initiating OCD treatment.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-ocd-good-insight',
    keyRuleOutIds: ['dx-gad', 'dx-ocpd', 'dx-psychosis'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-ybocs',
      'wu-labs-tsh-cbc',
      'wu-cbt-erp',
      'wu-ssri-ocd-dose',
      'wu-psychoed-egodystonic',
    ],
    teachingSummary:
      'Samira meets DSM-5-TR criteria for Obsessive-Compulsive Disorder, With Good or Fair Insight (F42.2). She experiences recurrent, intrusive, ego-dystonic obsessional images of her apartment catching fire and harming her roommate/visiting parents, accompanied by 3+ hours/day of ritualized checking (tapping stove knobs in sets of four, photographing outlets, re-locking doors ten times) to neutralize anxiety. Unlike OCPD (ego-syntonic perfectionism/rigidity), Samira finds the rituals torturous and irrational (good insight). Unlike Psychotic Disorders, she has intact reality testing—no hallucinations or bizarre delusions—recognizing the images come from her own anxious mind. Unlike GAD, her anxiety centers on intrusive catastrophic imagery and neutralizing compulsions rather than realistic everyday worries. First-line treatment is CBT with Exposure and Response Prevention (ERP) and/or an SSRI titrated to OCD-effective target doses over 8–12 weeks.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-ocd-good-insight',
      name: 'Obsessive-Compulsive Disorder, With Good Insight',
      dsmCode: 'F42.2',
      category: 'Obsessive-Compulsive and Related Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-ocpd',
      name: 'Obsessive-Compulsive Personality Disorder',
      dsmCode: 'F60.5',
      category: 'Personality Disorders',
    },
    {
      id: 'dx-psychosis',
      name: 'Unspecified Psychotic Disorder / Schizophrenia Spectrum',
      dsmCode: 'F29',
      category: 'Schizophrenia Spectrum and Other Psychotic Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-ocd-obsessions',
      group: 'DSM-5-TR OCD Criteria',
      label: 'Recurrent intrusive, ego-dystonic images of house fire harming loved ones',
      linkedClueIds: ['clue-intrusive-fire'],
    },
    {
      id: 'crit-ocd-compulsions',
      group: 'DSM-5-TR OCD Criteria',
      label: 'Ritualized stove/lock checking, counting in fours, & photo reassurance to neutralize dread',
      linkedClueIds: ['clue-checking-rituals'],
    },
    {
      id: 'crit-ocd-time',
      group: 'DSM-5-TR OCD Criteria',
      label: 'Time-consuming (>1 hr/day): spends 3+ hours/day and receives work tardiness warnings',
      linkedClueIds: ['clue-3hrs-impairment'],
    },
    {
      id: 'crit-ocd-insight',
      group: 'Insight & Rule-Outs',
      label: 'Good insight: recognizes checking is irrational; no hallucinations/delusions (rules out Psychosis)',
      linkedClueIds: ['clue-good-insight', 'clue-no-psychosis'],
    },
    {
      id: 'crit-ruleout-ocpd-gad',
      group: 'Insight & Rule-Outs',
      label: 'Rituals are ego-dystonic and distressing (rules out OCPD) and distinct from real-life GAD worry',
      linkedClueIds: ['clue-egodystonic-not-ocpd'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Risk',
      label: 'Denies SI/HI; intrusive harm thoughts are feared obsessions, zero intent to harm (Low risk)',
      linkedClueIds: ['clue-no-si-hi'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-ybocs',
      label: 'Administer Yale-Brown Obsessive Compulsive Scale (Y-BOCS) to quantify baseline obsessions/compulsions',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Gold-standard clinician-rated measure for OCD symptom domains, insight, and tracking ERP/SSRI response.',
    },
    {
      id: 'wu-labs-tsh-cbc',
      label: 'Order baseline TSH, CBC, CMP, and Urine Drug Screen to exclude medical/substance contributors',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Standard baseline medical clearance prior to initiating high-dose SSRI pharmacotherapy.',
    },
    {
      id: 'wu-cbt-erp',
      label: 'Refer for CBT with Exposure and Response Prevention (ERP) targeting checking & reassurance rituals',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'First-line psychotherapy for OCD: gradually resists checking rituals while tolerating uncertainty.',
    },
    {
      id: 'wu-ssri-ocd-dose',
      label: 'Initiate first-line SSRI (e.g., Fluoxetine, Sertraline, or Fluvoxamine) with plan for higher OCD target dose & 8–12 wk trial',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'OCD typically requires higher SSRI dosing and longer duration (8–12 weeks) than depression or GAD.',
    },
    {
      id: 'wu-psychoed-egodystonic',
      label: 'Provide psychoeducation normalizing ego-dystonic intrusive thoughts (reduces shame, confirms safety)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Patients often fear intrusive harm images mean they are dangerous or psychotic; psychoeducation accelerates ERP engagement.',
    },
    {
      id: 'wu-antipsychotic-mono',
      label: 'Prescribe Risperidone 2 mg daily as primary treatment for bizarre fire thoughts',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated as monotherapy: patient has good insight and OCD obsessions, not psychosis; antipsychotics are only low-dose SSRI adjuncts in refractory OCD.',
    },
    {
      id: 'wu-reassure-photo-check',
      label: 'Advise patient to take video recordings of every stove knob daily so she can leave faster',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Countertherapeutic: filming or photographing the stove is a reassurance compulsion that worsens OCD long-term.',
    },
  ],
  questions: [
    // HPI & Symptoms (7)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in, Samira. What has been making it so hard to get out of your apartment lately?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'I just get stuck checking the stove and the front door lock over and over before I can leave.',
        open: 'Every morning takes forever. I turn off the stove—or honestly haven\'t even cooked—and still have to go back and check every knob ten times, unplug my toaster, and jiggle the deadbolt until it feels "just right." Yesterday I got a formal warning at work for being ninety minutes late again.',
      },
      revealedClues: [
        {
          id: 'clue-checking-rituals',
          label: 'Repetitive stove, appliance, and lock checking rituals until it feels "just right"',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Looks down nervously at her phone while admitting to receiving a formal tardiness warning.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & Checking Rituals',
      clinicalRationale:
        'Establishes repetitive checking compulsions and concrete occupational impairment.',
    },
    {
      id: 'q-hpi-time-duration',
      category: 'HPI & Symptoms',
      promptText:
        'How long has this been going on, and roughly how many hours a day are eaten up by checking or repeating things?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Ask her open-ended story first.',
      },
      responses: {
        guarded:
          'About two years getting worse, and easily three hours a day between mornings and bedtime.',
        open: 'It started mildly two years ago when I moved into my first apartment, and over the last six months it ballooned to three or four hours every single day—ninety minutes before work, another hour before bed, plus driving back mid-commute to recheck.',
      },
      revealedClues: [
        {
          id: 'clue-3hrs-impairment',
          label: 'Spends 3–4 hours/day on rituals (exceeds DSM-5-TR >1 hr/day threshold)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms DSM-5-TR Criterion B (time-consuming >1 hour/day or clinically significant distress/impairment).',
    },
    {
      id: 'q-hpi-intrusive-thoughts',
      category: 'HPI & Symptoms',
      promptText:
        'When people feel pulled to check things like that, there is often an unwanted thought or terrifying picture flashing through their mind—if you feel comfortable sharing, what goes through your head right before you check?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 54,
        hint: 'Build warm, non-judgmental rapport (54+) before asking about shameful intrusive imagery.',
      },
      responses: {
        guarded:
          'I just picture a fire starting if I miss something.',
        open: 'I am honestly ashamed to say this out loud... I get these graphic, horrible flashes in my head of the apartment exploding in flames and my roommate—or my parents when they visit—burning alive because I was careless. The image hits like a jolt, and the only way to turn down the panic is touching every knob in sets of four and taking a photo.',
      },
      revealedClues: [
        {
          id: 'clue-intrusive-fire',
          label: 'Ego-dystonic intrusive graphic images of apartment fire harming roommate/parents',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: ['dx-gad', 'dx-ocpd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Tense shoulders, whispers slightly when disclosing graphic intrusive images of loved ones in a fire.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Uncover Ego-Dystonic Intrusive Obsessions',
      clinicalRationale:
        'Patients frequently conceal intrusive harm imagery due to shame; empathetic normalization unlocks the core obsession-compulsion cycle.',
    },
    {
      id: 'q-hpi-insight-check',
      category: 'HPI & Symptoms',
      promptText:
        'In the moment when you go back for the ninth or tenth time, do you actually believe the stove is on—or part of you knows it is off yet still can\'t walk away?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Explore her checking behaviors first.',
      },
      responses: {
        guarded:
          'I know logically it is off—I am even staring at a photo of it on my phone—and I still feel forced to check.',
        open: 'I 100% know it is completely irrational! I can literally look at a timestamped photo of all four dials at zero on my phone, see with my own eyes that it is off, and my brain still screams "what if you somehow bumped it after taking the picture?" I hate how ridiculous it feels.',
      },
      revealedClues: [
        {
          id: 'clue-good-insight',
          label: 'Good insight: recognizes obsessions/compulsions are completely irrational despite dread',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: ['dx-psychosis'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Shakes her head in visible frustration while holding up her phone to describe the stove photos.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Assess Insight (Good Insight vs. Delusion)',
      clinicalRationale:
        'Evaluates DSM-5-TR OCD insight specifier ("with good or fair insight") and cleanly separates OCD from delusional/psychotic disorders.',
    },
    {
      id: 'q-hpi-ocpd-diff',
      category: 'HPI & Symptoms',
      promptText:
        'Outside of these safety rituals, are you someone who likes strict rules, lists, and perfectionism at work—or do these rituals feel completely unwanted and alien to how you want to live?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I hate every second of this. I am actually pretty relaxed about clutter and work—it is only these rituals.',
        open: 'I hate them—if I could wave a magic wand and never tap a stove knob again, I would do it in a heartbeat! Honestly my bedroom closet is messy and I am super flexible at work with UX teams; this is the exact opposite of enjoying being neat or controlling.',
      },
      revealedClues: [
        {
          id: 'clue-egodystonic-not-ocpd',
          label: 'Rituals are distressing and ego-dystonic; flexible/messy elsewhere (rules out OCPD)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: ['dx-ocpd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Ego-Dystonic OCD vs. Ego-Syntonic OCPD',
      clinicalRationale:
        'Classic differential: OCD obsessions/compulsions are ego-dystonic and distressing, whereas OCPD traits are ego-syntonic perfectionism/rigidity.',
    },
    {
      id: 'q-hpi-other-rituals',
      category: 'HPI & Symptoms',
      promptText:
        'Are there any other routines—like handwashing until skin cracks, counting, or avoiding sharp objects?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'A little extra handwashing after touching stove knobs, and counting to four.',
        open: 'I wash my hands extra times after touching the stove because I worry about residue catching fire—that is why my knuckles are chapped—and I count to four while locking up. No hoarding or hair-pulling.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Maps full Y-BOCS obsession/compulsion symptom profile and explains chapped knuckles noted on MSE.',
    },
    {
      id: 'q-hpi-leading-just-photo',
      category: 'HPI & Symptoms',
      promptText:
        'Since taking photos of the stove helps calm you down, have you tried taking a quick video of the knobs and locks every morning so you can trust yourself and leave?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'I already tried videos—it just made me watch the video five times in the hallway.',
        open: 'I tried that last month and it backfired terribly—instead of checking the stove ten times, I watched a two-minute video twenty times on the train and still walked back home.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Encouraging checking/recording reinforces the OCD compulsion-relief loop instead of response prevention.',
    },

    // Mood & Mania (3)
    {
      id: 'q-mood-depression',
      category: 'Mood & Mania',
      promptText:
        'Carrying three hours of rituals every day sounds exhausting—has it pulled your mood down into persistent depression or feeling like nothing is enjoyable?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'I feel discouraged and tired, though I still enjoy hanging out with friends once I am actually out.',
        open: 'Once I finally get past the front door and distract myself at dinner with friends or a museum, I genuinely laugh and enjoy myself. I feel worn down by OCD, not depressed all day.',
      },
      revealedClues: [
        {
          id: 'clue-no-mde',
          label: 'Preserved mood reactivity and enjoyment once away from home (rules out primary MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses comorbid MDD (common in OCD) and confirms primary driver is obsessive-compulsive anxiety.',
    },
    {
      id: 'q-mood-sleep-mania',
      category: 'Mood & Mania',
      promptText:
        'How is your sleep, and have you ever had periods of days where you barely slept and felt euphoric, hyper-energized, or reckless?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Sleep is okay once I finish checking; never felt euphoric or manic.',
        open: 'It takes extra time to finish my bedtime checks, then I sleep seven solid hours. Never had mania, racing speech, or decreased need for sleep.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Excludes bipolar spectrum prior to high-dose SSRI therapy.',
    },
    {
      id: 'q-mood-leading-ocd-quirk',
      category: 'Mood & Mania',
      promptText:
        'We all joke about being "a little OCD" about locking doors—do you think this is mostly just a quirky safety habit?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'A quirk doesn\'t cost three hours a day and almost get me fired.',
        open: 'I hate when people say "so OCD" about color-coding folders—spending three hours crying by your stove terrified your family will burn isn\'t a cute quirk.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Trivializing OCD as a quirky habit alienates patients already carrying intense stigma and shame.',
    },

    // Safety & Risk (4)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Living with these intrusive images and exhaustion can feel overwhelming—have you ever had thoughts of hurting yourself or wishing you weren\'t alive?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded: 'No, never. I just want my mornings back.',
        open: 'No, never any suicidal thoughts. I love my life and my friends—I just feel humiliated by how much time these thoughts steal.',
      },
      revealedClues: [
        {
          id: 'clue-no-si-hi',
          label: 'Denies SI, self-harm, and any actual desire/intent to harm family (ego-dystonic fears only)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Suicide & Harm Intent Assessment',
      clinicalRationale:
        'Mandatory safety screen plus clarifying that intrusive fire/harm images are ego-dystonic fears—never violent intent.',
    },
    {
      id: 'q-safety-harm-intent',
      category: 'Safety & Risk',
      promptText:
        'When you get those terrifying images of fire harming your roommate or parents, is there any part of you that wants that to happen, or is your fear 100% about accidentally failing to protect them?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-intrusive-thoughts'],
        hint: 'Uncover her intrusive images first before clarifying harm intent.',
      },
      responses: {
        guarded: '100% terrified of hurting them by accident—I love them.',
        open: 'Oh god, 100% terrified of failing to protect them! Seeing that image makes me physically sick because I would never hurt anyone in a million years. Hearing you ask it calmly actually makes me feel less like a monster.',
      },
      revealedClues: [],
      mseUpdate: 'Exhales audibly with visible relief when clinician distinguishes feared obsession from actual intent.',
      rubricWeight: 'critical',
      clinicalRationale:
        'CRITICAL distinction for clinicians: ego-dystonic harm obsessions reflect hyper-responsibility and carry zero violence risk—never confuse with homicidal ideation.',
    },
    {
      id: 'q-safety-means-past',
      category: 'Safety & Risk',
      promptText:
        'Have you ever had past self-harm or suicide attempts, and are there any firearms at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for SI first.',
      },
      responses: {
        guarded: 'No past attempts and no firearms.',
        open: 'Never any self-harm or attempts, and no firearms in our apartment.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents absence of historical risk and lethal means.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you motivated and anchored right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded: 'My parents, my roommate, and my UX career.',
        open: 'My parents, my close college friends, and my career in UX research—I really like my team and want to keep my job.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: supportive parents, friends, and career engagement',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms Low acute risk and strong treatment motivation.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q-psych-voices-reality',
      category: 'Psychosis & Trauma',
      promptText:
        'When those disturbing thoughts show up, do they sound like someone else\'s voice speaking to your ears from outside, or do you recognize them as your own anxious thoughts?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'They are definitely my own anxious thoughts inside my head, never outside voices.',
        open: 'Definitely my own overactive brain—never an outside voice, never hallucinations, and I never think anyone is planting thoughts in my head or spying on me.',
      },
      revealedClues: [
        {
          id: 'clue-no-psychosis',
          label: 'Denies auditory/visual hallucinations, thought insertion, or delusions (rules out Psychosis)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: ['dx-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates internal intrusive obsessions from auditory hallucinations or thought insertion.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you ever been through a house fire or traumatic event in your past?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never experienced a fire or trauma.',
        open: 'Never—no fires, no childhood trauma, no nightmares or flashbacks. Which is another reason why these fire images feel so irrational.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Excludes PTSD fire-trauma re-experiencing.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Do you believe an evil spirit is forcing you to tap the stove knobs four times?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'What? No! I know it is anxiety, not a demon.',
        open: 'No, not at all—asking me about evil spirits feels pretty stigmatizing when I am already scared people will think I am crazy.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing supernatural phrasing heightens fear of being labeled psychotic.',
    },

    // Medical & Substance (5)
    {
      id: 'q-med-substances',
      category: 'Medical & Substance',
      promptText:
        'How much caffeine, alcohol, cannabis, or other substances do you use—and do any of them change the checking urges?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'One coffee in the morning, occasional wine, no drugs or stimulants.',
        open: 'Just one small latte at 9 a.m., maybe one glass of wine on Saturdays, and zero cannabis, Adderall, or street drugs.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out stimulant-induced compulsive/stereotypic behavior.',
    },
    {
      id: 'q-med-physical-neuro',
      category: 'Medical & Substance',
      promptText:
        'Any recent infections, head injuries, thyroid symptoms, or abnormal lab work?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No infections or head injuries. Normal annual physical six months ago.',
        open: 'No head injuries, tics, or strep infections; my annual physical six months ago was healthy, though I haven\'t had a recent thyroid panel.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens medical/neurological mimics and confirms need for routine baseline TSH/CBC before SSRI.',
    },
    {
      id: 'q-med-meds-prior-tx',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any daily prescriptions or supplements, and have you ever tried therapy or medication for this before?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No meds. I tried regular talk therapy for two months last year and it didn\'t stop the checking.',
        open: 'No prescriptions or supplements. I tried general supportive talk therapy last year—my therapist just told me to journal about why I am anxious, which didn\'t help at all because I never learned ERP.',
      },
      revealedClues: [
        {
          id: 'clue-prior-talk-not-erp',
          label: 'Failed non-specific talk therapy previously; naive to CBT-ERP and SSRIs',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Highlights why standard supportive therapy fails OCD while specialized CBT-ERP succeeds.',
    },
    {
      id: 'q-med-dermatology-hands',
      category: 'Medical & Substance',
      promptText:
        'I noticed your knuckles look dry and chapped—are you using any prescription creams or seeing anyone for your hands?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just OTC lotion—it is from washing my hands after touching the stove.',
        open: 'Just drugstore moisturizer—no eczema meds, just raw skin from washing after stove checks.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Clinically correlates MSE skin observation with compulsion-driven washing.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Is your apartment stove gas or induction electric?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Gas... though when I stayed in an electric hotel room I still checked everything.',
        open: 'Gas, though honestly when I visit my parents\' electric stove I do the exact same checking—it is the OCD, not the stove type.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential environmental detail does not alter diagnosis or treatment.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family ever struggled with OCD, tics, severe anxiety, or repetitive checking?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My dad checks the garage door a few times, and my uncle had OCD.',
        open: 'Now that you mention it, my dad checks locks twice every night, and my paternal uncle had diagnosed OCD in his twenties that improved a lot on fluoxetine.',
      },
      revealedClues: [
        {
          id: 'clue-fam-ocd',
          label: 'Family history positive for OCD (paternal uncle responsive to fluoxetine)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Strong genetic heritability in OCD and familial SSRI response guide pharmacotherapy.',
    },
    {
      id: 'q-fam-roommate-accommodation',
      category: 'Psychosocial & Family',
      promptText:
        'Does your roommate know how much time you spend checking—do you ever ask her to verify the stove is off for you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 52,
        hint: 'Explore her checking rituals and build rapport (52+) first.',
      },
      responses: {
        guarded: 'Sometimes I text her from work to double-check the kitchen.',
        open: 'Yes, I text her twice a week from the train asking her to send me a picture of the stove. She tries to be nice, though I can tell she is getting frustrated.',
      },
      revealedClues: [
        {
          id: 'clue-reassurance-seeking',
          label: 'Reassurance-seeking texts to roommate (target for ERP response prevention)',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ocd-good-insight'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies interpersonal reassurance-seeking as a covert compulsion that must be faded in ERP.',
    },
    {
      id: 'q-fam-childhood-traits',
      category: 'Psychosocial & Family',
      promptText:
        'Did you ever notice smaller "just-right" habits or intrusive worries as a kid or teenager?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'A little bit around bedtime in middle school, checking my alarm clock.',
        open: 'Actually, around age twelve I had a phase of checking my alarm clock five times before bed, then it faded until I moved out on my own at twenty-five.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Bimodal onset (childhood/adolescence + early adulthood) is classic for OCD natural history.',
    },
    {
      id: 'q-fam-collab-plan',
      category: 'Psychosocial & Family',
      promptText:
        'What you are describing is textbook OCD—meaning those fire images are unwanted brain glitches, not who you are. How open are you to specialized Exposure and Response Prevention therapy and possibly an SSRI that targets OCD?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-intrusive-thoughts', 'q-hpi-insight-check'],
        minRapport: 58,
        hint: 'Uncover intrusive obsessions and good insight with trusting rapport (58+) before shared OCD framing.',
      },
      responses: {
        guarded: 'Hearing it isn\'t psychosis and that there is real therapy for it makes me want to start right away.',
        open: 'I am so relieved I could cry—knowing these scary images are classic OCD and not me losing my mind or being dangerous makes me 100% ready to try ERP and talk about starting fluoxetine like my uncle did.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'De-stigmatizing OCD psychoeducation builds immediate alliance for CBT-ERP and SSRI initiation.',
    },
  ],
  closingPrompt: {
    contextLabel: 'De-stigmatizing intrusive thoughts and aligning on exposure therapy',
    patientPushback:
      '"Honestly, those flashes of fire harming my roommate terrify me—what if they mean I am secretly dangerous or losing my mind? Wouldn\'t an antipsychotic stop the images faster than forcing myself not to check the stove?"',
    options: [
      {
        id: 'close-c07-therapeutic',
        text: '"Having unwanted images that go against everything you value is terrifying, and knowing they disgust you actually shows you are not dangerous or out of touch with reality. Specialized exposure therapy and a targeted daily medication retrain those false alarms safely."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Hearing that having those scary thoughts disgust me is proof I am safe—and that they are just false brain alarms—is such a relief. I am ready to try exposure therapy."',
        feedback:
          'Normalizes ego-dystonic intrusive obsessions without invalidation, explains clearly why intact insight rules out psychosis, and secures buy-in for CBT-ERP and OCD-target-dose SSRI therapy.',
      },
      {
        id: 'close-c07-dismissive',
        text: '"You are definitely not crazy, so stop worrying about harming anyone and just lock your door once in the morning without filming the stove, because letting yourself run late for work is only making these habits worse."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          '"If I could just lock the door once and walk away, I would not be here—it feels like you do not understand how real the dread feels."',
        feedback:
          'Minimizing compulsive checking as a simple habit ignores intense anxiety distress and ruptures therapeutic trust.',
      },
      {
        id: 'close-c07-acquiescent',
        text: '"Since those scary fire images are frightening you so much right now, we can start a low-dose antipsychotic to quiet your mind down quickly, and you can keep taking stove photos so you make it to work on time."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, thank you—having something to knock out the thoughts and keeping my photo routine feels safer right now." (Reinforces checking compulsions and exposes patient to unnecessary antipsychotic side effects.)',
        feedback:
          'Antipsychotic monotherapy is contraindicated for OCD with good insight, and encouraging stove photos reinforces reassurance compulsions.',
      },
    ],
  },
};
