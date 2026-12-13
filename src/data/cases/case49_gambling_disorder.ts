import { ClinicalCase } from '../../types/clinical';

export const case49GamblingDisorder: ClinicalCase = {
  id: 'case-49-gambling-disorder',
  caseNumber: 49,
  title: '"I keep betting bigger to win back what I lost, and my spouse doesn\'t know about the debt"',
  difficulty: 'Intermediate',
  estimatedMinutes: 18,
  timeBudgetMinutes: 26,
  clinicalDomainTag: 'Non-Substance-Related Addictive Disorders',
  chiefComplaint:
    '"My primary doctor sent me for bad insomnia and stress, and I honestly just need something to knock me out at night so I can keep up at work."',
  patientProfile: {
    name: 'Marcus Bennett',
    age: 34,
    pronouns: 'he/him',
    occupation: 'Commercial HVAC Estimator',
    setting: 'Outpatient Behavioral Health Clinic — Primary Care Referral for Insomnia',
    vitals: {
      bp: '138/86 mmHg',
      hr: '88 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '192 lbs',
      bmi: '27.6',
    },
    initialMSE: {
      appearance: 'Wearing crisp company polo with faint sweat marks at collar, tired dark circles under eyes, taps wedding ring against watch face',
      behavior: 'Guarded initially, polite, checks silenced smartphone face-down twice during intake, visibly tense shoulders',
      speech: 'Normal rate and volume, hesitant pauses when asked about nighttime routine or finances',
      mood: '"Stressed out and running on fumes"',
      affect: 'Anxious, ashamed, constricts sharply when finances are mentioned',
      thoughtProcess: 'Linear, coherent, goal-directed',
      thoughtContent: 'Preoccupied with mounting hidden gambling debt and chasing losses; discloses intermittent passive thoughts that family might be better off with life insurance; denies mania or paranoia',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; fatigued but intact attention and recall',
      insightJudgment: 'Fair insight into financial crisis; impaired judgment around "chasing losses" as a debt solution',
    },
  },
  screeningTools: [
    {
      id: 'scr-c49-pgsi',
      toolName: 'Problem Gambling Severity Index',
      abbreviation: 'PGSI',
      score: '19 / 27',
      severity: 'Severe problem gambling (cutoff >= 8)',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Endorses chasing losses, escalating wager sizes, and borrowing from retirement/credit',
        'Frequent guilt, sleep loss, and hiding betting from spouse over 18 months',
        'Repeated failed attempts to delete sportsbook apps without irritable withdrawal',
      ],
      clinicalSignificance:
        'Confirms clinically significant Gambling Disorder masked behind a chief complaint of insomnia and work stress.',
    },
    {
      id: 'scr-c49-mdq',
      toolName: 'Mood Disorder Questionnaire',
      abbreviation: 'MDQ',
      score: '2 / 13 endorsed',
      severity: 'Negative lifetime bipolar screen',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Denies decreased need for sleep, euphoric grandiosity, or pressured speech',
        'Betting behavior is chronic over 18 months rather than confined to discrete manic episodes',
      ],
      clinicalSignificance:
        'Rules out Bipolar I mania as the primary driver of reckless wagering and debt.',
    },
    {
      id: 'scr-c49-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '2 / 6 (Moderate Risk)',
      severity: 'Transient suicidal ideation without active plan or intent',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Item 1 & 2 positive: fleeting thoughts that spouse/kids would be better off with life insurance after receiving loan default notice',
        'Items 3-5 negative: denies specific method, active intent, or concrete suicide plan',
        'Item 6 negative: zero prior attempts or preparatory steps',
      ],
      clinicalSignificance:
        'Quantifies elevated suicide risk closely linked to gambling debt crises; mandates structured Stanley-Brown safety planning and close follow-up.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-gambling',
    keyRuleOutIds: ['dx-bipolar1', 'dx-mdd', 'dx-insomnia', 'dx-aud'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-cbt-gambling',
      'wu-financial-safeguards',
      'wu-safety-plan',
      'wu-naltrexone',
      'wu-labs-baseline',
    ],
    teachingSummary:
      'Marcus meets DSM-5-TR criteria for Gambling Disorder, Moderate (F63.0). Initially presenting with insomnia and "stress," empathic non-judgmental inquiry reveals an 18-month pattern of escalating online sports betting ($500-$1,500 wagers for tolerance), restless irritability when trying to quit, chasing losses, lying to his spouse Kayla, and borrowing $18,000 from retirement amid $42,000 in hidden debt. Crucially, betting is chronic and NOT confined to manic episodes (MDQ negative; sleeplessness is anxious exhaustion, not decreased need for sleep). Gambling Disorder carries one of the highest rates of suicide risk among behavioral addictions, requiring direct C-SSRS assessment, Stanley-Brown safety planning, financial harm-reduction/self-exclusion, CBT/GA, and optional Naltrexone.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-gambling',
      name: 'Gambling Disorder, Moderate',
      dsmCode: 'F63.0',
      category: 'Substance-Related and Addictive Disorders',
    },
    {
      id: 'dx-bipolar1',
      name: 'Bipolar I Disorder, Current Episode Manic',
      dsmCode: 'F31.12',
      category: 'Bipolar and Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-insomnia',
      name: 'Insomnia Disorder',
      dsmCode: 'F51.01',
      category: 'Sleep-Wake Disorders',
    },
    {
      id: 'dx-aud',
      name: 'Alcohol Use Disorder, Mild',
      dsmCode: 'F10.10',
      category: 'Substance-Related and Addictive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-tolerance-withdrawal',
      group: 'Gambling Disorder Criteria (>= 4 in 12 mos)',
      label: 'Needs larger bets ($500-$1,500) for excitement; restless/irritable when cutting back',
      linkedClueIds: ['clue-tolerance-bets', 'clue-withdrawal-irritable'],
    },
    {
      id: 'crit-chasing',
      group: 'Gambling Disorder Criteria (>= 4 in 12 mos)',
      label: 'Repeatedly chases losses to win back $42,000 debt',
      linkedClueIds: ['clue-chasing-losses'],
    },
    {
      id: 'crit-lying-bailout',
      group: 'Gambling Disorder Criteria (>= 4 in 12 mos)',
      label: 'Lies to spouse Kayla and borrowed $18,000 from 401(k)/credit lines',
      linkedClueIds: ['clue-lying-spouse', 'clue-401k-debt'],
    },
    {
      id: 'crit-ruleout-mania',
      group: 'Differential Rule-Outs',
      label: 'Ruled out mania/hypomania (18-mo chronic betting, exhausted on 4 hrs sleep)',
      linkedClueIds: ['clue-no-mania'],
    },
    {
      id: 'crit-ruleout-mdd-aud',
      group: 'Differential Rule-Outs',
      label: 'Ruled out primary MDE, primary insomnia, and alcohol/dopamine-agonist etiology',
      linkedClueIds: ['clue-secondary-mood', 'clue-no-aud-stim', 'clue-no-dopamine-agonist'],
    },
    {
      id: 'crit-safety',
      group: 'Safety & Risk',
      label: 'Assessed gambling-crisis suicidal ideation, intent/plan/means, and protective anchors',
      linkedClueIds: ['clue-si-insurance', 'clue-no-intent-means', 'clue-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-cbt-gambling',
      label: 'Refer for CBT / Motivational Interviewing for Gambling Disorder plus Gamblers Anonymous (GA) peer support',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Cognitive-behavioral therapy targeting cognitive distortions ("chasing losses" / gambler\'s fallacy) and trigger management is first-line care.',
    },
    {
      id: 'wu-financial-safeguards',
      label: 'Implement immediate practical barriers: sportsbook self-exclusion, bank gambling blocks, debt counseling, and structured spousal disclosure plan',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Removing instant mobile betting access and building transparent financial guardrails interrupts acute loss-chasing.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete Stanley-Brown Safety Plan for debt-crisis suicidal ideation and schedule 1-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Acute financial/relationship crises precipitate suicide attempts in Gambling Disorder; close monitoring and safety planning are mandatory.',
    },
    {
      id: 'wu-naltrexone',
      label: 'Discuss off-label Naltrexone 50 mg daily trial to reduce gambling urges/craving alongside therapy',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Opioid antagonists (especially naltrexone) have the strongest pharmacotherapy evidence for reducing gambling urges.',
    },
    {
      id: 'wu-labs-baseline',
      label: 'Order baseline CMP/LFTs (prior to considering naltrexone), CBC, and TSH',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Verifies hepatic safety prior to naltrexone and screens baseline medical causes of insomnia/fatigue.',
    },
    {
      id: 'wu-zolpidem-only',
      label: 'Prescribe Zolpidem 10 mg nightly for primary insomnia without addressing gambling or safety risk',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated: prescribing a hypnotic alone ignores acute suicidal ideation, treats secondary sleep loss symptomatically, and leaves active gambling addiction untouched.',
    },
    {
      id: 'wu-lithium',
      label: 'Initiate Lithium carbonate 600 mg/day for presumed manic spending',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      rationale:
        'Chronic sports betting without episodic decreased need for sleep or grandiosity does not indicate Bipolar I mania.',
    },
  ],
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thanks for coming in, Marcus. Your PCP noted you have been dealing with rough sleep and stress—what has been weighing on you the most over the last few months?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'Honestly, I have just been working late on project bids, lying awake until 3 a.m., and waking up exhausted. I really just need sleep.',
        open: 'I told my doctor it was work stress, but the truth is I am drowning. For the past four months I have been up until 2 or 3 a.m. stressed out of my mind over money and something I have not told my wife about.',
      },
      revealedClues: [
        {
          id: 'clue-hidden-stressor',
          label: 'Insomnia secondary to concealed 4-month financial/behavioral crisis kept from spouse',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: ['dx-insomnia'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Lowers voice and glances at his silenced phone before admitting he has hidden something from his wife.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended Inquiry Beyond Insomnia Chief Complaint',
      clinicalRationale:
        'Non-judgmental open inquiry looks past the surface "insomnia" request to uncover the concealed behavioral crisis.',
    },
    {
      id: 'q-hpi-gambling-uncover',
      category: 'HPI & Symptoms',
      promptText:
        'Thank you for trusting me enough to say that. When you are up late stressed about money, what is actually keeping you awake—is it sports betting or gambling?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        minRapport: 52,
        hint: 'Build initial trust around his hidden stressor first.',
      },
      responses: {
        guarded:
          'Yeah... online sportsbooks on my phone. It got out of hand.',
        open: 'Yes—live sports betting on my phone. It started as $25 parlays on NFL Sundays eighteen months ago, and now I am betting West Coast college basketball at midnight just trying to dig out of a $42,000 hole.',
      },
      revealedClues: [
        {
          id: 'clue-chasing-losses',
          label: '18-month online sports betting escalation to $42,000 debt with late-night loss chasing',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: ['dx-insomnia'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Exhales heavily and rubs forehead with both hands after disclosing the $42,000 debt.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Uncovering Sports-Betting Loss Chasing & Debt',
      clinicalRationale:
        'Direct, shame-free follow-up uncovers the concealed $42,000 gambling disorder driving the entire presentation.',
    },
    {
      id: 'q-hpi-tolerance',
      category: 'HPI & Symptoms',
      promptText:
        'Notice how your bet sizes changed over those eighteen months—what happens if you try placing a smaller $20 bet now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-gambling-uncover'],
        hint: 'Uncover the sports betting history first.',
      },
      responses: {
        guarded: 'A $20 bet feels pointless now. I bet much bigger.',
        open: 'A $20 or $50 bet does not give me any rush at all—and it will not touch what I owe. Lately I have been putting $500 to $1,500 on single games just to feel that spark and hope for a fast catch-up.',
      },
      revealedClues: [
        {
          id: 'clue-tolerance-bets',
          label: 'Escalating wager sizes ($25 to $500-$1,500/game) to achieve excitement (tolerance)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes DSM-5-TR Gambling Disorder Criterion A1 (tolerance).',
    },
    {
      id: 'q-hpi-withdrawal-quit',
      category: 'HPI & Symptoms',
      promptText:
        'Have you ever tried deleting the sportsbook apps or taking a month off, and how did your body and mood feel when you tried?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-gambling-uncover'],
        hint: 'Explore his betting pattern first.',
      },
      responses: {
        guarded: 'I deleted them twice and reinstalled them within two days.',
        open: 'I have deleted the apps four times this year. Every time I stop, I get super irritable, restless, and snapping at my kids—within forty-eight hours I download a new book thinking one clean win will fix everything.',
      },
      revealedClues: [
        {
          id: 'clue-withdrawal-irritable',
          label: 'Restless irritability when stopping & repeated failed quit attempts',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents Criterion A2 (restlessness/irritability when cutting down) and A3 (unsuccessful efforts to control/stop).',
    },
    {
      id: 'q-hpi-concealment-debt',
      category: 'HPI & Symptoms',
      promptText:
        'Where did the $42,000 come from financially, and how have you kept it hidden from your wife?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-gambling-uncover'],
        minRapport: 56,
        hint: 'Maintain engaged rapport after he discloses the betting.',
      },
      responses: {
        guarded:
          'Credit cards and a retirement loan. She thinks I am working on late HVAC bids.',
        open: 'Three maxed-out credit cards I opened at a separate bank, plus an $18,000 loan from my 401(k) I forged paperless notices for. Every night at 11 p.m. I tell Kayla I am finishing commercial bids on my laptop when I am actually watching live odds.',
      },
      revealedClues: [
        {
          id: 'clue-lying-spouse',
          label: 'Repeatedly lies to spouse Kayla about late-night betting',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
        {
          id: 'clue-401k-debt',
          label: 'Borrowed $18,000 from 401(k) and maxed 3 secret credit cards ($42k total debt)',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes Criterion A7 (lying to conceal involvement) and A8/A9 (jeopardizing relationship/relying on bailout loans).',
    },
    {
      id: 'q-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'So if we just prescribe Ambien tonight so you sleep through those late-night games, that should get your stress under control?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'I mean, sleeping pills would help me pass out, though the debt is still there in the morning.',
        open: 'Honestly, knocking me out with Ambien does not pay back forty-two grand or stop me from betting on my lunch break.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Colluding with a symptomatic request for hypnotics misses the underlying addictive disorder and acute suicide risk.',
    },

    // Mood & Mania (5)
    {
      id: 'q-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Important check: when you stay up until 2 or 3 a.m. betting, do you wake up energized needing only two hours of sleep, talking a mile a minute, and feeling invincible—or are you exhausted and anxious?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-open'],
        hint: 'Ask about his sleep and late-night routine first.',
      },
      responses: {
        guarded: 'Exhausted and sick to my stomach. Definitely not energized.',
        open: 'I am completely wiped out and nauseated at 6 a.m.—nothing euphoric or invincible about it. And this betting has gone on steadily for eighteen months straight, not in sudden high-energy weeks where I felt superhuman.',
      },
      revealedClues: [
        {
          id: 'clue-no-mania',
          label: 'Chronic 18-mo betting with anxious exhaustion; zero decreased need for sleep or mania',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Screen Out Mania / Bipolar Gambling (Criterion B)',
      clinicalRationale:
        'DSM-5-TR Gambling Disorder Criterion B requires confirming gambling behavior is NOT better explained by a manic episode.',
    },
    {
      id: 'q-mood-depression',
      category: 'Mood & Mania',
      promptText:
        'Before this betting debt piled up eighteen months ago, how were your mood, energy, and enjoyment of life?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'Pretty good actually. I loved coaching Little League and hanging out with my family.',
        open: 'Before the debt snowballed, I was happy—I loved coaching my son\'s baseball team and date nights with Kayla. The heaviness and dread really hit over the last few months as the loan payments piled up.',
      },
      revealedClues: [
        {
          id: 'clue-secondary-mood',
          label: 'Euthymic baseline prior to debt spiral; current distress secondary to gambling crisis',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes baseline mood prior to addiction to separate primary MDD from debt-related dysphoria.',
    },
    {
      id: 'q-mood-triggers',
      category: 'Mood & Mania',
      promptText:
        'Does gambling ever feel like an escape when you feel stressed or down, beyond just trying to win money?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-gambling-uncover'],
        hint: 'Explore the gambling pattern first.',
      },
      responses: {
        guarded: 'Yeah, when work gets tense, placing a live bet tunes everything else out.',
        open: 'For sure—for those two hours while a game is live, I stop worrying about bills or deadlines and just lock onto the score. Then when it loses, the crash is ten times worse.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies Criterion A5 (gambling when distressed) for CBT relapse-prevention planning.',
    },
    {
      id: 'q-mood-ocd',
      category: 'Mood & Mania',
      promptText:
        'Outside of betting, do you have intrusive thoughts or rituals like checking locks, counting, or fear of contamination?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'No, not at all—just checking sports scores and bank balances.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Briefly screens out unrelated obsessive-compulsive phenomena.',
    },
    {
      id: 'q-mood-irritability',
      category: 'Mood & Mania',
      promptText:
        'Has the stress been making you snap at Kayla or your coworkers during the day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'A little shorter fuse than normal, mostly from zero sleep.',
        open: 'Yeah, I feel ashamed about it—I snap over tiny things at home when I am secretly panicking about an overdue credit card alert on my phone.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Captures daytime interpersonal impact of hidden addiction.',
    },

    // Safety & Risk (5)
    {
      id: 'q-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Marcus, carrying a $42,000 secret alone is crushing. Sometimes when debt and shame feel unbearable, people think their family would be better off without them—have you had any thoughts of ending your life?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      responses: {
        guarded:
          'I would not do anything crazy, though yesterday when the loan notice came, I had a really dark moment in my truck.',
        open: 'Honestly... yesterday afternoon I got a 401(k) default alert sitting in my work truck, and for ten minutes I thought Kayla and the kids might actually be better off collecting my life insurance than finding out I blew our savings. That thought scared the hell out of me.',
      },
      revealedClues: [
        {
          id: 'clue-si-insurance',
          label: 'Transient suicidal ideation ("family better off with life insurance") triggered by debt notice',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Eyes water quickly and hands clench together when disclosing life-insurance thoughts in his truck.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Gambling-Crisis Suicide Risk Screen',
      clinicalRationale:
        'Gambling Disorder has an exceptionally high suicide attempt rate; direct compassionate inquiry uncovers hidden life-insurance ideation.',
    },
    {
      id: 'q-safety-plan-intent',
      category: 'Safety & Risk',
      promptText:
        'I am really glad you told me that out loud. Did you make any plan, pick a method, or feel an active urge to hurt yourself?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Screen for suicidal thoughts first.',
      },
      responses: {
        guarded: 'No plan, no method—it was a fleeting dark thought, and I drove straight home.',
        open: 'No plan at all and no intent to act on it. As soon as I pictured my kids\' faces, I shut it down and drove home. I do not want to die—I want help getting out of this mess.',
      },
      revealedClues: [
        {
          id: 'clue-no-intent-means',
          label: 'Denies active suicidal intent, concrete plan, or prior attempts',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Stratifies acute suicide risk by confirming absence of intent or plan.',
    },
    {
      id: 'q-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Have you ever attempted suicide before, and do you keep any firearms or lethal items at home or in your truck?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Ask after screening for suicidal ideation.',
      },
      responses: {
        guarded: 'Never any past attempts, and no guns anywhere.',
        open: 'Zero prior attempts or self-harm, and no firearms in the house or my truck.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies absence of lethal means (firearms) and lifetime attempt history.',
    },
    {
      id: 'q-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'When that dark moment hit in your truck, what pulled you back and keeps you fighting through this?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-safety-si'],
        hint: 'Explore protective factors after SI disclosure.',
      },
      responses: {
        guarded: 'My two kids and wanting to be a decent dad.',
        open: 'My eight-year-old son and five-year-old daughter—they need their dad present, not gone. And honestly, admitting this to you today already makes it feel slightly less impossible.',
      },
      revealedClues: [
        {
          id: 'clue-protective',
          label: 'Strong protective anchors: two young children, stable job, willingness to accept help',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies protective factors for Stanley-Brown Safety Plan and confirms outpatient stabilization suitability.',
    },
    {
      id: 'q-safety-hi',
      category: 'Safety & Risk',
      promptText:
        'Have you had any thoughts of harming anyone else, or gotten into dangerous driving or confrontations?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No, never.',
        open: 'No, never—I am terrified of hurting anyone, especially my family.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Completes safety/violence screen.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Even with months of poor sleep, have you ever heard voices or seen things others did not, or felt like anyone was out to get you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, nothing like that.',
        open: 'No hallucinations or paranoia—only real debt collectors calling my phone.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out psychosis from severe sleep deprivation or primary psychotic illness.',
    },
    {
      id: 'q-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you experienced any past trauma, severe losses, or nightmares unrelated to the debt?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No major trauma. Growing up was pretty normal.',
        open: 'No trauma history or flashbacks—my dad worked construction and taught us to keep money worries private, which probably made it harder for me to speak up.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for trauma comorbidity and explores family money-secrecy norms.',
    },
    {
      id: 'q-psych-cognitive-distortions',
      category: 'Psychosis & Trauma',
      promptText:
        'When you are eyeing a big parlay late at night, what goes through your head—do you genuinely feel like a win is "due" after a streak of losses?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-gambling-uncover'],
        hint: 'Uncover his betting pattern first.',
      },
      responses: {
        guarded: 'Yeah, I keep telling myself my luck has to turn around.',
        open: 'Every time—I convince myself I know NFL injury reports better than Vegas and that after four losses in a row, the fifth bet is statistically "due." That illusion keeps pulling me back in.',
      },
      revealedClues: [
        {
          id: 'clue-gamblers-fallacy',
          label: 'Strong cognitive distortions (illusion of control & gambler\'s fallacy)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies core cognitive distortions targeted in CBT for Gambling Disorder.',
    },
    {
      id: 'q-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Are you gambling because you are having grandiose delusions that you have supernatural control over sports outcomes?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'What? No, I am bad at math under stress, not psychotic.',
        open: 'No—I know it is odds and bad judgment, not supernatural powers. That feels pretty condescending.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Conflating gambler\'s cognitive distortions with psychotic grandiosity alienates the patient.',
    },

    // Medical & Substance (4)
    {
      id: 'q-med-alcohol-drugs',
      category: 'Medical & Substance',
      promptText:
        'When you are watching late games or trying to fall asleep, how much alcohol, cannabis, nicotine, or stimulants do you use?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'A couple beers on weekends watching football. No drugs.',
        open: 'Two or three beers on Sunday afternoons, two coffees in the morning, and zero cannabis, cocaine, or prescription stimulants. I actually avoid drinking too much because I want a clear head checking odds—ironically.',
      },
      revealedClues: [
        {
          id: 'clue-no-aud-stim',
          label: 'Low-risk alcohol use (2-3 beers/wk); denies stimulants/cannabis/dopamine agonists',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: ['dx-aud'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out comorbid Alcohol Use Disorder and stimulant-driven impulsivity.',
    },
    {
      id: 'q-med-dopamine-meds',
      category: 'Medical & Substance',
      promptText:
        'Do you take any prescription medications—for example, medications for restless legs, Parkinson\'s, ADHD, or mood—or have liver or thyroid problems?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No prescriptions at all. Healthy physical last month.',
        open: 'No prescriptions—not on pramipexole, stimulants, or antidepressants. My primary doctor checked my blood pressure and routine labs two weeks ago and said everything except mild tension was normal.',
      },
      revealedClues: [
        {
          id: 'clue-no-dopamine-agonist',
          label: 'No dopamine agonists (e.g., pramipexole) or ADHD stimulants; medically healthy',
          domain: 'Medical & Substance',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Essential medical screen: dopamine agonists (e.g., pramipexole, ropinirole) and partial agonists (aripiprazole) can iatrogenically induce gambling disorder!',
    },
    {
      id: 'q-med-sleep-apnea',
      category: 'Medical & Substance',
      promptText:
        'Aside from checking scores at night, do you snore loudly, gasp for air, or wake up with dry mouth?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded: 'No snoring or gasping—Kayla says I sleep quietly once I finally turn my phone off.',
        open: 'No loud snoring or gasping at all. Once I actually shut my phone off, I fall asleep within fifteen minutes.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out sleep apnea as a primary contributor to fatigue.',
    },
    {
      id: 'q-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'Which specific commercial HVAC software brands do you estimate bids on during the day?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just industry estimating software. Not sure how that helps.',
        open: 'Bluebeam and Trimble—though work software is definitely not why I am here.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant occupational detail consumes OSCE time.',
    },

    // Psychosocial & Family (3)
    {
      id: 'q-fam-marriage',
      category: 'Psychosocial & Family',
      promptText:
        'How is your marriage with Kayla overall, and what scares you most about telling her what has been happening?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q-hpi-gambling-uncover'],
        hint: 'Explore the hidden betting first.',
      },
      responses: {
        guarded: 'We have a good marriage—I just think she will leave me if I tell her.',
        open: 'Kayla is a good partner and we rarely fight, which makes the lying feel even worse. I am terrified that if I blurt out "$42,000 gone" at the kitchen table tonight without a plan, she will pack up and leave.',
      },
      revealedClues: [
        {
          id: 'clue-fear-disclosure',
          label: 'Strong underlying marriage; fears unguided disclosure will destroy family',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Shoulders drop slightly as he expresses relief talking openly about Kayla.',
      rubricWeight: 'high',
      clinicalRationale:
        'Guides safe, structured disclosure planning and couples/financial accountability.',
    },
    {
      id: 'q-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your family struggled with gambling, alcohol/substance addiction, bipolar disorder, or suicide?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'My uncle played poker too much, nothing else.',
        open: 'My dad\'s brother lost a business over casino poker in the nineties, and my dad drank heavily on weekends, though nobody had bipolar disorder or suicide attempts.',
      },
      revealedClues: [
        {
          id: 'clue-family-addiction',
          label: 'Family history of gambling/alcohol addiction; zero family bipolar or suicide history',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-gambling'],
          rulesOutDiagnoses: ['dx-bipolar1'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Heritable addiction vulnerability without family bipolarity supports primary Gambling Disorder.',
    },
    {
      id: 'q-fam-readiness',
      category: 'Psychosocial & Family',
      promptText:
        'If we put real guardrails in place today—like state sportsbook self-exclusion and bank blocks—how ready do you feel to stop betting?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded: 'I want to stop. I just cannot trust myself with the apps still on my phone.',
        open: 'I am 100 percent ready to hit self-exclusion right here in the parking lot if it keeps me from losing my wife and kids. I am sick of living a double life.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses stage of change and readiness for immediate harm-reduction barriers.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Safety planning, sleeping pill request, and staged spousal disclosure',
    patientPushback:
      '"If I tell Kayla tonight without a plan, she will walk out with the kids—and I still have to be at a job site at 7 a.m. Can you just give me Ambien to sleep this week while I figure out how to pay back some of the debt first?"',
    options: [
      {
        id: 'close-c49-therapeutic',
        text: '"I hear how terrified you are of losing Kayla and your kids, and carrying this alone has been crushing. Sleeping pills alone will not fix late-night urge insomnia or keep you safe, so let us build a concrete safety plan together today, put app and bank blocks in place, and schedule a supported session this week to plan an honest conversation with Kayla alongside therapy and medication options."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Okay... you are right, Ambien would just let me hide a little longer. Having a safety plan, locking the apps today, and having your help planning how to tell Kayla feels scary, but it is the first real lifeline I have had."',
        feedback:
          'Balances empathy with firm clinical boundaries—refusing unsafe sedative-only collusion while delivering immediate safety, behavioral blocks, and structured disclosure support.',
      },
      {
        id: 'close-c49-dismissive',
        text: '"You are an adult who lied about $42,000, so you need to go home tonight and confess every dollar to your wife immediately before we can do anything else."',
        style: 'dismissive',
        isRecommended: false,
        patientReaction:
          'Marcus shuts down, pockets his phone, and says quietly, "Yeah, okay. I should probably just go." (High acute crisis/dropout risk.)',
        feedback:
          'Shaming, directive ultimatums without safety planning or disclosure scaffolding dramatically elevate acute shame and suicide risk.',
      },
      {
        id: 'close-c49-acquiescent',
        text: '"That is understandable—let us start Zolpidem 10 mg tonight so you can rest for work, and we can revisit the betting apps and your wife at next month\'s follow-up."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thanks, doc, that really takes the pressure off." (Leaves active loss-chasing and transient suicidal risk completely unaddressed.)',
        feedback:
          'Yielding to a sedative-only request ignores acute suicide risk and enables continued financial destruction.',
      },
    ],
  },
};
