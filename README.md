# PsychSim — Deterministic Psychiatric Diagnostic Interview Simulator

**PsychSim** is a 100% client-side, deterministic clinical interview simulator built for Psychiatric-Mental Health Nurse Practitioner (PMHNP) students to practice **diagnostic follow-up questioning**, **DSM-5-TR differential diagnosis**, and **structured safety risk stratification**.

> **Educational Guardrail:** All 30 built-in patient scenarios are 100% fictional and designed strictly for educational and OSCE simulation training. PsychSim contains no real patient data or PHI, makes zero network calls, and uses no external AI or LLM APIs. Every response, rapport shift, follow-up unlock, and rubric score is computed deterministically by local TypeScript state machines.

---

## Quick Start

### Prerequisites
- Node.js 18+ (tested with Node 26)
- npm 9+

### Install & Run
```bash
npm install
npm run dev
```
Open the local Vite URL in your browser to launch the Case Library.

### Verification Commands
```bash
npm run typecheck   # Strict TypeScript verification (tsc --noEmit)
npm test            # Vitest engine, scoring, and 30-case integrity/reachability suite
npm run build       # Production Vite bundle build
```

---

## Core Architecture

PsychSim strictly separates the deterministic **Simulation Engine**, **UI Components**, and **Clinical Case Data**:

```text
src/
├── types/
│   └── clinical.ts                 # Strict TypeScript interfaces (ClinicalCase, QuestionNode, DebriefReport, etc.)
├── engine/
│   ├── simulationEngine.ts         # Pure state machine: rapport, guarded/open responses, unlock evaluation, OSCE timer
│   ├── scoringEngine.ts            # Deterministic 5-competency PMHNP OSCE rubric & Critical Safety Omission detector
│   ├── caseValidator.ts            # Schema, cross-reference, and BFS/fixed-point reachability validator + starter template
│   └── __tests__/                  # Vitest unit & integrity tests
├── data/
│   └── cases/                      # 30 standalone typed DSM-5-TR case modules + index.ts registry
├── store/
│   └── usePsychSimStore.ts         # Zustand store with localStorage persistence (psychsim-storage-v1)
└── components/
    ├── LayoutShell.tsx             # Header & persistent educational OSCE disclaimer footer
    ├── CaseLibrary.tsx             # Search/filter dashboard + Coach vs. OSCE mode selector
    ├── CaseInspectorModal.tsx      # View/export case JSON & validate/import custom cases
    ├── FormulationScreen.tsx       # Primary diagnosis, rule-outs, safety stratification & workup form
    ├── DebriefScreen.tsx           # Weighted score breakdown, Critical Safety Omission alerts, Pivot Map & Audit
    └── interview/
        ├── InterviewWorkspace.tsx  # Responsive 3-pane clinical workspace
        ├── PatientChartPane.tsx    # Demographics, vitals, Rapport Meter, OSCE timer, live MSE, discovered clues
        ├── TranscriptPane.tsx      # Chronological interview transcript, clue chips & unlock indicators
        └── QuestionAndScratchpadPane.tsx # Categorized follow-ups + interactive differential & criteria scratchpad
```

---

## Pedagogical Features

1. **Coach Mode vs. OSCE / Exam Mode**
   - **Coach Mode:** Displays question style tags (`open-ended`, `empathetic`, `focused`, `closed-ended`, `leading`), category hints, and progressive unlock hints. Untimed practice.
   - **OSCE / Exam Mode:** Hides all tags and unlock hints and enforces a strict simulated time budget (typically 20 minutes).
2. **Progressive Disclosure & Therapeutic Rapport**
   - Patients start at `45/100` (`Neutral`) rapport. Open-ended and empathetic questions raise rapport (`>= 55` unlocks `open` clinical disclosures), while premature leading or abrupt questions lower rapport and keep responses `guarded`.
   - Deeper follow-ups (such as DIGFAST hypomania probing or trauma/substance details) unlock deterministically as prerequisite history is explored and rapport crosses required thresholds.
3. **5-Competency PMHNP Rubric**
   - **Interview Technique & Rapport (15%)**
   - **Symptom Exploration (20%)**
   - **Differential & Rule-Out Rigor (25%)**
   - **Safety & Risk Assessment (25%)** — Skipping any `critical` Safety & Risk question triggers a prominent **Critical Safety Omission** alert regardless of total score.
   - **Diagnostic Accuracy & Workup (15%)** — Rewards accurate DSM-5-TR primary diagnosis, rule-out identification, risk stratification, and appropriate workup while penalizing contraindicated interventions (e.g., SSRI monotherapy in Bipolar II).

---

## How to Author & Import New DSM-5-TR Cases

You can add a new case in two ways without modifying any simulation or UI logic:

### Option A: Import via JSON in the UI
1. Click **Case Inspector / JSON Import-Export** on the Case Library screen.
2. Select **Starter Blank Case Template** (or inspect any existing case) and click **Export .json** or **Copy JSON**.
3. Edit the JSON with your scenario, ensuring:
   - `possibleDiagnoses` includes the primary diagnosis and key rule-outs.
   - `hiddenDiagnosis` references valid IDs from `possibleDiagnoses` and `workupOptions`.
   - `questions` contains 25–35 `QuestionNode` items covering `HPI & Symptoms`, `Mood & Mania`, `Safety & Risk`, `Psychosis & Trauma`, `Medical & Substance`, and `Psychosocial & Family`.
   - At least one `Safety & Risk` question has `rubricWeight: "critical"`.
   - All `unlockConditions.requiredQuestionIds` and `minRapport` thresholds are acyclic and reachable from initial rapport (`45`).
4. Paste or upload the `.json` file in the **Import Custom JSON Case** tab. PsychSim's `validateClinicalCase()` runs live schema and reachability checks before saving it to `localStorage`.

### Option B: Add a Built-In TypeScript Case
1. Create a new file in `src/data/cases/caseXX_your_topic.ts` exporting a `ClinicalCase` object (use `src/data/cases/case01_bipolar2.ts` as a reference).
2. Add your exported case to `BUILT_IN_CASES` in `src/data/cases/index.ts`.
3. Run `npm test` to verify schema integrity, unique IDs, and 100% question reachability.
