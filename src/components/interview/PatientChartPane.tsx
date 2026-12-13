import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ChevronDown,
  ChevronUp,
  Plus,
} from 'lucide-react';
import { getOrderableCatalogForCase } from '../../engine/screeningCatalog';
import {
  getRapportTier,
  isTimeExpired,
} from '../../engine/simulationEngine';
import {
  ClinicalCase,
  ClinicalClue,
  InterviewSessionState,
  QUESTION_CATEGORIES,
  ScreeningStatus,
} from '../../types/clinical';

interface PatientChartPaneProps {
  clinicalCase: ClinicalCase;
  session: InterviewSessionState;
  onAdministerScreening: (abbreviation: string) => void;
}

const RAPPORT_BAR_STYLES = {
  Guarded: { bar: 'bg-[var(--danger)]', text: 'text-[var(--danger)]' },
  Neutral: { bar: 'bg-[var(--warn)]', text: 'text-[var(--warn)]' },
  Engaged: { bar: 'bg-[var(--accent)]', text: 'text-[var(--accent)]' },
  Trusting: { bar: 'bg-[var(--ok)]', text: 'text-[var(--ok)]' },
};

const SCREENING_STATUS_COLOR: Record<ScreeningStatus, string> = {
  positive: 'text-[var(--danger)]',
  elevated: 'text-[var(--warn)]',
  borderline: 'text-[var(--exam)]',
  negative: 'text-[var(--ok)]',
};

