<!-- repo-map:no-verification -->
<!-- GENERATED FILE -- do not edit by hand.
     Regenerate with `repo-tools map`. -->

# Duplicate Symbols

A name is listed here when two or more distinct files across the monorepo define it. A file that only re-exports the name does not count. Each name carries one tag (see `DupEntryTag`), so the actionable subset is clear:

- `TRUE_DUPLICATE`: a real merge target.
- `DISPATCH_VARIANT`: two or more `mathTyped(...)` registrations of the same public name. The registrations are distinct dispatch surfaces, not copy-paste bodies.
- `ALIAS_DELEGATION`: a `const X = importedY` forward. The entry is excluded once fewer than two real bodies remain.
- `ALLOWLISTED`: the name matches `duplicate-allowlist.json`. Examples are hot-path `is*` guards, mirrors in another language and per-package `VERSION` strings.

> **Note:** This report groups names by OWN definition, not by call graph, then classifies each flagged name (see DupEntryTag): TRUE_DUPLICATE (the actionable merge targets), DISPATCH_VARIANT (>=2 mathTyped(...) registrations of the same public name — distinct dispatch surfaces, not copy-paste bodies), ALIAS_DELEGATION (a const-alias forward to an imported symbol, not an independent body — excluded once fewer than 2 real bodies remain), and ALLOWLISTED (matches duplicate-allowlist.json: for example hot-path is* guards, mirrors in another language, per-package VERSION strings). NOT detected: same-file typed-dispatch overload polymorphism for different argument shapes within one registration — a human still triages TRUE_DUPLICATE entries using the defining files + public flags before merging anything.

## Summary — runtime (function/constant/class)

| Category | Count |
| --- | --: |
| **TRUE_DUPLICATE** (actionable) | 0 |
| DISPATCH_VARIANT | 0 |
| ALIAS_DELEGATION | 0 |
| ALLOWLISTED | 0 |
| _Total flagged names_ | 0 |

## Summary — types (interface/type/enum)

| Category | Count |
| --- | --: |
| **TRUE_DUPLICATE** (actionable) | 27 |
| DISPATCH_VARIANT | 0 |
| ALIAS_DELEGATION | 0 |
| ALLOWLISTED | 0 |
| _Total flagged names_ | 27 |

## Runtime duplicates

### TRUE_DUPLICATE — actionable merge targets

_None._

### DISPATCH_VARIANT — distinct public typed-dispatch surfaces

_None._

### ALIAS_DELEGATION — const-alias forwards (not independent bodies)

_None._

### ALLOWLISTED — accepted layering (see duplicate-allowlist.json)

_None._

## Type duplicates (lower priority)

### TRUE_DUPLICATE

