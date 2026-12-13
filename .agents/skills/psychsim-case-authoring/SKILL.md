---
name: psychsim-case-authoring
description: >-
  Clinical and technical authoring runbook for adding or editing QuestionNode items
  and ClinicalCase files in PsychSim. Use this skill whenever creating new psychiatric
  cases, adding or revising interview questions, clues, screening tools, workup options,
  or closing communication prompts.
---

# PsychSim Clinical Question & Case Authoring Rigor

Follow this runbook whenever adding or modifying `QuestionNode` items or authoring new
`ClinicalCase` files in `src/data/cases/`. Every case and question in PsychSim is 100%
deterministic (no AI/LLM calls) and must pass automated structural, clinical, blindness,
and OSCE winnability checks.

## 1. QuestionNode Clinical & Branching Standards

Apply these standards to every new or edited `QuestionNode` (`src/types/clinical.ts`):

1. **Question Count & Depth (Per Case):**
   - Maintain **25-35** `QuestionNode` items per case covering all 6 domains:
     `HPI & Symptoms`, `Mood & Mania`, `Safety & Risk`, `Psychosis & Trauma`,
     `Medical & Substance`, and `Psychosocial & Family`.
2. **Authentic Patient Voice & Tiered Disclosure:**
   - Write realistic, conversational first-person patient (or bedside collateral) speech.
     Avoid textbook DSM jargon or unprompted confessions of sensitive history (past
     hypomania, passive SI, substance use, trauma, medical mimics).
   - Both `responses.guarded` and `responses.open` MUST be non-empty and **distinct**
     (`guarded.trim() !== open.trim()`). `OPEN_RAPPORT_THRESHOLD` is `55` (initial
     rapport is `45`): `guarded` should give partial/defensive answers while `open`
     reveals richer timeline, behavioral specifics, or sensitive disclosures.
3. **Rapport, Style & Time-Budget Calibration:**
   - Provide early unlocked `open-ended` and `empathetic` prompts (`rapportDelta` +8 to
     +12) so an empathetic clinician easily achieves >= 60% open/empathetic ratio in the
     first 5 turns and reaches `peakRapport >= 75`.
   - Include realistic `low-yield` and `counterproductive` / `leading` distractors
     (negative `rapportDelta`) to test OSCE interview discipline.
   - Calibrate `turnCost` (`1-2` min) against `timeBudgetMinutes` (Foundational `20`,
     Intermediate `22`, Complex `25`) so all `critical` + `high` questions and targeted
     `orderable` screenings fit comfortably within budget.
4. **Progressive Disclosure (`unlockConditions`):**
   - Every `requiredQuestionIds` entry must reference an existing `QuestionNode.id` in
     the same case (no self-references, no cycles).
   - Every `minRapport` threshold must be attainable from `INITIAL_RAPPORT = 45` via
     unlocked rapport-building questions (`validateClinicalCase` must report 100%
     question reachability).
   - Write `unlockConditions.hint` as a domain-level cue for Coach Mode that **never**
     names the hidden diagnosis.
5. **Mandatory Safety & Diagnostic Pivots:**
   - Include at least **1** `Safety & Risk` question with `rubricWeight: 'critical'`
     (more for Moderate/High-risk presentations: SI/HI, intent, plan, means, protective
     factors, or medical emergency triage).
   - Mark at least **3** diagnostic turning-point questions with `isPivotQuestion: true`
     and a concise, non-spoiler `pivotTitle`.
   - Every question must include a teaching-grade `clinicalRationale` explaining why it
     matters (or why it is premature/leading). This feeds the Debrief, Expert Replay,
     and SM-2 Spaced Repetition Review Queue.
6. **Clue-to-Differential Evidence Mapping (`revealedClues`):**
   - Use unique `clue.id` values within the case.
   - Populate `supportsDiagnoses` and `rulesOutDiagnoses` with valid IDs from
     `possibleDiagnoses` whenever a clue discriminates between differentials. These links
     power the Differential Evidence Matrix, Cognitive Bias Detector, and scoring engine.
   - Flag true safety or medical-emergency alerts with `isRedFlag: true`.
   - Attach dynamic `mseUpdate` observations to questions that provoke observable affect,
     speech, psychomotor, or cognitive shifts.
