import { ClinicalCase } from '../../types/clinical';

export const case19OpioidUseDisorder: ClinicalCase = {
  id: 'case-19-opioid-use-disorder',
  caseNumber: 19,
  title: '"My pain pills ran out early and I can\'t get through my shifts without them"',
  difficulty: 'Intermediate',
  estimatedMinutes: 16,
  timeBudgetMinutes: 22,
  clinicalDomainTag: 'Opioid Use Disorder & Harm Reduction',
  chiefComplaint:
    '"My oxycodone ran out a week early and my ortho doctor cut me off—I ache everywhere and just need something to get through my construction shifts."',
  patientProfile: {
    name: 'Ray Delgado',
    age: 39,
    pronouns: 'he/him',
    occupation: 'Commercial Framing Carpenter',
    setting: 'Outpatient Primary Care / Behavioral Health Bridge Clinic — Walk-In',
    vitals: {
      bp: '144/88 mmHg',
      hr: '98 bpm',
      rr: '18/min',
      temp: '98.8°F (37.1°C)',
      spo2: '99% RA',
      weight: '182 lbs',
      bmi: '25.4',
    },
    initialMSE: {
      appearance: 'Carhartt work jacket, boots, light facial diaphoresis, frequent yawning',
      behavior: 'Restless, shifts knees repeatedly, rubs lower back/legs, mildly guarded initially',
      speech: 'Normal rate, slightly strained, impatient tone when hurting',
      mood: '"Miserable and aching"',
      affect: 'Dysphoric, anxious, physically uncomfortable',
      thoughtProcess: 'Linear, goal-directed, focused on stopping withdrawal pain',
      thoughtContent:
        'Preoccupied with opioid withdrawal relief and keeping construction job; denies suicidal intent or delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; mild restlessness impairs patience',
      insightJudgment:
        'Fair; recognizes pill escalation is out of control, initially hopes for short-term refill before learning MOUD options',
    },
  },
  screeningTools: [
    {
      id: 'scr-c19-cows',
      toolName: 'Clinical Opiate Withdrawal Scale',
      abbreviation: 'COWS',
      score: '17 / 48',
      severity: 'Moderate active opioid withdrawal (13-24 range)',
      status: 'positive',
      keyFindings: [
        'Objective findings: HR 98 bpm, BP 144/88 mmHg, light facial diaphoresis, piloerection, frequent yawning, and restlessness',
        'Subjective symptoms 18 hours post-last pill: rhinorrhea, deep calf myalgias, abdominal cramps, and two bouts of diarrhea',
        'Denies hallucinations, seizures, or alcohol/benzodiazepine use (rules out sedative withdrawal)',
      ],
      clinicalSignificance:
        'Confirms moderate physiologic opioid withdrawal (COWS >= 12), establishing safe clinical timing for same-day Buprenorphine/Naloxone induction while contraindicating same-day Naltrexone.',
    },
    {
      id: 'scr-c19-dast10',
      toolName: 'Drug Abuse Screening Test-10',
      abbreviation: 'DAST-10',
      score: '7 / 10',
      severity: 'Substantial drug-related problem severity (6-8 range)',
      status: 'positive',
      keyFindings: [
        'Escalating oxycodone and street counterfeit M30 use over 10 months with 3 failed quit attempts and intense craving',
        'Functional impairment: 4 missed Monday shifts threatening union benefits and marital conflict over $400/week spent on pills',
        'High-acuity medical risk: recent near-fatal overdose slump in truck after half an M30 without Naloxone access',
      ],
      clinicalSignificance:
        'Substantial screen severity supports Moderate-to-Severe Opioid Use Disorder (F11.20) over uncomplicated post-surgical pain (knee pain is 2/10 on ibuprofen) and guides MOUD plus Narcan.',
    },
    {
      id: 'scr-c19-ort',
      toolName: 'Opioid Risk Tool',
      abbreviation: 'ORT',
      score: '12 / 26',
      severity: 'High risk for aberrant opioid use and overdose (cutoff >= 8)',
      status: 'positive',
      keyFindings: [
        'Risk factors present: age 39 (16-45 bracket), older brother with severe alcohol use disorder, and prescription-to-street opioid escalation',
        'Oral and twice-intranasal counterfeit "blue M30" use creates extreme illicit fentanyl overdose risk despite no IVDU',
        'No history of pre-injury MDD, childhood trauma/PTSD, or alcohol/benzodiazepine co-ingestion',
      ],
      clinicalSignificance:
        'Demonstrates high risk prohibiting further oxycodone refills and supports PDMP/UDS verification, Hep C/HIV screening, Buprenorphine/Naloxone maintenance, and intranasal Naloxone rescue.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-oud',
    keyRuleOutIds: ['dx-chronic-pain', 'dx-mdd', 'dx-benzo-withdrawal'],
    riskLevel: 'High',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-uds-pdmp-infectious',
      'wu-moud-bup',
      'wu-naloxone-harm',
      'wu-counseling-follow',
      'wu-safety-plan',
    ],
    teachingSummary:
      'Ray meets DSM-5-TR criteria for Opioid Use Disorder, Moderate to Severe (F11.20): escalating oxycodone use over 10 months post-knee surgery, running out early, unsuccessful attempts to cut down, strong craving, spending excessive time obtaining pills, occupational/marital impairment, tolerance, and active opioid withdrawal (myalgias, diaphoresis, yawning, rhinorrhea, diarrhea, mild tachycardia/hypertension). Critically, when prescriptions ran short, he began buying counterfeit "blue M30" street pills—posing an extreme, high-acuity risk of illicit fentanyl overdose (he already had a near-overdose slump in his truck). Management centers on non-judgmental engagement, PDMP/UDS + Hep C/HIV screening, Buprenorphine/Naloxone (MOUD) induction once in mild-moderate withdrawal (COWS >=8-12), intranasal Naloxone (Narcan) rescue kit + fentanyl test strips, and strictly avoiding oxycodone refills or premature Naltrexone (which precipitates severe withdrawal).',
  },
  possibleDiagnoses: [
    {
      id: 'dx-oud',
      name: 'Opioid Use Disorder, Moderate to Severe',
      dsmCode: 'F11.20',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-chronic-pain',
      name: 'Uncontrolled Chronic Post-Surgical Pain without Opioid Use Disorder',
      dsmCode: 'G89.29',
      category: 'Medical / Pain Conditions',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-benzo-withdrawal',
      name: 'Sedative, Hypnotic, or Anxiolytic Withdrawal',
      dsmCode: 'F13.239',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-alcohol-use',
      name: 'Alcohol Use Disorder',
      dsmCode: 'F10.20',
      category: 'Substance-Related and Addictive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit19-loss-control',
      group: 'DSM-5-TR Opioid Use Disorder Criteria (>=2 in 12 mos)',
      label: 'Escalating oxycodone dose, running out early, failed quit attempts x 3, & strong craving',
      linkedClueIds: ['clue19-escalation-10mo', 'clue19-craving-failed-quit'],
    },
    {
      id: 'crit19-time-role-conflict',
      group: 'DSM-5-TR Opioid Use Disorder Criteria (>=2 in 12 mos)',
      label: 'Excessive time scoring pills, missed work Mondays, & marital conflict over missing money',
      linkedClueIds: ['clue19-family-money-conflict', 'clue19-work-absences'],
    },
    {
      id: 'crit19-tolerance-withdrawal',
      group: 'Physiologic Dependence & Pain Distinction',
      label: 'Classic opioid withdrawal (aches, sweating, diarrhea, yawning); knee mostly healed (not pure pain)',
      linkedClueIds: ['clue19-opioid-withdrawal', 'clue19-pain-resolved'],
    },
    {
      id: 'crit19-fentanyl-od-risk',
      group: 'High Overdose Risk & Safety',
      label: 'Counterfeit street "blue M30" use (fentanyl risk) + prior near-OD in truck; no Narcan at home',
      linkedClueIds: ['clue19-street-m30', 'clue19-near-od'],
    },
    {
      id: 'crit19-si-protective',
      group: 'Psychiatric Safety & Polysubstance Rule-Outs',
      label: 'Denies SI/intent; rules out benzo/alcohol withdrawal; strong family protective factors',
      linkedClueIds: ['clue19-no-si', 'clue19-no-benzo-etoh', 'clue19-protective'],
    },
    {
      id: 'crit19-moud-readiness',
      group: 'MOUD Readiness & Pharmacology Safety',
      label: 'Explored naltrexone precipitated-withdrawal risk & secured interest in Buprenorphine/Narcan',
      linkedClueIds: ['clue19-naltrexone-pitfall', 'clue19-bup-ready'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-uds-pdmp-infectious',
      label: 'Check State PDMP, Urine Drug Screen (with fentanyl panel), CMP, Hepatitis C Ab, and HIV screen',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Verifies prescription history, detects illicit fentanyl/polysubstance exposure, checks hepatic function prior to MOUD, and fulfills USPSTF/CDC infectious screening.',
    },
    {
      id: 'wu-moud-bup',
      label: 'Initiate Buprenorphine/Naloxone (MOUD) induction with COWS monitoring & withdrawal counseling',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Partial mu-opioid agonist (buprenorphine) cuts OUD overdose mortality by ~50%, relieves withdrawal/cravings without respiratory depression, and blocks fentanyl.',
    },
    {
      id: 'wu-naloxone-harm',
      label: 'Dispense intranasal Naloxone (Narcan) rescue kit, fentanyl test strips, and overdose education',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Immediate harm reduction for street M30 fentanyl exposure; educate patient and spouse on recognizing and reversing opioid overdose.',
    },
    {
      id: 'wu-counseling-follow',
      label: 'Schedule 48-72 hour bridge follow-up, non-opioid musculoskeletal care, and recovery counseling',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Close early follow-up supports dose stabilization, occupational retention, and behavioral relapse prevention.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete overdose/crisis safety plan and obtain consent to involve spouse for Narcan & support',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Partnering with Ray\'s wife turns secrecy into active home overdose protection and recovery accountability.',
    },
    {
      id: 'wu-refill-oxy',
      label: 'Write a 30-day Oxycodone 15 mg refill to manage his pain until his next ortho visit',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: prescribing full-agonist opioids amid active OUD, early depletion, and street M30 use markedly increases overdose and diversion risk.',
    },
    {
      id: 'wu-naltrexone-now',
      label: 'Administer intramuscular extended-release Naltrexone (Vivitrol) today in clinic',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: administering a full opioid antagonist while actively opioid-dependent (<7-10 days opioid-free) triggers severe precipitated withdrawal.',
    },
    {
      id: 'wu-cold-turkey',
      label: 'Refuse all medication assistance and instruct Ray to detox "cold turkey" using willpower',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Unassisted opioid detoxification yields >80% rapid relapse and dramatically increases fatal overdose risk from lost tolerance plus fentanyl-laced pills.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q19-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'You look pretty uncomfortable right now, Ray. Tell me in your own words what has been happening with your pain pills and how you are feeling today.',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'My knee surgery pills ran out early and my surgeon refused another refill. Now I feel like I got hit by a truck.',
        open: 'Ten months ago I tore my ACL and meniscus on a job site. At first the oxycodone helped me work, then I needed more just to feel normal. Now my surgeon cut me off, I ran out six days ago, and I am sweating, aching, and terrified I will lose my job.',
      },
      revealedClues: [
        {
          id: 'clue19-hpi-context',
          label: 'Post-knee surgery oxycodone use x 10 mos; surgeon discontinued refills, now in acute withdrawal',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Rubs knees and yawns; leans forward slightly as clinician validates physical discomfort.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Non-Judgmental Open HPI',
      clinicalRationale:
        'Acknowledging his physical distress without accusing him of "drug-seeking" opens the door to honest substance disclosure.',
    },
    {
      id: 'q19-hpi-escalation-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'Walk me through how the dose changed from right after surgery ten months ago to recently—how much were you taking, and how often did you run out early?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q19-hpi-open'],
        hint: 'Hear Ray\'s opening story first.',
      },
      responses: {
        guarded:
          'I started on one 5 mg pill every six hours, and lately I was taking way more—running out a week early every month.',
        open: 'After surgery I took 5 mg three times a day. By month four it took three pills just to get out of bed, and by month eight I was swallowing 60 to 80 mg a day—running out of a thirty-day script seven to ten days early every single month.',
      },
      revealedClues: [
        {
          id: 'clue19-escalation-10mo',
          label: 'Marked tolerance & dose escalation (15 mg -> 60-80 mg/day) with early script depletion',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: ['dx-chronic-pain'],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Establish Tolerance & Escalation',
      clinicalRationale:
        'Documents DSM-5-TR OUD criteria: taking opioids in larger amounts over a longer period than intended and marked tolerance.',
    },
    {
      id: 'q19-hpi-withdrawal',
      category: 'HPI & Symptoms',
      promptText:
        'What happens to your body when you go twelve or twenty-four hours without a pill?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q19-hpi-open'],
        hint: 'Ask his opening story first.',
      },
      responses: {
        guarded:
          'Deep bone aches, sweating, stomach cramps, and constant yawning.',
        open: 'Within twelve hours my nose starts running, I yawn nonstop, break out in cold sweats, my calves ache down to the bone, and I get stomach cramps and watery diarrhea. It feels like the worst flu of my life until I take something.',
      },
      revealedClues: [
        {
          id: 'clue19-opioid-withdrawal',
          label: 'Classic opioid withdrawal syndrome (rhinorrhea, yawning, diaphoresis, myalgias, diarrhea)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: ['dx-benzo-withdrawal'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms physiologic opioid withdrawal syndrome (essential for both OUD diagnosis and COWS-guided buprenorphine timing).',
    },
    {
      id: 'q19-hpi-craving-loss-control',
      category: 'HPI & Symptoms',
      promptText:
        'Have you ever tried to cut back or quit on your own, and how strong are the cravings or time spent chasing pills?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q19-hpi-escalation-timeline'],
        minRapport: 52,
        hint: 'Explore pill escalation and build moderate rapport (52+) first.',
      },
      responses: {
        guarded:
          'I tried quitting cold turkey three times and could not make it past day two because of cravings.',
        open: 'I flushed half a bottle once and swore I was done, lasted thirty hours, and tore my truck apart looking for a dropped pill. My brain obsesses over the next dose all morning, and I spend lunch breaks driving thirty minutes across town just to score.',
      },
      revealedClues: [
        {
          id: 'clue19-craving-failed-quit',
          label: '3 failed quit attempts, intense craving, and excessive time spent obtaining opioids',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: ['dx-chronic-pain'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents persistent desire/unsuccessful efforts to cut down, intense craving, and great deal of time spent obtaining opioids.',
    },
    {
      id: 'q19-hpi-pain-vs-oud',
      category: 'HPI & Symptoms',
      promptText:
        'If we separate your knee itself from the withdrawal aches—how is the actual surgical knee pain day-to-day now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Honestly, the knee itself healed pretty well months ago—most of the pain now is full-body withdrawal.',
        open: 'To be straight with you, the surgical knee feels fine with normal ibuprofen—maybe a 2 out of 10 after a heavy shift. Ninety percent of why I take pills now is just to stop feeling sick and edgy.',
      },
      revealedClues: [
        {
          id: 'clue19-pain-resolved',
          label: 'Surgical knee pain largely resolved (2/10); opioids used primarily to stave off withdrawal',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: ['dx-chronic-pain'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Differentiates Opioid Use Disorder from under-treated chronic post-surgical pain.',
    },
    {
      id: 'q19-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'So after burning through your surgeon\'s prescriptions early, you\'re really just here drug-seeking another oxycodone refill?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -15,
      responses: {
        guarded: 'Forget it. Every clinic treats me like a criminal. I am leaving.',
        open: 'Man, I am sitting here sweating trying not to lose my house and my job, and you just slap "drug-seeking" on me? I am out.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing accusations ("drug-seeking") trigger shame and immediate clinic walk-out—driving patients straight back to lethal street fentanyl.',
    },

    // Mood & Mania (3)
    {
      id: 'q19-mood-depression-guilt',
      category: 'Mood & Mania',
      promptText:
        'Before this knee injury ten months ago, did you struggle with depression, or has your low mood mostly come from being stuck in this pill cycle?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I was totally fine and upbeat before the surgery. I only feel miserable and ashamed because of these pills.',
        open: 'Before tearing my ACL I was happy, coaching my kids\' baseball, and never depressed. The guilt and gloom only hit over the last four months because I feel trapped by this habit.',
      },
      revealedClues: [
        {
          id: 'clue19-no-primary-mdd',
          label: 'Euthymic prior to surgery; dysphoria secondary to OUD cycle/withdrawal (rules out primary MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes opioid-induced/withdrawal dysphoria from pre-existing primary Major Depressive Disorder.',
    },
    {
      id: 'q19-mood-sleep',
      category: 'Mood & Mania',
      promptText:
        'What has sleep been like during these withdrawal days?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Restless legs and kicking the sheets all night—maybe two hours of broken sleep.',
        open: 'My legs twitch nonstop all night and I wake up soaked in sweat after two hours. It makes climbing ladders at 7 a.m. brutal.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Captures withdrawal insomnia and occupational safety hazards on construction sites.',
    },
    {
      id: 'q19-mood-hypomania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had multi-day stretches of feeling abnormally wired, euphoric, or invincible without substances?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never—never had mania or high episodes.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out comorbid bipolar spectrum illness.',
    },

    // Safety & Risk (5)
    {
      id: 'q19-safety-street-m30',
      category: 'Safety & Risk',
      promptText:
        'When your prescriptions ran out a week early, how were you getting through work—did you end up buying pills off someone or taking anything from the street?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q19-hpi-open'],
        minRapport: 50,
        hint: 'Build initial rapport (50+) before asking about illicit pill purchasing.',
      },
      responses: {
        guarded:
          'Yeah... a guy on a neighboring crew sold me a few "blue 30s" so I would not get sick at work.',
        open: 'I am ashamed to admit it, but yes—for the last two months, whenever my script ran dry, I bought pressed "blue M30" pills from a guy off-site for thirty bucks apiece. I know street pills can have fentanyl, and that scares the hell out of me.',
      },
      revealedClues: [
        {
          id: 'clue19-street-m30',
          label: 'Buying street "blue M30" pills (extreme illicit fentanyl overdose risk)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: ['dx-chronic-pain'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Drops voice and rubs forehead anxiously when admitting street M30 purchases.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Uncover Street M30 / Fentanyl Risk',
      clinicalRationale:
        'THE critical lethality pivot: counterfeit pressed M30 pills predominantly contain illicit fentanyl, creating imminent fatal overdose risk requiring urgent Narcan and MOUD.',
    },
    {
      id: 'q19-safety-od-history',
      category: 'Safety & Risk',
      promptText:
        'Have you ever nodded out dangerously, overdosed, or needed someone to wake you up after taking those blue pills—and do you have Narcan at home?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q19-safety-street-m30'],
        hint: 'Ask about street pill use first.',
      },
      responses: {
        guarded:
          'I slumped over in my truck at lunch once three weeks ago after half a pill. No Narcan at home.',
        open: 'Three weeks ago I took just half of an M30 on lunch break and woke up slumped over my steering wheel two hours later with my lips numb. I have never carried Narcan—I always figured that was only for heroin.',
      },
      revealedClues: [
        {
          id: 'clue19-near-od',
          label: 'Recent near-fatal overdose slump in truck from half M30; zero Narcan access',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Prior non-fatal overdose is the single strongest predictor of subsequent fatal overdose and mandates same-day Narcan dispensing.',
    },
    {
      id: 'q19-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When withdrawal and guilt pile up like this, have you had any thoughts of hurting yourself or wishing you wouldn\'t wake up?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded: 'No, I do not want to die. I am terrified of overdosing by accident.',
        open: 'No, never suicidal—actually the exact opposite: waking up slumped in my truck scared me straight because I want to be alive for my family.',
      },
      revealedClues: [
        {
          id: 'clue19-no-si',
          label: 'Denies suicidal ideation or intent; fears accidental overdose',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Separates accidental overdose lethality from intentional suicidal ideation.',
    },
    {
      id: 'q19-safety-means-driving',
      category: 'Safety & Risk',
      promptText:
        'Are you operating heavy saws, driving, or working on scaffolding while in withdrawal or using pills—and are there firearms at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      unlockConditions: {
        requiredQuestionIds: ['q19-safety-si'],
        hint: 'Screen for SI first.',
      },
      responses: {
        guarded: 'No guns at home, and I took today off because my hands were shaking too much for ladders.',
        open: 'No firearms in the house, and I called out sick today because I refuse to climb scaffolding shaking like this or risk hurting a coworker.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses workplace safety, impaired driving, and lethal means.',
    },
    {
      id: 'q19-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you fighting through this—what matters most to you right now?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q19-safety-si'],
        hint: 'Explore protective factors after SI inquiry.',
      },
      responses: {
        guarded: 'My wife Carla and my two teenage boys. I cannot blow up their lives.',
        open: 'My wife Carla and my boys, fourteen and sixteen. They think I am their tough dad who builds houses—I want to fix this before I wind up dead in a parking lot.',
      },
      revealedClues: [
        {
          id: 'clue19-protective',
          label: 'Strong protective anchors: wife, two teenage sons, pride in trade & survival motivation',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies core family values anchoring recovery motivation.',
    },

    // Psychosis & Trauma (3)
    {
      id: 'q19-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you had any confusion, severe shaking tremors, hallucinations, or seeing/hearing things during withdrawal or otherwise?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No shaking seizures, no hallucinations, nothing like that.',
        open: 'My mind is totally clear—no hallucinations, no paranoia, no confusion. Just body aches, sweat, and restless legs.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Absence of delirium, tactile/visual hallucinations, or coarse tremor helps exclude alcohol or benzodiazepine withdrawal delirium.',
    },
    {
      id: 'q19-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Any history of severe trauma or accidents leaving you with flashbacks or nightmares?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No flashbacks or PTSD, just the knee fall at work.',
        open: 'No nightmares or trauma flashbacks—the ACL tear was a clumsy slip on wet plywood, nothing traumatic.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out comorbid PTSD driving self-medication.',
    },
    {
      id: 'q19-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you been stealing copper or tools from your construction sites to pay for street pills?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'Are you serious? I work sixty hours a week—I have never stolen a dime.',
        open: 'Come on—I have spent twenty years building my reputation as a clean foreman. Assuming I am a thief is insulting.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stereotyping patients with OUD as criminals destroys therapeutic trust and misses collaborative care.',
    },

    // Medical & Substance (6)
    {
      id: 'q19-med-other-substances',
      category: 'Medical & Substance',
      promptText:
        'To keep treatment completely safe: are you using any alcohol, Xanax/benzodiazepines, stimulants, or cannabis alongside the opioids?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No Xanax, no alcohol, no stimulants. I quit beer completely when I started pain pills.',
        open: 'Zero benzodiazepines, zero cocaine or meth, and I haven\'t had a beer in eight months because mixing alcohol scared me. Just half a pack of cigarettes a day.',
      },
      revealedClues: [
        {
          id: 'clue19-no-benzo-etoh',
          label: 'Zero alcohol, benzodiazepines, or stimulants (rules out sedative withdrawal & CNS co-intoxication)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: ['dx-benzo-withdrawal', 'dx-alcohol-use'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Rules out life-threatening alcohol/benzodiazepine withdrawal and confirms safety of outpatient buprenorphine induction.',
    },
    {
      id: 'q19-med-iv-infectious',
      category: 'Medical & Substance',
      promptText:
        'How have you been taking the street pills—swallowing, snorting, or ever injecting—and have you ever been tested for Hepatitis C or HIV?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q19-safety-street-m30'],
        minRapport: 55,
        hint: 'Build trusting rapport (55+) after uncovering street M30 use.',
      },
      responses: {
        guarded: 'Mostly swallowed, snorted twice. Never used needles, never tested for Hep C.',
        open: 'Mostly swallowed them, crushed and snorted twice when desperate—never touched a needle in my life. Never been screened for Hepatitis C or HIV, though I am open to routine bloodwork.',
      },
      revealedClues: [
        {
          id: 'clue19-route-snort-oral',
          label: 'Oral/intranasal M30 route (denies IVDU); needs baseline Hep C/HIV & CMP screening',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Assesses route-specific overdose/infectious risks and prepares patient for standard OUD infectious/hepatic lab screening.',
    },
    {
      id: 'q19-med-withdrawal-physical',
      category: 'Medical & Substance',
      promptText:
        'When did you take your very last opioid dose of any kind, and are you having nausea, vomiting, or diarrhea right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Last half-pill was about eighteen hours ago. Sweating, aching, and loose stools since this morning.',
        open: 'About eighteen hours ago I took my last scrap of a pill. Right now I am sweating, yawning nonstop, goosebumps on my arms, and had two bouts of diarrhea this morning.',
      },
      revealedClues: [
        {
          id: 'clue19-18hr-cows',
          label: 'Last opioid 18 hrs ago; mild-moderate active withdrawal (supports safe buprenorphine timing)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Yawns mid-sentence, wipes brow with sleeve, and exhibits mild pupillary dilation and piloerection.',
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes time since last opioid and active COWS withdrawal signs—essential before buprenorphine induction (especially with possible lipophilic fentanyl).',
    },
    {
      id: 'q19-med-naltrexone-pitfall',
      category: 'Medical & Substance',
      promptText:
        'Have you ever tried treatment before, or heard about options like buprenorphine or naltrexone?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Never tried treatment. A buddy told me to ask for a Vivitrol shot today so it blocks cravings right away.',
        open: 'Never been in treatment before. A guy at my union told me to ask for that once-a-month Vivitrol shot today so I can go straight back to work tomorrow.',
      },
      revealedClues: [
        {
          id: 'clue19-naltrexone-pitfall',
          label: 'Asks about same-day Vivitrol (Naltrexone)—would precipitate severe withdrawal today',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'High-yield clinical pharmacology safety check: explains why Naltrexone requires 7-10 days opioid-free, whereas Buprenorphine can stabilize him safely.',
    },
    {
      id: 'q19-med-ortho-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any other daily prescription medications, and do you have any medication allergies or liver disease?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just ibuprofen sometimes. No allergies or liver problems.',
        open: 'Only OTC ibuprofen 600 mg occasionally. No allergies, no liver or kidney disease that I know of.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms medical baseline prior to buprenorphine/naloxone initiation.',
    },
    {
      id: 'q19-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What brand of steel-toe work boots do you wear on your framing crew?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Red Wings... man, I am hurting here.',
        open: 'Red Wings—can we focus on how I am going to get through withdrawal without losing my job?',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Tangential small talk during acute physical withdrawal wastes time and frustrates an uncomfortable patient.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q19-fam-hiding-conflict',
      category: 'Psychosocial & Family',
      promptText:
        'Does your wife know how bad things have gotten with the pills and money, or have you been carrying this secret alone?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'She knows we argue over missing cash, though she thinks I am just taking regular prescribed pills.',
        open: 'I have been hiding bottles in my truck toolbox and lying about $400 a week missing from our checking account. We fight every weekend now, and I hate lying to her.',
      },
      revealedClues: [
        {
          id: 'clue19-family-money-conflict',
          label: 'Secrecy, hiding pills in truck, and marital conflict over $400/wk spent on street pills',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents interpersonal/social impairment (DSM-5-TR OUD Criterion 6) and identifies isolation barrier to home safety.',
    },
    {
      id: 'q19-fam-work-risk',
      category: 'Psychosocial & Family',
      promptText:
        'How has this affected your reliability on the construction crew over the past couple of months?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'I called out sick four Mondays when I was in withdrawal, and my foreman noticed.',
        open: 'I missed four Mondays in the last two months because I was too dope-sick to climb framing, and my foreman warned me one more unexcused absence puts my benefits on the line.',
      },
      revealedClues: [
        {
          id: 'clue19-work-absences',
          label: 'Repeated occupational absences (4 Mondays missed in withdrawal) threatening job/benefits',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents failure to fulfill major role obligations at work (OUD Criterion 5).',
    },
    {
      id: 'q19-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone else in your family dealt with alcohol or drug addiction?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My older brother struggled with drinking for years.',
        open: 'My older brother had severe alcohol problems in his thirties and went to rehab twice—he has been sober five years now.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Notes familial substance use vulnerability and potential sober family role model.',
    },
    {
      id: 'q19-fam-moud-readiness',
      category: 'Psychosocial & Family',
      promptText:
        'If we could start a medication like buprenorphine/naloxone that stops withdrawal and cravings without making you high—plus send you home with Narcan for safety—would you be willing to work with us on that today?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      responses: {
        guarded:
          'Wait—it stops the bone aches and cravings without making me sluggish on the job? Yeah, I want to hear more.',
        open: 'Seriously? If something stops me from feeling sick, blocks street pills, and lets me show up sober for Carla and my boys without getting fired, sign me up today. I will take the Narcan too and bring my wife in on Thursday.',
      },
      revealedClues: [
        {
          id: 'clue19-bup-ready',
          label: 'Highly motivated for Buprenorphine/Naloxone (MOUD), Narcan rescue kit, & spouse involvement',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-oud'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Visibly exhales and sits up straighter, nodding eagerly at non-euphoric MOUD stabilization plan.',
      rubricWeight: 'high',
      clinicalRationale:
        'Secures collaborative buy-in for evidence-based MOUD, Narcan harm reduction, and family support.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Shared decision-making on safe medication stabilization and overdose protection',
    patientPushback:
      '"I cannot miss framing shifts shaking in pain, and if you will not write a short oxycodone bridge, just give me that monthly blocker shot today so I can be done with pills for good."',
    options: [
      {
        id: 'close-c19-therapeutic',
        text: '"I hear how much you want relief so you can work and protect your family, Ray. A monthly blocker shot right now would trigger severe sickness, and more oxycodone risks overdose, so let us start buprenorphine/naloxone today to calm cravings safely, along with a Narcan kit."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Whoa, I had no idea that monthly shot could make me violently sick right now. If buprenorphine stops the shaking without getting me high and keeps me safe for Carla and my boys, let us start today."',
        feedback:
          'Validates his work and family priorities while preventing two critical pharmacology traps (full-agonist oxycodone bridge and premature Naltrexone precipitated withdrawal), and engages him in same-day Buprenorphine/Naloxone MOUD plus Narcan.',
      },
      {
        id: 'close-c19-jargon',
        text: '"Administering a competitive mu-receptor antagonist during active physiologic dependence induces acute precipitated withdrawal, whereas partial-agonist maintenance therapy stabilizes receptor occupancy, mitigates fentanyl lethality, and requires concurrent state prescription monitoring, infectious serology, and intranasal reversal prophylaxis."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Man, I am aching from head to toe right now and cannot follow half those receptor words. Just tell me straight if you can help me get to work tomorrow."',
        feedback:
          'Receptor pharmacology jargon overlooks his acute physical discomfort and fails to deliver clear, actionable counseling.',
      },
      {
        id: 'close-c19-acquiescent',
        text: '"Since you cannot afford to miss construction shifts and want a clean break from street pills, I can either write a short two-week oxycodone bridge to hold you over or give you the monthly blocker injection in clinic today."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Alright, give me the monthly shot right now then so I can get back on the job site." (Precipitates severe acute withdrawal or enables ongoing overdose risk with full-agonist refill.)',
        feedback:
          'Both prescribing an oxycodone bridge amid street M30 fentanyl exposure and administering Naltrexone (Vivitrol) during active opioid dependence (COWS 17) are clinically contraindicated.',
      },
    ],
  },
};
