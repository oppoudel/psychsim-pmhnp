import React from 'react';
import {
  DetectedCognitiveBias,
  DifferentialEvidenceRow,
} from '../../engine/cognitiveBiasDetector';

interface CognitiveBiasAuditSectionProps {
  cognitiveBiases: DetectedCognitiveBias[];
}

export const CognitiveBiasAuditSection: React.FC<
  CognitiveBiasAuditSectionProps
> = ({ cognitiveBiases }) => {
  return (
    <div className="border-t border-[var(--border-subtle)] pt-5 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
          Cognitive reasoning and bias audit
        </h3>
        <span
          className={`text-clinical-sm font-semibold ${
            cognitiveBiases.length === 0
              ? 'text-[var(--ok)]'
              : 'text-[var(--warn)]'
          }`}
        >
          {cognitiveBiases.length === 0
            ? 'No cognitive bias patterns triggered'
            : `${cognitiveBiases.length} reasoning pattern${cognitiveBiases.length === 1 ? '' : 's'} flagged`}
        </span>
      </div>

      {cognitiveBiases.length === 0 ? (
        <p className="text-clinical-sm text-[var(--text-secondary)]">
          Your diagnostic hypotheses, pivot coverage, and workup specificity
          remained aligned with the clinical evidence gathered.
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {cognitiveBiases.map((bias) => (
            <div
              key={bias.id}
              className="rounded-lg border border-[var(--warn-border)] bg-[var(--warn-soft)] p-4 space-y-2"
            >
              <div className="text-clinical-sm font-bold text-[var(--warn)]">
                {bias.title}
              </div>
              <p className="text-clinical-sm text-[var(--text-primary)]">
                {bias.explanation}
              </p>
              {bias.evidenceLabels.length > 0 && (
                <ul className="list-disc pl-4 space-y-0.5 text-clinical-sm text-[var(--text-secondary)]">
                  {bias.evidenceLabels.map((lbl, idx) => (
                    <li key={idx}>{lbl}</li>
                  ))}
                </ul>
              )}
              <p className="border-l-2 border-[var(--warn)] pl-2.5 text-clinical-sm text-[var(--text-secondary)]">
                <strong>Debiasing strategy:</strong> {bias.debiasingStrategy}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

interface DifferentialEvidenceMatrixTableProps {
  evidenceMatrix: DifferentialEvidenceRow[];
}

export const DifferentialEvidenceMatrixTable: React.FC<
  DifferentialEvidenceMatrixTableProps
> = ({ evidenceMatrix }) => {
  return (
    <div className="space-y-2.5">
      <div>
        <h3 className="text-clinical-sm font-bold text-[var(--text-primary)]">
          Differential evidence matrix
        </h3>
        <p className="text-clinical-sm text-[var(--text-muted)]">
          How clinical clues you uncovered or missed support or rule out each
          DSM-5-TR differential candidate.
        </p>
      </div>
      <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
        <table className="w-full text-left text-clinical-sm">
          <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Candidate diagnosis</th>
              <th className="px-4 py-2.5 font-semibold">Supporting clues</th>
              <th className="px-4 py-2.5 font-semibold">
                Contradicting (rule-out) clues
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {evidenceMatrix.map((row) => (
              <tr
                key={row.diagnosisId}
                className={
                  row.isExpectedPrimary
                    ? 'bg-[var(--ok-soft)]/35'
                    : row.isStudentSelected
                      ? 'bg-[var(--danger-soft)]/35'
                      : ''
                }
              >
                <td className="px-4 py-3 align-top">
                  <div className="font-bold text-[var(--text-primary)]">
                    {row.diagnosisName}
                  </div>
                  <div className="text-[var(--text-muted)]">
                    {row.dsmCode}
                    {row.isExpectedPrimary ? ' · Expected' : ''}
                    {row.isStudentSelected ? ' · Selected' : ''}
                  </div>
                </td>
                <td className="px-4 py-3 align-top space-y-1">
                  {row.supportingUncovered.map((lbl, idx) => (
                    <div key={`su-${idx}`} className="text-[var(--ok)]">
                      + {lbl} (uncovered)
                    </div>
                  ))}
                  {row.supportingMissed.map((lbl, idx) => (
                    <div key={`sm-${idx}`} className="text-[var(--text-muted)]">
                      + {lbl} (missed)
                    </div>
                  ))}
                  {row.supportingUncovered.length === 0 &&
                    row.supportingMissed.length === 0 && (
                      <span className="text-[var(--text-muted)]">
                        None specific
                      </span>
                    )}
                </td>
                <td className="px-4 py-3 align-top space-y-1">
                  {row.contradictingUncovered.map((lbl, idx) => (
                    <div key={`cu-${idx}`} className="text-[var(--danger)]">
                      - {lbl} (uncovered)
                    </div>
                  ))}
                  {row.contradictingMissed.map((lbl, idx) => (
                    <div key={`cm-${idx}`} className="text-[var(--text-muted)]">
                      - {lbl} (missed)
                    </div>
                  ))}
                  {row.contradictingUncovered.length === 0 &&
                    row.contradictingMissed.length === 0 && (
                      <span className="text-[var(--text-muted)]">
                        None specific
                      </span>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