| Name | Category | Defining files (package, public?, sub-tag) | Canonical hint |
| --- | --- | --- | --- |
| `Domain` | interface+type | `src/modes/stochastic/types.ts` (unknown, internal, PLAIN)<br>`src/types/modes/analogical.ts` (unknown, internal, PLAIN)<br>`src/types/modes/optimization.ts` (unknown, internal, PLAIN) | `internal-only` |
| `Hypothesis` | interface | `src/types/core.ts` (unknown, internal, PLAIN)<br>`src/types/modes/evidential.ts` (unknown, internal, PLAIN)<br>`src/types/modes/scientificmethod.ts` (unknown, internal, PLAIN) | `internal-only` |
| `CausalChain` | interface | `src/types/modes/counterfactual.ts` (unknown, internal, PLAIN)<br>`src/types/modes/historical.ts` (unknown, internal, PLAIN) | `internal-only` |
| `CausalLink` | interface | `src/types/modes/historical.ts` (unknown, internal, PLAIN)<br>`src/types/modes/systemsthinking.ts` (unknown, internal, PLAIN) | `internal-only` |
| `Constraint` | interface | `src/modes/stochastic/types.ts` (unknown, internal, PLAIN)<br>`src/types/modes/optimization.ts` (unknown, internal, PLAIN) | `internal-only` |
| `ConstraintType` | type | `src/types/modes/constraint.ts` (unknown, internal, PLAIN)<br>`src/types/modes/optimization.ts` (unknown, internal, PLAIN) | `internal-only` |
| `Contradiction` | interface | `src/types/modes/formallogic.ts` (unknown, internal, PLAIN)<br>`src/types/modes/synthesis.ts` (unknown, internal, PLAIN) | `internal-only` |
| `Evidence` | interface | `src/types/core.ts` (unknown, internal, PLAIN)<br>`src/types/modes/evidential.ts` (unknown, internal, PLAIN) | `internal-only` |
| `ExportFormat` | type | `src/tools/schemas/shared.ts` (unknown, internal, PLAIN)<br>`src/types/session.ts` (unknown, internal, PLAIN) | `internal-only` |
| `HybridThought` | interface | `src/modes/handlers/HybridHandler.ts` (unknown, internal, PLAIN)<br>`src/types/modes/hybrid.ts` (unknown, internal, PLAIN) | `internal-only` |
| `Inference` | interface | `src/types/modes/analogical.ts` (unknown, internal, PLAIN)<br>`src/types/modes/formallogic.ts` (unknown, internal, PLAIN) | `internal-only` |
| `InferenceRule` | type | `src/types/modes/formallogic.ts` (unknown, internal, PLAIN)<br>`src/types/modes/mathematics.ts` (unknown, internal, PLAIN) | `internal-only` |
| `Insight` | interface | `src/modes/combinations/combination-types.ts` (unknown, internal, PLAIN)<br>`src/types/modes/analogical.ts` (unknown, internal, PLAIN) | `internal-only` |
| `ModeCombination` | interface | `src/modes/combinations/combination-types.ts` (unknown, internal, PLAIN)<br>`src/taxonomy/multi-modal-analyzer.ts` (unknown, internal, PLAIN) | `internal-only` |
| `ModeStatus` | interface | `src/modes/handlers/ModeHandler.ts` (unknown, internal, PLAIN)<br>`src/types/handlers.ts` (unknown, internal, PLAIN) | `internal-only` |
| `Observation` | interface | `src/types/core.ts` (unknown, internal, PLAIN)<br>`src/types/modes/scientificmethod.ts` (unknown, internal, PLAIN) | `internal-only` |
| `ProblemCharacteristics` | interface | `src/taxonomy/suggestion-engine.ts` (unknown, internal, PLAIN)<br>`src/types/modes/recommendations.ts` (unknown, internal, PLAIN) | `internal-only` |
| `ProofStep` | interface | `src/proof/decomposer.ts` (unknown, internal, PLAIN)<br>`src/types/modes/formallogic.ts` (unknown, internal, PLAIN) | `internal-only` |
| `QualityMetrics` | interface | `src/taxonomy/suggestion-engine.ts` (unknown, internal, PLAIN)<br>`src/types/modes/metareasoning.ts` (unknown, internal, PLAIN) | `internal-only` |
| `RecommendModeInput` | interface | `src/services/RecommendationService.ts` (unknown, internal, PLAIN)<br>`src/types/handlers.ts` (unknown, internal, PLAIN) | `internal-only` |
| `SensitivityAnalysis` | interface | `src/types/modes/bayesian.ts` (unknown, internal, PLAIN)<br>`src/types/modes/optimization.ts` (unknown, internal, PLAIN) | `internal-only` |
| `ShannonStage` | enum+type | `src/tools/schemas/shared.ts` (unknown, internal, PLAIN)<br>`src/types/core.ts` (unknown, internal, PLAIN) | `internal-only` |
| `StateTransition` | interface | `src/export/visual/utils/mermaid.ts` (unknown, internal, PLAIN)<br>`src/types/modes/stochastic.ts` (unknown, internal, PLAIN) | `internal-only` |
| `StrategyRecommendation` | interface | `src/proof/branch-types.ts` (unknown, internal, PLAIN)<br>`src/types/modes/metareasoning.ts` (unknown, internal, PLAIN) | `internal-only` |
| `TemporalConstraint` | interface+type | `src/tools/schemas/shared.ts` (unknown, internal, PLAIN)<br>`src/types/modes/temporal.ts` (unknown, internal, PLAIN) | `internal-only` |
| `TemporalRelation` | interface+type | `src/tools/schemas/shared.ts` (unknown, internal, PLAIN)<br>`src/types/modes/temporal.ts` (unknown, internal, PLAIN) | `internal-only` |
| `ValidationResult` | interface | `src/modes/handlers/ModeHandler.ts` (unknown, internal, PLAIN)<br>`src/types/session.ts` (unknown, internal, PLAIN) | `internal-only` |

### DISPATCH_VARIANT

_None._

### ALIAS_DELEGATION

_None._

### ALLOWLISTED

_None._
