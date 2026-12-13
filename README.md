# PsychSim — Deterministic Psychiatric Diagnostic Interview Simulator

**PsychSim** is a 100% client-side, deterministic clinical interview simulator built for Psychiatric-Mental Health Nurse Practitioner (PMHNP) students to practice **diagnostic follow-up questioning**, **targeted screening tool administration**, **DSM-5-TR differential diagnosis**, **safety risk stratification**, **informed-consent closing communication**, and **psychiatric SOAP documentation**.

> **Educational Guardrail:** All 60 built-in patient scenarios are 100% fictional and designed strictly for educational and OSCE simulation training. PsychSim contains no real patient data or PHI, makes zero network calls, and uses no external AI or LLM APIs. Every response, rapport shift, follow-up unlock, screening result, and rubric score is computed deterministically by local TypeScript state machines.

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
npm test            # Vitest engine, scoring, SOAP note, and 60-case OSCE winnability suite
npm run build       # Production Vite bundle build (code-split lazy case chunks)
```

---

## Core Architecture

PsychSim strictly separates the deterministic **Simulation Engine**, **UI Components**, and **60 Code-Split Clinical Cases**:

```text
src/
├── types/
│   └── clinical.ts                 # Strict TypeScript interfaces (ClinicalCase, ScreeningToolFinding, ClosingPrompt, DebriefReport)
├── engine/
│   ├── simulationEngine.ts         # Pure state machine: rapport, guarded/open responses, unlock evaluation, screening ordering, OSCE timer
│   ├── screeningCatalog.ts         # 26 validated PMHNP instruments (intake vs. clinician-ordered availability)
│   ├── closingCommunication.ts     # Closing informed-consent & patient pushback scenarios
│   ├── soapNoteBuilder.ts          # Deterministic psychiatric SOAP note generator, 6-point completeness audit & Markdown export
│   ├── scoringEngine.ts            # 5-competency OSCE rubric, Critical Safety Auto-Fail Gate, anti-gaming precision penalties
│   ├── caseValidator.ts            # Schema, cross-reference, screening, and fixed-point reachability validator
│   └── __tests__/                  # Vitest suites (simulation, scoring, SOAP builder, 60-case integrity + OSCE winnability)
├── data/
│   └── cases/
│       ├── manifest.ts             # Lightweight metadata manifest for all 60 cases
│       ├── loader.ts               # Dynamic import() loader for code-split case chunks
│       ├── index.ts                # Full 60-case barrel used by Vitest integrity suite
│       └── case01..case60_*.ts     # 60 complete DSM-5-TR cases (20 Foundational, 20 Intermediate, 20 Complex)
├── store/
│   └── usePsychSimStore.ts         # Zustand store with localStorage persistence (psychsim-storage-v2) & mid-interview auto-save
└── components/
    ├── LayoutShell.tsx             # Header & persistent educational OSCE disclaimer footer
    ├── CaseLibrary.tsx             # 60-case directory, competency analytics, remediation recommender & session resume
    ├── CaseInspectorModal.tsx      # JSON inspect/export, JSON validator/import & no-code Visual Case Builder
    ├── CaseBuilderTab.tsx          # Form-based case authoring studio with live reachability validation
    ├── FormulationScreen.tsx       # Primary diagnosis, rule-outs, safety stratification & workup form
    ├── ClosingCommunicationScreen.tsx # Closing informed-consent & shared decision-making step
    ├── DebriefScreen.tsx           # OSCE pass/remediation status, printable PDF/JSON export, Pivot Map, Audit & SOAP Note editor
    └── interview/
        ├── InterviewWorkspace.tsx  # Responsive 3-pane workspace with keyboard shortcuts (/, 1, 2)
        ├── PatientChartPane.tsx    # Demographics, vitals, interactive screening orderer, Rapport Meter, OSCE timer, live MSE, clues
        ├── TranscriptPane.tsx      # Aria-live clinical transcript, clue notes & unlock indicators
        └── QuestionAndScratchpadPane.tsx # Domain-filtered follow-ups + interactive differential & criteria scratchpad
```

---

## Pedagogical Features

1. **60 Complete DSM-5-TR Scenarios (20 Foundational, 20 Intermediate, 20 Complex)**
   - Covers Mood & Bipolar Disorders, Anxiety & Trauma/Dissociative Disorders, OCD/Hoarding/BDD, Psychotic Spectrum, Substance Use & Withdrawal (Alcohol, Opioid, Stimulant, Benzodiazepine, Tobacco), Eating Disorders, Neurocognitive & Delirium, Pediatric/Adolescent & Peripartum Presentations, Cultural Formulation (`ataque de nervios`), and Life-Threatening Medical Emergencies/Mimics (Hyperthyroidism, OSA, Vitamin B12 Deficiency, Serotonin Syndrome, NMS, Lithium Toxicity, Catatonia, Clozapine Agranulocytosis).
2. **No-Spoiler Interactive Screening Tools**
   - Routine waiting-room screeners (`PHQ-9`, `GAD-7`, `EPDS`, `PHQ-A`, `SCARED`, `ISI`, `SPIN`, `SCOFF`) appear at intake; targeted diagnostic instruments (`MDQ`, `C-SSRS`, `YMRS`, `CIWA-Ar`, `COWS`, `MoCA`, `CAM`, `Hunter Criteria`, `AIMS`, `BARS`, `BFCRS`, etc.) must be actively selected and administered by the clinician.
3. **OSCE Rigor, Safety Auto-Fail Gate & Closing Informed Consent**
   - **OSCE / Exam Mode** hides all style tags, unlock hints, and screening interpretations, and enforces calibrated time budgets (`20–28 min`).
   - Omitting any `critical` `Safety & Risk` question triggers a **Critical Safety Omission** remediation gate (`passedOsce = false`) regardless of numeric score.
   - Includes a closing patient pushback/informed-consent turn, editable **Psychiatric SOAP Note** generator, printable PDF/JSON report export, and longitudinal 5-competency analytics.

---

## How to Author & Import New Cases

1. Click **Inspect, import, or build case** on the Case Library header.
2. Use the **Visual case builder** tab to create a new scenario with live validation and reachability checks, or export/edit the JSON schema under **Inspect and export JSON** and save via **Import JSON**.
3. To add a built-in TypeScript case to the codebase, add `src/data/cases/caseXX_topic.ts`, register it in `src/data/cases/index.ts`, `loader.ts`, and `manifest.ts`, and run `npm test` to verify schema integrity, reachability, and `>= 90/100` OSCE winnability.