export const PatientChartPane: React.FC<PatientChartPaneProps> = ({
  clinicalCase,
  session,
  onAdministerScreening,
}) => {
  const [mseExpanded, setMseExpanded] = useState(true);
  const [screeningExpanded, setScreeningExpanded] = useState(true);
  const [selectedTool, setSelectedTool] = useState('');
  const [scaleFilter, setScaleFilter] = useState('');

  const { patientProfile } = clinicalCase;
  const administered = session.administeredScreenings ?? [];
  const administeredAbbrs = useMemo(
    () => new Set(administered.map((s) => s.abbreviation.toLowerCase())),
    [administered],
  );
  const orderableCatalog = useMemo(
    () =>
      getOrderableCatalogForCase(clinicalCase).filter(
        (item) => !administeredAbbrs.has(item.abbreviation.toLowerCase()),
      ),
    [clinicalCase, administeredAbbrs],
  );

  const groupedOrderableCatalog = useMemo(() => {
    const q = scaleFilter.trim().toLowerCase();
    const filtered = q
      ? orderableCatalog.filter(
          (item) =>
            item.abbreviation.toLowerCase().includes(q) ||
            item.toolName.toLowerCase().includes(q) ||
            item.domain.toLowerCase().includes(q),
        )
      : orderableCatalog;
    const byDomain = new Map<
      string,
      Array<{ abbreviation: string; toolName: string; domain: string }>
    >();
    for (const item of filtered) {
      const list = byDomain.get(item.domain) ?? [];
      list.push(item);
      byDomain.set(item.domain, list);
    }
    return Array.from(byDomain.entries()).sort(([a], [b]) =>
      a.localeCompare(b),
    );
  }, [orderableCatalog, scaleFilter]);

  const rapportTier = getRapportTier(session.rapport);
  const rapportStyle = RAPPORT_BAR_STYLES[rapportTier];
  const timeExpired = isTimeExpired(session);

  const timeRemaining = Math.max(0, session.timeBudget - session.timeElapsed);
  const timePercent = Math.min(
    100,
    Math.round((timeRemaining / Math.max(1, session.timeBudget)) * 100),
  );
  const isOsceLowTime = session.mode === 'osce' && timeRemaining <= 4;

  const groupedClues = useMemo(() => {
    const map: Record<string, ClinicalClue[]> = {};
    for (const cat of QUESTION_CATEGORIES) {
      map[cat] = [];
    }
    for (const clue of session.discoveredClues) {
      if (!map[clue.domain]) map[clue.domain] = [];
      map[clue.domain].push(clue);
    }
    return Object.entries(map).filter(([, list]) => list.length > 0);
  }, [session.discoveredClues]);

  const handleOrderTool = () => {
    const target = selectedTool || orderableCatalog[0]?.abbreviation;
    if (!target || timeExpired) return;
    onAdministerScreening(target);
    setSelectedTool('');
    setScaleFilter('');
    setScreeningExpanded(true);
  };

  return (
    <aside className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)] lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto clinical-scroll">
      {/* Demographics & Chief Complaint */}
      <section className="p-4 space-y-3">
        <div>
          <h2 className="text-clinical-heading font-bold text-[var(--text-primary)]">
            {patientProfile.name}
          </h2>
          <p className="text-clinical-sm text-[var(--text-muted)]">
            {patientProfile.age}yo · {patientProfile.pronouns} ·{' '}
            {patientProfile.occupation}
          </p>
          <p className="mt-0.5 text-clinical-sm font-medium text-[var(--accent)]">
            {patientProfile.setting}
          </p>
        </div>

        <blockquote className="border-l-2 border-[var(--accent)] pl-3 text-clinical-sm italic text-[var(--text-secondary)]">
          {clinicalCase.chiefComplaint}
        </blockquote>
      </section>

      {/* Triage Vitals Ledger */}
      <section className="p-4">
        <h3 className="text-clinical-sm font-bold text-[var(--text-primary)] mb-2.5">
          Triage vitals
        </h3>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-clinical-sm tabular-nums-clinical">
          <div>
            <dt className="text-[var(--text-muted)]">Blood pressure</dt>
            <dd className="font-semibold text-[var(--text-primary)]">
              {patientProfile.vitals.bp}
            </dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Heart rate</dt>
            <dd className="font-semibold text-[var(--text-primary)]">
              {patientProfile.vitals.hr}
            </dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Resp / SpO2</dt>
            <dd className="font-semibold text-[var(--text-primary)]">
              {patientProfile.vitals.rr} · {patientProfile.vitals.spo2}
            </dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Temperature</dt>
            <dd className="font-semibold text-[var(--text-primary)]">
              {patientProfile.vitals.temp}
            </dd>
          </div>
          {(patientProfile.vitals.weight || patientProfile.vitals.bmi) && (
            <div className="col-span-2 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2">
              <span className="text-[var(--text-muted)]">
                Weight:{' '}
                <strong className="font-semibold text-[var(--text-primary)]">
                  {patientProfile.vitals.weight ?? 'Not recorded'}
                </strong>
              </span>
              <span className="text-[var(--text-muted)]">
                BMI:{' '}
                <strong className="font-semibold text-[var(--text-primary)]">
                  {patientProfile.vitals.bmi ?? 'Not recorded'}
                </strong>
              </span>
            </div>
          )}
        </dl>
      </section>

      {/* Standardized Screening Tools (Intake + Clinician-Ordered) */}
      <section className="p-4 space-y-3">
        <button
          type="button"
          onClick={() => setScreeningExpanded((v) => !v)}
          className="flex w-full items-center justify-between text-left"
        >
          <span className="text-clinical-sm font-bold text-[var(--text-primary)]">
            Screening tools ({administered.length})
          </span>
          {screeningExpanded ? (
            <ChevronUp className="h-4 w-4 text-[var(--text-muted)]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
          )}
        </button>

        {screeningExpanded && (
          <div className="space-y-3" aria-live="polite">
            {administered.length === 0 ? (
              <p className="text-clinical-sm text-[var(--text-muted)]">
                No intake screeners on file. Administer targeted scales below
                based on your diagnostic hypotheses.
              </p>
            ) : (
              <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                {administered.map((tool) => (
                  <div key={tool.id} className="py-2.5 last:pb-0 space-y-1">
                    <div className="flex items-baseline justify-between gap-2 text-clinical-sm">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {tool.abbreviation}{' '}
                        <span className="font-normal text-[var(--text-muted)]">
                          ({tool.toolName})
                        </span>
                      </span>
                      <span
                        className={`font-bold tabular-nums-clinical shrink-0 ${SCREENING_STATUS_COLOR[tool.status]}`}
                      >
                        {tool.score}
                      </span>
                    </div>
                    <div className="text-clinical-sm font-medium text-[var(--text-secondary)]">
                      {tool.severity}
                    </div>
                    <ul className="list-disc pl-4 space-y-0.5 text-clinical-sm text-[var(--text-secondary)]">
                      {tool.keyFindings.map((finding, idx) => (
                        <li key={idx}>{finding}</li>
                      ))}
                    </ul>
                    {session.mode === 'coach' && (
                      <p className="border-l-2 border-[var(--accent)] pl-2.5 pt-0.5 text-clinical-sm text-[var(--text-muted)]">
                        {tool.clinicalSignificance}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {orderableCatalog.length > 0 && (
              <div className="border-t border-[var(--border-subtle)] pt-3 space-y-2">
                <label
                  htmlFor="order-screening-select"
                  className="block text-clinical-sm font-semibold text-[var(--text-secondary)]"
                >
                  Administer targeted scale (1 min)
                </label>
                <input
                  type="text"
                  value={scaleFilter}
                  disabled={timeExpired}
                  onChange={(e) => setScaleFilter(e.target.value)}
                  placeholder="Filter scales (e.g. MDQ, 4AT, CIWA, C-SSRS)"
                  aria-label="Filter screening scales"
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-clinical-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none disabled:opacity-50"
                />
                <div className="flex gap-2">
                  <select
                    id="order-screening-select"
                    value={selectedTool}
                    disabled={timeExpired}
                    onChange={(e) => setSelectedTool(e.target.value)}
                    className="min-w-0 flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-clinical-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none disabled:opacity-50"
                  >
                    <option value="">Select instrument...</option>
                    {groupedOrderableCatalog.map(([domain, items]) => (
                      <optgroup key={domain} label={domain}>
                        {items.map((item) => (
                          <option
                            key={item.abbreviation}
                            value={item.abbreviation}
                          >
                            {item.abbreviation} ({item.toolName})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={timeExpired || !selectedTool}
                    onClick={handleOrderTool}
                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-clinical-sm font-semibold text-white transition-[background-color] duration-150 ease-clinical hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:bg-[var(--border-strong)] shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Order
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Rapport & Simulated Time */}
      <section className="p-4 space-y-4">
        <div>
          <div className="flex items-baseline justify-between text-clinical-sm">
            <span className="font-semibold text-[var(--text-primary)]">
              Therapeutic rapport
            </span>
            <span
              className={`font-bold tabular-nums-clinical ${rapportStyle.text}`}
            >
              {rapportTier} · {session.rapport}/100
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Therapeutic rapport"
            aria-valuenow={session.rapport}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
          >
            <div
              className={`h-full rounded-full transition-[width] duration-200 ease-clinical ${rapportStyle.bar}`}
              style={{ width: `${session.rapport}%` }}
            />
          </div>
          <p className="mt-1.5 text-clinical-sm text-[var(--text-muted)]">
            {session.rapport >= 55
              ? 'Engaged alliance: sharing fuller clinical detail.'
              : 'Below 55: patient responses remain guarded.'}
          </p>
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-3.5">
          <div className="flex items-baseline justify-between text-clinical-sm">
            <span className="font-semibold text-[var(--text-primary)]">
              {session.mode === 'osce'
                ? 'OSCE time remaining'
                : 'Simulated time elapsed'}
            </span>
            <span
              className={`font-bold tabular-nums-clinical ${
                isOsceLowTime
                  ? 'text-[var(--danger)]'
                  : 'text-[var(--text-primary)]'
              }`}
            >
              {session.mode === 'osce'
                ? `${timeRemaining} / ${session.timeBudget} min`
                : `${session.timeElapsed} min (${clinicalCase.estimatedMinutes}m target)`}
            </span>
          </div>
          {session.mode === 'osce' && (
            <div
              role="progressbar"
              aria-label="OSCE time remaining"
              aria-valuenow={timeRemaining}
              aria-valuemin={0}
              aria-valuemax={session.timeBudget}
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
            >
              <div
                className={`h-full rounded-full transition-[width] duration-200 ease-clinical ${
                  timeRemaining <= 4
                    ? 'bg-[var(--danger)]'
                    : timeRemaining <= 8
                      ? 'bg-[var(--warn)]'
                      : 'bg-[var(--exam)]'
                }`}
                style={{ width: `${timePercent}%` }}
              />
            </div>
          )}
        </div>
      </section>

      {/* Live Mental Status Exam */}
      <section className="p-4">
        <button
          type="button"
          onClick={() => setMseExpanded((v) => !v)}
          className="flex w-full items-center justify-between text-left"
        >
          <span className="text-clinical-sm font-bold text-[var(--text-primary)]">
            Mental status exam
            {session.mseUpdates.length > 0 && (
              <span className="ml-2 font-semibold text-[var(--exam)] tabular-nums-clinical">
                (+{session.mseUpdates.length} live)
              </span>
            )}
          </span>
          {mseExpanded ? (
            <ChevronUp className="h-4 w-4 text-[var(--text-muted)]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
          )}
        </button>

        {mseExpanded && (
          <div className="mt-3 space-y-3 text-clinical-sm">
            {session.mseUpdates.length > 0 && (
              <div className="space-y-2">
                {session.mseUpdates.map((u) => (
                  <div
                    key={`${u.turnNumber}-${u.questionId}`}
                    className="border-l-2 border-[var(--exam)] bg-[var(--exam-soft)] px-3 py-2 text-[var(--text-primary)]"
                  >
                    <span className="font-semibold text-[var(--exam)] tabular-nums-clinical">
                      Turn {u.turnNumber}:{' '}
                    </span>
                    {u.observation}
                  </div>
                ))}
              </div>
            )}

            <dl className="space-y-1.5 text-[var(--text-secondary)]">
              <div>
                <dt className="inline font-semibold text-[var(--text-primary)]">
                  Appearance:{' '}
                </dt>
                <dd className="inline">{patientProfile.initialMSE.appearance}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--text-primary)]">
                  Behavior:{' '}
                </dt>
                <dd className="inline">{patientProfile.initialMSE.behavior}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--text-primary)]">
                  Speech:{' '}
                </dt>
                <dd className="inline">{patientProfile.initialMSE.speech}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--text-primary)]">
                  Mood and affect:{' '}
                </dt>
                <dd className="inline">
                  {patientProfile.initialMSE.mood};{' '}
                  {patientProfile.initialMSE.affect}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--text-primary)]">
                  Thought:{' '}
                </dt>
                <dd className="inline">
                  {patientProfile.initialMSE.thoughtProcess}.{' '}
                  {patientProfile.initialMSE.thoughtContent}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--text-primary)]">
                  Perceptions:{' '}
                </dt>
                <dd className="inline">
                  {patientProfile.initialMSE.perceptions}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--text-primary)]">
                  Cognition and insight:{' '}
                </dt>
                <dd className="inline">
                  {patientProfile.initialMSE.cognition}.{' '}
                  {patientProfile.initialMSE.insightJudgment}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </section>

      {/* Discovered Clues Log */}
      <section className="p-4">
        <div className="flex items-baseline justify-between">
          <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
            Discovered clues
          </h3>
          <span className="text-clinical-sm font-semibold text-[var(--text-muted)] tabular-nums-clinical">
            {session.discoveredClues.length}
          </span>
        </div>

        {groupedClues.length === 0 ? (
          <p className="mt-2 text-clinical-sm text-[var(--text-muted)]">
            Ask follow-up questions to uncover diagnostic clues and red flags.
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            {groupedClues.map(([domain, clues]) => (
              <div key={domain}>
                <div className="text-clinical-sm font-semibold text-[var(--text-muted)] mb-1.5">
                  {domain}
                </div>
                <ul className="space-y-1.5">
                  {clues.map((clue) => (
                    <li
                      key={clue.id}
                      className={`flex items-start gap-2 border-l-2 px-2.5 py-1.5 text-clinical-sm ${
                        clue.isRedFlag
                          ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)] font-medium'
                          : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {clue.isRedFlag && (
                        <AlertOctagon className="h-4 w-4 text-[var(--danger)] shrink-0 mt-0.5" />
                      )}
                      <span>{clue.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </aside>
  );
};
