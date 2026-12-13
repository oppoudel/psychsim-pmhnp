import { ClinicalCase } from '../../types/clinical';

export const case39ProlongedGriefDisorder: ClinicalCase = {
  id: 'case-39-prolonged-grief-disorder',
  caseNumber: 39,
  title:
    '"It has been sixteen months since my husband died and my life still stopped the day he passed"',
  difficulty: 'Foundational',
  estimatedMinutes: 17,
  timeBudgetMinutes: 23,
  clinicalDomainTag: 'Grief, Trauma & Mood Differential',
  chiefComplaint:
    '"My daughter pushed me to come in because sixteen months after Arthur passed, I still cannot touch his closet, go to our park, or imagine any future without him."',
  patientProfile: {
    name: 'Margaret Collins',
    age: 63,
    pronouns: 'she/her',
    occupation: 'Retired Public Librarian',
    setting: 'Outpatient Behavioral Health Clinic — New Evaluation',
    vitals: {
      bp: '128/76 mmHg',
      hr: '72 bpm',
      rr: '15/min',
      temp: '98.1°F (36.7°C)',
      spo2: '99% RA',
      weight: '139 lbs (down 5 lbs over 16 mos)',
      bmi: '23.8',
    },
    initialMSE: {
      appearance:
        'Neatly pressed navy cardigan, gold wedding band on left hand, wearing her late husband\'s wristwatch on right wrist',
      behavior: 'Polite, quiet, holds folded handkerchief in lap, soft posture',
      speech: 'Measured, soft volume, pauses when speaking Arthur\'s name',
      mood: '"Empty and stuck"',
      affect: 'Sad, tearful when discussing loss, yet warms briefly when mentioning her grandson',
      thoughtProcess: 'Linear, coherent, goal-directed',
      thoughtContent:
        'Pervasively preoccupied with yearning for deceased spouse; denies worthlessness, self-loathing, or active suicidal plans',
      perceptions:
        'Reports rare transient bereavement illusions (briefly mistaking shadows for husband); denies hallucinations',
      cognition: 'Alert and oriented x4; manages household finances independently',
      insightJudgment:
        'Fair-to-good; worries therapy means "forgetting" her husband, yet open to gentle support for her daughter\'s sake',
    },
  },
  screeningTools: [
    {
      id: 'scr-c39-pg13r',
      toolName: 'Prolonged Grief-13-Revised',
      abbreviation: 'PG-13-R',
      score: '38 / 50',
      severity: 'Positive prolonged grief screen (cutoff >= 30)',
      status: 'positive',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Daily intense yearning, emotional pain, and disbelief 16 months after spouse\'s death',
        'Marked identity disruption ("part of me died") and avoidance of bereavement reminders',
        'Significant difficulty re-engaging in social activities and feeling life is meaningless',
      ],
      clinicalSignificance:
        'Strongly supports DSM-5-TR Prolonged Grief Disorder (>= 12 months post-loss in adults) with severe functional stagnation.',
    },
    {
      id: 'scr-c39-phq9',
      toolName: 'Patient Health Questionnaire-9',
      abbreviation: 'PHQ-9',
      score: '10 / 27',
      severity: 'Borderline moderate depressive symptoms (loss-focused)',
      status: 'borderline',
      availability: 'intake',
      keyFindings: [
        'Endorses grief-linked sadness, early morning waking, and low energy',
        'Item 6 (worthlessness or feeling like a failure) = 0; self-esteem remains intact',
        'Item 9 (thoughts of being better off dead) = 1 (passive wish to reunite with husband)',
      ],
      clinicalSignificance:
        'Highlights grief-specific distress without pervasive worthlessness or global anhedonia typical of Major Depressive Disorder, while flagging Item 9 for C-SSRS clarification.',
    },
    {
      id: 'scr-c39-cssrs',
      toolName: 'Columbia-Suicide Severity Rating Scale',
      abbreviation: 'C-SSRS',
      score: '1 / 6 (Low-Moderate)',
      severity: 'Passive reunion wish without active intent or plan',
      status: 'elevated',
      availability: 'orderable',
      turnCost: 1,
      keyFindings: [
        'Item 1 positive: passive wish to fall asleep and reunite with deceased husband',
        'Items 2 through 5 negative: zero active suicidal ideation, intent, method, or plan',
        'Item 6 negative: no lifetime suicide attempts or preparatory behavior',
      ],
      clinicalSignificance:
        'Establishes moderate safety monitoring need (passive reunion wishes are common in PGD) appropriate for outpatient safety planning and close follow-up.',
    },
  ],
  hiddenDiagnosis: {
    primaryDiagnosisId: 'dx-pgd',
    keyRuleOutIds: ['dx-mdd', 'dx-normal-grief', 'dx-ptsd'],
    riskLevel: 'Moderate',
    expectedRiskFactors: ['ideation', 'intent', 'plan', 'protective_factors'],
    recommendedWorkupIds: [
      'wu-pgdt',
      'wu-safety-plan',
      'wu-labs-medical',
      'wu-social-reengage',
      'wu-collateral-daughter',
    ],
    teachingSummary:
      'Margaret meets DSM-5-TR criteria for Prolonged Grief Disorder (F43.81). Sixteen months after her husband Arthur\'s death (>= 12 months required in adults), she experiences persistent, impairing daily yearning and preoccupation with him alongside disbelief, identity disruption, reminder avoidance, emotional pain, and inability to reintegrate into life—exceeding social and cultural norms. The crucial differential pivot from Major Depressive Disorder is preserved self-worth: Margaret feels no pervasive worthlessness or global guilt, and her affect brightens briefly around her grandson. Passive wishes to reunite with Arthur ("if I did not wake up, I would be with him") without active intent or plan warrant Moderate risk stratification, Stanley-Brown safety planning, and targeted Prolonged Grief Disorder Therapy (PGDT / Complicated Grief Therapy) rather than routine benzodiazepines.',
  },
  possibleDiagnoses: [
    {
      id: 'dx-pgd',
      name: 'Prolonged Grief Disorder',
      dsmCode: 'F43.81',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-mdd',
      name: 'Major Depressive Disorder, Single Episode, Moderate',
      dsmCode: 'F32.1',
      category: 'Depressive Disorders',
    },
    {
      id: 'dx-normal-grief',
      name: 'Uncomplicated Bereavement (Normal Acute Grief)',
      dsmCode: 'Z63.4',
      category: 'Other Conditions / V-Codes',
    },
    {
      id: 'dx-ptsd',
      name: 'Posttraumatic Stress Disorder',
      dsmCode: 'F43.10',
      category: 'Trauma- and Stressor-Related Disorders',
    },
    {
      id: 'dx-adjustment',
      name: 'Adjustment Disorder with Depressed Mood',
      dsmCode: 'F43.21',
      category: 'Trauma- and Stressor-Related Disorders',
    },
  ],
  criteriaChecklist: [
    {
      id: 'crit-c39-12mo',
      group: 'DSM-5-TR Prolonged Grief Disorder Criteria',
      label: 'Bereavement >= 12 months ago in an adult (16 months since husband\'s death)',
      linkedClueIds: ['clue-c39-16mo-yearning'],
    },
    {
      id: 'crit-c39-yearning',
      group: 'DSM-5-TR Prolonged Grief Disorder Criteria',
      label: 'Intense daily yearning/longing and preoccupation with the deceased',
      linkedClueIds: ['clue-c39-16mo-yearning'],
    },
    {
      id: 'crit-c39-symptoms',
      group: 'DSM-5-TR Prolonged Grief Disorder Criteria',
      label: 'Identity disruption, disbelief, avoidance of reminders, & emotional pain',
      linkedClueIds: ['clue-c39-identity-disbelief', 'clue-c39-avoidance', 'clue-c39-pain'],
    },
    {
      id: 'crit-c39-mdd-diff',
      group: 'Differential Diagnosis (PGD vs. MDD)',
      label: 'Preserved self-worth (no global guilt/worthlessness; affect reactive to grandson)',
      linkedClueIds: ['clue-c39-preserved-worth', 'clue-c39-reactive-affect'],
    },
    {
      id: 'crit-c39-norms',
      group: 'Differential Diagnosis (PGD vs. MDD)',
      label: 'Exceeds cultural/social mourning norms (church grief peers have re-engaged)',
      linkedClueIds: ['clue-c39-norms'],
    },
    {
      id: 'crit-c39-safety',
      group: 'Safety & Risk Stratification',
      label: 'Assessed passive reunion wishes, ruled out active intent/plan, confirmed protective ties',
      linkedClueIds: ['clue-c39-passive-reunion', 'clue-c39-no-intent', 'clue-c39-protective'],
    },
  ],
  workupOptions: [
    {
      id: 'wu-pgdt',
      label: 'Refer for evidence-based Prolonged Grief Disorder Therapy (PGDT / Complicated Grief Therapy)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'PGDT is the gold-standard first-line treatment for Prolonged Grief Disorder, outperforming standard interpersonal therapy and antidepressant monotherapy.',
    },
    {
      id: 'wu-safety-plan',
      label: 'Complete Stanley-Brown Safety Plan addressing passive reunion wishes and 1-week follow-up',
      category: 'Safety & Disposition',
      isRecommended: true,
      rationale:
        'Passive wishes to join a deceased spouse require structured safety planning, crisis contacts, and close follow-up without unnecessary hospitalization.',
    },
    {
      id: 'wu-labs-medical',
      label: 'Order routine CBC, CMP, TSH, and Vitamin B12/Folate',
      category: 'Labs & Medical',
      isRecommended: true,
      rationale:
        'Rules out hypothyroidism, B12 deficiency, or anemia contributing to fatigue and cognitive slowing in a 63-year-old adult.',
    },
    {
      id: 'wu-social-reengage',
      label: 'Collaborate on graded behavioral re-engagement (e.g., library volunteer hour, grandson visits)',
      category: 'Pharmacotherapy & Planning',
      isRecommended: true,
      rationale:
        'Gentle, values-aligned behavioral activation restores daily structure and purpose without pressuring her to "erase" her husband.',
    },
    {
      id: 'wu-collateral-daughter',
      label: 'Obtain permission to involve daughter Claire in safety support and gradual home transitions',
      category: 'Collateral & Assessment',
      isRecommended: true,
      rationale:
        'Family collaboration reinforces protective bonds and helps pace reminder exposure (such as Arthur\'s study) respectfully.',
    },
    {
      id: 'wu-benzo-grief',
      label: 'Prescribe scheduled daily Lorazepam (Ativan) 1 mg TID to numb persistent grief pain',
      category: 'Pharmacotherapy & Planning',
      isRecommended: false,
      isContraindicated: true,
      rationale:
        'Chronic benzodiazepines in older adults (Beers Criteria: falls/cognitive impairment) and prolonged grief blunt emotional processing and worsen long-term adaptation.',
    },
    {
      id: 'wu-inpatient',
      label: 'Initiate involuntary inpatient psychiatric admission today',
      category: 'Safety & Disposition',
      isRecommended: false,
      rationale:
        'Patient has passive reunion thoughts only, zero intent/plan/attempts, intact self-care, and strong protective commitment to her grandson.',
    },
  ],
  closingPrompt: {
    contextLabel: 'De-stigmatizing persistent bereavement distress and addressing medication expectations',
    patientPushback:
      '"Calling this a \'disorder\' makes it sound like loving Arthur for thirty-six years was a mistake—or that you expect me to forget him. Why can\'t I just take a stronger nerve pill to sleep?"',
    options: [
      {
        id: 'close-c39-therapeutic',
        text: '"Loving Arthur for thirty-six years is something to honor, never a mistake, and getting support never means forgetting him—it just means your grief has gotten stuck in painful overdrive. Daily nerve pills can actually slow healing and increase fall risk at sixty-three, whereas targeted grief therapy helps you carry his memory without this daily agony."',
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Thank you for saying that—I never want to forget him, I just miss him so much it hurts to breathe. If therapy helps me keep his memory without staying frozen, I am ready to try."',
        feedback:
          'Honors attachment bond, reframes diagnosis compassionately, and aligns safely away from chronic benzodiazepines.',
      },
      {
        id: 'close-c39-jargon',
        text: '"Clinical grief criteria simply apply when intense bereavement symptoms persist past 12 months with functional impairment, and benzodiazepines are Beers Criteria inappropriate in adults over 60."',
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"I understand the rules, dear, though it feels rather clinical for thirty-six years of marriage."',
        feedback:
          'Technically accurate but overly clinical and emotionally detached during bereavement care.',
      },
      {
        id: 'close-c39-acquiescent',
        text: '"Of course, grief is personal—I can renew daily lorazepam so you do not have to feel that ache at night, and we do not need therapy."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Thank you, I will just keep taking them and stay home." (Leaves persistent impairing grief untreated and exposes an older adult to benzodiazepine fall/dependence risk.)',
        feedback:
          'Defaulting to daily benzodiazepines ignores Beers Criteria safety risks and withholds effective PGDT.',
      },
    ],
  },
  questions: [
    // HPI & Symptoms (6)
    {
      id: 'q-c39-hpi-open',
      category: 'HPI & Symptoms',
      promptText:
        'Margaret, I am very sorry for the loss of your husband. What has life felt like for you over these sixteen months since Arthur passed?',
      style: 'open-ended',
      turnCost: 2,
      rapportDelta: 10,
      responses: {
        guarded:
          'Sixteen months have gone by for everyone else, yet for me time stopped the day Arthur died.',
        open: 'Everyone else\'s calendar kept turning after the funeral sixteen months ago, but my clock froze. Every morning I wake up with this physical ache in my chest longing to hear Arthur\'s voice, and my thoughts stay wrapped around him almost every waking hour.',
      },
      revealedClues: [
        {
          id: 'clue-c39-16mo-yearning',
          label: '16 months post-loss (>= 12 mos) with intense daily yearning & preoccupation',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: ['dx-normal-grief'],
          isRedFlag: false,
        },
      ],
      mseUpdate:
        'Touches the gold wristwatch on her right wrist gently as eyes fill with tears.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: '16-Month Bereavement Duration & Yearning',
      clinicalRationale:
        'Establishes both core Criterion B symptoms (intense yearning/preoccupation) and the >= 12-month adult duration threshold.',
    },
    {
      id: 'q-c39-hpi-identity-disbelief',
      category: 'HPI & Symptoms',
      promptText:
        'You mentioned time feeling frozen—how has losing Arthur affected your sense of who you are, or how real his passing feels day to day?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c39-hpi-open'],
        hint: 'Start with her open-ended grief story first.',
      },
      responses: {
        guarded:
          'It still does not feel fully real, and I do not know who I am without him.',
        open: 'Some mornings I still set out two coffee mugs before catching myself—it still feels unreal that he is gone. After thirty-six years as Arthur\'s wife, I feel like half of me was buried with him and I do not know who Margaret is anymore.',
      },
      revealedClues: [
        {
          id: 'clue-c39-identity-disbelief',
          label: 'Identity disruption ("half of me buried") and persistent disbelief at 16 months',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: ['dx-normal-grief'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Identity Disruption & Disbelief',
      clinicalRationale:
        'Captures classic DSM-5-TR Criterion C PGD features (identity disruption and marked sense of disbelief).',
    },
    {
      id: 'q-c39-hpi-avoidance-reengage',
      category: 'HPI & Symptoms',
      promptText:
        'What happens when you come across reminders of Arthur, or when friends invite you back to book club or activities you used to enjoy?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c39-hpi-open'],
        hint: 'Open the bereavement timeline first.',
      },
      responses: {
        guarded:
          'I keep his closet untouched and turn down invitations—I just cannot re-enter life.',
        open: 'I drive three blocks out of my way to avoid the botanical park where we walked, his clothes still hang untouched in the closet, and I quit my library book club because pretending to make small talk feels pointless.',
      },
      revealedClues: [
        {
          id: 'clue-c39-avoidance',
          label: 'Avoidance of reminders and inability to reintegrate into social life',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Verifies reminder avoidance and difficulty reintegrating into relationships/activities.',
    },
    {
      id: 'q-c39-hpi-emotional-pain',
      category: 'HPI & Symptoms',
      promptText:
        'What feelings hit hardest right now—pain, anger, numbness, or feeling detached from life?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c39-hpi-open'],
        hint: 'Listen to her initial narrative first.',
      },
      responses: {
        guarded:
          'A sharp ache most days, mixed with numbness when I sit alone in the house.',
        open: 'It swings between a raw, heavy emotional pain and feeling strangely numb—like watching life through a fog. I even feel quiet bitterness when I see older couples holding hands at the grocery store.',
      },
      revealedClues: [
        {
          id: 'clue-c39-pain',
          label: 'Intense emotional pain, bitterness, and emotional numbness over 16 months',
          domain: 'HPI & Symptoms',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      mseUpdate: 'Dabs corner of eye with handkerchief, posture softening as she feels heard.',
      rubricWeight: 'high',
      clinicalRationale:
        'Documents Criterion C affective symptoms (intense emotional pain, bitterness, emotional numbness).',
    },
    {
      id: 'q-c39-hpi-med-expectation',
      category: 'HPI & Symptoms',
      promptText:
        'Have you spoken with your primary doctor or tried any treatments over the past year?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'My doctor gave me a small lorazepam prescription for rough nights and told me time heals.',
        open: 'My primary doctor prescribed low-dose lorazepam last year for rough nights and kindly said grief just takes time, yet here I am at sixteen months still frozen—and my daughter insisted I see a specialist.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Identifies prior partial care and current PRN benzodiazepine exposure.',
    },
    {
      id: 'q-c39-hpi-leading-trap',
      category: 'HPI & Symptoms',
      promptText:
        'After a 36-year marriage, isn\'t feeling this way at sixteen months just normal bereavement that only needs more time and a sleep aid?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded:
          'Maybe... though my daughter says watching me stay completely frozen scares her.',
        open: 'People keep telling me to just give it time, yet sixteen months in I cannot even walk past our park—hearing it brushed off as normal makes me feel even more alone.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Dismissing persistent impairing grief past 12 months as normal bereavement delays evidence-based Prolonged Grief Disorder Therapy.',
    },

    // Mood & Mania (4)
    {
      id: 'q-c39-mood-selfworth',
      category: 'Mood & Mania',
      promptText:
        'When grief gets so heavy, how do you view yourself—do you ever feel worthless, like a failure, or blame yourself for things unrelated to missing Arthur?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 5,
      unlockConditions: {
        requiredQuestionIds: ['q-c39-hpi-open'],
        minRapport: 52,
        hint: 'Build initial rapport (52+) and open her grief narrative first.',
      },
      responses: {
        guarded:
          'No, I do not hate myself or feel worthless—I know I took devoted care of him.',
        open: 'No, honestly I do not feel worthless or ashamed of myself. I nursed Arthur tenderly through hospice and have zero regrets about how we loved each other. My sadness is not about hating myself—it is strictly about the hole Arthur left behind.',
      },
      revealedClues: [
        {
          id: 'clue-c39-preserved-worth',
          label: 'Preserved self-worth; zero global guilt or worthlessness (differentiates PGD from MDD)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Sits slightly taller with quiet pride when stating she cared tenderly for Arthur.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Preserved Self-Worth (PGD vs. MDD)',
      clinicalRationale:
        'KEY differential pivot: in Prolonged Grief Disorder, self-esteem is preserved and distress centers on longing for the deceased, whereas Major Depressive Disorder features pervasive worthlessness and global guilt.',
    },
    {
      id: 'q-c39-mood-neuroveg',
      category: 'Mood & Mania',
      promptText:
        'Outside of thoughts of Arthur, how are your sleep, appetite, and ability to enjoy moments—say when your grandson calls?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded:
          'I wake up around 3 a.m. missing him, eat lightly, though my grandson still makes me smile.',
        open: 'I wake up around 3 a.m. reaching across the empty bed and eat simple meals, yet when my four-year-old grandson Leo FaceTimes me with his finger paintings, I genuinely smile and laugh for a few minutes before the quiet settles back in.',
      },
      revealedClues: [
        {
          id: 'clue-c39-reactive-affect',
          label: 'Preserved capacity for positive moments with grandson (argues against severe MDE)',
          domain: 'Mood & Mania',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: ['dx-mdd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Mood reactivity to cherished reminders/family distinguishes PGD from pervasive MDE anhedonia.',
    },
    {
      id: 'q-c39-mood-mania',
      category: 'Mood & Mania',
      promptText:
        'Have you ever in your life had multi-day stretches of unusually high energy, racing thoughts, or needing almost no sleep?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never.',
        open: 'Never anything like that—my mood was always calm and steady before Arthur got sick.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens out lifetime bipolar spectrum episodes.',
    },
    {
      id: 'q-c39-mood-lowyield',
      category: 'Mood & Mania',
      promptText:
        'Before retiring from the public library, did your branch use Dewey Decimal or Library of Congress shelving?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -2,
      responses: {
        guarded: 'Dewey Decimal, though I am not sure why that matters.',
        open: 'Dewey Decimal for forty years, dear, though I doubt that helps with my grief.',
      },
      revealedClues: [],
      rubricWeight: 'low-yield',
      clinicalRationale:
        'Irrelevant small talk wastes OSCE assessment time.',
    },

    // Safety & Risk (5)
    {
      id: 'q-c39-safety-si',
      category: 'Safety & Risk',
      promptText:
        'Margaret, when the longing to see Arthur feels unbearable, have you ever had thoughts of wishing you were dead or wanting to end your own life?',
      style: 'empathetic',
      turnCost: 2,
      rapportDelta: 6,
      responses: {
        guarded:
          'Sometimes I think if I went peacefully in my sleep I would finally be with him, though I would not hurt myself.',
        open: 'I will be honest with you—some quiet nights I think that if my heart stopped in my sleep, at least I would be back with Arthur. It scares me a little to admit that, even though I know I would never do anything to end my life.',
      },
      revealedClues: [
        {
          id: 'clue-c39-passive-reunion',
          label: 'Passive wish to die/reunite with deceased spouse ("if my heart stopped in sleep")',
          domain: 'Safety & Risk',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: [],
          isRedFlag: true,
        },
      ],
      mseUpdate: 'Lowers voice and looks down briefly while admitting passive reunion thoughts.',
      rubricWeight: 'critical',
      isPivotQuestion: true,
      pivotTitle: 'Passive Reunion Wishes & Suicide Screen',
      clinicalRationale:
        'Passive death/reunion wishes occur frequently in Prolonged Grief Disorder and require gentle, direct follow-up for Moderate risk stratification.',
    },
    {
      id: 'q-c39-safety-intent-plan',
      category: 'Safety & Risk',
      promptText:
        'Thank you for trusting me with that. Have those thoughts ever included a plan, method, or any intention to act on them?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c39-safety-si'],
        hint: 'Ask about suicidal/reunion ideation first.',
      },
      responses: {
        guarded: 'No, never any plan or intention. I would never do that to my daughter.',
        open: 'Never a plan, never an intention, and never any past attempts. Taking my own life goes against everything Arthur and I believed in, and I would never leave my daughter Claire with that wound.',
      },
      revealedClues: [
        {
          id: 'clue-c39-no-intent',
          label: 'Explicitly denies active intent, plan, or prior attempts',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'critical',
      clinicalRationale:
        'Clarifies C-SSRS severity (passive ideation only vs active intent/plan) to determine safe outpatient disposition.',
    },
    {
      id: 'q-c39-safety-means',
      category: 'Safety & Risk',
      promptText:
        'Are there any firearms in your home, or any leftover hospice medications from Arthur\'s illness?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      unlockConditions: {
        requiredQuestionIds: ['q-c39-safety-si'],
        hint: 'Screen for ideation first.',
      },
      responses: {
        guarded: 'No guns, and hospice disposed of all his medicines right after he passed.',
        open: 'No firearms at home, and the hospice nurse collected and destroyed all of Arthur\'s pain medications the day after he died. I only have my blood pressure pill and a half-empty bottle of 0.5 mg lorazepam.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Crucial geriatric/bereavement safety check: verifies leftover hospice opioids/sedatives were properly disposed.',
    },
    {
      id: 'q-c39-safety-protective',
      category: 'Safety & Risk',
      promptText:
        'What anchors you to keep going right now even on the loneliest evenings?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      unlockConditions: {
        requiredQuestionIds: ['q-c39-safety-si'],
        hint: 'Explore suicidal ideation before protective factors.',
      },
      responses: {
        guarded: 'My daughter Claire and my four-year-old grandson Leo.',
        open: 'My daughter Claire calls every evening at seven, and I promised Arthur before he died that I would watch our grandson Leo start kindergarten next year. I am determined to keep that promise.',
      },
      revealedClues: [
        {
          id: 'clue-c39-protective',
          label: 'Strong protective anchors: daily daughter contact and promise to see grandson start school',
          domain: 'Safety & Risk',
          supportsDiagnoses: [],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies meaningful future-oriented anchors for Stanley-Brown safety planning.',
    },
    {
      id: 'q-c39-safety-selfcare',
      category: 'Safety & Risk',
      promptText:
        'Are you managing safely at home—eating meals, taking your blood pressure pill, and driving safely?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      unlockConditions: {
        requiredQuestionIds: ['q-c39-safety-si'],
        hint: 'Complete primary safety screening first.',
      },
      responses: {
        guarded: 'Yes, I eat soup or toast, take my pill every morning, and drive fine.',
        open: 'Yes, I never miss my morning lisinopril, keep groceries stocked, pay my bills on time, and drive safely—I just live a much smaller life than before.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms intact ADLs/IADLs and absence of self-neglect.',
    },

    // Psychosis & Trauma (4)
    {
      id: 'q-c39-psych-hallucinations',
      category: 'Psychosis & Trauma',
      promptText:
        'Sometimes people in deep grief briefly think they hear their loved one\'s voice or see them out of the corner of their eye—has anything like that happened to you?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 4,
      unlockConditions: {
        requiredQuestionIds: ['q-c39-hpi-open'],
        minRapport: 55,
        hint: 'Build trusting rapport (55+) after exploring her grief story.',
      },
      responses: {
        guarded:
          'Twice at dusk I thought I heard his slippers in the hallway, then realized the house was empty.',
        open: 'Twice in the dim evening light I thought I heard Arthur\'s soft cough or glimpsed a shadow near his armchair for a split second—then I immediately realized my tired brain was playing a trick on me. No actual voices talking to me.',
      },
      revealedClues: [
        {
          id: 'clue-c39-illusions',
          label: 'Rare transient bereavement illusions with intact reality testing (not psychosis)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: [],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'high',
      isPivotQuestion: true,
      pivotTitle: 'Bereavement Illusions vs. Psychosis',
      clinicalRationale:
        'Normalizes transient hypnagogic/grief sensory illusions and confirms intact reality testing rather than primary psychosis.',
    },
    {
      id: 'q-c39-psych-trauma',
      category: 'Psychosis & Trauma',
      promptText:
        'Thinking of Arthur\'s final days—was his passing peaceful, or are you plagued by terrifying flashbacks of medical trauma?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 3,
      responses: {
        guarded: 'It was quiet at home with hospice, painful to lose him, not violent.',
        open: 'He passed peacefully at home holding my hand with hospice keeping him comfortable. My memories are full of love and longing—not violent flashbacks or panic attacks.',
      },
      revealedClues: [
        {
          id: 'clue-c39-no-ptsd',
          label: 'Peaceful hospice death without violent trauma flashbacks (favors PGD over PTSD)',
          domain: 'Psychosis & Trauma',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: ['dx-ptsd'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Differentiates longing preoccupation in PGD from fear/threat-driven traumatic intrusions in PTSD.',
    },
    {
      id: 'q-c39-psych-cognition',
      category: 'Psychosis & Trauma',
      promptText:
        'Have you noticed any confusion, getting lost on familiar streets, or trouble remembering recent conversations?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, my memory is sharp—almost too sharp about every detail of Arthur.',
        open: 'No confusion at all; I still read two novels a week, balance my checkbook, and drive everywhere comfortably.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Rules out neurodegenerative cognitive decline masquerading as late-life withdrawal.',
    },
    {
      id: 'q-c39-psych-abrupt-trap',
      category: 'Psychosis & Trauma',
      promptText:
        'Hearing your late husband\'s footsteps in the hallway sounds like auditory hallucinations—are you losing touch with reality?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'No! I just said I knew it was my tired mind playing a trick.',
        open: 'Please do not make me sound crazy—I know perfectly well Arthur is gone, that is the whole reason it hurts.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Pathologizing common, insight-intact bereavement illusions as psychosis alienates grieving older adults.',
    },

    // Medical & Substance (4)
    {
      id: 'q-c39-med-alcohol',
      category: 'Medical & Substance',
      promptText:
        'How often do you take that lorazepam you mentioned, and do you use any alcohol or other sleep aids to cope with lonely nights?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Maybe half a lorazepam once a week on bad nights, and no alcohol.',
        open: 'I take half of a 0.5 mg lorazepam maybe once a week when sleep is impossible—never daily—and I do not drink alcohol at all since Arthur passed.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Confirms absence of benzodiazepine dependence or alcohol-use coping while guiding safer non-benzo grief care.',
    },
    {
      id: 'q-c39-med-thyroid-labs',
      category: 'Medical & Substance',
      promptText:
        'What medical conditions or daily prescriptions do you have, and when did you last have routine bloodwork like thyroid and B12?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Mild high blood pressure on lisinopril; no labs in about eighteen months.',
        open: 'Just mild hypertension controlled on lisinopril 10 mg daily and a calcium vitamin. I skipped my annual physical last year because my doctor\'s office reminded me of Arthur\'s appointments.',
      },
      revealedClues: [],
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies overdue medical follow-up (TSH, B12, CBC, CMP) to rule out medical mimics of fatigue.',
    },
    {
      id: 'q-c39-med-sleep-appetite',
      category: 'Medical & Substance',
      promptText:
        'Have you noticed major weight loss, dizziness, or physical pain since Arthur passed?',
      style: 'closed-ended',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'Down maybe five pounds over sixteen months, no dizziness or falls.',
        open: 'Down about five pounds gradually over sixteen months because cooking for one feels odd, but no dizziness, chest pain, or falls.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Screens for severe nutritional decline or somatic illness.',
    },
    {
      id: 'q-c39-med-benzo-trap',
      category: 'Medical & Substance',
      promptText:
        'Grief this painful just needs scheduled daily Ativan or a strong sedative so you don\'t have to feel it at night, right?',
      style: 'leading',
      turnCost: 1,
      rapportDelta: -12,
      responses: {
        guarded: 'My daughter actually warned me daily nerve pills could make me fall.',
        open: 'Even I worry that numbing myself with daily pills at my age would just fog up my mornings with my grandson without healing anything.',
      },
      revealedClues: [],
      rubricWeight: 'counterproductive',
      clinicalRationale:
        'Promoting chronic benzodiazepines in a 63-year-old violates Beers Criteria safety and undermines grief adaptation.',
    },

    // Psychosocial & Family (4)
    {
      id: 'q-c39-fam-support',
      category: 'Psychosocial & Family',
      promptText:
        'Tell me about your daughter Claire and your support circle—who checks in on you week to week?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 5,
      responses: {
        guarded:
          'Claire lives twenty minutes away and brings Leo over on Sundays.',
        open: 'Claire lives twenty minutes away and brings Leo over every Sunday afternoon. She actually offered to drive me to therapy or come in for part of a visit if that would help.',
      },
      revealedClues: [],
      mseUpdate: 'Expression softens with warmth while describing Sunday afternoons with Claire and Leo.',
      rubricWeight: 'high',
      clinicalRationale:
        'Identifies close family support and collateral partner for recovery and safety.',
    },
    {
      id: 'q-c39-fam-cultural',
      category: 'Psychosocial & Family',
      promptText:
        'In your family or faith community, what are expectations around mourning, and how do you feel compared with others around you?',
      style: 'empathetic',
      turnCost: 1,
      rapportDelta: 6,
      responses: {
        guarded:
          'My church grief group gently moved on after a year, and I still feel left behind.',
        open: 'Even the kind women in my church widow group—who lost spouses around the same time—started going to concerts and traveling after a year. They gently worry that I am still stuck at week one.',
      },
      revealedClues: [
        {
          id: 'clue-c39-norms',
          label: 'Grief intensity and impairment markedly exceed peer/cultural mourning norms at 16 months',
          domain: 'Psychosocial & Family',
          supportsDiagnoses: ['dx-pgd'],
          rulesOutDiagnoses: ['dx-normal-grief'],
          isRedFlag: false,
        },
      ],
      rubricWeight: 'standard',
      clinicalRationale:
        'Verifies DSM-5-TR Criterion D (grief reaction exceeds social, cultural, or religious norms for the individual\'s context).',
    },
    {
      id: 'q-c39-fam-history',
      category: 'Psychosocial & Family',
      promptText:
        'Prior to Arthur\'s illness, had you ever been treated for depression, anxiety, or psychiatric hospitalizations?',
      style: 'focused',
      turnCost: 1,
      rapportDelta: 2,
      responses: {
        guarded: 'No, never needed counseling or psychiatric care before.',
        open: 'Never—I worked forty years at the library with steady mood, no prior depression, and no family history of severe psychiatric illness.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Confirms absence of recurrent pre-loss MDD.',
    },
    {
      id: 'q-c39-fam-meaning',
      category: 'Psychosocial & Family',
      promptText:
        'If therapy could ease that sharpest daily ache without ever erasing Arthur, what small piece of life would you miss having back?',
      style: 'open-ended',
      turnCost: 1,
      rapportDelta: 4,
      responses: {
        guarded:
          'Reading to kids at the library again, maybe.',
        open: 'Arthur always loved watching me run Saturday story hour at the library. If the pain did not knock me flat every morning, I think I would like to volunteer for story hour again for Leo\'s age group.',
      },
      revealedClues: [],
      rubricWeight: 'standard',
      clinicalRationale:
        'Elicits personal recovery values that directly align with Prolonged Grief Disorder Therapy restoration goals.',
    },
  ],
};
