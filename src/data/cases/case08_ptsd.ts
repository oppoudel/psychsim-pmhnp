import { ClinicalCase } from '../../types/clinical';

export const case08Ptsd: ClinicalCase = {
  id: 'case-08-ptsd',
  caseNumber: 8,
  title: '"I freeze up and get nightmares every time I hear sirens"',
  difficulty: 'Foundational',
  estimatedMinutes: 15,
  timeBudgetMinutes: 20,
  clinicalDomainTag: 'Trauma- and Stressor-Related Disorders',
  chiefComplaint:
    '"Ever since the highway wreck five months ago, I freeze up when I hear sirens, barely sleep, and wake up drenched in sweat."',
  patientProfile: {
    name: 'Marcus Vance',
    age: 36,
    pronouns: 'he/him',
    occupation: 'Emergency Medical Technician (currently on modified desk duty)',
    setting: 'Outpatient Behavioral Health Clinic — Initial Evaluation',
    vitals: {
      bp: '134/84 mmHg',
      hr: '88 bpm',
      rr: '18/min',
      temp: '98.5°F (36.9°C)',
      spo2: '99% RA',
      weight: '194 lbs',
      bmi: '26.3',
    },
    initialMSE: {
      appearance: 'Neat flannel shirt and jeans, fatigued, faint dark circles under eyes',
      behavior: 'Sits with back to the wall facing the door; shoulders tense, startles briefly at hallway door click',
      speech: 'Measured, slightly clipped, normal rate and volume',
      mood: '"On edge and wrung out"',
      affect: 'Constricted, guarded, tense; briefly tearful when discussing the collision',
      thoughtProcess: 'Linear, coherent, goal-directed',
      thoughtContent: 'Preoccupied with survivor guilt and safety; denies overt delusions',
      perceptions: 'Denies frank hallucinations; describes vivid sensory flashbacks triggered by sirens',
      cognition: 'Alert and oriented x4; reports distractibility and poor short-term recall from sleep loss',
      insightJudgment: 'Fair; recognizes trauma link to symptoms but minimizing evening alcohol use',
    },
  },
  screeningTools: [
    {
      id: 'scr-c08-pcl5',
      toolName: 'PTSD Checklist for DSM-5',
      abbreviation: 'PCL-5',
      score: '58 / 80',
      severity: 'Severe PTSD symptom burden (cutoff >= 33)',
      status: 'positive',
      keyFindings: [
        'Elevated across all 4 DSM-5-TR clusters: intrusion (nightmares, siren flashbacks), avoidance (I-95, EMS peers), negative cognitions/mood (survivor guilt, numbing), and arousal (hypervigilance, startle, insomnia)',
        'Symptoms have persisted for 5 months since the fatal I-95 collision (>1 month duration threshold)',
        'Marked occupational impairment requiring transfer from ambulance duty to modified desk work',
      ],
      clinicalSignificance:
        'Confirms clinically significant PTSD across all symptom clusters, rules out Acute Stress Disorder given the 5-month course, and establishes a baseline for tracking trauma-focused therapy and SSRI response.',
    },
    {
      id: 'scr-c08-pcptsd5',
      toolName: 'Primary Care PTSD Screen for DSM-5',
      abbreviation: 'PC-PTSD-5',
      score: '5 / 5',
      severity: 'Positive trauma screen (cutoff >= 3)',
      status: 'positive',
      keyFindings: [
        'Criterion A trauma confirmed: witnessed fatal trapped-driver highway collision 5 months ago',
        'Endorses all 5 screen items: trauma nightmares, avoidance of highway/crew, constant hypervigilance, emotional detachment, and persistent survivor guilt',
        'Positive trauma distress is accompanied by passive suicidal wishes on sleepless nights without active intent or plan',
      ],
      clinicalSignificance:
        'Rapidly differentiates posttraumatic pathology from primary MDD or GAD and prompts structured safety planning around off-site firearm storage.',
    },
    {
      id: 'scr-c08-auditc',
      toolName: 'Alcohol Use Disorders Identification Test-Consumption',
      abbreviation: 'AUDIT-C',
      score: '6 / 12',
      severity: 'Positive hazardous drinking screen (male cutoff >= 4)',
      status: 'positive',
      keyFindings: [
        'Pours 3 to 4 strong whiskeys most evenings for the past 2 months to suppress nightmares and fall asleep',
        'Strictly evening home use after his son is asleep; denies daytime drinking, morning tremors, or withdrawal over a 3-day alcohol-free weekend',
        'No pre-trauma heavy drinking history; alcohol escalation followed post-collision insomnia and hyperarousal',
      ],
      clinicalSignificance:
        'Identifies secondary alcohol self-medication worsening REM sleep fragmentation and warns clinicians to avoid benzodiazepines while addressing evening whiskey tapering.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-ptsd',
    keyRuleOutIds: ['dx-asd', 'dx-mdd', 'dx-aud'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-pcl5-audit',
      'wu-trauma-therapy',
      'wu-ssri-prazosin',
      'wu-alcohol-reduction',
      'wu-safety-plan',
    ],
    teachingSummary:
      'Marcus meets full DSM-5-TR criteria for Posttraumatic Stress Disorder (F43.10): Criterion A direct exposure to a fatal highway collision 5 months ago (>1 month duration rules out Acute Stress Disorder), Criterion B intrusion (nightmares, flashbacks to sirens), Criterion C avoidance (refusing highways and driving past the interchange), Criterion D negative alterations in cognition/mood (survivor guilt, emotional numbness), and Criterion E hyperarousal (exaggerated startle, hypervigilance, insomnia). He uses evening whiskey to suppress nightmares without physiologic withdrawal, warranting trauma-focused psychotherapy (CPT/PE), first-line SSRI +/- prazosin, alcohol harm reduction, and avoiding benzodiazepines.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-ptsd',
      name: 'Posttraumatic Stress Disorder',
      dsmCode: 'F43.10',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-asd',
      name: 'Acute Stress Disorder',
      dsmCode: 'F43.0',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-aud',
      name: 'Alcohol Use Disorder, Mild-Moderate',
      dsmCode: 'F10.10',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-gad',
      name: 'Generalized Anxiety Disorder',
      dsmCode: 'F41.1',
      category: 'Anxiety Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-ptsd-a',
      group: 'Criterion A & Timeline (> 1 month)',
      label: 'Direct exposure to fatal motor vehicle collision 5 months ago',
      linkedClueIds: ['clue-trauma-event', 'clue-5mo-duration'],
    },
    {
      id: 'crit-ptsd-b',
      group: 'Criterion B (Intrusion)',
      label: 'Recurrent trauma nightmares and sensory flashbacks triggered by sirens',
      linkedClueIds: ['clue-nightmares', 'clue-flashbacks'],
    },
    {
      id: 'crit-ptsd-c',
      group: 'Criterion C (Avoidance)',
      label: 'Avoids highways, accident corridor, and former ambulance crew',
      linkedClueIds: ['clue-avoidance-driving'],
    },
    {
      id: 'crit-ptsd-d',
      group: 'Criterion D (Negative Cognitions & Mood)',
      label: 'Persistent self-blame ("survivor guilt") and emotional detachment from family',
      linkedClueIds: ['clue-survivor-guilt', 'clue-detachment'],
    },
    {
      id: 'crit-ptsd-e',
      group: 'Criterion E (Hyperarousal)',
      label: 'Exaggerated startle, hypervigilance, irritability, and severe insomnia',
      linkedClueIds: ['clue-hyperarousal'],
    },
    {
      id: 'crit-substance',
      group: 'Comorbidity & Safety',
      label: 'Evening whiskey self-medication (3-4 pours/night) without physiological withdrawal',
      linkedClueIds: ['clue-whiskey-sleep'],
    },
    {
      id: 'crit-safety-si',
      group: 'Comorbidity & Safety',
      label: 'Assessed passive SI, absence of intent/plan, firearm storage, and protective factors',
      linkedClueIds: ['clue-passive-si', 'clue-means-safe', 'clue-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-pcl5-audit',
      label: 'Administer PCL-5 (PTSD symptom severity) and AUDIT-C alcohol screen with baseline CMP/GGT',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Quantifies baseline PTSD symptom clusters across treatment and objectively screens evening alcohol consumption and hepatic function.',
    },
    {
      id: 'wu-trauma-therapy',
      label: 'Refer for trauma-focused psychotherapy (Cognitive Processing Therapy or Prolonged Exposure)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'First-line gold-standard treatment for PTSD; directly addresses avoidance, trauma memory processing, and distorted survivor guilt.',
    },
    {
      id: 'wu-ssri-prazosin',
      label: 'Initiate first-line SSRI (Sertraline) and consider Prazosin at bedtime for trauma nightmares',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Sertraline and paroxetine are FDA-approved first-line pharmacotherapy for PTSD; prazosin targets alpha-1 adrenergic hyperarousal and nightmares.',
    },
    {
      id: 'wu-alcohol-reduction',
      label: 'Provide motivational counseling and concrete plan to taper evening whiskey while treating sleep',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Alcohol fragments REM sleep, worsens nightmares/rebound anxiety, and creates CNS depression risk with sedating medications.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Develop Stanley-Brown Safety Plan (including safe firearm lockbox verification) and 2-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Addresses passive SI, survivor guilt, and impulsive anger while reinforcing safe gun storage and close clinical follow-up.',
    },
    {
      id: 'wu-benzo-prn',
      label: 'Prescribe Alprazolam (Xanax) 1 mg PRN for siren triggers and nighttime sleep',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated in PTSD: benzodiazepines impair fear extinction needed for trauma therapy, worsen long-term PTSD symptoms, and pose fatal overdose risk with whiskey.',
    },
    {
      id: 'wu-cisd-only',
      label: 'Recommend a single-session Critical Incident Stress Debriefing and discharge from clinic',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Single-session psychological debriefing is ineffective for established 5-month PTSD and can worsen distress without ongoing evidence-based care.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in, Marcus. In your own words, what has life been like for you over the last few months?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Rough, honestly. Ever since an accident call five months ago, I have not slept right and I am stuck on desk duty at the station.',
        open: 'It feels like my nervous system never turned off after a bad highway pileup five months ago. I jump at every loud sound, I cannot get behind the wheel of an ambulance without locking up, and I dread going to sleep.',
      },
      revealedClues: [
        {
          id: 'clue-5mo-duration',
          label: '5-month persistent post-traumatic symptoms (>1 month rules out Acute Stress Disorder)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: ['dx-asd'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Jaw tightens slightly; keeps eyes tracking toward the hallway window when mentioning sirens.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended HPI & 5-Month Timeline',
      clinicalRationale:
        'Establishing the 5-month duration immediately distinguishes PTSD (>1 month) from Acute Stress Disorder (3 days to 1 month).',
    },
    {
      id: 'q-hpi-nightmares',
      category: 'HPI & Symptoms',
      promptText:
        'Tell me more about what happens when you try to sleep—what wakes you up at night?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Start with the open-ended HPI first.',
      },
      responses: {
        guarded:
          'Bad dreams about the crash. I wake up sweating and my heart hammering.',
        open: 'Almost every night I dream I am back in the rain trying to pry a crumpled car door open, hearing metal groaning and sirens screaming. I bolt upright soaked in sweat around 2 a.m., convinced I am still on the shoulder of I-95.',
      },
      revealedClues: [
        {
          id: 'clue-nightmares',
          label: 'Recurrent distressing trauma nightmares with autonomic arousal',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents Criterion B2 (recurrent distressing dreams related to the traumatic event) and nocturnal hyperarousal.',
    },
    {
      id: 'q-hpi-functioning',
      category: 'HPI & Symptoms',
      promptText:
        'How have these symptoms affected your work as an EMT and your day-to-day routine?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I asked to move to station paperwork two months ago because I froze on a routine call.',
        open: 'Two months ago another rig rolled up with sirens wailing and I literally froze on the curb, unable to grab my jump bag. My chief put me on desk paperwork. Even at the grocery store, I scan exits and snap at people if they bump my cart.',
      },
      revealedClues: [
        {
          id: 'clue-functional-impairment',
          label: 'Occupational impairment (froze on duty; moved to desk duty)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes DSM-5-TR Criterion G (clinically significant distress or impairment in occupational and social functioning).',
    },
    {
      id: 'q-hpi-pretrauma-baseline',
      category: 'HPI & Symptoms',
      promptText:
        'Before that collision five months ago, had you ever struggled with panic, chronic worry, or nightmares like this?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No. I did seven years on the truck without anything like this.',
        open: 'Never. I loved being an EMT for seven years—high-pressure calls gave me focus, and I slept like a rock until that night in the rain.',
      },
      revealedClues: [
        {
          id: 'clue-clear-onset',
          label: 'No pre-trauma anxiety or depressive history; abrupt onset post-collision',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: ['dx-gad'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirming a healthy pre-trauma baseline helps distinguish PTSD from pre-existing Generalized Anxiety Disorder.',
    },
    {
      id: 'q-hpi-leading-burnout',
      category: 'HPI & Symptoms',
      promptText:
        'First responders get worn out after a few years—so isn\'t this mostly normal job burnout that just needs a vacation?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Maybe. Everybody tells me to just take a week off and shake it off.',
        open: 'No, I took two weeks off right after and it got worse. Burnout does not make you drop to the floor when a fire truck passes your house.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing PTSD as ordinary burnout invalidates trauma-related neurobiological symptoms and damages trust with first responders.',
    },

    // Mood & Mania (4)
    {
      id: 'q-mood-guilt',
      category: 'Mood & Mania',
      promptText:
        'You mentioned feeling wrung out—what kinds of thoughts run through your head about the wreck or about yourself right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Ask about his overall story before probing trauma-related guilt.',
      },
      responses: {
        guarded:
          'Mostly that I should have worked faster. It is hard to look at myself the same way.',
        open: 'I keep replaying every second—thinking if I had reached the passenger window thirty seconds earlier, that kid might have lived. I feel broken, like a coward who let his partner and that family down.',
      },
      revealedClues: [
        {
          id: 'clue-survivor-guilt',
          label: 'Persistent distorted self-blame and survivor guilt ("coward who let them down")',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Eyes glisten and shoulders slump forward as he describes replaying the rescue.',
      rubricWeight: 'high',
      clinicalRationale:
        'Captures PTSD Criterion D2/D3 (persistent negative beliefs about oneself and distorted blame of self regarding the traumatic event).',
    },
    {
      id: 'q-mood-anhedonia-detachment',
      category: 'Mood & Mania',
      promptText:
        'Outside of work, how has your mood been with things you used to enjoy, or feeling close to people you care about?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I feel kind of numb. I still coach my son\'s Saturday soccer when I can, though I feel far away.',
        open: 'I feel like there is thick glass between me and everyone else. I still show up for my son\'s soccer practices and laugh occasionally with him, so it is not pure sadness—it is more like I am shut down and numb.',
      },
      revealedClues: [
        {
          id: 'clue-detachment',
          label: 'Emotional numbing & estrangement from others while retaining some situational responsiveness',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Detachment and restricted positive emotion fit PTSD Criterion D6/D7, whereas retained responsiveness with his son helps distinguish from severe primary MDE.',
    },
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had periods lasting several days where you felt unusually wired, needed almost no sleep, or acted impulsively without feeling tired?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never. When I do not sleep now, I feel exhausted all day.',
        open: 'No, never anything like that. When I get three hours of sleep now, my brain feels like gravel—nothing energized about it.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out bipolar spectrum disorder before considering SSRI pharmacotherapy.',
    },
    {
      id: 'q-mood-irritability',
      category: 'Mood & Mania',
      promptText:
        'Have you noticed yourself having a shorter fuse or getting angry more easily than you used to?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Yeah, small things set me off lately, which I hate.',
        open: 'Yeah, my patience is paper-thin. Last week my wife dropped a pan in the kitchen and I barked at her before I even knew what was happening. Then I felt awful for hours.',
      },
      revealedClues: [
        {
          id: 'clue-irritability',
          label: 'Irritable behavior and verbal outbursts triggered by sudden noise',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses Criterion E1 (irritable behavior and angry outbursts with little or no provocation).',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Carrying that kind of guilt and exhaustion every day is heavy. Have you had thoughts that you would be better off dead or thoughts of ending your life?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      responses: {
        guarded:
          'Sometimes I think I should have been the one who died in that wreck, not him. I would not actually kill myself, though.',
        open: 'Honestly, a couple bad nights when I could not sleep I thought, "Why did I walk away and that twenty-year-old did not?" and wished I had not woken up. It scares me when that crosses my mind.',
      },
      revealedClues: [
        {
          id: 'clue-passive-si',
          label: 'Passive suicidal ideation tied to survivor guilt ("wished I had not woken up")',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Looks down at his knuckles and exhales slowly while acknowledging passive thoughts.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Suicide Risk & Survivor Guilt Screen',
      clinicalRationale:
        'PTSD carries markedly elevated suicide risk, especially when coupled with survivor guilt and alcohol use. Direct, empathetic screening is essential.',
    },
    {
      id: 'q-safety-intent-plan',
      category: 'Safety & Risk',
      promptText:
        'Thank you for trusting me with that. Have those thoughts ever become a plan, or an urge or intent to act on them?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for suicidal ideation before asking about intent or plan.',
      },
      responses: {
        guarded: 'No plan, no intent. I do not want to die—I just want my head to quiet down.',
        open: 'No, never a plan and no intention of doing anything. Even when the guilt hits hard at night, I know I want to be here—I just want the memories to stop ambushing me.',
      },
      revealedClues: [
        {
          id: 'clue-no-plan-intent',
          label: 'Denies active intent, specific plan, or preparatory behavior',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Stratifies acute risk by confirming absence of active suicidal intent or plan.',
    },
    {
      id: 'q-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Have you ever tried to harm yourself in the past, and do you keep any firearms or weapons at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Assess suicidal ideation first before inquiring about lethal means.',
      },
      responses: {
        guarded:
          'Never tried to hurt myself. I have an old hunting shotgun locked in a safe at my dad\'s house.',
        open: 'No past attempts or self-harm ever. I sold my handgun two years ago, and my deer shotgun stays locked in my father\'s gun safe forty minutes away—nothing is in our house.',
      },
      revealedClues: [
        {
          id: 'clue-means-safe',
          label: 'No prior attempts; no firearms kept inside home (shotgun stored off-site in locked safe)',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies absence of immediate lethal means in the home, a key determinant for safe outpatient management.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded and fighting through the worst nights right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Explore protective factors after assessing ideation.',
      },
      responses: {
        guarded: 'My boy, Leo, and my wife. I would never leave them.',
        open: 'My seven-year-old son, Leo, and my wife Maya. Leo still asks me to tie his cleats every Saturday, and I promised myself I would get help before this ruins our family.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective factors: 7-year-old son, supportive spouse, treatment motivation',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies protective anchors to incorporate into the collaborative safety plan.',
    },
    {
      id: 'q-safety-violence',
      category: 'Safety & Risk',
      promptText:
        'When your temper flares or you feel cornered, have you ever felt close to hurting anyone else or getting physical?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never. I just snap verbally or walk into the garage to cool down.',
        open: 'Never physical—not with Maya, Leo, or anyone at work. When I feel my chest boiling over, I walk outside onto the porch until my pulse drops.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for risk of physical aggression given irritability and hyperarousal.',
    },

    // Psychosis & Trauma (6)
    {
      id: 'q-trauma-event',
      category: 'Psychosis & Trauma',
      promptText:
        'Without forcing you to relive every detail, what happened during that collision five months ago that still hits you hardest?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Open the HPI before gently asking about the index trauma.',
      },
      responses: {
        guarded:
          'A tractor-trailer jackknifed in freezing rain on I-95. We pulled up first, and I could not get the trapped driver out in time.',
        open: 'We were first on scene for a multi-car pileup on I-95 in freezing rain. A young driver was pinned under a crumpled dash while fuel was leaking, and I held his hand for ten minutes waiting for the jaws of life—he coded right in front of me before we could extricate him.',
      },
      revealedClues: [
        {
          id: 'clue-trauma-event',
          label: 'Criterion A trauma: direct exposure to fatal trapped-driver collision 5 months ago',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Trauma-Informed Criterion A Exploration',
      clinicalRationale:
        'Confirms DSM-5-TR Criterion A exposure to actual death/serious injury using trauma-informed pacing rather than forceful interrogation.',
    },
    {
      id: 'q-trauma-flashbacks',
      category: 'Psychosis & Trauma',
      promptText:
        'You mentioned freezing when you hear sirens—what is happening inside your mind and body in those moments?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-trauma-event'],
        hint: 'Establish the index trauma first.',
      },
      responses: {
        guarded:
          'My chest locks up and for a few seconds it feels like I am right back on the highway.',
        open: 'It is not just remembering—for ten or fifteen seconds I smell diesel and wet asphalt, my vision tunnels, and I feel like I am standing in the rain on I-95 again until someone taps my shoulder.',
      },
      revealedClues: [
        {
          id: 'clue-flashbacks',
          label: 'Dissociative flashbacks triggered by sirens with sensory re-experiencing',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Flashbacks & Physiological Cue Reactivity',
      clinicalRationale:
        'Distinguishes true dissociative flashbacks (Criterion B3) and physiological cue reactivity (B5) from ordinary distressing memories.',
    },
    {
      id: 'q-trauma-avoidance',
      category: 'Psychosis & Trauma',
      promptText:
        'What places, conversations, or parts of your routine do you find yourself steering clear of since the wreck?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I stay off the interstate and take back roads everywhere.',
        open: 'I add thirty minutes to every drive taking back roads so I never cross that I-95 exit. I stopped hanging out with my old shift crew too, because hearing work stories brings the whole night right back.',
      },
      revealedClues: [
        {
          id: 'clue-avoidance-driving',
          label: 'Persistent avoidance of I-95 highway, driving routes, and EMS peers',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents Criterion C (effortful avoidance of external reminders and trauma-related conversations).',
    },
    {
      id: 'q-trauma-hypervigilance',
      category: 'Psychosis & Trauma',
      promptText:
        'I noticed you chose the seat facing the door today—are you feeling on guard like that most places you go?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Yeah, I always watch doors and jump when someone walks up behind me.',
        open: 'Everywhere. In restaurants I need my back to the wall, I check the driveway three times a night, and if a car backfires or a door slams I nearly jump out of my skin.',
      },
      revealedClues: [
        {
          id: 'clue-hyperarousal',
          label: 'Marked hypervigilance, scanning exits, and exaggerated startle response',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Uses real-time MSE observation empathetically to confirm Criterion E3 (hypervigilance) and E4 (exaggerated startle).',
    },
    {
      id: 'q-trauma-psychosis-screen',
      category: 'Psychosis & Trauma',
      promptText:
        'Outside of those siren flashbacks, do you ever hear voices speaking to you when nobody is around, or feel like people are watching or plotting against you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, no voices or anything like that.',
        open: 'No, never voices commenting on me or beliefs that anyone is out to get me. It is strictly memories and sounds from that crash replaying.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Distinguishes trauma-related sensory re-experiencing from primary psychotic hallucinations or persecutory delusions.',
    },
    {
      id: 'q-trauma-graphic-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Walk me through every graphic detail of what his injuries looked like when he died—you need to face it head-on right now.',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -15,
      unlockConditions: {
        requiredQuestionIds: ['q-trauma-event'],
        hint: 'Only possible after the trauma event is mentioned.',
      },
      responses: {
        guarded:
          'I am not doing that right now. Look, let\'s just move on.',
        open: 'Hey—slow down. Pushing me to describe the body in detail on day one just makes my chest lock up and makes me want to walk out.',
      },
      revealedClues: [],
      mseUpdate: 'Freezes upright, grips chair arms tightly, and breathes rapidly for several seconds.',
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Forcing graphic exposure during an initial intake violates trauma-informed care, risks acute re-traumatization, and ruptures rapport.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-alcohol',
      category: 'Medical & Substance',
      promptText:
        'When sleep and nightmares are that brutal, people often try anything to shut their brain off—have you been using alcohol, cannabis, or sleep aids?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 4,
      unlockConditions: {
        minRapport: 52,
        hint: 'Build moderate rapport (52+) so he feels safe disclosing self-medication.',
      },
      responses: {
        guarded:
          'I have a couple drinks at night sometimes to fall asleep faster.',
        open: 'Yeah, honestly—for the last two months I pour three or four strong whiskeys most nights after Leo goes to bed just so I pass out without dreaming. I do not drink in the daytime or at work, and I never drank like this before the wreck.',
      },
      revealedClues: [
        {
          id: 'clue-whiskey-sleep',
          label: 'Self-medicating nightmares with 3-4 pours of whiskey nightly for 2 months',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-ptsd', 'dx-aud'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Alcohol Self-Medication Assessment',
      clinicalRationale:
        'Uncovers trauma-driven evening whiskey use, which fragments REM sleep, worsens PTSD, and contraindicates benzodiazepine prescribing.',
    },
    {
      id: 'q-med-withdrawal-screen',
      category: 'Medical & Substance',
      promptText:
        'On mornings when you skip drinking the night before, do your hands shake, do you sweat, or have you ever needed a morning drink to steady yourself?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-med-alcohol'],
        hint: 'Ask about alcohol use first.',
      },
      responses: {
        guarded: 'No shakes or morning drinks. Just groggy.',
        open: 'No shakes, no sweating, and I never touch alcohol before evening—I went three days without a drink last weekend at my parents\' house and felt fine physically, just wide awake with nightmares.',
      },
      revealedClues: [
        {
          id: 'clue-no-withdrawal',
          label: 'No alcohol withdrawal, morning drinking, or daytime craving (secondary coping use)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses physiological dependence/withdrawal severity and clarifies primary PTSD vs. severe primary Alcohol Use Disorder.',
    },
    {
      id: 'q-med-medical-tbi',
      category: 'Medical & Substance',
      promptText:
        'Were you physically injured or knocked out during that call, and do you take any prescriptions or heavy caffeine right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No head injury, no meds. Two cups of coffee in the morning.',
        open: 'No physical trauma or concussion on that call, no regular prescriptions, and I cut coffee off by noon. Just occasional ibuprofen for my back.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out mild TBI, medication-induced insomnia, or excessive stimulant/caffeine contributors.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What brand of pillow and mattress firmness do you have on your bed at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -3,
      responses: {
        guarded: 'Uh, a medium mattress? Not sure why that matters.',
        open: 'Just a regular queen mattress from a few years ago. I do not think a new pillow is going to stop highway nightmares.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential sleep-hygiene trivia wastes valuable diagnostic time in a trauma evaluation.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-spouse',
      category: 'Psychosocial & Family',
      promptText:
        'How is Maya handling all of this with you—what does she notice at home?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'She is worried about me and tired of me waking up yelling.',
        open: 'She is patient, honestly—she is the one who pushed me to book this visit after I woke up swinging at nothing last week. She says I feel miles away, and I want to be present for her again.',
      },
      revealedClues: [
        {
          id: 'clue-collateral-spouse',
          label: 'Supportive spouse Maya noticed nocturnal thrashing and emotional distance',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ptsd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Evaluates interpersonal impact and identifies spouse as an ally for recovery and collateral monitoring.',
    },
    {
      id: 'q-fam-prior-history',
      category: 'Psychosocial & Family',
      promptText:
        'Does anyone in your family have a history of depression, anxiety, or substance problems, and have you ever been through earlier traumas before becoming an EMT?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My dad had a bit of a temper, and no major traumas growing up.',
        open: 'My dad drank too much after his factory closed when I was a teenager, which actually makes me uncomfortable seeing myself pour whiskey lately. Growing up was otherwise stable.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies familial alcohol vulnerability—an important factor supporting early alcohol harm reduction.',
    },
    {
      id: 'q-fam-treatment-goals',
      category: 'Psychosocial & Family',
      promptText:
        'If we put together a plan today, how would you feel about trauma-focused counseling or medication so you can sleep and eventually decide about returning to the rig?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        minRapport: 55,
        hint: 'Build strong rapport (55+) before exploring readiness for trauma therapy.',
      },
      responses: {
        guarded:
          'I am skeptical of talking about it, honestly, but I will try something if it stops the nightmares.',
        open: 'I used to think therapy meant sitting around crying, which sounded useless—but if there is structured training to stop my brain from hijacking me at sirens and help me sleep without whiskey, I am ready to put in the work.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses readiness and frames evidence-based trauma-focused therapy (CPT/PE) in practical, skill-oriented language.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Recovery therapy readiness, alcohol tapering, and sleep safety',
    patientPushback:
      '"Look, I am an EMT—I do not want to sit in a chair reliving that highway wreck every week. Why cannot you just prescribe Xanax for the siren triggers so I can sleep without touching the whiskey?"',
    options: [
      {
        id: 'close-c08-therapeutic',
        text: '"You have carried a heavy load since that wreck, and dreading reliving it makes sense. Quick sedatives can lock alarm triggers in place and mix dangerously with whiskey, whereas targeted nightmare medication and structured recovery skills help your nervous system reset."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay, knowing those sedatives actually keep the alarm stuck—and that there is a medication just for the nightmares plus practical skills—makes me way more open to trying this without the whiskey."',
        feedback:
          'Respects his occupational identity, explains why benzodiazepines undermine PTSD fear extinction and pose overdose risk with alcohol, and aligns on SSRI/prazosin, CPT/PE, alcohol taper, and firearm safety.',
      },
      {
        id: 'close-c08-jargon',
        text: '"Benzodiazepines impair fear-extinction learning across amygdala-prefrontal circuitry and worsen long-term hyperarousal trajectories, while combining GABAergic sedatives with evening ethanol risks respiratory depression, making alpha-one adrenergic blockade and cognitive processing protocols clinically mandatory."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Doc, I run medical calls, not brain labs—you are throwing big words at me instead of telling me how I am supposed to sleep tonight."',
        feedback:
          'Neurobiological jargon alienates a distressed first responder and fails to build practical buy-in for trauma-focused care.',
      },
      {
        id: 'close-c08-acquiescent',
        text: '"Because keeping your job and getting off desk duty matters most right now, I can prescribe a small supply of Xanax for siren shifts and bad nights as long as you promise to pour out the whiskey first."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Alright, thanks—having Xanax on standby will at least knock me out tonight." (Risks lethal CNS depression with whiskey and worsens long-term hyperarousal avoidance.)',
        feedback:
          'Prescribing benzodiazepines in PTSD with evening whiskey self-medication impairs fear extinction, worsens long-term symptoms, and creates serious respiratory depression risk.',
      },
    ],
  },
};
