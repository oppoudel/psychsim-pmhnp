import { ClinicalCase } from '../../types/clinical';

export const case28PtsdDissociative: ClinicalCase = {
  id: 'case-28-ptsd-dissociative',
  caseNumber: 28,
  title: '"Sometimes I lose hours and feel like I\'m watching myself from across the room"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Trauma-Related Disorders & Dissociative Specifier',
  chiefComplaint:
    '"I keep spacing out and losing chunks of time, and when someone yells I feel like I am floating across the room—I am scared I am losing my mind."',
  patientProfile: {
    name: 'Maya Chen',
    age: 29,
    pronouns: 'she/her',
    occupation: 'Veterinary Technician',
    setting: 'Outpatient Community Mental Health Center — Initial Intake',
    vitals: {
      bp: '118/76 mmHg',
      hr: '88 bpm',
      rr: '18/min',
      temp: '98.2°F (36.8°C)',
      spo2: '99% RA',
      weight: '128 lbs',
      bmi: '21.3',
    },
    initialMSE: {
      appearance: '29yo woman in clean clinic scrubs, long sleeves, seated slightly angled toward the door',
      behavior: 'Startles visibly when hallway door clicks shut; polite, hypervigilant, scans room briefly',
      speech: 'Soft, measured, pauses when recounting distressing memories',
      mood: '"Detached and on edge"',
      affect: 'Restricted, blunted during trauma narrative, anxious with occasional tearfulness',
      thoughtProcess: 'Linear and coherent; brief 2-second stare-off when loud cart passes outside',
      thoughtContent: 'Guilt and self-blame over past abusive relationship; no delusions or bizarre beliefs',
      perceptions: 'Depersonalization and derealization under stress with intact reality testing; denies AVH/VH',
      cognition: 'Alert and oriented x4; reports stress-related time gaps ("losing hours on autopilot")',
      insightJudgment: 'Good; recognizes experiences feel unreal rather than literally happening; actively seeking help',
    },
  },
  screeningTools: [
    {
      id: 'scr-c28-pcl5',
      toolName: 'PTSD Checklist for DSM-5',
      abbreviation: 'PCL-5',
      score: '58 / 80',
      severity: 'Severe PTSD symptom burden across all 4 DSM-5-TR clusters (cutoff >= 33)',
      status: 'positive',
      keyFindings: [
        'Clusters B & C: 3 a.m. trauma nightmares, door-slam somatic flashbacks, and detours avoiding ex\'s street',
        'Cluster D: pervasive self-blame, shame, emotional numbing, and detachment over a 10-month course',
        'Cluster E: marked hypervigilance, exaggerated startle response, and sleep disruption spiking x 6 weeks',
      ],
      clinicalSignificance:
        'Confirms severe chronic PTSD across all four symptom clusters following childhood abuse and adult domestic violence, establishing a baseline for phased trauma therapy.',
    },
    {
      id: 'scr-c28-des2',
      toolName: 'Dissociative Experiences Scale-II',
      abbreviation: 'DES-II',
      score: '36.4 / 100',
      severity: 'Elevated clinically significant dissociative symptoms (cutoff >= 30)',
      status: 'elevated',
      keyFindings: [
        'Recurrent depersonalization ("watching myself from across the room") triggered by yelling or conflict',
        'Frequent derealization ("behind frosted glass") and time gaps on highway autopilot (3 missed miles)',
        'Intact reality testing during episodes with no distinct identity states or unexplained belongings',
      ],
      clinicalSignificance:
        'Supports the PTSD Dissociative Symptoms specifier while helping rule out Schizophrenia and Dissociative Identity Disorder alongside intact reality testing.',
    },
    {
      id: 'scr-c28-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '1 / 6 (Low-Moderate)',
      severity: 'Fleeting passive escape ideation without active intent, plan, or NSSI',
      status: 'elevated',
      keyFindings: [
        'Item 1 positive: fleeting passive thoughts after Zoom court hearing ("shut brain off and sleep forever")',
        'Items 2-5 negative: denies active suicidal ideation, method, intent, or specific plan',
        'Item 6 and NSSI negative: zero lifetime attempts, zero cutting/burning, and no firearms at home',
      ],
      clinicalSignificance:
        'Distinguishes passive trauma-related escape wishes from active suicide intent and rules out NSSI typical of Borderline Personality Disorder, while flagging highway dissociation safety planning.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-ptsd-dissoc',
    keyRuleOutIds: ['dx-schizophrenia', 'dx-did', 'dx-bpd'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'means', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-trauma-psychotherapy',
      'wu-grounding-skills',
      'wu-ssri-prazosin',
      'wu-safety-dv-driving',
      'wu-pcl5-des-labs',
    ],
    teachingSummary:
      'Maya meets DSM-5-TR criteria for Posttraumatic Stress Disorder with Dissociative Symptoms (F43.10). Following childhood physical abuse and a 2-year violent domestic relationship (strangulation/threats, ended 10 months ago, exacerbated by a restraining-order court hearing 6 weeks ago), she demonstrates all 4 PTSD clusters (intrusive nightmares/flashbacks, avoidance, shame/numbing, hypervigilance/startle) PLUS recurrent depersonalization ("watching myself from across the room") and derealization ("world behind frosted glass"). Crucially, her reality testing remains intact throughout episodes (ruling out Schizophrenia), she has no distinct alter personalities (ruling out DID), and her stable 5-year career and friendships without chronic abandonment instability rule out Borderline Personality Disorder.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-ptsd-dissoc',
      name: 'Posttraumatic Stress Disorder, with Dissociative Symptoms',
      dsmCode: 'F43.10',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-schizophrenia',
      name: 'Schizophrenia',
      dsmCode: 'F20.9',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-did',
      name: 'Dissociative Identity Disorder',
      dsmCode: 'F44.81',
      category: 'Dissociative Disorders',
    },
    {
      id: 'dx-bpd',
      name: 'Borderline Personality Disorder',
      dsmCode: 'F60.3',
      category: 'Personality Disorders',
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
      id: 'crit-trauma-exposure',
      group: 'PTSD Criterion A (Trauma Exposure)',
      label: 'Childhood physical abuse & recent 2-yr violent domestic abuse (strangulation, threats)',
      linkedClueIds: ['clue-trauma-hx'],
    },
    {
      id: 'crit-intrusion-avoid',
      group: 'PTSD Clusters B & C (Intrusion & Avoidance)',
      label: 'Trauma nightmares, door-slam somatic flashbacks, and active avoidance of reminders',
      linkedClueIds: ['clue-intrusions-avoidance'],
    },
    {
      id: 'crit-cog-arousal',
      group: 'PTSD Clusters D & E (Cognition/Mood & Hyperarousal)',
      label: 'Self-blame/numbing plus exaggerated startle, insomnia, and hypervigilance (>1 month)',
      linkedClueIds: ['clue-arousal-startle', 'clue-shame-numbing'],
    },
    {
      id: 'crit-depersonalization',
      group: 'Dissociative Specifier',
      label: 'Stress-triggered depersonalization ("watching myself from across room") & derealization ("frosted glass")',
      linkedClueIds: ['clue-depers-dereal'],
    },
    {
      id: 'crit-intact-reality',
      group: 'Differential Rule-Outs (Psychosis, DID, BPD)',
      label: 'Intact reality testing during episodes (rules out Schizophrenia); no alters (rules out DID); stable life outside trauma (rules out BPD)',
      linkedClueIds: ['clue-intact-reality', 'clue-no-alters', 'clue-no-bpd-pattern'],
    },
    {
      id: 'crit-safety-dv',
      group: 'Safety & Risk Assessment',
      label: 'Assessed passive distress vs. no SI/intent/plan, DV safety (ex out of state), and driving dissociation precaution',
      linkedClueIds: ['clue-no-active-si', 'clue-driving-autopilot', 'clue-dv-safety'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-trauma-psychotherapy',
      label: 'Refer for phased trauma-focused psychotherapy (stabilization first, then EMDR, CPT, or Prolonged Exposure)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Trauma-focused psychotherapy is gold-standard treatment for PTSD; building grounding capacity first ensures safe processing of dissociative freeze responses.',
    },
    {
      id: 'wu-grounding-skills',
      label: 'Provide sensory grounding toolkit (5-4-3-2-1, cold temperature, tactile anchoring) for acute dissociation',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Immediate somatic/sensory grounding restores prefrontal orientation and interrupts depersonalization episodes.',
    },
    {
      id: 'wu-ssri-prazosin',
      label: 'Initiate FDA-approved SSRI (e.g., Sertraline) for PTSD core symptoms and consider Prazosin for trauma nightmares',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'SSRIs are first-line pharmacotherapy for PTSD; Prazosin targets noradrenergic-driven trauma nightmares.',
    },
    {
      id: 'wu-safety-dv-driving',
      label: 'Complete safety plan: confirm restraining-order/DV precautions and counsel pulling over immediately if dissociative fog starts while driving',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Addresses both physical safety from past IPV and acute motor-vehicle safety during "autopilot" dissociative spells.',
    },
    {
      id: 'wu-pcl5-des-labs',
      label: 'Administer PCL-5 & Dissociative Experiences Scale (DES-II) and order baseline CBC, CMP, TSH, and UDS',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Quantifies PTSD/dissociative severity for treatment tracking and rules out thyroid/metabolic/substance contributors.',
    },
    {
      id: 'wu-antipsychotic-schiz',
      label: 'Diagnose Schizophrenia and initiate Risperidone or Haloperidol for out-of-body experiences',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated/misdiagnosis: depersonalization with intact reality testing ("I know it is not real") is dissociation, not psychosis, and antipsychotics do not treat PTSD dissociation.',
    },
    {
      id: 'wu-benzo-daily',
      label: 'Prescribe scheduled daily Alprazolam (Xanax) three times daily long-term for hyperarousal',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Contraindicated in PTSD: benzodiazepines worsen dissociation, impair fear extinction during trauma therapy, and carry high dependence/rebound risk.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q28-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Maya, thank you for coming in today. You mentioned feeling like you lose hours and watch yourself from across the room—can you tell me what those moments actually feel like?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'It is hard to explain without sounding crazy. Sometimes I just zone out completely, and when stress spikes my body feels numb and far away.',
        open: 'It is terrifying because I feel like I am losing my mind. Yesterday at the vet clinic a male client started shouting and slammed the exam door—suddenly it felt like I floated up near the ceiling watching my own hands draw up a vaccine from across the room. Everything looked flat and blurry like behind thick frosted glass, and later I realized two hours had vanished while I sat in my car staring at the steering wheel.',
      },
      revealedClues: [
        {
          id: 'clue-depers-dereal',
          label: 'Trigger-linked depersonalization ("floating near ceiling"), derealization ("frosted glass"), and 2-hr dissociative shutdown',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Hugs her own elbows briefly while describing the shouting client, then exhales slowly.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Explore Dissociative Episodes & Triggers',
      clinicalRationale:
        'Inviting a non-judgmental description reveals classic depersonalization, derealization, and stress-triggered dissociative freeze.',
    },
    {
      id: 'q28-hpi-timeline',
      category: 'HPI & Symptoms',
      promptText:
        'When did these episodes and the time-losing first begin, and did anything change in your life around six weeks ago or over the past year?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q28-hpi-open'],
        hint: 'Let her describe the episodes first.',
      },
      responses: {
        guarded:
          'They got way worse about six weeks ago, though I have been jumpy for almost a year.',
        open: 'I used to space out occasionally as a kid, then it mostly quieted down until I broke up with my ex ten months ago. Six weeks ago I had to testify on Zoom for my restraining-order renewal, and ever since seeing his face on screen, the nightmares and out-of-body episodes hit three or four times a week.',
      },
      revealedClues: [
        {
          id: 'clue-10mo-exacerbation',
          label: '10-month symptom course after leaving abusive ex; spiked 6 wks ago after court hearing',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Establishes chronicity (>1 month, ruling out Acute Stress Disorder) and identifies the recent courtroom re-exposure trigger.',
    },
    {
      id: 'q28-hpi-sleep-nightmares',
      category: 'HPI & Symptoms',
      promptText:
        'What happens at night when you try to sleep?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I wake up sweating from bad dreams and check the door locks a couple times.',
        open: 'I fall asleep exhausted around midnight and jolt awake at 3 a.m. drenched in sweat from nightmares where someone is chasing me or pinning me down. Then I check all the window locks and sit up with the hallway light on until morning.',
      },
      revealedClues: [
        {
          id: 'clue-intrusions-avoidance',
          label: 'Recurrent trauma nightmares, hypervigilant lock-checking, and active avoidance of reminders',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Documents PTSD Cluster B (trauma nightmares) and Cluster E (hypervigilance/sleep disturbance).',
    },
    {
      id: 'q28-hpi-avoidance-numbing',
      category: 'HPI & Symptoms',
      promptText:
        'What kinds of places, conversations, or feelings do you find yourself avoiding lately?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'I avoid crowded bars and driving anywhere near my old apartment.',
        open: 'I take a twenty-minute detour every day so I never drive past his old street. I stopped going to noisy restaurants, I mute any movie with yelling, and honestly I feel numb around my friends—like I cannot feel warm or happy anymore even when things are okay.',
      },
      revealedClues: [
        {
          id: 'clue-shame-numbing',
          label: 'Behavioral avoidance (detours, crowds), emotional numbing, & detachment from friends',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms DSM-5-TR PTSD Cluster C (avoidance) and Cluster D (restricted positive affect/detachment).',
    },
    {
      id: 'q28-hpi-invalidating-trap',
      category: 'HPI & Symptoms',
      promptText:
        'The restraining order happened ten months ago and he isn\'t even in town—why are you still letting a bad breakup control you?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'I... I do not know. Maybe I am just weak.',
        open: 'If I could just "snap out of it," do you think I would be sitting here terrified I am going crazy? That was not a "bad breakup," he put his hands around my throat.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Minimizing intimate partner violence trauma shames the survivor, reinforces self-blame, and risks immediate dropout.',
    },

    // Psychosis & Trauma (7) — core differential pivot
    {
      id: 'q28-psych-reality-testing',
      category: 'Psychosis & Trauma',
      promptText:
        'When you feel like you are floating near the ceiling or behind frosted glass, in that exact moment do you believe you have literally left your body, or do you still know what is actually real?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q28-hpi-open'],
        hint: 'Ask about her out-of-body experiences first.',
      },
      responses: {
        guarded:
          'I know I am still standing in the clinic, it just feels super weird and dreamlike.',
        open: 'Oh, I completely know it is not literally real! Even while it is happening, a quiet part of my brain knows I am standing right there in my scrubs—I am not actually a ghost on the ceiling. It just *feels* horrifyingly distant and dreamlike, like watching myself behind glass.',
      },
      revealedClues: [
        {
          id: 'clue-intact-reality',
          label: 'Intact reality testing during depersonalization/derealization ("I know it is not literally real")',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: ['dx-schizophrenia'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods emphatically, looking relieved that the distinction between "feels like" and "is real" is understood.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Intact Reality Testing (Dissociation vs. Psychosis)',
      clinicalRationale:
        'THE key diagnostic criterion: DSM-5-TR explicitly requires intact reality testing during depersonalization/derealization ("as if" quality), distinguishing PTSD-dissociative subtype from Schizophrenia.',
    },
    {
      id: 'q28-psych-trauma-history',
      category: 'Psychosis & Trauma',
      promptText:
        'You do not have to share graphic details today, only what feels safe—what happened in that past relationship and earlier in your life that still hits your nervous system?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q28-hpi-open'],
        minRapport: 52,
        hint: 'Build gentle alliance (52+) before inviting trauma history.',
      },
      responses: {
        guarded:
          'My ex got violent when he drank, and my stepdad used to hit me when I was a kid.',
        open: 'Thank you for not forcing details. Growing up, my stepdad threw things and hit us from when I was 8 to 14—I learned to go "float away" in my head until it ended. Then two years ago my ex became controlling and twice choked me against a wall before I escaped and got a restraining order.',
      },
      revealedClues: [
        {
          id: 'clue-trauma-hx',
          label: 'Childhood physical abuse (ages 8-14) + recent domestic violence with strangulation (PTSD Criterion A)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Voice drops and gaze shifts briefly to the floor; takes a steadying breath.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Trauma History & Peritraumatic Dissociation Roots',
      clinicalRationale:
        'Establishes DSM-5-TR Criterion A trauma exposure and explains how childhood freeze/dissociation resurfaced after adult IPV.',
    },
    {
      id: 'q28-psych-did-alters',
      category: 'Psychosis & Trauma',
      promptText:
        'When you "lose hours," do you ever wake up wearing unfamiliar clothes, find notes in different handwriting, or feel like distinct different people or voices take over your body?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q28-hpi-open'],
        minRapport: 54,
        hint: 'Explore her dissociative episodes and build moderate rapport first.',
      },
      responses: {
        guarded:
          'No, nothing like different people. I just sit frozen or drive home on autopilot.',
        open: 'No, never anything like alternate personalities, different names, or unexplained purchases. When I lose time, I am just sitting frozen on the couch or driving my usual route on total autopilot without remembering the stoplights—I am always still "me," just shut down.',
      },
      revealedClues: [
        {
          id: 'clue-no-alters',
          label: 'No distinct identity states/alters, unexplained belongings, or identity switching (rules out DID)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: ['dx-did'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Differentiate PTSD-Dissociative vs. Dissociative Identity Disorder',
      clinicalRationale:
        'Distinguishes trauma-related dissociative spacing/autopilot from DID (which requires two or more distinct personality states with discontinuity in sense of self and agency).',
    },
    {
      id: 'q28-psych-avh-vh',
      category: 'Psychosis & Trauma',
      promptText:
        'Outside of nightmares or flashbacks, do you ever hear voices speaking out loud to you from outside your head, or see things that others cannot see?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'No, I do not hear outside voices or see hallucinations.',
        open: 'No, never. Sometimes in a loud room I jump because a slamming door flashes me back to my ex\'s apartment for two seconds, but I never hear disembodied voices or see hallucinations.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Distinguishes brief sensory flashbacks triggered by trauma cues from primary auditory/visual hallucinations.',
    },
    {
      id: 'q28-psych-arousal-startle',
      category: 'Psychosis & Trauma',
      promptText:
        'I noticed you jumped when the hallway door clicked earlier—how much of your day are you scanning rooms or feeling on high alert?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Pretty much all day. I always sit facing the door and jump at sudden noises.',
        open: 'Constantly. I cannot sit with my back to a room, I jump out of my skin if a coworker drops a metal bowl at the clinic, and my shoulders stay glued near my ears until I am completely exhausted.',
      },
      revealedClues: [
        {
          id: 'clue-arousal-startle',
          label: 'Marked hypervigilance, exaggerated startle response, and constant threat scanning (Cluster E)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Directly connects an observed MSE sign (startle to hallway door) to Cluster E hyperarousal.',
    },
    {
      id: 'q28-psych-self-blame',
      category: 'Psychosis & Trauma',
      promptText:
        'What thoughts do you carry about yourself because of what happened with your ex?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q28-psych-trauma-history'],
        hint: 'Explore her trauma history with empathy first.',
      },
      responses: {
        guarded:
          'Mostly I feel stupid for staying two years.',
        open: 'I beat myself up every day thinking, "Why didn\'t you leave the first time he yelled? You are broken and weak." Even though I know logically it was his fault, the shame sits heavy in my chest.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents PTSD Cluster D persistent distorted self-blame and negative trauma-related cognitions.',
    },
    {
      id: 'q28-psych-leading-psychosis',
      category: 'Psychosis & Trauma',
      promptText:
        'Floating out of your body and losing time sounds like early schizophrenia—are the voices telling you to watch out for your coworkers?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -13,
      responses: {
        guarded:
          'What? No! There are no voices about my coworkers. Now I feel even more freaked out.',
        open: 'Hold on—no! There are zero voices and I trust my coworkers completely. Hearing you say "schizophrenia" when I literally just told you it happens after yelling triggers terrified me.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Prematurely mislabeling dissociation as schizophrenia frightens trauma survivors and relies on false equivalence.',
    },

    // Mood & Mania (4)
    {
      id: 'q28-mood-bpd-relationships',
      category: 'Mood & Mania',
      promptText:
        'Outside of that abusive relationship, what have your friendships, work history, and sense of who you are been like over the past five to ten years?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I have kept the same vet tech job for five years and have two close girlfriends from college.',
        open: 'Pretty steady, actually. I have worked at the same animal hospital for five years—my boss loves me—and my two best friends from college have been in my corner for a decade. I do not blow up at friends or jump from relationship to relationship.',
      },
      revealedClues: [
        {
          id: 'clue-no-bpd-pattern',
          label: '5-year stable employment & decade-long friendships; no frantic abandonment/splitting (rules out BPD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: ['dx-bpd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Differentiate PTSD-Dissociative vs. Borderline Personality Disorder',
      clinicalRationale:
        'Longitudinal stability in employment and platonic attachments argues against pervasive BPD interpersonal/identity instability.',
    },
    {
      id: 'q28-mood-depression',
      category: 'Mood & Mania',
      promptText:
        'When you are not triggered or exhausted from nightmares, what is your baseline mood and ability to enjoy things like your work with animals?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'Helping the dogs at work still brings me real joy when the clinic is quiet.',
        open: 'When I am in the kennel with the puppies and nobody is yelling, I still smile and genuinely care about my patients. My low mood and numbness kick in mainly around stress, insomnia, and trauma reminders.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Helps evaluate whether depressed affect is primary MDD or secondary to PTSD.',
    },
    {
      id: 'q28-mood-mania-screen',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had multi-day stretches where you felt euphoric, barely needed sleep without feeling tired, or talked a mile a minute?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'No, never anything like highs or mania.',
        open: 'No, never—when I sleep poorly, I feel completely wrecked and foggy the next day.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out bipolar spectrum illness.',
    },
    {
      id: 'q28-mood-concentration',
      category: 'Mood & Mania',
      promptText:
        'How is your focus at work when calculating doses or charting, aside from those stress-triggered spacing-out moments?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded:
          'Fine on calm days; shaky after a nightmare night or when someone raises their voice.',
        open: 'Normally sharp—I double-check every dose—which is why yesterday terrified me. After that angry client shouted, I had to ask my coworker to verify a syringe draw because my hands felt detached.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Documents functional impact at work during acute dissociation.',
    },

    // Safety & Risk (5)
    {
      id: 'q28-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When the nightmares and numbness get really heavy, have you had any thoughts of hurting yourself or wishing you weren\'t alive?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 5,
      responses: {
        guarded:
          'Sometimes I wish I could hit pause on my brain, though I would not hurt myself.',
        open: 'Honestly, a couple nights after that Zoom court hearing I thought, "If I could just shut my brain off and sleep forever, it would be peaceful." I do not actually want to die, though—I worked too hard to survive and get away from him.',
      },
      revealedClues: [
        {
          id: 'clue-no-active-si',
          label: 'Fleeting passive escape thoughts after court hearing; denies active SI, intent, or self-harm',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory suicide risk assessment in PTSD with dissociation (high lifetime risk); differentiates passive escape wishes from active intent.',
    },
    {
      id: 'q28-safety-intent-plan-means',
      category: 'Safety & Risk',
      promptText:
        'To be completely sure—have you ever had a plan, self-harm urges like cutting, past attempts, or any firearms or lethal meds at home?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      unlockConditions: {
        requiredQuestionIds: ['q28-safety-si'],
        hint: 'Ask about suicidal thoughts first.',
      },
      responses: {
        guarded:
          'No plans, no cutting, no past attempts, and no guns at home.',
        open: 'Never any cutting, burning, or suicide attempts, and zero firearms or stockpiled meds in my apartment. My long sleeves are just because our clinic AC is freezing.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Checks NSSI (also differentiating from BPD), attempt history, and lethal means access.',
    },
    {
      id: 'q28-safety-dv-current',
      category: 'Safety & Risk',
      promptText:
        'Is your ex-partner still in the area, trying to contact you, or posing any physical danger to you right now?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q28-hpi-timeline'],
        hint: 'Ask about the timeline and restraining-order hearing first.',
      },
      responses: {
        guarded:
          'The restraining order is active and he moved two states away, though I still worry.',
        open: 'The restraining order was renewed for two years, and his sister told my brother he moved two states away for a job. He has not contacted me in eight months, and I have a deadbolt and Ring camera—still, court triggered my body like he was outside.',
      },
      revealedClues: [
        {
          id: 'clue-dv-safety',
          label: 'Active 2-yr restraining order; ex moved 2 states away with no contact x8 mos; home security in place',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'IPV safety assessment is critical in domestic trauma survivors—confirms current physical safety while validating ongoing hypervigilance.',
    },
    {
      id: 'q28-safety-driving-dissoc',
      category: 'Safety & Risk',
      promptText:
        'You mentioned driving home on autopilot—have you ever lost awareness while actively driving on a highway or near traffic?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q28-hpi-open'],
        hint: 'Explore her time-loss episodes first.',
      },
      responses: {
        guarded:
          'I made it home okay, though last week I missed two exits and did not remember driving that stretch.',
        open: 'Last Thursday after a stressful shift I drove ten minutes down the highway and suddenly realized I had passed my exit by three miles with no memory of changing lanes. That scared me so badly I pulled over and cried.',
      },
      revealedClues: [
        {
          id: 'clue-driving-autopilot',
          label: 'Highway dissociation ("highway hypnosis"/amnesia for 3 miles)—acute driving safety issue',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies functional safety risk during dissociative episodes requiring grounding and pull-over safety planning.',
    },
    {
      id: 'q28-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What helps bring you back into your body when you feel yourself drifting, and who supports you outside of work?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'Splashing cold water on my face helps, and my younger brother checks on me.',
        open: 'Running freezing water over my wrists in the clinic bathroom snaps me back pretty fast, and holding my dog helps too. My younger brother lives fifteen minutes away and knows the whole story—he is the one who encouraged me to book this appointment.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies effective somatic grounding instincts and reliable social support.',
    },

    // Medical & Substance (4)
    {
      id: 'q28-med-neuro-syncope',
      category: 'Medical & Substance',
      promptText:
        'During those lost hours or spacing-out spells, does anyone ever see your eyes flutter, lip-smacking, jerking movements, sudden loss of muscle tone, or confusion afterward?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'No shaking, fainting, or biting my tongue—people just think I am deep in thought.',
        open: 'Never any convulsing, tongue-biting, incontinence, or confusion about where I am afterward. My coworker said I just looked pale and quiet for a few seconds until she tapped my shoulder and I answered her right away.',
      },
      revealedClues: [
        {
          id: 'clue-no-seizure',
          label: 'No ictal automatisms, postictal confusion, or syncope (argues against temporal lobe epilepsy)',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Screens out temporal lobe/absence seizures, which are a classic neurologic mimic of dissociative time-loss.',
    },
    {
      id: 'q28-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Have you been using alcohol, cannabis, sedatives, or anything else to fall asleep or numb out when the flashbacks hit?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No, I avoid alcohol because my ex used to get violent when he drank.',
        open: 'Zero alcohol—watching my ex drink ruined any taste for it—and no cannabis or street drugs because feeling out of control scares me. Just one cup of green tea in the morning and occasional Benadryl if I cannot sleep.',
      },
      revealedClues: [
        {
          id: 'clue-no-substances',
          label: 'Abstinent from alcohol/cannabis/drugs; occasional diphenhydramine for sleep',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out substance-induced blackouts or cannabis-induced depersonalization.',
    },
    {
      id: 'q28-med-head-trauma-tbi',
      category: 'Medical & Substance',
      promptText:
        'When your ex choked you or during childhood, did you ever lose consciousness, get knocked out, or have a concussion evaluated?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q28-psych-trauma-history'],
        hint: 'Ask about her trauma history first.',
      },
      responses: {
        guarded:
          'I got dizzy once during an argument, never knocked out or ER visit.',
        open: 'Never knocked unconscious or hit on the head hard enough for a concussion, though during one strangulation episode my vision went gray for a few seconds before I broke free. I got checked at urgent care the next day and everything was cleared.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Important IPV medical screening for prior strangulation/TBI sequelae.',
    },
    {
      id: 'q28-med-meds-thyroid',
      category: 'Medical & Substance',
      promptText:
        'Are you currently on any daily prescriptions, birth control, or thyroid medications, or have you ever tried an antidepressant before?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 0,
      responses: {
        guarded:
          'Just an IUD, no daily pills, and I have never taken psych meds.',
        open: 'Only a hormonal IUD. No daily prescriptions, no thyroid history, and I have never taken an SSRI or psychiatric medication before—honestly I am open to it if it stops the nightmares without numbing my brain.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Assesses medication naivety, contraceptive status, and openness to SSRI/prazosin.',
    },

    // Psychosocial & Family (2)
    {
      id: 'q28-fam-psych-hx',
      category: 'Psychosocial & Family',
      promptText:
        'Has anyone in your biological family ever been diagnosed with schizophrenia, bipolar disorder, depression, or severe trauma?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded:
          'My mom has some depression/anxiety; nobody with psychosis or bipolar.',
        open: 'My mom had depression after leaving my stepdad and takes sertraline, which helped her a lot. No schizophrenia, no bipolar disorder, and no psychiatric hospitalizations in my family.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Negative family psychosis history and positive maternal SSRI response inform diagnosis and pharmacotherapy.',
    },
    {
      id: 'q28-fam-therapy-readiness',
      category: 'Psychosocial & Family',
      promptText:
        'When you think about starting trauma therapy, what worries you most—and what feels most important to tackle first?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q28-hpi-open'],
        minRapport: 56,
        hint: 'Build strong trust (56+) before discussing trauma therapy pacing.',
      },
      responses: {
        guarded:
          'I am scared therapy will make me relive everything right away and dissociate worse.',
        open: 'Honestly, I was terrified a therapist would force me to recount every awful memory on day one and I would float away and wreck my job. Knowing we can start with grounding skills, sleep, and feeling safe in my body first makes me actually feel hopeful for the first time in months.',
      },
      revealedClues: [
        {
          id: 'clue-phased-therapy-ready',
          label: 'Fears immediate trauma flooding; strongly receptive to stabilization-first phased trauma therapy',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ptsd-dissoc'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Visibly relaxes and smiles gently when stabilization-first pacing is discussed.',
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms therapeutic alliance and guides phased trauma-treatment planning (Phase 1 stabilization before trauma processing).',
    },
  ],
  closingPrompt: {
    contextLabel: 'Phased trauma stabilization, grounding skills, and medication safety',
    patientPushback:
      '"When I space out and feel like I am watching myself from across the room, I worry I am losing touch with reality. Should I just take daily Xanax or a strong medicine for hearing things instead of digging into old trauma right away?"',
    options: [
      {
        id: 'close-c28-therapeutic',
        text: '"You are not losing touch with reality, Maya; your nervous system learned to freeze and detach to survive overwhelming threat. We will skip daily Xanax, start with sensory grounding and driving safety first, and build calm before any trauma processing."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Hearing that I am not going crazy takes such a huge weight off me. Knowing we start with grounding skills first instead of forcing me to relive everything right away makes me feel safe coming back."',
        feedback:
          'Normalizes depersonalization/derealization with intact reality testing in PTSD with Dissociative Symptoms (F43.10) while avoiding contraindicated antipsychotics and daily benzodiazepines. Establishes Phase 1 stabilization (sensory grounding, driving safety, SSRI/prazosin consideration) before trauma-focused therapy.',
      },
      {
        id: 'close-c28-jargon',
        text: '"Your intact reality testing confirms stress-induced depersonalization and derealization rather than primary auditory hallucinations, meaning neuroleptic blockade is unwarranted and benzodiazepines impair fear extinction, so Phase 1 autonomic stabilization must precede evidence-based exposure or eye movement desensitization."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Wait, impaired fear extinction and neuroleptic blockade? I still feel scared that spacing out on the highway means something is permanently broken in my brain."',
        feedback:
          'Clinical jargon misses the emotional reassurance Maya needs to understand her freeze response and fails to collaborate clearly on grounding and driving safety.',
      },
      {
        id: 'close-c28-acquiescent',
        text: '"Feeling detached like that sounds exhausting, so if you want immediate relief tonight we can start scheduled Xanax three times daily and add a low-dose antipsychotic to quiet those out-of-body episodes before we ever touch therapy."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, if pills can numb it faster, let us try that." (Exposes patient to benzodiazepine worsening of dissociation/dependence and unwarranted antipsychotic side effects.)',
        feedback:
          'Prescribing scheduled daily Xanax and antipsychotics is contraindicated in PTSD with Dissociative Symptoms (F43.10): benzodiazepines worsen dissociation and block trauma recovery, while antipsychotics expose her to metabolic/EPS harm without psychosis.',
      },
    ],
  },
};
