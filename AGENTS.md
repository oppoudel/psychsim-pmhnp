---
description: Core PsychSim architectural, clinical-rigor, spoiler-blindness, and UI invariants.
---

# PsychSim Workspace Rules

## 1. Core Product & Safety Invariants
- **100% Client-Side & Deterministic:** Never introduce AI/LLM API calls, external network
  dependencies, or backend requirements. All patient dialogue, unlock logic, intent
  matching, bias detection, and scoring must remain deterministic TypeScript.
- **Educational Guardrail:** Preserve the persistent educational/OSCE simulation footer
  noting that all cases are fictional with no real patient data (PHI).
- **Decoupled Architecture:** Keep `src/engine/`, `src/components/`, `src/hooks/`, and
  `src/data/cases/` strictly decoupled. Adding a new case must only require adding typed
  data and registering it in the case registries without modifying simulation logic.

## 2. Clinical Question & Case Authoring Rigor
- Whenever adding, editing, or reviewing `QuestionNode` items, `ClinicalCase` files,
  `screeningTools`, `workupOptions`, or `closingPrompt` scripts, you MUST activate and
  follow the workspace skill `.agents/skills/psychsim-case-authoring/SKILL.md`.
- Every built-in case must maintain 25-35 reachable questions, distinct `guarded`/`open`
  responses, >= 1 `critical` `Safety & Risk` question, >= 3 pivot questions, full
  `SCREENING_TOOL_CATALOG` parity for orderable scales, >= 1 `isContraindicated` workup
  option, and >= 90/100 automated OSCE winnability within `timeBudgetMinutes`.

## 3. OSCE Blindness & Anti-Spoiler Invariants
- Never expose `clinicalDomainTag`, `hiddenDiagnosis`, or raw diagnostic slugs in pre-debrief
  UI, case URLs (always use `getBlindCaseSlug`), uncompleted Case Inspector views, or
  uncompleted ANCC portfolio breakdowns.
- In OSCE mode, hide question style tags, category/unlock hints, case numbers, and
  criteria group spoilers; deterministically shuffle questions/options using `sessionSeed`.

## 4. Lazy Bundle Splitting
- Runtime app and UI code (`src/App.tsx`, `src/components/`, `src/hooks/`, `src/store/`)
  MUST NEVER import `src/data/cases/index.ts`. Always use `src/data/cases/manifest.ts`
  for summaries and `src/data/cases/loader.ts` (`loadBuiltInCase`) for on-demand loading.
  `src/data/cases/index.ts` is reserved for Vitest suites only.

## 5. UI Hygiene & Verification
- Maintain `gemini-frontend-design` standards across `src/components`, `src/hooks`,
  `src/index.css`, and `index.html`: zero `transition-all` / `transition: all`, zero
  em-dashes (`—`) in UI copy, zero `< 13px` text classes (`text-xs`, `text-[10px]`,
  `text-[11px]`), semantic CSS tokens supporting Light + Dark mode, reduced motion, and
  print styles.
- Verify changes with `npm run typecheck`, `npm test`, and `npm run build` before finishing.
