import { describe, expect, it } from 'vitest';
import { case01Bipolar2 } from '../../data/cases/case01_bipolar2';
import {
  administerScreeningTool,
  askQuestion,
  createInitialSession,
  getQuestionPartitions,
  getRapportTier,
  INITIAL_RAPPORT,
  isTimeExpired,
  OPEN_RAPPORT_THRESHOLD,
  setDifferentialTag,
  toggleCriterion,
} from '../simulationEngine';

describe('simulationEngine', () => {
  it('initializes session with baseline rapport, zero elapsed time, and unreviewed differential tags', () => {
    const session = createInitialSession(case01Bipolar2, 'coach');
    expect(session.rapport).toBe(INITIAL_RAPPORT);
    expect(session.peakRapport).toBe(INITIAL_RAPPORT);
    expect(session.timeElapsed).toBe(0);
    expect(session.phase).toBe('interview');
    expect(session.askedQuestionIds).toEqual([]);
    expect(Object.values(session.differentialTags).every((t) => t === 'unreviewed')).toBe(true);
  });

  it('classifies rapport tiers accurately', () => {
    expect(getRapportTier(10)).toBe('Guarded');
    expect(getRapportTier(34)).toBe('Guarded');
    expect(getRapportTier(35)).toBe('Neutral');
    expect(getRapportTier(54)).toBe('Neutral');
    expect(getRapportTier(55)).toBe('Engaged');
    expect(getRapportTier(79)).toBe('Engaged');
    expect(getRapportTier(80)).toBe('Trusting');
  });

  it('delivers guarded response below threshold and open response at/above threshold', () => {
    // Ask a question with small delta while rapport < 55
    const s0 = createInitialSession(case01Bipolar2, 'coach');
    const s1 = askQuestion(case01Bipolar2, s0, 'q-hpi-sleep'); // 45 + 5 = 50 (< 55)
    expect(s1.rapport).toBe(50);
    expect(s1.transcript[0].responseTier).toBe('guarded');

    // Now build rapport >= 55 and verify open response
    const s2 = askQuestion(case01Bipolar2, s1, 'q-hpi-open'); // 50 + 12 = 62 (>= 55)
    expect(s2.rapport).toBe(62);
    expect(s2.rapport).toBeGreaterThanOrEqual(OPEN_RAPPORT_THRESHOLD);
    expect(s2.transcript[1].responseTier).toBe('open');
  });

  it('unlocks follow-up questions progressively via prerequisite IDs and minRapport', () => {
    let session = createInitialSession(case01Bipolar2, 'coach');
    const before = getQuestionPartitions(case01Bipolar2, session);
    expect(before.locked.some((l) => l.question.id === 'q-mood-highs-screen')).toBe(true);

    // Asking q-hpi-open unlocks q-hpi-anhedonia and q-mood-highs-screen
    session = askQuestion(case01Bipolar2, session, 'q-hpi-open');
    const lastEntry = session.transcript[session.transcript.length - 1];
    expect(lastEntry.unlockedQuestionIds).toContain('q-mood-highs-screen');
    expect(lastEntry.unlockedCategories['Mood & Mania']).toBeGreaterThanOrEqual(1);

    // Asking q-mood-highs-screen with rapport >= 55 unlocks DIGFAST follow-ups including minRapport=55 q-mood-impulsive
    session = askQuestion(case01Bipolar2, session, 'q-mood-highs-screen');
    const afterMood = getQuestionPartitions(case01Bipolar2, session);
    expect(afterMood.available.some((q) => q.id === 'q-mood-sleep-need')).toBe(true);
    expect(afterMood.available.some((q) => q.id === 'q-mood-impulsive')).toBe(true);
  });

  it('applies extra rapport penalty for leading or premature closed questions when rapport < 45', () => {
    let session = createInitialSession(case01Bipolar2, 'coach');
    // Lower rapport below 45 first
    session = askQuestion(case01Bipolar2, session, 'q-hpi-leading-trap'); // 45 - 10 = 35
    expect(session.rapport).toBe(35);

    // Next abrupt closed-ended question with rapport < 45 gets additional -5 penalty (-12 - 5 = -17)
    session = askQuestion(case01Bipolar2, session, 'q-psych-abrupt-trap');
    expect(session.rapport).toBe(18);
  });

  it('rejects asking locked or duplicate questions', () => {
    const session = createInitialSession(case01Bipolar2, 'coach');
    expect(() => askQuestion(case01Bipolar2, session, 'q-mood-sleep-need')).toThrow();
    const s1 = askQuestion(case01Bipolar2, session, 'q-hpi-open');
    expect(() => askQuestion(case01Bipolar2, s1, 'q-hpi-open')).toThrow();
  });

  it('enforces OSCE time budget while leaving Coach mode unrestricted', () => {
    let osce = createInitialSession(case01Bipolar2, 'osce');
    osce = { ...osce, timeElapsed: osce.timeBudget };
    expect(isTimeExpired(osce)).toBe(true);
    expect(() => askQuestion(case01Bipolar2, osce, 'q-hpi-open')).toThrow();

    let coach = createInitialSession(case01Bipolar2, 'coach');
    coach = { ...coach, timeElapsed: 40 };
    expect(isTimeExpired(coach)).toBe(false);
    expect(() => askQuestion(case01Bipolar2, coach, 'q-hpi-open')).not.toThrow();
  });

  it('updates differential scratchpad tags and criteria checkboxes purely', () => {
    let session = createInitialSession(case01Bipolar2, 'coach');
    session = setDifferentialTag(session, 'dx-bipolar2', 'Leading');
    session = toggleCriterion(session, 'crit-mde-mood');
    expect(session.differentialTags['dx-bipolar2']).toBe('Leading');
    expect(session.checkedCriteriaIds).toContain('crit-mde-mood');

    session = toggleCriterion(session, 'crit-mde-mood');
    expect(session.checkedCriteriaIds).not.toContain('crit-mde-mood');
  });

  it('starts with intake screeners only and supports ordering targeted or distractor scales', () => {
    let session = createInitialSession(case01Bipolar2, 'osce');
    // PHQ-9 is intake; MDQ and C-SSRS are orderable (no Turn-0 bipolar spoiler!)
    expect(session.administeredScreenings.map((s) => s.abbreviation)).toEqual([
      'PHQ-9',
    ]);

    session = administerScreeningTool(case01Bipolar2, session, 'MDQ');
    expect(session.timeElapsed).toBe(1);
    const mdq = session.administeredScreenings.find(
      (s) => s.abbreviation === 'MDQ',
    );
    expect(mdq?.isCaseTargeted).toBe(true);
    expect(mdq?.status).toBe('positive');

    session = administerScreeningTool(case01Bipolar2, session, 'AUDIT-C');
    const audit = session.administeredScreenings.find(
      (s) => s.abbreviation === 'AUDIT-C',
    );
    expect(audit?.isCaseTargeted).toBe(false);
    expect(audit?.status).toBe('negative');

    expect(() =>
      administerScreeningTool(case01Bipolar2, session, 'MDQ'),
    ).toThrow();
  });
});
