import {
  ClinicalCase,
  Difficulty,
  QUESTION_CATEGORIES,
  QuestionNode,
  QuestionStyle,
  RubricWeight,
  ScreeningStatus,
  ValidationResult,
} from '../types/clinical';
import {
  clampRapport,
  computeEffectiveRapportDelta,
  createInitialSession,
  evaluateUnlockStatus,
  INITIAL_RAPPORT,
} from './simulationEngine';

const VALID_DIFFICULTIES = new Set<Difficulty>([
  'Foundational',
  'Intermediate',
  'Complex',
]);
const VALID_CATEGORIES = new Set<string>(QUESTION_CATEGORIES);
const VALID_STYLES = new Set<QuestionStyle>([
  'open-ended',
  'focused',
  'closed-ended',
  'leading',
  'empathetic',
]);
const VALID_WEIGHTS = new Set<RubricWeight>([
  'critical',
  'high',
  'standard',
  'low-yield',
  'counterproductive',
]);
const VALID_SCREENING_STATUSES = new Set<ScreeningStatus>([
  'positive',
  'elevated',
  'borderline',
  'negative',
]);

export function validateClinicalCase(raw: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!raw || typeof raw !== 'object') {
    return {
      valid: false,
      errors: ['Case payload must be a JSON object.'],
      warnings: [],
      reachableCount: 0,
      totalQuestions: 0,
    };
  }

  const c = raw as Partial<ClinicalCase>;

  if (!c.id || typeof c.id !== 'string') errors.push('Missing string field "id".');
  if (!c.title || typeof c.title !== 'string')
    errors.push('Missing string field "title".');
  if (!c.difficulty || !VALID_DIFFICULTIES.has(c.difficulty)) {
    errors.push(
      `Invalid "difficulty". Expected Foundational | Intermediate | Complex.`,
    );
  }
  if (typeof c.estimatedMinutes !== 'number' || c.estimatedMinutes <= 0) {
    errors.push('Field "estimatedMinutes" must be a positive number.');
  }
  if (typeof c.timeBudgetMinutes !== 'number' || c.timeBudgetMinutes <= 0) {
    errors.push('Field "timeBudgetMinutes" must be a positive number.');
  }
  if (!c.chiefComplaint || typeof c.chiefComplaint !== 'string') {
    errors.push('Missing string field "chiefComplaint".');
  }
  if (!c.patientProfile || typeof c.patientProfile !== 'object') {
    errors.push('Missing object "patientProfile".');
  } else {
    if (!c.patientProfile.name) errors.push('Missing "patientProfile.name".');
    if (typeof c.patientProfile.age !== 'number')
      errors.push('Missing numeric "patientProfile.age".');
    if (!c.patientProfile.vitals) errors.push('Missing "patientProfile.vitals".');
    if (!c.patientProfile.initialMSE)
      errors.push('Missing "patientProfile.initialMSE".');
  }

  const diagnoses = Array.isArray(c.possibleDiagnoses) ? c.possibleDiagnoses : [];
  const diagnosisIds = new Set<string>();
  for (const dx of diagnoses) {
    if (!dx.id || !dx.name) {
      errors.push('Each item in "possibleDiagnoses" must have "id" and "name".');
      continue;
    }
    if (diagnosisIds.has(dx.id)) {
      errors.push(`Duplicate diagnosis id "${dx.id}".`);
    }
    diagnosisIds.add(dx.id);
  }
  if (diagnoses.length < 2) {
    errors.push('Case must include at least 2 "possibleDiagnoses".');
  }

  const workups = Array.isArray(c.workupOptions) ? c.workupOptions : [];
  const workupIds = new Set<string>();
  for (const w of workups) {
    if (!w.id || !w.label) {
      errors.push('Each item in "workupOptions" must have "id" and "label".');
      continue;
    }
    if (workupIds.has(w.id)) {
      errors.push(`Duplicate workupOption id "${w.id}".`);
    }
    workupIds.add(w.id);
  }

  if (!c.hiddenDiagnosis || typeof c.hiddenDiagnosis !== 'object') {
    errors.push('Missing object "hiddenDiagnosis".');
  } else {
    if (!diagnosisIds.has(c.hiddenDiagnosis.primaryDiagnosisId)) {
      errors.push(
        `hiddenDiagnosis.primaryDiagnosisId "${c.hiddenDiagnosis.primaryDiagnosisId}" not found in possibleDiagnoses.`,
      );
    }
    for (const ro of c.hiddenDiagnosis.keyRuleOutIds ?? []) {
      if (!diagnosisIds.has(ro)) {
        errors.push(
          `hiddenDiagnosis.keyRuleOutIds references unknown diagnosis "${ro}".`,
        );
      }
    }
    for (const wu of c.hiddenDiagnosis.recommendedWorkupIds ?? []) {
      if (!workupIds.has(wu)) {
        errors.push(
          `hiddenDiagnosis.recommendedWorkupIds references unknown workup "${wu}".`,
        );
      }
    }
  }

  const questions: QuestionNode[] = Array.isArray(c.questions) ? c.questions : [];
  if (questions.length === 0) {
    errors.push('Case must contain "questions".');
  } else if (questions.length < 25 || questions.length > 35) {
    warnings.push(
      `Case has ${questions.length} questions (recommended 25-35 for full OSCE depth).`,
    );
  }

  const questionIds = new Set<string>();
  const clueIds = new Set<string>();
  let criticalSafetyCount = 0;
  let pivotCount = 0;

  for (const q of questions) {
    if (!q.id) {
      errors.push('Every QuestionNode requires a non-empty "id".');
      continue;
    }
    if (questionIds.has(q.id)) {
      errors.push(`Duplicate question id "${q.id}".`);
    }
    questionIds.add(q.id);

    if (!VALID_CATEGORIES.has(q.category)) {
      errors.push(`Question "${q.id}" has invalid category "${q.category}".`);
    }
    if (!VALID_STYLES.has(q.style)) {
      errors.push(`Question "${q.id}" has invalid style "${q.style}".`);
    }
    if (!VALID_WEIGHTS.has(q.rubricWeight)) {
      errors.push(
        `Question "${q.id}" has invalid rubricWeight "${q.rubricWeight}".`,
      );
    }
    if (!q.promptText || !q.clinicalRationale) {
      errors.push(
        `Question "${q.id}" must include "promptText" and "clinicalRationale".`,
      );
    }
    if (!q.responses?.guarded?.trim() || !q.responses?.open?.trim()) {
      errors.push(
        `Question "${q.id}" must include non-empty "responses.guarded" and "responses.open".`,
      );
    }
    if (q.category === 'Safety & Risk' && q.rubricWeight === 'critical') {
      criticalSafetyCount += 1;
    }
    if (q.isPivotQuestion) {
      pivotCount += 1;
    }

    for (const clue of q.revealedClues ?? []) {
      if (!clue.id || !clue.label) {
        errors.push(`Question "${q.id}" contains a clue missing "id" or "label".`);
        continue;
      }
      if (clueIds.has(clue.id)) {
        errors.push(`Duplicate clue id "${clue.id}" in question "${q.id}".`);
      }
      clueIds.add(clue.id);
    }
  }

  if (criticalSafetyCount === 0) {
    errors.push(
      'Case must include at least one "Safety & Risk" question with rubricWeight "critical".',
    );
  }
  if (pivotCount === 0) {
    warnings.push('Case has no questions marked with "isPivotQuestion: true".');
  }

  // Validate screeningTools when provided
  if (c.screeningTools !== undefined) {
    if (!Array.isArray(c.screeningTools)) {
      errors.push('Field "screeningTools" must be an array when provided.');
    } else {
      const screeningIds = new Set<string>();
      for (const s of c.screeningTools) {
        if (!s.id || !s.toolName || !s.abbreviation || !s.score || !s.severity) {
          errors.push(
            'Each item in "screeningTools" requires "id", "toolName", "abbreviation", "score", and "severity".',
          );
          continue;
        }
        if (screeningIds.has(s.id)) {
          errors.push(`Duplicate screeningTool id "${s.id}".`);
        }
        screeningIds.add(s.id);
        if (!VALID_SCREENING_STATUSES.has(s.status)) {
          errors.push(
            `Screening tool "${s.id}" has invalid status "${String(s.status)}".`,
          );
        }
        if (!Array.isArray(s.keyFindings) || s.keyFindings.length === 0) {
          errors.push(
            `Screening tool "${s.id}" must include at least one entry in "keyFindings".`,
          );
        }
        if (!s.clinicalSignificance?.trim()) {
          errors.push(
            `Screening tool "${s.id}" must include non-empty "clinicalSignificance".`,
          );
        }
      }
    }
  }

  // Validate unlockConditions references
  for (const q of questions) {
    for (const reqId of q.unlockConditions?.requiredQuestionIds ?? []) {
      if (!questionIds.has(reqId)) {
        errors.push(
          `Question "${q.id}" unlockConditions references missing question "${reqId}".`,
        );
      }
      if (reqId === q.id) {
        errors.push(`Question "${q.id}" cannot require itself in unlockConditions.`);
      }
    }
  }

  // Deterministic fixed-point reachability check from INITIAL_RAPPORT
  let reachableCount = 0;
  if (errors.length === 0 && questions.length > 0) {
    const validCase = c as ClinicalCase;
    const simState = createInitialSession(validCase, 'coach');
    const asked = new Set<string>();
    let currentRapport = INITIAL_RAPPORT;

    let progressed = true;
    while (progressed) {
      progressed = false;
      const unlocked = questions.filter(
        (q) =>
          !asked.has(q.id) &&
          evaluateUnlockStatus(q, asked, currentRapport).unlocked,
      );
      if (unlocked.length === 0) break;

      // Prioritize rapport-building questions first to test peak unlockability
      unlocked.sort((a, b) => b.rapportDelta - a.rapportDelta);
      for (const q of unlocked) {
        if (q.rapportDelta >= 0 || unlocked.every((u) => u.rapportDelta < 0)) {
          asked.add(q.id);
          const delta = computeEffectiveRapportDelta(q, {
            ...simState,
            rapport: currentRapport,
            askedQuestionIds: [...asked],
          });
          currentRapport = clampRapport(currentRapport + delta);
          progressed = true;
          break;
        }
      }
    }

    reachableCount = asked.size;
    if (reachableCount < questions.length) {
      const unreachableIds = questions
        .filter((q) => !asked.has(q.id))
        .map((q) => q.id);
      errors.push(
        `Unreachable question(s) detected (cyclic prerequisites or unattainable minRapport): ${unreachableIds.join(', ')}`,
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    reachableCount,
    totalQuestions: questions.length,
  };
}

export function createCaseTemplate(): ClinicalCase {
  return {
    id: 'custom-case-template',
    title: 'Custom Case Template: Acute Panic vs. Hyperthyroidism',
    difficulty: 'Intermediate',
    estimatedMinutes: 15,
    timeBudgetMinutes: 20,
    clinicalDomainTag: 'Anxiety & Medical Mimics',
    chiefComplaint:
      '"My heart starts pounding out of nowhere and I feel like I am losing control."',
    patientProfile: {
      name: 'Jordan Taylor',
      age: 32,
      pronouns: 'they/them',
      occupation: 'Graphic Designer',
      setting: 'Outpatient Psychiatric Clinic — Initial Evaluation',
      vitals: {
        bp: '132/82 mmHg',
        hr: '104 bpm',
        rr: '18/min',
        temp: '98.8°F (37.1°C)',
        spo2: '99% RA',
        weight: '138 lbs (down 8 lbs)',
        bmi: '21.6',
      },
      initialMSE: {
        appearance: 'Casually dressed, well-groomed, mildly diaphoretic',
        behavior: 'Restless, shifting in chair, cooperative',
        speech: 'Slightly rapid, normal volume',
        mood: '"On edge and exhausted"',
        affect: 'Anxious, mildly labile, congruent',
        thoughtProcess: 'Linear and goal-directed',
        thoughtContent: 'Preoccupied with cardiac symptoms; no overt delusions',
        perceptions: 'Denies hallucinations',
        cognition: 'Alert and oriented x4; mild distractibility',
        insightJudgment: 'Good; seeking medical/psychiatric help',
      },
    },
    screeningTools: [
      {
        id: 'scr-gad7',
        toolName: 'Generalized Anxiety Disorder-7',
        abbreviation: 'GAD-7',
        score: '16 / 21',
        severity: 'Severe anxiety symptom score',
        status: 'positive',
        keyFindings: [
          'Nearly daily restlessness, irritability, and sleep disturbance',
          'High somatic autonomic endorsement overlapping with medical mimics',
        ],
        clinicalSignificance:
          'Elevated GAD-7 quantifies symptom severity but cannot differentiate primary GAD from endocrine/cardiac mimics.',
      },
      {
        id: 'scr-phq9',
        toolName: 'Patient Health Questionnaire-9',
        abbreviation: 'PHQ-9',
        score: '7 / 27',
        severity: 'Mild depressive symptoms',
        status: 'borderline',
        keyFindings: [
          'Elevated fatigue and sleep items secondary to hyperarousal',
          'Item 9 (suicidal ideation) = 0',
        ],
        clinicalSignificance:
          'Helps rule out primary Major Depressive Disorder as the principal driver.',
      },
    ],
    hiddenDiagnosis: {
      primaryDiagnosisId: 'dx-gad',
      keyRuleOutIds: ['dx-panic'],
      riskLevel: 'Low',
      expectedRiskFactors: ['ideation', 'protective_factors'],
      recommendedWorkupIds: ['wu-tsh'],
      teachingSummary:
        'Replace this template with 25-35 complete QuestionNodes, clues, criteria, and workup options.',
    },
    possibleDiagnoses: [
      {
        id: 'dx-gad',
        name: 'Generalized Anxiety Disorder',
        dsmCode: 'F41.1',
        category: 'Anxiety Disorders',
      },
      {
        id: 'dx-panic',
        name: 'Panic Disorder',
        dsmCode: 'F41.0',
        category: 'Anxiety Disorders',
      },
    ],
    criteriaChecklist: [
      {
        id: 'crit-1',
        group: 'Anxiety Criteria',
        label: 'Excessive anxiety and worry occurring more days than not',
      },
    ],
    workupOptions: [
      {
        id: 'wu-tsh',
        label: 'Order TSH with reflex Free T4, CBC, and CMP',
        category: 'Labs & Medical',
        isRecommended: true,
        rationale: 'Rules out endocrine/metabolic mimics of anxiety.',
      },
    ],
    questions: [
      {
        id: 'q-open-1',
        category: 'HPI & Symptoms',
        promptText:
          'What brought you in today, and how have these symptoms been affecting your day-to-day life?',
        style: 'open-ended',
        turnCost: 2,
        rapportDelta: 10,
        responses: {
          guarded:
            'Honestly, my heart keeps racing and I feel wired all the time. It is making it hard to work.',
          open: 'Honestly, for the past couple months my heart races out of nowhere, I sweat easily, and I cannot sleep through the night. I feel like my body is stuck on overdrive.',
        },
        revealedClues: [
          {
            id: 'clue-open-1',
            label: '2-month history of autonomic hyperarousal & insomnia',
            domain: 'HPI & Symptoms',
            supportsDiagnoses: ['dx-gad', 'dx-panic'],
            rulesOutDiagnoses: [],
            isRedFlag: false,
          },
        ],
        rubricWeight: 'critical',
        isPivotQuestion: true,
        pivotTitle: 'Symptom Onset & Functional Impact',
        clinicalRationale:
          'Opening with an empathetic, open-ended prompt builds rapport and establishes timeline and functional impairment.',
      },
      {
        id: 'q-safety-1',
        category: 'Safety & Risk',
        promptText:
          'When things feel this overwhelming, have you had any thoughts of hurting yourself or wishing you were not here?',
        style: 'focused',
        turnCost: 1,
        rapportDelta: 5,
        responses: {
          guarded: 'No, nothing like that. I just want to feel normal again.',
          open: 'No, I definitely do not want to die—I just get scared that something is wrong with my heart and want my life back.',
        },
        revealedClues: [
          {
            id: 'clue-safety-1',
            label: 'Denies SI/intent; future-oriented with protective factors',
            domain: 'Safety & Risk',
            supportsDiagnoses: [],
            rulesOutDiagnoses: [],
            isRedFlag: false,
          },
        ],
        rubricWeight: 'critical',
        clinicalRationale:
          'Direct, non-judgmental suicide risk screening is mandatory in every psychiatric evaluation.',
      },
    ],
  };
}
