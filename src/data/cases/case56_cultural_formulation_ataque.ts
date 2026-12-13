import { ClinicalCase } from '../../types/clinical';

export const case56CulturalFormulationAtaque: ClinicalCase = {
  id: 'case-56-cultural-formulation-ataque',
  caseNumber: 56,
  title:
    '"When family arguments get overwhelming, my chest locks up, I shake all over, and I lose control"',
  difficulty: 'Complex',
  estimatedMinutes: 18,
  timeBudgetMinutes: 25,
  clinicalDomainTag: 'Cultural Formulation & Idioms of Distress',
  chiefComplaint:
    '"My primary doctor wants to check if I am having panic attacks or mini-seizures, because whenever a big argument erupts at home my chest burns, I scream and shake, and I drop to the floor."',
  patientProfile: {
    name: 'Marisol Vega',
    age: 46,
    pronouns: 'she/her',
    occupation: 'Home Health Aide',
    setting: 'Outpatient Behavioral Health Clinic — Cultural Consultation',
    vitals: {
      bp: '126/78 mmHg',
      hr: '82 bpm',
      rr: '16/min',
      temp: '98.4°F (36.9°C)',
      spo2: '99% RA',
      weight: '154 lbs',
      bmi: '25.6',
    },
    initialMSE: {
      appearance: 'Neatly dressed in floral blouse and cardigan, braided hair, wearing a small gold cross',
      behavior: 'Polite, expressive hand gestures, initially deferential and watchful of clinician tone',
      speech: 'Normal rate and volume, warm Puerto Rican accent, clear articulation',
      mood: '"Tired from family drama, but okay right now"',
      affect: 'Full range, congruent, visibly tenses when mentioning household conflict',
      thoughtProcess: 'Linear, coherent, goal-directed',
      thoughtContent: 'Preoccupied with caring for her aging mother and fear of being labeled "crazy"; no delusions',
      perceptions: 'Denies auditory or visual hallucinations',
      cognition: 'Alert and oriented x4; intact attention and recall',
      insightJudgment: 'Good; understands episodes are linked to family stress and seeks respectful explanation',
    },
  },
  screeningTools: [
    {
      id: 'scr-c56-gad7',
      toolName: 'Generalized Anxiety Disorder-7',
      abbreviation: 'GAD-7',
      score: '8 / 21',
      severity: 'Mild general anxiety symptoms',
      status: 'borderline',
      availability: 'intake',
      keyFindings: [
        'Endorses moderate situational worry about family finances and caregiving responsibilities',
        'Minimal baseline restlessness or irritability on calm days outside household conflict',
        'Score reflects episodic family stress rather than pervasive daily anxiety',
      ],
      clinicalSignificance:
        'Mild baseline anxiety argues against primary Generalized Anxiety Disorder and prompts cultural evaluation of acute situational episodes.',
    },
    {
      id: 'scr-c56-pdss',
      toolName: 'Panic Disorder Severity Scale',
      abbreviation: 'PDSS',
      score: '9 / 28',
      severity: 'Borderline panic-like somatic distress',
      status: 'borderline',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Reports intense chest heat, trembling, and sense of losing control during acute episodes',
        'Attacks are consistently cued by acute interpersonal conflict rather than occurring out of the blue',
        'Low agoraphobic avoidance between arguments with rapid return to normal daily duties',
      ],
      clinicalSignificance:
        'Borderline PDSS highlights somatic overlap with panic but reveals trigger-bound episodes characteristic of ataque de nervios rather than uncued Panic Disorder.',
    },
    {
      id: 'scr-c56-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale (Screener)',
      abbreviation: 'C-SSRS',
      score: '0 / 6 (Low Risk)',
      severity: 'No suicidal ideation or behavior',
      status: 'negative',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Denies passive wish to die, active suicidal ideation, intent, or plan',
        'Zero lifetime suicide attempts or non-suicidal self-injury',
        'Strong protective anchors in adult daughter, church community, and caregiving role',
      ],
      clinicalSignificance:
        'Confirms low acute safety risk and supports culturally informed outpatient behavioral management.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-ataque',
    keyRuleOutIds: ['dx-panic', 'dx-fnd-seizure', 'dx-psychosis'],
    riskLevel: 'Low',
    expectedRiskFactors: ['ideation', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-cfi-psychoed',
      'wu-culturally-adapted-cbt',
      'wu-baseline-medical',
      'wu-family-collateral',
      'wu-outpatient-plan',
    ],
    teachingSummary:
      'Marisol presents with classic ataque de nervios, a culturally patterned idiom of distress recognized in DSM-5-TR (Other Specified Anxiety Disorder, F41.8) common among Puerto Rican and Caribbean Latino communities. Her episodes—chest heat rising to her throat, uncontrollable crying, shouting, trembling, brief faintness, and rapid return to baseline—are reliably triggered by acute family conflict and disrespect, never occur uncued, and lack postictal/epileptic signs or inter-episode psychosis. Using the DSM-5-TR Cultural Formulation Interview (CFI) avoids misdiagnosing a normative cultural distress response as Panic Disorder, Dissociative Seizures, or Psychosis.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-ataque',
      name: 'Other Specified Anxiety Disorder (Ataque de Nervios Idiom of Distress)',
      dsmCode: 'F41.8',
      category: 'Cultural Concepts of Distress / Anxiety',
    },
    {
      id: 'dx-panic',
      name: 'Panic Disorder',
      dsmCode: 'F41.0',
      category: 'Anxiety Disorders',
    },
    {
      id: 'dx-fnd-seizure',
      name: 'Functional Neurological Symptom Disorder (With Attacks or Seizures)',
      dsmCode: 'F44.5',
      category: 'Somatic & Dissociative Disorders',
    },
    {
      id: 'dx-psychosis',
      name: 'Brief Psychotic Disorder',
      dsmCode: 'F23',
      category: 'Schizophrenia Spectrum Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c56-phenom',
      group: 'Ataque de Nervios Phenomenology',
      label: 'Acute chest heat, shouting, uncontrollable crying, trembling, and brief collapse',
      linkedClueIds: ['clue-c56-somatic'],
    },
    {
      id: 'crit-c56-trigger',
      group: 'Ataque de Nervios Phenomenology',
      label: 'Reliably triggered by acute family conflict (never unexpected or uncued)',
      linkedClueIds: ['clue-c56-trigger'],
    },
    {
      id: 'crit-c56-recovery',
      group: 'Ataque de Nervios Phenomenology',
      label: 'Brief 15-30 minute course with rapid return to baseline once supported',
      linkedClueIds: ['clue-c56-recovery'],
    },
    {
      id: 'crit-c56-cfi',
      group: 'DSM-5-TR Cultural Formulation (CFI)',
      label: 'Patient and family identify episodes as "un ataque de nervios" tied to caregiving strain',
      linkedClueIds: ['clue-c56-cfi-idiom', 'clue-c56-cfi-care'],
    },
    {
      id: 'crit-c56-ruleout-neuro',
      group: 'Differential Rule-Outs',
      label: 'No tongue biting, incontinence, postictal stupor, or hallucinations/delusions',
      linkedClueIds: ['clue-c56-no-seizure', 'clue-c56-no-psychosis'],
    },
    {
      id: 'crit-c56-ruleout-mdd',
      group: 'Differential Rule-Outs',
      label: 'Euthymic functioning between crises; rules out sustained MDE or Panic Disorder',
      linkedClueIds: ['clue-c56-baseline-ok'],
    },
    {
      id: 'crit-c56-safety',
      group: 'Safety & Support',
      label: 'Negative SI/HI with strong family, faith, and occupational protective anchors',
      linkedClueIds: ['clue-c56-no-si', 'clue-c56-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-cfi-psychoed',
      label: 'Complete DSM-5-TR Cultural Formulation Interview (CFI) & validating psychoeducation on ataque de nervios',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Frames symptoms accurately within cultural context, reduces stigma, and prevents mislabeling normative distress as psychosis or panic.',
    },
    {
      id: 'wu-culturally-adapted-cbt',
      label: 'Initiate culturally adapted emotional-regulation CBT and family boundary/communication counseling',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Targets interpersonal conflict triggers, somatic de-escalation, and caregiver burnout without unnecessary psychotropics.',
    },
    {
      id: 'wu-baseline-medical',
      label: 'Review baseline TSH, CMP, CBC, and 12-lead ECG with primary care to confirm no cardiac/endocrine mimic',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Prudently excludes arrhythmia, anemia, or hyperthyroidism given recurrent chest tightness and brief faintness.',
    },
    {
      id: 'wu-family-collateral',
      label: 'With consent, involve adult daughter/family in caregiving respite and de-escalation planning',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Aligns with cultural values of familismo and directly relieves the primary caregiving stressor driving episodes.',
    },
    {
      id: 'wu-outpatient-plan',
      label: 'Establish outpatient crisis de-escalation plan and routine 2-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Low acute safety risk and intact inter-episode functioning make outpatient care appropriate.',
    },
    {
      id: 'wu-antipsychotic',
      label: 'Start risperidone 2 mg daily for acute stress-induced psychotic agitation',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Misinterprets culturally normative shouting/crying during ataque de nervios as psychosis and exposes the patient to unnecessary metabolic/EPS risks.',
    },
    {
      id: 'wu-benzo-daily',
      label: 'Prescribe standing alprazolam (Xanax) 1 mg TID for severe panic disorder',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Chronic benzodiazepine monotherapy is inappropriate for situational cultural distress and risks tolerance/dependence.',
    },
  ],
  questions: [
    // HPI & Symptoms (5)
    {
      id: 'q56-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Thank you for coming in, Ms. Vega. Can you walk me through what happened during your most recent episode from the moment it started?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 12,
      responses: {
        guarded:
          'We were arguing at home Sunday night, everything got too loud, and all of a sudden my chest tightened up and I lost it.',
        open: 'Sunday night my brother and my teenage son started yelling at each other in the kitchen while my sick mother was crying in the bedroom. Suddenly a wave of heat shot straight up from my stomach into my chest and throat. I started crying so hard I could not catch my breath, my hands shook, I yelled for everyone to stop, and my knees gave out onto the rug.',
      },
      revealedClues: [
        {
          id: 'clue-c56-somatic',
          label: 'Acute chest heat, uncontrollable crying, shouting, trembling, and knees giving out',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Places hand over sternum while recalling the Sunday night argument; breathing briefly deepens.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Open-Ended Episode Phenomenology',
      clinicalRationale:
        'Allows the patient to describe the somatic and emotional sequence in her own words before applying diagnostic labels.',
    },
    {
      id: 'q56-hpi-triggers',
      category: 'HPI & Symptoms',
      promptText:
        'Have these episodes ever struck out of the blue when you were relaxed, driving, or grocery shopping, or do they follow a specific pattern?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q56-hpi-open'],
        hint: 'Explore her most recent episode narrative first.',
      },
      responses: {
        guarded:
          'No, it does not happen at work or in stores. It happens when my family pushes me past my limit.',
        open: 'Never out of nowhere—not once. Every single one of the four episodes this past year happened right in the middle of a bitter family fight or terrifying bad news about my mother. When life at home is peaceful, I feel completely steady.',
      },
      revealedClues: [
        {
          id: 'clue-c56-trigger',
          label: 'Episodes strictly triggered by acute family conflict; never spontaneous/uncued',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: ['dx-panic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Cued Conflict Trigger vs. Uncued Panic',
      clinicalRationale:
        'Differentiates ataque de nervios (reliably cued by acute interpersonal/family conflict) from Panic Disorder (recurrent unexpected/uncued panic attacks).',
    },
    {
      id: 'q56-hpi-recovery',
      category: 'HPI & Symptoms',
      promptText:
        'Once an episode peaks, how long does it last, and what are you like an hour later?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q56-hpi-open'],
        hint: 'Ask about the episode onset before checking its resolution.',
      },
      responses: {
        guarded:
          'Maybe twenty minutes. After I drink some water and sit down, I am tired but back to myself.',
        open: 'It lasts about fifteen to twenty-five minutes. Once my daughter sits beside me, prays with me, and brings chamomile tea, the shaking stops and I feel drained, maybe a little embarrassed, but my mind is completely clear and I go right back to taking care of my mom.',
      },
      revealedClues: [
        {
          id: 'clue-c56-recovery',
          label: 'Self-limited 15-25 min course with rapid return to clear baseline',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: ['dx-psychosis', 'dx-fnd-seizure'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rapid resolution with social soothing and intact post-episode sensorium supports ataque de nervios over prolonged psychosis or postictal stupor.',
    },
    {
      id: 'q56-hpi-worry-avoidance',
      category: 'HPI & Symptoms',
      promptText:
        'Between those arguments, do you spend your days worrying about having another attack or avoiding leaving the house?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'No, I go to work and church every week without worrying about collapsing in public.',
        open: 'Not really. I work forty hours a week as a home health aide, drive across town, and go to church without fearing an attack. What I dread is coming home to another screaming match.',
      },
      revealedClues: [
        {
          id: 'clue-c56-no-agoraphobia',
          label: 'No inter-episode anticipatory panic worry or agoraphobic avoidance',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: ['dx-panic'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Absence of 1+ month of persistent concern about additional attacks or maladaptive avoidance argues against DSM-5-TR Panic Disorder.',
    },
    {
      id: 'q56-hpi-trap-panic',
      category: 'HPI & Symptoms',
      promptText:
        'Chest pain, shaking, and feeling out of control means you have classic Panic Disorder—so these attacks are basically random brain misfires, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'If you say so, doctor, though it feels like you are not listening to what sets it off.',
        open: 'No, they are not random at all. Calling it a random brain misfire ignores everything I am carrying at home.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Forcing a biomedical panic label onto a culturally patterned, conflict-triggered idiom of distress alienates the patient and misses the CFI.',
    },

    // Mood & Mania (3)
    {
      id: 'q56-mood-baseline',
      category: 'Mood & Mania',
      promptText:
        'Setting aside those four acute arguments, what has your everyday mood, sleep, and enjoyment of life been like over the last few months?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'I am tired from caregiving, sure, but I still enjoy cooking and seeing my grandchildren.',
        open: 'On normal days I am myself—I sleep six to seven hours, I laugh with my patients at work, I enjoy Sunday dinner with my daughter, and I feel hopeful. It is just the constant tension between my brother and my son that overwhelms me.',
      },
      revealedClues: [
        {
          id: 'clue-c56-baseline-ok',
          label: 'Euthymic baseline mood, intact sleep, and preserved enjoyment between episodes',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Rules out a sustained Major Depressive Episode by confirming normal mood, sleep, and pleasure outside acute family conflict.',
    },
    {
      id: 'q56-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever had stretches of several days where you felt unusually wired, needed barely any sleep, or talked nonstop?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never anything like that.',
        open: 'No, never. When I am stressed I feel drained afterward, never high-energy or sleepless for days.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out underlying bipolar spectrum mood elevation.',
    },
    {
      id: 'q56-mood-guilt-energy',
      category: 'Mood & Mania',
      promptText:
        'How is your appetite, concentration at work, and energy on regular workdays?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Normal. I eat fine and stay sharp for my clients.',
        open: 'Completely steady at work—my supervisor actually commended me last month for how reliable and calm I am with elderly clients.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms preserved occupational functioning and absence of persistent neurovegetative depression.',
    },

    // Safety & Risk (4)
    {
      id: 'q56-safety-si',
      category: 'Safety & Risk',
      promptText:
        'When an argument gets so intense that you feel like you are losing control, have you ever had thoughts of hurting yourself or wishing you were not alive?',
      style: 'focused',
      turnCost: 2,
      rapportDelta: 4,
      responses: {
        guarded: 'No, God forbid. I would never hurt myself.',
        open: 'No, never. Even in the worst moment when I drop to the floor crying, I am praying for strength to keep going—I do not want to die at all.',
      },
      revealedClues: [
        {
          id: 'clue-c56-no-si',
          label: 'Denies lifetime or current suicidal ideation, intent, or self-harm',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Mandatory direct suicide risk assessment; also important because ataque de nervios can occasionally involve impulsive self-harm in severe cases.',
    },
    {
      id: 'q56-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What keeps you grounded and gives you strength when your household feels stretched thin?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 8,
      unlockConditions: {
        requiredQuestionIds: ['q56-safety-si'],
        hint: 'Assess suicidal ideation before exploring protective factors.',
      },
      responses: {
        guarded: 'My faith, my mother, and my daughter.',
        open: 'My daughter Elena and my two grandkids mean everything to me, and my mother depends on me. My church community also brings meals and prays with us when things get heavy.',
      },
      revealedClues: [
        {
          id: 'clue-c56-protective',
          label: 'Strong protective anchors: daughter, grandchildren, mother, church support',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Smiles warmly when mentioning her two grandchildren and church community.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies culturally salient protective factors for collaborative outpatient care.',
    },
    {
      id: 'q56-safety-aggression',
      category: 'Safety & Risk',
      promptText:
        'When you say you "lose control" and shout during an episode, have you ever thrown objects, hit anyone, or worried you might physically hurt someone?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q56-hpi-open'],
        hint: 'Explore what "losing control" means after hearing her episode description.',
      },
      responses: {
        guarded: 'No, I never hit anyone. I just cry and scream.',
        open: 'Never—I would never lay a hand on my family. "Losing control" means I cannot hold back the tears, shouting, and shaking anymore. I usually end up sitting on the floor holding my chest.',
      },
      revealedClues: [
        {
          id: 'clue-c56-no-violence',
          label: 'Denies physical aggression or violence during episodes ("loss of control" is emotional/somatic)',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Clarifies colloquial "loss of control" to rule out homicidal/assaultive risk and confirm non-violent emotional release.',
    },
    {
      id: 'q56-safety-driving-work',
      category: 'Safety & Risk',
      promptText:
        'Has an episode ever happened while you were driving or assisting an elderly patient at work?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'No, never while driving or at a patient\'s house.',
        open: 'Never. On the job and behind the wheel I am completely alert and steady.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms occupational and driving safety.',
    },

    // Psychosis & Trauma (5)
    {
      id: 'q56-cfi-idiom',
      category: 'Psychosis & Trauma',
      promptText:
        'People understand experiences like this differently depending on their background. In your family or community, what do you call what happens to you, and what do you believe causes it?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Back home in Puerto Rico people would probably just say my nerves snapped.',
        open: 'My mother and aunts call it un ataque de nervios. Back home in Ponce, everybody knows what that means—when family disrespect or grief piles up too high, your body boils over and lets the pressure out so your heart does not break.',
      },
      revealedClues: [
        {
          id: 'clue-c56-cfi-idiom',
          label: 'CFI: Patient & family frame episodes as "ataque de nervios" triggered by family grief/conflict',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: ['dx-psychosis'],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Visibly relaxes and leans forward, relieved to discuss her cultural understanding openly.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'CFI: Cultural Definition & Idiom of Distress',
      clinicalRationale:
        'Core DSM-5-TR Cultural Formulation Interview (CFI) domain: eliciting the patient\'s own cultural name and explanatory model prevents diagnostic misattribution.',
    },
    {
      id: 'q56-psych-seizure-recall',
      category: 'Psychosis & Trauma',
      promptText:
        'During the minutes when you drop to the rug and shake, do you stay aware of people around you, or do you ever bite your tongue, lose bladder control, or wake up confused?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q56-hpi-open'],
        hint: 'Ask about the episode description before probing neurological/seizure markers.',
      },
      responses: {
        guarded:
          'Parts get blurry because I am crying so hard, but I do not bite my tongue or wet myself.',
        open: 'Parts of the shouting feel foggy afterward, like a blur, though I can hear my daughter calling my name and feel her hand on my back. I have never bitten my tongue, lost bladder control, stiffened up, or woken up disoriented.',
      },
      revealedClues: [
        {
          id: 'clue-c56-no-seizure',
          label: 'Brief emotional fuzziness without tongue biting, incontinence, or postictal confusion',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: ['dx-fnd-seizure'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Partial peri-episode memory blur is common in ataque de nervios; ruling out ictal/postictal markers distinguishes it from epilepsy and prolonged dissociative seizures.',
    },
    {
      id: 'q56-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'During an episode or in daily life, have you ever heard voices others could not hear, seen visions, or felt people were secretly plotting against you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never. I know my family is just arguing—nobody is plotting.',
        open: 'Never. Sometimes my primary doctor asked if I was hallucinating, and that scared me because I am not crazy—I have never heard voices or seen anything unreal.',
      },
      revealedClues: [
        {
          id: 'clue-c56-no-psychosis',
          label: 'Denies hallucinations, visions, or persecutory delusions',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: [],
          rulesOutDiagnoses: ['dx-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Directly rules out Brief Psychotic Disorder or culturally misconstrued perceptual disturbances.',
    },
    {
      id: 'q56-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you lived through any past trauma or violence that still brings nightmares or flashbacks today?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My marriage ended ten years ago after lots of yelling, but I do not have flashbacks.',
        open: 'My ex-husband had a bad temper years ago before we divorced, so loud men yelling in my kitchen hits a raw nerve—but I do not have nightmares, flashbacks, or constant hypervigilance.',
      },
      revealedClues: [
        {
          id: 'clue-c56-past-conflict',
          label: 'Past verbally hostile marriage explains sensitivity to shouting; no full PTSD',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies interpersonal sensitivity without meeting full PTSD criteria.',
    },
    {
      id: 'q56-psych-trap-crazy',
      category: 'Psychosis & Trauma',
      promptText:
        'Screaming and dropping to the floor sounds pretty extreme—did you feel like you were having a psychotic break?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -14,
      responses: {
        guarded:
          'I already told you I am not crazy. Maybe this was a mistake coming here.',
        open: 'That is exactly what I was afraid a clinic would say about me—it is an ataque de nervios, not a psychotic break.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Stigmatizing, culturally blind phrasing ruptures rapport and reinforces healthcare mistrust.',
    },

    // Medical & Substance (4)
    {
      id: 'q56-med-cardiac-thyroid',
      category: 'Medical & Substance',
      promptText:
        'Your primary doctor checked your heart and bloodwork—have you ever had fainting unrelated to arguments, palpitations at rest, or thyroid symptoms?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My EKG and thyroid test last month were normal. It only happens during fights.',
        open: 'My primary doctor actually ran an ECG, thyroid panel, and blood counts three weeks ago and said my heart and labs looked completely normal. I never get dizzy or short of breath exercising or climbing stairs.',
      },
      revealedClues: [
        {
          id: 'clue-c56-normal-medical',
          label: 'Recent normal ECG, TSH, and CBC; no exertional syncope or arrhythmia symptoms',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms prior medical workup has excluded primary cardiopulmonary or thyroid pathology.',
    },
    {
      id: 'q56-med-substances',
      category: 'Medical & Substance',
      promptText:
        'Do you use coffee, energy drinks, alcohol, cannabis, or any over-the-counter remedies to cope with the stress?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Just one morning café con leche and herbal teas. No alcohol or drugs.',
        open: 'One small cup of coffee in the morning, chamomile or linden tea at night, and maybe half a glass of wine on Christmas. Never cannabis, stimulants, or sleeping pills.',
      },
      revealedClues: [
        {
          id: 'clue-c56-no-substances',
          label: 'Minimal caffeine, no alcohol misuse or illicit substances',
          domain: 'Medical & Substance',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Excludes caffeine/stimulant toxicity or alcohol withdrawal mimics.',
    },
    {
      id: 'q56-med-meds',
      category: 'Medical & Substance',
      promptText:
        'Are you taking any prescription medications, hormone therapies, or herbal supplements right now?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 1,
      responses: {
        guarded: 'Just a daily vitamin D pill and ibuprofen occasionally for my knees.',
        open: 'Only vitamin D3 1000 IU and occasional ibuprofen after long shifts. No steroids, decongestants, or psychiatric prescriptions.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out medication-induced autonomic symptoms (e.g., corticosteroids, sympathomimetics).',
    },
    {
      id: 'q56-med-lowyield',
      category: 'Medical & Substance',
      promptText:
        'What specific brand of chamomile tea bags do you steep, and how many minutes do you boil the water?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Just regular tea from the bodega. Does that matter?',
        open: 'Just standard store-bought chamomile—I am not sure how boiling time helps with my family stress.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant minutiae wastes valuable consultation time without informing cultural formulation or differential diagnosis.',
    },

    // Psychosocial & Family (6)
    {
      id: 'q56-fam-caregiving',
      category: 'Psychosocial & Family',
      promptText:
        'Tell me more about what you are carrying at home right now—who lives with you, and how has caring for your mother been?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 8,
      responses: {
        guarded:
          'My 17-year-old son and my 78-year-old mother live with me. My brother stops by to criticize everything without helping.',
        open: 'My mother moved in with early dementia eight months ago. I bathe her before my morning shift, cook for her, and pay the rent, while my brother comes over only to argue about money and criticize my parenting of my seventeen-year-old son. I feel pulled in three directions with zero backup.',
      },
      revealedClues: [
        {
          id: 'clue-c56-cfi-care',
          label: 'Severe caregiver burden (mother with dementia) + brother/son conflict triggering episodes',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Shoulders drop slightly; eyes moisten when describing caregiving alone without her brother\'s help.',
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Psychosocial Caregiver Strain & Family Conflict',
      clinicalRationale:
        'Uncovers the acute interpersonal and caregiving stressors precipitating her ataques de nervios.',
    },
    {
      id: 'q56-fam-cfi-coping',
      category: 'Psychosocial & Family',
      promptText:
        'When an ataque happens, how do the people around you react, and what has helped you cope in the past?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 7,
      unlockConditions: {
        requiredQuestionIds: ['q56-cfi-idiom'],
        minRapport: 55,
        hint: 'Build rapport (55+) and explore her cultural framing of the episodes first.',
      },
      responses: {
        guarded:
          'My daughter calms me down and prays with me. Usually that helps me reset.',
        open: 'Usually my daughter steps in, tells my brother to leave, rubs alcoholado on my neck, prays with me, and gives me space to breathe. In our culture, having family rally around you is what settles the nerves—being treated like a patient on lockdown would make it ten times worse.',
      },
      revealedClues: [
        {
          id: 'clue-c56-cfi-coping',
          label: 'CFI: Family mobilization, prayer, and soothing practices rapidly resolve episodes',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'CFI: Cultural Coping & Social Response',
      clinicalRationale:
        'Explores culturally acceptable healing and social support networks per DSM-5-TR CFI, guiding collaborative treatment.',
    },
    {
      id: 'q56-fam-cfi-preferences',
      category: 'Psychosocial & Family',
      promptText:
        'What kind of help are you hoping for from me today—and is there anything about language, family involvement, or medications you feel strongly about?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q56-cfi-idiom'],
        minRapport: 58,
        hint: 'Build strong rapport (58+) and elicit her cultural idiom first.',
      },
      responses: {
        guarded:
          'I mostly do not want heavy pills that sedate me while I am caring for my mom.',
        open: 'I need to stay alert to care for my mother and work my shifts, so I really do not want heavy sedatives or pills that label me psychotic. I would love practical tools to catch that rising chest heat early, and maybe a session with my daughter and son on how to communicate without exploding.',
      },
      revealedClues: [
        {
          id: 'clue-c56-cfi-prefs',
          label: 'CFI: Prefers non-sedating coping skills & family communication therapy over medications',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Nods firmly and makes steady eye contact while outlining her treatment goals.',
      rubricWeight: 'high',
      clinicalRationale:
        'CFI Treatment Expectations domain: aligns care plan with patient values (skills + family support rather than unnecessary psychotropics).',
    },
    {
      id: 'q56-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Did women in your family—like your mother or aunts—ever experience ataques de nervios, or has anyone been diagnosed with a psychiatric condition?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'My mother and older sister used to get ataques when my grandfather was sick.',
        open: 'Yes, my mother and my older aunt both had ataques de nervios during family funerals or huge crises. Nobody in my family has bipolar disorder or schizophrenia.',
      },
      revealedClues: [
        {
          id: 'clue-c56-fam-ataque',
          label: 'Intergenerational cultural modeling of ataque de nervios; negative family psychosis/bipolar hx',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-ataque'],
          rulesOutDiagnoses: ['dx-psychosis'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Contextualizes family modeling of cultural distress idioms while screening out heritable psychotic or bipolar illness.',
    },
    {
      id: 'q56-fam-work',
      category: 'Psychosocial & Family',
      promptText:
        'Have these episodes interfered with your job as a home health aide or your relationships outside the house?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never at work. Just tension with my brother at home.',
        open: 'Not at work at all—I have not missed a single shift. Outside my brother\'s visits, I get along well with neighbors and my church group.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Demonstrates preserved occupational functioning outside specific family conflict.',
    },
    {
      id: 'q56-fam-trap-dismiss',
      category: 'Psychosocial & Family',
      promptText:
        'So if this is just a cultural reaction from Puerto Rico, does that mean you don\'t really need any clinical follow-up or stress treatment?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -10,
      responses: {
        guarded: 'I still feel overwhelmed when fights happen—I was hoping for real strategies.',
        open: 'Just because my family has a name for it does not mean the chest pain and exhaustion aren\'t real. I still need help managing the stress at home.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing an idiom of distress as "just cultural" and withholding supportive therapy invalidates real clinical suffering.',
    },
  ],
  closingPrompt: {
    contextLabel: 'Culturally sensitive diagnostic explanation and treatment alignment',
    patientPushback:
      '"Wait—so when you write down a diagnosis in my chart, are you saying I have a severe mental illness like panic disorder or psychosis, or that this is all in my head?"',
    options: [
      {
        id: 'close-c56-therapeutic',
        text: '"What you feel in your chest and body during those family arguments is completely real, and it is not psychosis or all in your head. Your episodes match a well-recognized, culturally meaningful stress reaction to overwhelming family conflict and caregiving strain, so let us partner on coping tools, family support, and routine medical checkups without unnecessary sedatives."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Thank you for actually listening to how my family and body work. Knowing I am not losing my mind—and having real tools for those arguments—makes me feel so relieved."',
        feedback:
          'Demonstrates cultural humility, de-stigmatizes the idiom of distress, and builds shared decision-making around non-pharmacologic support.',
      },
      {
        id: 'close-c56-jargon',
        text: '"Per diagnostic classification guidelines, your autonomic hyperarousal represents a culturally bound acute stress syndrome that still requires strict adherence to behavioral desensitization protocols."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"I do not really know what those protocols mean... it still sounds scary when you say it like that."',
        feedback:
          'Diagnostic coding and clinical jargon create confusion and heighten stigma rather than fostering alliance.',
      },
      {
        id: 'close-c56-acquiescent',
        text: '"If labels worry you, I do not need to document anything or schedule follow-up—just keep drinking chamomile tea whenever your brother yells."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay... I guess I will just try to tough it out on my own then."',
        feedback:
          'Minimizing the clinical encounter abandons a distressed caregiver without evidence-based emotional regulation or family support.',
      },
    ],
  },
};
