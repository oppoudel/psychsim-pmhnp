import { describe, expect, it } from 'vitest';
import { case01Bipolar2 } from '../../data/cases/case01_bipolar2';
import {
  buildDraftSoapNote,
  evaluateSoapCompleteness,
  formatSoapNoteMarkdown,
} from '../soapNoteBuilder';
import {
  administerScreeningTool,
  askQuestion,
  createInitialSession,
} from '../simulationEngine';

describe('soapNoteBuilder', () => {
  it('generates a complete psychiatric SOAP draft and Markdown export from interview data', () => {
    let session = createInitialSession(case01Bipolar2, 'coach');
    session = askQuestion(case01Bipolar2, session, 'q-hpi-open');
    session = administerScreeningTool(case01Bipolar2, session, 'MDQ');

    const draft = buildDraftSoapNote(case01Bipolar2, session, {
      primaryDiagnosisId: 'dx-bipolar2',
      ruleOutIds: ['dx-mdd'],
      riskLevel: 'Moderate',
      riskFactors: ['ideation', 'protective_factors'],
      workupIds: ['wu-tsh-cbc-cmp', 'wu-safety-plan'],
    });

    const checklist = evaluateSoapCompleteness(draft);
    expect(checklist.every((item) => item.passed)).toBe(true);

    const md = formatSoapNoteMarkdown(case01Bipolar2, draft);
    expect(md).toContain('## S — Subjective');
    expect(md).toContain('MDQ');
    expect(md).toContain('Bipolar II Disorder');
  });
});