7. **Type-to-Ask Recall Discoverability:**
   - Keep `promptText` clear and clinically recognizable so deterministic tokenization
     in `src/engine/intentMatcher.ts` matches natural student phrasing.
   - If introducing novel clinical terms (new side effects, medical mimics, or syndromes),
     inspect `src/engine/clinicalLexicon.ts` and add missing stems/synonyms to
     `SYNONYM_CLUSTERS` so Recall Mode finds unlocked questions reliably without leaking
     locked topics.

## 2. Full ClinicalCase Requirements

When authoring a new built-in case (`src/data/cases/caseNN_<slug>.ts`):

1. **Spoiler-Free Metadata:**
   - `title` and `chiefComplaint` must be patient/collateral presentation quotes and must
     **never** reveal the hidden diagnosis.
   - `clinicalDomainTag` is hidden until debrief; phrase it so `normalizeBroadDomain` in
     `src/engine/portfolioAnalytics.ts` maps it to the intended ANCC domain.
2. **Screening Tools & Formulary Parity (`screeningTools`):**
   - Include **2-4** clinically appropriate `ScreeningToolFinding` entries with unique
     `id`s, explicit `availability: 'intake' | 'orderable'`, `score`, `severity`,
     `status`, `keyFindings` (>= 1), and `clinicalSignificance`.
   - **Mandatory Formulary Check:** Every tool whose `availability` resolves to
     `'orderable'` MUST have a matching `abbreviation` in `SCREENING_TOOL_CATALOG`
     (`src/engine/screeningCatalog.ts`) with a realistic baseline negative default. Add
     any new scale to `SCREENING_TOOL_CATALOG` before running tests.
3. **Differential, Criteria & Pharmacotherapy Safety Traps:**
   - Provide 4-6 plausible `possibleDiagnoses` with accurate DSM-5-TR / ICD-10 codes.
   - Link `criteriaChecklist[].linkedClueIds` to valid `clue.id`s from `questions`.
   - Include **at least 1 clinically realistic `isContraindicated: true` item** in
     `workupOptions` (with an explicit `rationale`) to exercise the Critical
     Pharmacotherapy Safety Gate (`criticalContraindicationSelected`) and SM-2 trap cards.
4. **Bespoke Closing Communication (`closingPrompt`):**
   - Author a case-specific `closingPrompt` with 3-4 options (exactly 1 `isRecommended: true`
     therapeutic option plus realistic `jargon`, `dismissive`, or `acquiescent` distractors).
   - Ensure `contextLabel`, `patientPushback`, and option text do **not** leak
     `hiddenDiagnosis` prior to submission.

## 3. Case Registration & Code-Splitting

When adding a new built-in case, update all four touchpoints:

1. Create `src/data/cases/caseNN_<slug>.ts` exporting the typed `ClinicalCase`.
2. Add its lightweight `CaseSummary` entry to `BUILT_IN_CASE_MANIFEST` in
   `src/data/cases/manifest.ts` (exact parity on `id`, `caseNumber`, `title`,
   `difficulty`, `estimatedMinutes`, `timeBudgetMinutes`, `clinicalDomainTag`,
   `chiefComplaint`, patient demographics, `setting`, and `riskLevel`).
3. Add a dynamic import entry to `CASE_LOADERS` in `src/data/cases/loader.ts` so Vite
   splits the case into its own lazy chunk.
4. Export/register the case in `BUILT_IN_CASES` in `src/data/cases/index.ts` (test-only
   barrel; never imported by runtime UI code) and update the expected total and
   difficulty counts in `src/engine/__tests__/casesIntegrity.test.ts`.

## 4. Mandatory Verification Gate

Run all three checks and confirm zero failures before considering the work complete:

1. Type-check: `npm run typecheck`
2. Full test suite (validates schema, 100% reachability, screening catalog parity,
   distinct guarded/open responses, and automated >= 90/100 OSCE winnability within
   `timeBudgetMinutes`): `npm test`
3. Production build (confirms clean lazy chunk splitting): `npm run build`
