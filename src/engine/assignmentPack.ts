import { ClinicalCase, InterviewMode } from '../types/clinical';
import { validateClinicalCase } from './caseValidator';

export interface AssignmentPackPayload {
  schemaVersion: 1;
  packTitle: string;
  exportedAt: string;
  mode: InterviewMode;
  cases: ClinicalCase[];
}

export function serializeAssignmentPack(
  packTitle: string,
  cases: ClinicalCase[],
  mode: InterviewMode = 'osce',
): string {
  const payload: AssignmentPackPayload = {
    schemaVersion: 1,
    packTitle: packTitle.trim() || 'PsychSim OSCE Assignment Pack',
    exportedAt: new Date().toISOString(),
    mode,
    cases,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseAssignmentPack(
  rawJson: string,
): { valid: boolean; errors: string[]; payload?: AssignmentPackPayload } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    return {
      valid: false,
      errors: [
        `Invalid JSON: ${err instanceof Error ? err.message : String(err)}`,
      ],
    };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { valid: false, errors: ['Assignment pack must be a JSON object.'] };
  }

  const obj = parsed as Partial<AssignmentPackPayload>;
  if (!Array.isArray(obj.cases) || obj.cases.length === 0) {
    return {
      valid: false,
      errors: ['Assignment pack must include at least 1 case in "cases".'],
    };
  }
  if (obj.cases.length > 5) {
    return {
      valid: false,
      errors: ['Assignment pack may contain at most 5 stations per bundle.'],
    };
  }

  const errors: string[] = [];
  obj.cases.forEach((c, idx) => {
    const res = validateClinicalCase(c);
    if (!res.valid) {
      errors.push(`Station ${idx + 1} (${c?.id ?? 'unknown'}): ${res.errors[0]}`);
    }
  });

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    payload: {
      schemaVersion: 1,
      packTitle:
        typeof obj.packTitle === 'string' && obj.packTitle.trim()
          ? obj.packTitle.trim()
          : 'Imported OSCE Assignment Pack',
      exportedAt:
        typeof obj.exportedAt === 'string'
          ? obj.exportedAt
          : new Date().toISOString(),
      mode: obj.mode === 'coach' ? 'coach' : 'osce',
      cases: obj.cases,
    },
  };
}
