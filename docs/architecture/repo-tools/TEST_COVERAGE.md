<!-- repo-map:no-verification -->
<!-- GENERATED FILE -- do not edit by hand.
     Regenerate with `repo-tools map`. -->

# Test Coverage Analysis

## Summary

| Metric | Count |
|--------|-------|
| Total Source Files | 251 |
| Total Test Files | 317 |
| Source Files with Tests | 207 |
| Source Files without Tests | 44 |
| Coverage (raw, direct-import) | **82.5%** |
---

## Source Files Not Imported By A Test

The following 44 source files are not directly imported by any test file:

### root/

- `cli/mcp-server-wrapper.mjs` → Expected test: `tests/unit/root/mcp-server-wrapper.mjs.test.ts`

### cache/

- `src/cache/index.ts` → Expected test: `tests/unit/cache/index.test.ts`
- `src/cache/types.ts` → Expected test: `tests/unit/cache/types.test.ts`

### export/

- `src/export/index.ts` → Expected test: `tests/unit/export/index.test.ts`
- `src/export/visual/graph-render.ts` → Expected test: `tests/unit/export/graph-render.test.ts`
- `src/export/visual/session-graph.ts` → Expected test: `tests/unit/export/session-graph.test.ts`

### modes/

- `src/modes/combinations/index.ts` → Expected test: `tests/unit/modes/index.test.ts`
- `src/modes/stochastic/types.ts` → Expected test: `tests/unit/modes/types.test.ts`

### proof/

- `src/proof/branch-types.ts` → Expected test: `tests/unit/proof/branch-types.test.ts`
- `src/proof/index.ts` → Expected test: `tests/unit/proof/index.test.ts`

### session/

- `src/session/storage/interface.ts` → Expected test: `tests/unit/session/interface.test.ts`

### tools/

- `src/tools/schemas/index.ts` → Expected test: `tests/unit/tools/index.test.ts`
- `src/tools/schemas/modes/academic-fields.ts` → Expected test: `tests/unit/tools/academic-fields.test.ts`
- `src/tools/schemas/modes/computability.ts` → Expected test: `tests/unit/tools/computability.test.ts`
- `src/tools/schemas/modes/index.ts` → Expected test: `tests/unit/tools/index.test.ts`

### types/

- `src/types/modes/algorithmic.ts` → Expected test: `tests/unit/types/algorithmic.test.ts`
- `src/types/modes/analogical.ts` → Expected test: `tests/unit/types/analogical.test.ts`
- `src/types/modes/causal.ts` → Expected test: `tests/unit/types/causal.test.ts`
- `src/types/modes/counterfactual.ts` → Expected test: `tests/unit/types/counterfactual.test.ts`
- `src/types/modes/firstprinciples.ts` → Expected test: `tests/unit/types/firstprinciples.test.ts`
- `src/types/modes/formallogic.ts` → Expected test: `tests/unit/types/formallogic.test.ts`
- `src/types/modes/historical.ts` → Expected test: `tests/unit/types/historical.test.ts`
- `src/types/modes/hybrid.ts` → Expected test: `tests/unit/types/hybrid.test.ts`
- `src/types/modes/physics.ts` → Expected test: `tests/unit/types/physics.test.ts`
- `src/types/modes/scientificmethod.ts` → Expected test: `tests/unit/types/scientificmethod.test.ts`
- `src/types/modes/sequential.ts` → Expected test: `tests/unit/types/sequential.test.ts`
- `src/types/modes/shannon.ts` → Expected test: `tests/unit/types/shannon.test.ts`
- `src/types/modes/systemsthinking.ts` → Expected test: `tests/unit/types/systemsthinking.test.ts`

### validation/

- `src/validation/index.ts` → Expected test: `tests/unit/validation/index.test.ts`
- `src/validation/validators/modes/algorithmic.ts` → Expected test: `tests/unit/validation/algorithmic.test.ts`
- `src/validation/validators/modes/analysis.ts` → Expected test: `tests/unit/validation/analysis.test.ts`
- `src/validation/validators/modes/argumentation.ts` → Expected test: `tests/unit/validation/argumentation.test.ts`
- `src/validation/validators/modes/critique.ts` → Expected test: `tests/unit/validation/critique.test.ts`
- `src/validation/validators/modes/engineering.ts` → Expected test: `tests/unit/validation/engineering.test.ts`
- `src/validation/validators/modes/firstprinciples.ts` → Expected test: `tests/unit/validation/firstprinciples.test.ts`
- `src/validation/validators/modes/formallogic.ts` → Expected test: `tests/unit/validation/formallogic.test.ts`
- `src/validation/validators/modes/scientificmethod.ts` → Expected test: `tests/unit/validation/scientificmethod.test.ts`
- `src/validation/validators/modes/synthesis.ts` → Expected test: `tests/unit/validation/synthesis.test.ts`
- `src/validation/validators/modes/systemsthinking.ts` → Expected test: `tests/unit/validation/systemsthinking.test.ts`

### mode-scaffolding/

- `templates/mode-scaffolding/example-mode.handler.ts` → Expected test: `tests/unit/mode-scaffolding/example-mode.handler.test.ts`
- `templates/mode-scaffolding/example-mode.json-schema.ts` → Expected test: `tests/unit/mode-scaffolding/example-mode.json-schema.test.ts`
- `templates/mode-scaffolding/example-mode.schema.ts` → Expected test: `tests/unit/mode-scaffolding/example-mode.schema.test.ts`
- `templates/mode-scaffolding/example-mode.type.ts` → Expected test: `tests/unit/mode-scaffolding/example-mode.type.test.ts`
- `templates/mode-scaffolding/example-mode.validator.ts` → Expected test: `tests/unit/mode-scaffolding/example-mode.validator.test.ts`

---

## Source Files Imported By A Test

| Source File | Test Files |
|-------------|------------|
| `cache/lru.ts` | `lru-contract.test.ts`, `lru.test.ts` |
| `config/index.ts` | `config-index.test.ts`, `session-manager-remediation.test.ts` |
| `export/file-exporter.ts` | `file-exporter.test.ts` |
| `export/profiles.ts` | `batch-export.test.ts`, `session-export-all.test.ts`, `file-exporter.test.ts`, `profiles.test.ts` |
| `visual/index.ts` | `mode-exporter-format-matrix.test.ts`, `visual.test.ts` |
| `modes/abductive.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/analogical.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/bayesian.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/causal.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/computability.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/counterfactual.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/engineering.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `engineering-accepted-input.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/evidential.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/first-principles.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/formal-logic.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/game-theory.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/historical.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/hybrid.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/index.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/mathematics.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/metareasoning.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/optimization.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/physics.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/proof-decomposition.ts` | `mode-exporter-format-matrix.test.ts`, `proof-decomposition-visual.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/scientific-method.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/sequential.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/shannon.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/systems-thinking.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `modes/temporal.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `visual.test.ts` |
| `visual/types.ts` | `mode-exporter-format-matrix.test.ts`, `dispatch-wiring.test.ts`, `engineering-accepted-input.test.ts`, `snapshot-baseline.test.ts`, `temporal-event-order.test.ts`, `dispatch.test.ts`, `visual.test.ts` |
| `visual/utils.ts` | `duplicate-implementations.test.ts`, `mode-exporter-format-matrix.test.ts`, `visual.test.ts` |
| `utils/ascii.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `duplicate-implementations.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `visual-builders.test.ts`, `visual.test.ts` |
| `utils/dispatch.ts` | `dispatch.test.ts` |
| `utils/dot.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `duplicate-implementations.test.ts`, `mode-exporter-format-matrix.test.ts`, `dot-output.test.ts`, `graph-builders.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `utils/graphml.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `duplicate-implementations.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `utils/html.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `duplicate-implementations.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `utils/index.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `utils/json.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `utils/latex.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `latex-export.test.ts`, `latex-item-lists.test.ts`, `latex.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `causal-intervention-effect-export.test.ts`, `visual.test.ts` |
| `utils/markdown.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `duplicate-implementations.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `utils/mermaid.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `duplicate-implementations.test.ts`, `mode-exporter-format-matrix.test.ts`, `graph-builders.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `utils/modelica.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `utils/svg.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `duplicate-implementations.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `svg-node-renderers.test.ts`, `visual.test.ts` |
| `utils/tikz.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `mode-exporter-format-matrix.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `utils/uml.ts` | `builders-integration.test.ts`, `mode-exporters-snapshot.test.ts`, `mode-exporter-format-matrix.test.ts`, `no-dead-uml-builders.test.ts`, `removed-builders.test.ts`, `visual.test.ts` |
| `visual/visual-exporter.ts` | `mode-exporter-format-matrix.test.ts`, `visual.test.ts` |
| `src/index.ts` | `algorithmic-contract.test.ts`, `analytical-contract.test.ts`, `bayesian-alternatives.test.ts`, `causal-contract.test.ts`, `causal-thought-types.test.ts`, `core-contract.test.ts`, `critique-critiqued-work.test.ts`, `dist-bundle-validators.test.ts`, `engineering-contract.test.ts`, `historical-contract.test.ts`, `ignored-fields-warning.test.ts`, `index-importable.test.ts`, `index-server.test.ts`, `index-tool-dispatch.test.ts`, `mathematics-contract.test.ts`, `mcp-2-compliance.test.ts`, `optimization-constraints.test.ts`, `probabilistic-contract.test.ts`, `recursive-contract.test.ts`, `scientific-contract.test.ts`, `scientific-shared-names.test.ts`, `standard-contract.test.ts`, `strategic-contract.test.ts`, `analyze-confidence-contract.test.ts`, `generate-site.test.ts` |
| `interfaces/ILogger.ts` | `ThoughtFactory.test.ts` |
| `combinations/analyzer.ts` | `analyze.test.ts`, `analyzer-execution.test.ts`, `analyze-custom-modes.test.ts` |
| `combinations/combination-types.ts` | `analyzer-execution.test.ts`, `conflict-resolver.test.ts`, `merger.test.ts` |
| `combinations/conflict-resolver.ts` | `conflict-resolver.test.ts` |
| `combinations/merger.ts` | `merger.test.ts` |
| `combinations/presets.ts` | `presets.test.ts` |
| `combinations/text-similarity.ts` | `text-similarity.test.ts` |
| `handlers/AbductiveHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `handler-validate-warnings.test.ts`, `AbductiveHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/AlgorithmicHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `AlgorithmicHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `thought-tail.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/AnalogicalHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `AnalogicalHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/AnalysisHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `AnalysisHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/ArgumentationHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `ArgumentationHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/BayesianHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `bayesian.handler.test.ts`, `handler-registration-coverage.test.ts`, `BayesianHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/CausalHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `causal.handler.test.ts`, `handler-registration-coverage.test.ts`, `CausalHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-fields.test.ts`, `causal-observations-explanations.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/ComputabilityHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `ComputabilityHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `thought-tail.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/ConstraintHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `ConstraintHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `mode-reachability.test.ts`, `field-reach.test.ts` |
| `handlers/CounterfactualHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `counterfactual.handler.test.ts`, `handler-registration-coverage.test.ts`, `CounterfactualHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-simple-form.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/CritiqueHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `critique.handler.test.ts`, `handler-registration-coverage.test.ts`, `CritiqueHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/CryptanalyticHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `CryptanalyticHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `thought-tail.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/CustomHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `CustomHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `mode-name-resolution.test.ts`, `mode-name-warning.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/DeductiveHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `DeductiveHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/EngineeringHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `engineering-accepted-input.test.ts`, `handler-registration-coverage.test.ts`, `EngineeringHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `input-warnings-persistence.test.ts`, `field-reach.test.ts` |
| `handlers/EvidentialHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `EvidentialHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-belief-plausibility.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/FirstPrinciplesHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `FirstPrinciplesHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `firstprinciples-fundamentals-insights.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/FormalLogicHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `FormalLogicHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `formallogic-simple-fields.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/GameTheoryHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `gametheory.handler.test.ts`, `handler-registration-coverage.test.ts`, `GameTheoryEquilibria.test.ts`, `GameTheoryHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/GenericModeHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `GenericModeHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-fields.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `hybrid-thought-types.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `registry.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/HistoricalHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `HistoricalHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/HybridHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `HybridHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `hybrid-thought-types.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `mode-name-resolution.test.ts`, `mode-name-warning.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/InductiveHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `InductiveHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/MathematicsHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `MathematicsHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-proof-input.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `thought-tail.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `advisory-flags.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/MetaReasoningHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `MetaReasoningHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/ModalHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `ModalHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `mode-reachability.test.ts`, `field-reach.test.ts` |
| `handlers/ModeHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `handler-registration-coverage.test.ts`, `ModeHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-fields.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `registry.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `thought-tail.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `ThoughtFactory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `field-reach.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `handlers/OptimizationHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `OptimizationHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `optimization-schema-fields.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/PhysicsHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `PhysicsHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `thought-tail.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/RecursiveHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `RecursiveHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `mode-reachability.test.ts`, `field-reach.test.ts` |
| `handlers/ScientificMethodHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `ScientificMethodHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `scientificmethod-simple-fields.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/SequentialHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `SequentialHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/ShannonHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `ShannonHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `thought-tail.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/StochasticHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `StochasticHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `stochastic-engine-wiring.test.ts`, `temporal-validate-warnings.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `mode-reachability.test.ts`, `field-reach.test.ts` |
| `handlers/SynthesisHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `synthesis.handler.test.ts`, `handler-registration-coverage.test.ts`, `SynthesisHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `synthesis-source-coverage.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/SystemsThinkingHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `systemsthinking.handler.test.ts`, `handler-registration-coverage.test.ts`, `SystemsThinkingHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/TemporalHandler.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `TemporalHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `resolve-thought-type.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `handlers/causal-fields.ts` | `causal-fields.test.ts` |
| `handlers/input-warnings.ts` | `input-warnings.test.ts`, `validate-warnings-batch.test.ts` |
| `handlers/resolve-mode.ts` | `mode-name-resolution.test.ts`, `mode-name-warning.test.ts` |
| `modes/index.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `handler-registration-coverage.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `modes/registry.ts` | `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `type-validation.test.ts`, `mode-handler-delegation.test.ts`, `academic-analysis.test.ts`, `academic-argumentation.test.ts`, `academic-critique.test.ts`, `academic-synthesis.test.ts`, `algorithmic.test.ts`, `analytical-analogical.test.ts`, `analytical-cryptanalytic.test.ts`, `analytical-firstprinciples.test.ts`, `analytical-metareasoning.test.ts`, `causal.test.ts`, `common-parameters.test.ts`, `computability.test.ts`, `core-abductive.test.ts`, `core-deductive.test.ts`, `core-inductive.test.ts`, `counterfactual.test.ts`, `engineering.test.ts`, `mathematics-analysis.test.ts`, `mathematics-core.test.ts`, `physics.test.ts`, `probabilistic-bayesian.test.ts`, `probabilistic-evidential.test.ts`, `scientific-formallogic.test.ts`, `scientific-method.test.ts`, `scientific-systemsthinking.test.ts`, `standard-hybrid.test.ts`, `standard-runtime-only.test.ts`, `standard-sequential.test.ts`, `standard-shannon.test.ts`, `strategic-gametheory.test.ts`, `strategic-optimization.test.ts`, `temporal-events.test.ts`, `temporal-relations.test.ts`, `temporal-timeline.test.ts`, `handler-registration-coverage.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-validate-warnings.test.ts`, `gametheory-validate-warnings.test.ts`, `generic-handler-names.test.ts`, `historical-validate-warnings.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-validate-warnings.test.ts`, `no-dead-enhancements.test.ts`, `physics-validate-warnings.test.ts`, `probabilistic-evidence-object-form.test.ts`, `registry.test.ts`, `shannon-validate-warnings.test.ts`, `temporal-validate-warnings.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `ThoughtFactory.test.ts`, `field-reach.test.ts` |
| `analysis/statistics.ts` | `statistics-matrices.test.ts`, `statistics.test.ts` |
| `models/distribution.ts` | `distribution.test.ts`, `gamma-variates.test.ts`, `large-sample.test.ts` |
| `models/moments.ts` | `moments.test.ts` |
| `sampling/rng.ts` | `distribution.test.ts`, `gamma-variates.test.ts`, `large-sample.test.ts`, `rng.test.ts` |
| `proof/advisory.ts` | `mathematics-proof-input.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts` |
| `proof/assumption-tracker.ts` | `decomposition.test.ts`, `proof-extended-wiring.test.ts` |
| `proof/branch-analyzer.ts` | `branch-analyzer.test.ts`, `proof-extended-wiring.test.ts` |
| `proof/circular-detector.ts` | `circular-detector.test.ts`, `word-overlap.test.ts` |
| `proof/decomposer.ts` | `decomposition.test.ts`, `branch-analyzer.test.ts`, `hierarchical-proof.test.ts`, `verifier.test.ts`, `word-overlap.test.ts`, `proof-analysis-wiring.test.ts` |
| `proof/dependency-graph.ts` | `dependency-graph.test.ts` |
| `proof/extended-advisory.ts` | `proof-extended-wiring.test.ts` |
| `proof/gap-analyzer.ts` | `decomposition.test.ts`, `word-overlap.test.ts` |
| `proof/hierarchical-proof.ts` | `hierarchical-proof.test.ts`, `proof-extended-wiring.test.ts` |
| `proof/inconsistency-detector.ts` | `inconsistency-detector.test.ts` |
| `patterns/warnings.ts` | `warning-patterns.test.ts` |
| `proof/strategy-recommender.ts` | `strategy-recommender.test.ts`, `proof-extended-wiring.test.ts` |
| `proof/verifier.ts` | `verifier.test.ts`, `proof-extended-wiring.test.ts` |
| `proof/word-overlap.ts` | `word-overlap.test.ts` |
| `services/ExportService.ts` | `boundaries.test.ts`, `regression.test.ts`, `session-edges.test.ts`, `batch-export.test.ts`, `ascii.test.ts`, `dot.test.ts`, `html.test.ts`, `json.test.ts`, `jupyter.test.ts`, `latex.test.ts`, `markdown.test.ts`, `mermaid.test.ts`, `mode-specific.test.ts`, `complex-branching.test.ts`, `export-roundtrip.test.ts`, `multi-mode.test.ts`, `real-world-workflows.test.ts`, `session-actions.test.ts`, `session-export-all.test.ts`, `latency.test.ts`, `memory.test.ts`, `stress.test.ts`, `throughput.test.ts`, `mode-exporter-format-matrix.test.ts`, `synthesis-source-coverage.test.ts`, `ExportService.test.ts`, `causal-intervention-effect-export.test.ts` |
| `services/RecommendationService.ts` | `taxonomy-wiring.test.ts` |
| `services/ThoughtFactory.ts` | `boundaries.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `session-edges.test.ts`, `type-validation.test.ts`, `ascii.test.ts`, `dot.test.ts`, `html.test.ts`, `json.test.ts`, `jupyter.test.ts`, `latex.test.ts`, `markdown.test.ts`, `mermaid.test.ts`, `mode-specific.test.ts`, `mode-handler-delegation.test.ts`, `complex-branching.test.ts`, `export-roundtrip.test.ts`, `multi-mode.test.ts`, `real-world-workflows.test.ts`, `academic-analysis.test.ts`, `academic-argumentation.test.ts`, `academic-critique.test.ts`, `academic-synthesis.test.ts`, `algorithmic.test.ts`, `analytical-analogical.test.ts`, `analytical-cryptanalytic.test.ts`, `analytical-firstprinciples.test.ts`, `analytical-metareasoning.test.ts`, `causal.test.ts`, `common-parameters.test.ts`, `computability.test.ts`, `core-abductive.test.ts`, `core-deductive.test.ts`, `core-inductive.test.ts`, `counterfactual.test.ts`, `engineering.test.ts`, `mathematics-analysis.test.ts`, `mathematics-core.test.ts`, `physics.test.ts`, `probabilistic-bayesian.test.ts`, `probabilistic-evidential.test.ts`, `scientific-formallogic.test.ts`, `scientific-method.test.ts`, `scientific-systemsthinking.test.ts`, `session-actions.test.ts`, `session-lifecycle.test.ts`, `session-multiinstance.test.ts`, `standard-hybrid.test.ts`, `standard-runtime-only.test.ts`, `standard-sequential.test.ts`, `standard-shannon.test.ts`, `strategic-gametheory.test.ts`, `strategic-optimization.test.ts`, `temporal-events.test.ts`, `temporal-relations.test.ts`, `temporal-timeline.test.ts`, `latency.test.ts`, `memory.test.ts`, `stress.test.ts`, `throughput.test.ts`, `mode-exporter-format-matrix.test.ts`, `analyzer-execution.test.ts`, `mathematics-proof-strategy-fields.test.ts`, `ExportService.test.ts`, `ThoughtFactory.test.ts`, `causal-intervention-effect-export.test.ts`, `session-manager-remediation.test.ts`, `field-reach.test.ts`, `handler-field-declaration.test.ts`, `validator-contract.test.ts` |
| `session/SessionMetricsCalculator.ts` | `SessionMetricsCalculator.test.ts` |
| `session/manager.ts` | `boundaries.test.ts`, `regression.test.ts`, `session-edges.test.ts`, `error-handling.test.ts`, `batch-export.test.ts`, `ascii.test.ts`, `dot.test.ts`, `html.test.ts`, `json.test.ts`, `jupyter.test.ts`, `latex.test.ts`, `markdown.test.ts`, `mermaid.test.ts`, `mode-specific.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `complex-branching.test.ts`, `export-roundtrip.test.ts`, `multi-mode.test.ts`, `real-world-workflows.test.ts`, `session-workflow.test.ts`, `session-actions.test.ts`, `session-export-all.test.ts`, `session-lifecycle.test.ts`, `session-multiinstance.test.ts`, `latency.test.ts`, `memory.test.ts`, `stress.test.ts`, `throughput.test.ts`, `metrics-performance.test.ts`, `mode-exporter-format-matrix.test.ts`, `synthesis-source-coverage.test.ts`, `ExportService.test.ts`, `causal-intervention-effect-export.test.ts`, `advisory-validation-wiring.test.ts`, `create-session-mode-sync.test.ts`, `default-config-leak.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `session-manager-remediation.test.ts`, `session-manager.test.ts`, `registry-mode-coverage.test.ts` |
| `storage/file-store.ts` | `file-store-storage-error.test.ts`, `file-store.test.ts`, `input-warnings-persistence.test.ts` |
| `taxonomy/advisory.ts` | `taxonomy-advisory.test.ts` |
| `taxonomy/classifier.ts` | `classifier.test.ts` |
| `taxonomy/flow-advisory.ts` | `reasoning-flow-wiring.test.ts` |
| `taxonomy/multi-modal-analyzer.ts` | `reasoning-flow-wiring.test.ts`, `multi-modal-adaptability.test.ts`, `taxonomy-system.test.ts` |
| `taxonomy/navigator.ts` | `taxonomy-system.test.ts` |
| `taxonomy/reasoning-types.ts` | `classifier.test.ts`, `taxonomy-system.test.ts` |
| `taxonomy/suggestion-engine.ts` | `taxonomy-system.test.ts` |
| `tools/definitions.ts` | `dist-bundle-validators.test.ts`, `mcp-compliance.test.ts`, `temporal-events.test.ts`, `profiles.test.ts`, `causal-validate-warnings.test.ts`, `mathematics-proof-strategy-fields.test.ts`, `probabilistic-evidence-object-form.test.ts`, `knowledge-pack-tools.test.ts`, `mode-reachability.test.ts`, `schema-bounds.test.ts`, `advertised-schema-conformance.test.ts`, `analyze-custom-modes.test.ts`, `bounded-inputs.test.ts`, `bounds.test.ts`, `field-reach.test.ts`, `handler-field-declaration.test.ts`, `schema-contract.test.ts`, `schema-validation.test.ts`, `tool-definitions.test.ts` |
| `tools/json-schemas.ts` | `schema-bounds.test.ts` |
| `tools/schema-bounds.ts` | `schema-bounds.test.ts` |
| `schemas/analyze.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `analyze-custom-modes.test.ts`, `bounds.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `schemas/base.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `bounds.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/academic.ts` | `bounds.test.ts`, `schema-contract.test.ts` |
| `modes/analytical.ts` | `bounds.test.ts` |
| `modes/causal.ts` | `bounds.test.ts`, `schema-contract.test.ts` |
| `modes/core.ts` | `bounds.test.ts` |
| `modes/engineering.ts` | `bounds.test.ts`, `schema-contract.test.ts` |
| `modes/mathematics.ts` | `bounds.test.ts` |
| `modes/probabilistic.ts` | `bounds.test.ts`, `schema-contract.test.ts` |
| `modes/scientific.ts` | `bounds.test.ts` |
| `modes/strategic.ts` | `bounds.test.ts` |
| `modes/temporal.ts` | `bounds.test.ts` |
| `schemas/shared.ts` | `profiles.test.ts`, `bounds.test.ts` |
| `tools/thinking.ts` | `boundaries.test.ts`, `error-responses.test.ts`, `input-validation.test.ts`, `regression.test.ts`, `session-edges.test.ts`, `type-validation.test.ts`, `ascii.test.ts`, `dot.test.ts`, `html.test.ts`, `json.test.ts`, `jupyter.test.ts`, `latex.test.ts`, `markdown.test.ts`, `mermaid.test.ts`, `mode-specific.test.ts`, `bayesian.handler.test.ts`, `causal.handler.test.ts`, `counterfactual.handler.test.ts`, `critique.handler.test.ts`, `gametheory.handler.test.ts`, `synthesis.handler.test.ts`, `systemsthinking.handler.test.ts`, `mcp-compliance.test.ts`, `mcp-protocol.test.ts`, `mode-handler-delegation.test.ts`, `complex-branching.test.ts`, `export-roundtrip.test.ts`, `multi-mode.test.ts`, `real-world-workflows.test.ts`, `academic-analysis.test.ts`, `academic-argumentation.test.ts`, `academic-critique.test.ts`, `academic-synthesis.test.ts`, `algorithmic.test.ts`, `analytical-analogical.test.ts`, `analytical-cryptanalytic.test.ts`, `analytical-firstprinciples.test.ts`, `analytical-metareasoning.test.ts`, `causal.test.ts`, `common-parameters.test.ts`, `computability.test.ts`, `core-abductive.test.ts`, `core-deductive.test.ts`, `core-inductive.test.ts`, `counterfactual.test.ts`, `engineering.test.ts`, `mathematics-analysis.test.ts`, `mathematics-core.test.ts`, `physics.test.ts`, `probabilistic-bayesian.test.ts`, `probabilistic-evidential.test.ts`, `scientific-formallogic.test.ts`, `scientific-method.test.ts`, `scientific-systemsthinking.test.ts`, `session-actions.test.ts`, `session-lifecycle.test.ts`, `session-multiinstance.test.ts`, `standard-hybrid.test.ts`, `standard-runtime-only.test.ts`, `standard-sequential.test.ts`, `standard-shannon.test.ts`, `strategic-gametheory.test.ts`, `strategic-optimization.test.ts`, `temporal-events.test.ts`, `temporal-relations.test.ts`, `temporal-timeline.test.ts`, `latency.test.ts`, `memory.test.ts`, `stress.test.ts`, `throughput.test.ts`, `mode-exporter-format-matrix.test.ts`, `engineering-accepted-input.test.ts`, `handler-validate-warnings.test.ts`, `AbductiveHandler.test.ts`, `AlgorithmicHandler.test.ts`, `AnalogicalHandler.test.ts`, `AnalysisHandler.test.ts`, `ArgumentationHandler.test.ts`, `BayesianHandler.test.ts`, `CausalHandler.test.ts`, `ComputabilityHandler.test.ts`, `ConstraintHandler.test.ts`, `CounterfactualHandler.test.ts`, `CritiqueHandler.test.ts`, `CryptanalyticHandler.test.ts`, `CustomHandler.test.ts`, `DeductiveHandler.test.ts`, `EngineeringHandler.test.ts`, `EvidentialHandler.test.ts`, `FirstPrinciplesHandler.test.ts`, `FormalLogicHandler.test.ts`, `GameTheoryEquilibria.test.ts`, `GameTheoryHandler.test.ts`, `GenericModeHandler.test.ts`, `HistoricalHandler.test.ts`, `HybridHandler.test.ts`, `InductiveHandler.test.ts`, `MathematicsHandler.test.ts`, `MetaReasoningHandler.test.ts`, `ModalHandler.test.ts`, `ModeHandler.test.ts`, `OptimizationHandler.test.ts`, `PhysicsHandler.test.ts`, `RecursiveHandler.test.ts`, `ScientificMethodHandler.test.ts`, `SequentialHandler.test.ts`, `ShannonHandler.test.ts`, `StochasticHandler.test.ts`, `SynthesisHandler.test.ts`, `SystemsThinkingHandler.test.ts`, `TemporalHandler.test.ts`, `algorithmic-validate-warnings.test.ts`, `bayesian-validate-warnings.test.ts`, `causal-fields.test.ts`, `causal-observations-explanations.test.ts`, `causal-validate-warnings.test.ts`, `counterfactual-simple-form.test.ts`, `counterfactual-validate-warnings.test.ts`, `cryptanalytic-validate-warnings.test.ts`, `engineering-validate-weights.test.ts`, `evidential-belief-plausibility.test.ts`, `evidential-validate-warnings.test.ts`, `firstprinciples-fundamentals-insights.test.ts`, `formallogic-simple-fields.test.ts`, `gametheory-validate-warnings.test.ts`, `historical-validate-warnings.test.ts`, `hybrid-thought-types.test.ts`, `inductive-validate-warnings.test.ts`, `mathematics-proof-input.test.ts`, `mathematics-validate-warnings.test.ts`, `optimization-schema-fields.test.ts`, `physics-validate-warnings.test.ts`, `registry.test.ts`, `resolve-thought-type.test.ts`, `scientificmethod-simple-fields.test.ts`, `shannon-validate-warnings.test.ts`, `stochastic-engine-wiring.test.ts`, `synthesis-source-coverage.test.ts`, `temporal-validate-warnings.test.ts`, `thought-tail.test.ts`, `validate-checks-wiring.test.ts`, `registry-base-fields.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `advisory-flags.test.ts`, `ExportService.test.ts`, `ThoughtFactory.test.ts`, `causal-intervention-effect-export.test.ts`, `input-warnings-persistence.test.ts`, `session-manager-remediation.test.ts`, `bounded-inputs.test.ts`, `bounds.test.ts`, `validator-contract.test.ts` |
| `types/core.ts` | `boundaries.test.ts`, `regression.test.ts`, `session-edges.test.ts`, `dist-bundle-validators.test.ts`, `error-handling.test.ts`, `batch-export.test.ts`, `dot.test.ts`, `html.test.ts`, `json.test.ts`, `jupyter.test.ts`, `latex.test.ts`, `markdown.test.ts`, `mermaid.test.ts`, `mode-specific.test.ts`, `bayesian.handler.test.ts`, `causal.handler.test.ts`, `counterfactual.handler.test.ts`, `critique.handler.test.ts`, `gametheory.handler.test.ts`, `synthesis.handler.test.ts`, `systemsthinking.handler.test.ts`, `mcp-protocol.test.ts`, `mode-handler-delegation.test.ts`, `multi-session.test.ts`, `complex-branching.test.ts`, `export-roundtrip.test.ts`, `multi-mode.test.ts`, `real-world-workflows.test.ts`, `session-workflow.test.ts`, `academic-analysis.test.ts`, `academic-argumentation.test.ts`, `academic-critique.test.ts`, `academic-synthesis.test.ts`, `algorithmic.test.ts`, `analytical-analogical.test.ts`, `analytical-cryptanalytic.test.ts`, `analytical-firstprinciples.test.ts`, `analytical-metareasoning.test.ts`, `analyze.test.ts`, `causal.test.ts`, `common-parameters.test.ts`, `computability.test.ts`, `core-abductive.test.ts`, `core-deductive.test.ts`, `core-inductive.test.ts`, `counterfactual.test.ts`, `engineering.test.ts`, `mathematics-analysis.test.ts`, `mathematics-core.test.ts`, `physics.test.ts`, `probabilistic-bayesian.test.ts`, `probabilistic-evidential.test.ts`, `scientific-formallogic.test.ts`, `scientific-method.test.ts`, `scientific-systemsthinking.test.ts`, `session-actions.test.ts`, `session-export-all.test.ts`, `session-lifecycle.test.ts`, `standard-hybrid.test.ts`, `standard-runtime-only.test.ts`, `standard-sequential.test.ts`, `standard-shannon.test.ts`, `strategic-gametheory.test.ts`, `strategic-optimization.test.ts`, `temporal-events.test.ts`, `temporal-relations.test.ts`, `temporal-timeline.test.ts`, `mode-validators.test.ts`, `latency.test.ts`, `stress.test.ts`, `throughput.test.ts`, `abductive.test.ts`, `analogical.test.ts`, `bayesian.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `causal.test.ts`, `counterfactual.test.ts`, `claude-md-metrics.test.ts`, `evidential.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `mode-exporter-format-matrix.test.ts`, `proof-decomposition-visual.test.ts`, `engineering-accepted-input.test.ts`, `snapshot-baseline.test.ts`, `file-store.test.ts`, `gametheory.test.ts`, `analyzer-execution.test.ts`, `conflict-resolver.test.ts`, `merger.test.ts`, `presets.test.ts`, `handler-registration-coverage.test.ts`, `handler-validate-warnings.test.ts`, `AbductiveHandler.test.ts`, `AlgorithmicHandler.test.ts`, `AnalogicalHandler.test.ts`, `AnalysisHandler.test.ts`, `ArgumentationHandler.test.ts`, `BayesianHandler.test.ts`, `CausalHandler.test.ts`, `ComputabilityHandler.test.ts`, `ConstraintHandler.test.ts`, `CounterfactualHandler.test.ts`, `CritiqueHandler.test.ts`, `CryptanalyticHandler.test.ts`, `CustomHandler.test.ts`, `DeductiveHandler.test.ts`, `EngineeringHandler.test.ts`, `EvidentialHandler.test.ts`, `FirstPrinciplesHandler.test.ts`, `FormalLogicHandler.test.ts`, `GameTheoryHandler.test.ts`, `GenericModeHandler.test.ts`, `HistoricalHandler.test.ts`, `HybridHandler.test.ts`, `InductiveHandler.test.ts`, `MathematicsHandler.test.ts`, `MetaReasoningHandler.test.ts`, `ModalHandler.test.ts`, `ModeHandler.test.ts`, `OptimizationHandler.test.ts`, `PhysicsHandler.test.ts`, `RecursiveHandler.test.ts`, `ScientificMethodHandler.test.ts`, `SequentialHandler.test.ts`, `ShannonHandler.test.ts`, `StochasticHandler.test.ts`, `SynthesisHandler.test.ts`, `SystemsThinkingHandler.test.ts`, `TemporalHandler.test.ts`, `causal-fields.test.ts`, `generic-handler-names.test.ts`, `hybrid-thought-types.test.ts`, `mode-name-resolution.test.ts`, `mode-name-warning.test.ts`, `no-dead-enhancements.test.ts`, `registry.test.ts`, `registry-base-fields.test.ts`, `registry-supported-thought-types.test.ts`, `validate-throw-guard.test.ts`, `validate-warnings-batch.test.ts`, `vocabulary-warnings.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `circular-detector.test.ts`, `dependency-graph.test.ts`, `inconsistency-detector.test.ts`, `types.test.ts`, `recommendations.test.ts`, `ExportService.test.ts`, `ThoughtFactory.test.ts`, `advisory-validation-wiring.test.ts`, `create-session-mode-sync.test.ts`, `default-config-leak.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `session-manager-remediation.test.ts`, `session-manager.test.ts`, `multi-modal-adaptability.test.ts`, `taxonomy-system.test.ts`, `temporal.test.ts`, `mode-reachability.test.ts`, `analyze-custom-modes.test.ts`, `field-reach.test.ts`, `thought-guard-coverage.test.ts`, `thought-guard-single-definition.test.ts`, `types.test.ts`, `advisory.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `registry-mode-coverage.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `computability.test.ts`, `constraint.test.ts`, `cryptanalytic.test.ts`, `deductive.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `inductive.test.ts`, `metareasoning.test.ts`, `modal.test.ts`, `optimization.test.ts`, `recursive.test.ts`, `stochastic.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `types/handlers.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `types/index.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/analysis.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/argumentation.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/bayesian.ts` | `probabilistic-bayesian.test.ts` |
| `modes/computability.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `computability.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/constraint.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `standard-runtime-only.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/critique.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/cryptanalytic.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `cryptanalytic.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/custom.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/engineering.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `engineering-accepted-input.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/evidential.ts` | `probabilistic-evidential.test.ts`, `evidential.test.ts` |
| `modes/gametheory.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `gametheory.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/mathematics.ts` | `proof-decomposition-visual.test.ts`, `circular-detector.test.ts`, `dependency-graph.test.ts`, `inconsistency-detector.test.ts`, `types.test.ts` |
| `modes/metareasoning.ts` | `metareasoning.test.ts` |
| `modes/modal.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `standard-runtime-only.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/optimization.ts` | `optimization.test.ts` |
| `modes/recommendations.ts` | `regression.test.ts`, `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `session-actions.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `recommendations.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-advisory.test.ts`, `taxonomy-system.test.ts`, `taxonomy-wiring.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/recursive.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `standard-runtime-only.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/stochastic.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `standard-runtime-only.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/synthesis.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `latex-export.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `modes/temporal.ts` | `temporal-events.test.ts`, `temporal-relations.test.ts`, `temporal-timeline.test.ts`, `temporal.test.ts` |
| `types/session.ts` | `error-handling.test.ts`, `mcp-protocol.test.ts`, `multi-session.test.ts`, `session-workflow.test.ts`, `metrics-performance.test.ts`, `validation-performance.test.ts`, `file-exporter.test.ts`, `latex-export.test.ts`, `latex-item-lists.test.ts`, `latex.test.ts`, `file-store.test.ts`, `advisory-flags.test.ts`, `advisory.test.ts`, `advisory-validation-wiring.test.ts`, `input-warnings-persistence.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `reasoning-flow-wiring.test.ts`, `taxonomy-system.test.ts`, `thought-guard-single-definition.test.ts`, `advisory.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `validator-contract.test.ts`, `visual.test.ts` |
| `utils/errors.ts` | `errors.test.ts`, `file-store-storage-error.test.ts`, `session-manager-remediation.test.ts` |
| `utils/file-lock.ts` | `file-lock.test.ts` |
| `utils/logger-types.ts` | `stress.test.ts`, `logger.test.ts`, `validator-load-failure.test.ts` |
| `utils/logger.ts` | `stress.test.ts`, `logger.test.ts`, `validator-load-failure.test.ts` |
| `utils/sanitization.ts` | `duplicate-implementations.test.ts`, `sanitization.test.ts`, `mode-reachability.test.ts`, `bounds.test.ts` |
| `utils/type-guards.ts` | `hybrid-thought-types.test.ts` |
| `validation/advisory.ts` | `input-warnings-persistence.test.ts`, `advisory.test.ts` |
| `validation/cache.ts` | `session-workflow.test.ts`, `validation-performance.test.ts`, `advisory-validation-wiring.test.ts`, `proof-analysis-wiring.test.ts`, `proof-extended-wiring.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `registry-mode-coverage.test.ts`, `unknown-mode.test.ts` |
| `validation/constants.ts` | `mode-validators.test.ts`, `abductive.test.ts`, `analogical.test.ts`, `bayesian.test.ts`, `validation-performance.test.ts`, `causal.test.ts`, `counterfactual.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `advisory-validation-wiring.test.ts`, `temporal.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `computability.test.ts`, `constraint.test.ts`, `cryptanalytic.test.ts`, `deductive.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `inductive.test.ts`, `metareasoning.test.ts`, `modal.test.ts`, `optimization.test.ts`, `recursive.test.ts`, `stochastic.test.ts`, `validator-contract.test.ts` |
| `validation/validator.ts` | `mode-validators.test.ts`, `abductive.test.ts`, `analogical.test.ts`, `bayesian.test.ts`, `validation-performance.test.ts`, `causal.test.ts`, `counterfactual.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `advisory-validation-wiring.test.ts`, `temporal.test.ts`, `cache-key.test.ts`, `input-warnings.test.ts`, `unknown-mode.test.ts`, `bayesian.test.ts`, `causal.test.ts`, `computability.test.ts`, `constraint.test.ts`, `cryptanalytic.test.ts`, `deductive.test.ts`, `evidential.test.ts`, `gametheory.test.ts`, `inductive.test.ts`, `metareasoning.test.ts`, `modal.test.ts`, `optimization.test.ts`, `recursive.test.ts`, `stochastic.test.ts`, `validator-contract.test.ts` |
| `validators/base.ts` | `unknown-mode.test.ts`, `validator-contract.test.ts` |
| `validators/index.ts` | `unknown-mode.test.ts` |
| `modes/abductive.ts` | `unknown-mode.test.ts` |
| `modes/analogical.ts` | `unknown-mode.test.ts` |
| `modes/bayesian.ts` | `unknown-mode.test.ts`, `bayesian.test.ts` |
| `modes/causal.ts` | `unknown-mode.test.ts`, `causal.test.ts` |
| `modes/computability.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `computability.test.ts` |
| `modes/constraint.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `constraint.test.ts` |
| `modes/counterfactual.ts` | `unknown-mode.test.ts` |
| `modes/cryptanalytic.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `cryptanalytic.test.ts` |
| `modes/deductive.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `deductive.test.ts` |
| `modes/evidential.ts` | `unknown-mode.test.ts`, `evidential.test.ts` |
| `modes/gametheory.ts` | `unknown-mode.test.ts`, `gametheory.test.ts` |
| `modes/historical.ts` | `unknown-mode.test.ts` |
| `modes/hybrid.ts` | `unknown-mode.test.ts` |
| `modes/inductive.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `inductive.test.ts` |
| `modes/mathematics.ts` | `unknown-mode.test.ts` |
| `modes/meta.ts` | `unknown-mode.test.ts` |
| `modes/metareasoning.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `metareasoning.test.ts` |
| `modes/modal.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `modal.test.ts` |
| `modes/optimization.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `optimization.test.ts` |
| `modes/physics.ts` | `unknown-mode.test.ts` |
| `modes/recursive.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `recursive.test.ts` |
| `modes/sequential.ts` | `unknown-mode.test.ts` |
| `modes/shannon.ts` | `unknown-mode.test.ts` |
| `modes/stochastic.ts` | `mode-validators.test.ts`, `unknown-mode.test.ts`, `stochastic.test.ts` |
| `modes/temporal.ts` | `unknown-mode.test.ts` |
| `validators/registry.ts` | `registry-mode-coverage.test.ts`, `unknown-mode.test.ts`, `validator-file-coverage.test.ts`, `validator-load-failure.test.ts`, `validator-contract.test.ts` |
| `validators/validation-utils.ts` | `input-warnings.test.ts`, `unknown-mode.test.ts` |

---

## Test File Details

| Test File | Imports from Source |
|-----------|---------------------|
| `edge-cases/boundaries.test.ts` | 5 files |
| `edge-cases/error-responses.test.ts` | 40 files |
| `edge-cases/input-validation.test.ts` | 41 files |
| `edge-cases/regression.test.ts` | 45 files |
| `edge-cases/session-edges.test.ts` | 5 files |
| `edge-cases/type-validation.test.ts` | 41 files |
| `integration/algorithmic-contract.test.ts` | 1 files |
| `integration/analytical-contract.test.ts` | 1 files |
| `integration/bayesian-alternatives.test.ts` | 1 files |
| `integration/causal-contract.test.ts` | 1 files |
| `integration/causal-thought-types.test.ts` | 1 files |
| `integration/core-contract.test.ts` | 1 files |
| `integration/critique-critiqued-work.test.ts` | 1 files |
| `integration/dist-bundle-validators.test.ts` | 3 files |
| `integration/engineering-contract.test.ts` | 1 files |
| `integration/error-handling.test.ts` | 22 files |
| `export/batch-export.test.ts` | 4 files |
| `visual/builders-integration.test.ts` | 13 files |
| `visual/mode-exporters-snapshot.test.ts` | 13 files |
| `exports/ascii.test.ts` | 4 files |
| `exports/dot.test.ts` | 5 files |
| `exports/html.test.ts` | 5 files |
| `exports/json.test.ts` | 5 files |
| `exports/jupyter.test.ts` | 5 files |
| `exports/latex.test.ts` | 5 files |
| `exports/markdown.test.ts` | 5 files |
| `exports/mermaid.test.ts` | 5 files |
| `exports/mode-specific.test.ts` | 5 files |
| `handlers/bayesian.handler.test.ts` | 3 files |
| `handlers/causal.handler.test.ts` | 3 files |
| `handlers/counterfactual.handler.test.ts` | 3 files |
| `handlers/critique.handler.test.ts` | 3 files |
| `handlers/gametheory.handler.test.ts` | 3 files |
| `handlers/synthesis.handler.test.ts` | 3 files |
| `handlers/systemsthinking.handler.test.ts` | 3 files |
| `integration/historical-contract.test.ts` | 1 files |
| `integration/ignored-fields-warning.test.ts` | 1 files |
| `integration/index-importable.test.ts` | 1 files |
| `integration/index-server.test.ts` | 1 files |
| `integration/index-tool-dispatch.test.ts` | 1 files |
| `integration/mathematics-contract.test.ts` | 1 files |
| `integration/mcp-2-compliance.test.ts` | 1 files |
| `integration/mcp-compliance.test.ts` | 2 files |
| `integration/mcp-protocol.test.ts` | 23 files |
| `integration/mode-handler-delegation.test.ts` | 4 files |
| `integration/multi-session.test.ts` | 22 files |
| `integration/optimization-constraints.test.ts` | 1 files |
| `integration/probabilistic-contract.test.ts` | 1 files |
| `proof/decomposition.test.ts` | 3 files |
| `integration/recursive-contract.test.ts` | 1 files |
| `scenarios/complex-branching.test.ts` | 5 files |
| `scenarios/export-roundtrip.test.ts` | 5 files |
| `scenarios/multi-mode.test.ts` | 5 files |
| `scenarios/real-world-workflows.test.ts` | 5 files |
| `integration/scientific-contract.test.ts` | 1 files |
| `integration/scientific-shared-names.test.ts` | 1 files |
| `integration/session-workflow.test.ts` | 23 files |
| `integration/standard-contract.test.ts` | 1 files |
| `integration/strategic-contract.test.ts` | 1 files |
| `tools/academic-analysis.test.ts` | 4 files |
| `tools/academic-argumentation.test.ts` | 4 files |
| `tools/academic-critique.test.ts` | 4 files |
| `tools/academic-synthesis.test.ts` | 4 files |
| `tools/algorithmic.test.ts` | 4 files |
| `tools/analytical-analogical.test.ts` | 4 files |
| `tools/analytical-cryptanalytic.test.ts` | 4 files |
| `tools/analytical-firstprinciples.test.ts` | 4 files |
| `tools/analytical-metareasoning.test.ts` | 4 files |
| `tools/analyze-confidence-contract.test.ts` | 1 files |
| `tools/analyze.test.ts` | 2 files |
| `tools/causal.test.ts` | 4 files |
| `tools/common-parameters.test.ts` | 4 files |
| `tools/computability.test.ts` | 4 files |
| `tools/core-abductive.test.ts` | 4 files |
| `tools/core-deductive.test.ts` | 4 files |
| `tools/core-inductive.test.ts` | 4 files |
| `tools/counterfactual.test.ts` | 4 files |
| `tools/engineering.test.ts` | 4 files |
| `tools/mathematics-analysis.test.ts` | 4 files |
| `tools/mathematics-core.test.ts` | 4 files |
| `tools/physics.test.ts` | 4 files |
| `tools/probabilistic-bayesian.test.ts` | 5 files |
| `tools/probabilistic-evidential.test.ts` | 5 files |
| `tools/scientific-formallogic.test.ts` | 4 files |
| `tools/scientific-method.test.ts` | 4 files |
| `tools/scientific-systemsthinking.test.ts` | 4 files |
| `tools/session-actions.test.ts` | 6 files |
| `tools/session-export-all.test.ts` | 4 files |
| `tools/session-lifecycle.test.ts` | 4 files |
| `tools/session-multiinstance.test.ts` | 3 files |
| `tools/standard-hybrid.test.ts` | 4 files |
| `tools/standard-runtime-only.test.ts` | 8 files |
| `tools/standard-sequential.test.ts` | 4 files |
| `tools/standard-shannon.test.ts` | 4 files |
| `tools/strategic-gametheory.test.ts` | 4 files |
| `tools/strategic-optimization.test.ts` | 4 files |
| `tools/temporal-events.test.ts` | 6 files |
| `tools/temporal-relations.test.ts` | 5 files |
| `tools/temporal-timeline.test.ts` | 5 files |
| `validators/mode-validators.test.ts` | 13 files |
| `performance/latency.test.ts` | 5 files |
| `performance/memory.test.ts` | 4 files |
| `performance/stress.test.ts` | 7 files |
| `performance/throughput.test.ts` | 5 files |
| `unit/abductive.test.ts` | 3 files |
| `unit/analogical.test.ts` | 3 files |
| `unit/bayesian.test.ts` | 3 files |
| `benchmarks/metrics-performance.test.ts` | 22 files |
| `benchmarks/validation-performance.test.ts` | 24 files |
| `cache/lru-contract.test.ts` | 1 files |
| `cache/lru.test.ts` | 1 files |
| `unit/causal.test.ts` | 3 files |
| `unit/config-index.test.ts` | 1 files |
| `unit/counterfactual.test.ts` | 3 files |
| `dependency-graph/export-list.test.ts` | 0 files |
| `dependency-graph/extract-description.test.ts` | 0 files |
| `dependency-graph/report-clock.test.ts` | 0 files |
| `dependency-graph/scan-order.test.ts` | 0 files |
| `docs/claude-md-metrics.test.ts` | 1 files |
| `unit/errors.test.ts` | 1 files |
| `unit/evidential.test.ts` | 4 files |
| `export/duplicate-implementations.test.ts` | 9 files |
| `export/file-exporter.test.ts` | 3 files |
| `export/latex-export.test.ts` | 22 files |
| `export/latex-item-lists.test.ts` | 2 files |
| `export/latex.test.ts` | 22 files |
| `export/mode-exporter-format-matrix.test.ts` | 46 files |
| `export/no-dead-latex-mermaid.test.ts` | 0 files |
| `export/no-dead-uml-builders.test.ts` | 1 files |
| `export/profiles.test.ts` | 3 files |
| `export/proof-decomposition-visual.test.ts` | 3 files |
| `modes/dispatch-wiring.test.ts` | 25 files |
| `modes/engineering-accepted-input.test.ts` | 6 files |
| `modes/snapshot-baseline.test.ts` | 26 files |
| `modes/temporal-event-order.test.ts` | 25 files |
| `utils/dispatch.test.ts` | 2 files |
| `utils/dot-output.test.ts` | 1 files |
| `utils/graph-builders.test.ts` | 2 files |
| `utils/removed-builders.test.ts` | 13 files |
| `utils/svg-node-renderers.test.ts` | 1 files |
| `utils/visual-builders.test.ts` | 1 files |
| `unit/file-lock.test.ts` | 1 files |
| `unit/file-store-storage-error.test.ts` | 2 files |
| `unit/file-store.test.ts` | 22 files |
| `unit/gametheory.test.ts` | 4 files |
| `unit/logger.test.ts` | 2 files |
| `combinations/analyzer-execution.test.ts` | 4 files |
| `combinations/conflict-resolver.test.ts` | 3 files |
| `combinations/merger.test.ts` | 3 files |
| `combinations/presets.test.ts` | 2 files |
| `combinations/text-similarity.test.ts` | 1 files |
| `modes/handler-registration-coverage.test.ts` | 40 files |
| `modes/handler-validate-warnings.test.ts` | 3 files |
| `handlers/AbductiveHandler.test.ts` | 3 files |
| `handlers/AlgorithmicHandler.test.ts` | 3 files |
| `handlers/AnalogicalHandler.test.ts` | 3 files |
| `handlers/AnalysisHandler.test.ts` | 3 files |
| `handlers/ArgumentationHandler.test.ts` | 3 files |
| `handlers/BayesianHandler.test.ts` | 3 files |
| `handlers/CausalHandler.test.ts` | 3 files |
| `handlers/ComputabilityHandler.test.ts` | 3 files |
| `handlers/ConstraintHandler.test.ts` | 3 files |
| `handlers/CounterfactualHandler.test.ts` | 3 files |
| `handlers/CritiqueHandler.test.ts` | 3 files |
| `handlers/CryptanalyticHandler.test.ts` | 3 files |
| `handlers/CustomHandler.test.ts` | 3 files |
| `handlers/DeductiveHandler.test.ts` | 3 files |
| `handlers/EngineeringHandler.test.ts` | 3 files |
| `handlers/EvidentialHandler.test.ts` | 3 files |
| `handlers/FirstPrinciplesHandler.test.ts` | 3 files |
| `handlers/FormalLogicHandler.test.ts` | 3 files |
| `handlers/GameTheoryEquilibria.test.ts` | 2 files |
| `handlers/GameTheoryHandler.test.ts` | 3 files |
| `handlers/GenericModeHandler.test.ts` | 3 files |
| `handlers/HistoricalHandler.test.ts` | 3 files |
| `handlers/HybridHandler.test.ts` | 3 files |
| `handlers/InductiveHandler.test.ts` | 3 files |
| `handlers/MathematicsHandler.test.ts` | 3 files |
| `handlers/MetaReasoningHandler.test.ts` | 3 files |
| `handlers/ModalHandler.test.ts` | 3 files |
| `handlers/ModeHandler.test.ts` | 3 files |
| `handlers/OptimizationHandler.test.ts` | 3 files |
| `handlers/PhysicsHandler.test.ts` | 3 files |
| `handlers/RecursiveHandler.test.ts` | 3 files |
| `handlers/ScientificMethodHandler.test.ts` | 3 files |
| `handlers/SequentialHandler.test.ts` | 3 files |
| `handlers/ShannonHandler.test.ts` | 3 files |
| `handlers/StochasticHandler.test.ts` | 3 files |
| `handlers/SynthesisHandler.test.ts` | 3 files |
| `handlers/SystemsThinkingHandler.test.ts` | 3 files |
| `handlers/TemporalHandler.test.ts` | 3 files |
| `handlers/algorithmic-validate-warnings.test.ts` | 40 files |
| `handlers/bayesian-validate-warnings.test.ts` | 40 files |
| `handlers/causal-fields.test.ts` | 6 files |
| `handlers/causal-observations-explanations.test.ts` | 2 files |
| `handlers/causal-validate-warnings.test.ts` | 41 files |
| `handlers/counterfactual-simple-form.test.ts` | 2 files |
| `handlers/counterfactual-validate-warnings.test.ts` | 40 files |
| `handlers/cryptanalytic-validate-warnings.test.ts` | 40 files |
| `handlers/engineering-validate-weights.test.ts` | 40 files |
| `handlers/evidential-belief-plausibility.test.ts` | 2 files |
| `handlers/evidential-validate-warnings.test.ts` | 40 files |
| `handlers/firstprinciples-fundamentals-insights.test.ts` | 2 files |
| `handlers/formallogic-simple-fields.test.ts` | 2 files |
| `handlers/gametheory-validate-warnings.test.ts` | 40 files |
| `handlers/generic-handler-names.test.ts` | 40 files |
| `handlers/historical-validate-warnings.test.ts` | 40 files |
| `handlers/hybrid-thought-types.test.ts` | 5 files |
| `handlers/inductive-validate-warnings.test.ts` | 40 files |
| `handlers/input-warnings.test.ts` | 1 files |
| `handlers/mathematics-proof-input.test.ts` | 3 files |
| `handlers/mathematics-proof-strategy-fields.test.ts` | 2 files |
| `handlers/mathematics-validate-warnings.test.ts` | 40 files |
| `handlers/mode-name-resolution.test.ts` | 4 files |
| `handlers/mode-name-warning.test.ts` | 4 files |
| `handlers/no-dead-enhancements.test.ts` | 40 files |
| `handlers/optimization-schema-fields.test.ts` | 2 files |
| `handlers/physics-validate-warnings.test.ts` | 40 files |
| `handlers/probabilistic-evidence-object-form.test.ts` | 40 files |
| `handlers/registry.test.ts` | 5 files |
| `handlers/resolve-thought-type.test.ts` | 22 files |
| `handlers/scientificmethod-simple-fields.test.ts` | 2 files |
| `handlers/shannon-validate-warnings.test.ts` | 40 files |
| `handlers/stochastic-engine-wiring.test.ts` | 2 files |
| `handlers/synthesis-source-coverage.test.ts` | 4 files |
| `handlers/temporal-validate-warnings.test.ts` | 40 files |
| `handlers/thought-tail.test.ts` | 8 files |
| `handlers/validate-checks-wiring.test.ts` | 13 files |
| `modes/no-unreached-causal-graph.test.ts` | 0 files |
| `modes/registry-base-fields.test.ts` | 41 files |
| `modes/registry-supported-thought-types.test.ts` | 40 files |
| `stochastic/distribution.test.ts` | 2 files |
| `stochastic/gamma-variates.test.ts` | 2 files |
| `stochastic/large-sample.test.ts` | 2 files |
| `stochastic/moments.test.ts` | 1 files |
| `stochastic/rng.test.ts` | 1 files |
| `stochastic/statistics-matrices.test.ts` | 1 files |
| `stochastic/statistics.test.ts` | 1 files |
| `modes/validate-throw-guard.test.ts` | 41 files |
| `modes/validate-warnings-batch.test.ts` | 42 files |
| `modes/vocabulary-warnings.test.ts` | 41 files |
| `proof/advisory-flags.test.ts` | 24 files |
| `proof/advisory.test.ts` | 22 files |
| `proof/branch-analyzer.test.ts` | 2 files |
| `proof/circular-detector.test.ts` | 3 files |
| `proof/dependency-graph.test.ts` | 3 files |
| `proof/hierarchical-proof.test.ts` | 2 files |
| `proof/inconsistency-detector.test.ts` | 3 files |
| `proof/strategy-recommender.test.ts` | 1 files |
| `proof/types.test.ts` | 2 files |
| `proof/verifier.test.ts` | 2 files |
| `proof/warning-patterns.test.ts` | 1 files |
| `proof/word-overlap.test.ts` | 4 files |
| `unit/recommendations.test.ts` | 2 files |
| `unit/sanitization.test.ts` | 1 files |
| `scripts/check-lockfile-integrity.test.ts` | 0 files |
| `scripts/check-npm-registry.test.ts` | 0 files |
| `scripts/check-sbom-version.test.ts` | 0 files |
| `scripts/generate-site.test.ts` | 1 files |
| `scripts/update-verification-counts.test.ts` | 0 files |
| `services/ExportService.test.ts` | 5 files |
| `services/ThoughtFactory.test.ts` | 43 files |
| `services/causal-intervention-effect-export.test.ts` | 5 files |
| `session/SessionMetricsCalculator.test.ts` | 1 files |
| `session/advisory-validation-wiring.test.ts` | 25 files |
| `session/create-session-mode-sync.test.ts` | 2 files |
| `session/default-config-leak.test.ts` | 2 files |
| `session/input-warnings-persistence.test.ts` | 25 files |
| `session/proof-analysis-wiring.test.ts` | 24 files |
| `session/proof-extended-wiring.test.ts` | 29 files |
| `session/reasoning-flow-wiring.test.ts` | 24 files |
| `unit/session-manager-remediation.test.ts` | 6 files |
| `unit/session-manager.test.ts` | 2 files |
| `taxonomy/classifier.test.ts` | 2 files |
| `taxonomy/multi-modal-adaptability.test.ts` | 2 files |
| `taxonomy/taxonomy-advisory.test.ts` | 2 files |
| `taxonomy/taxonomy-system.test.ts` | 25 files |
| `taxonomy/taxonomy-wiring.test.ts` | 2 files |
| `unit/temporal.test.ts` | 4 files |
| `tools/knowledge-pack-tools.test.ts` | 1 files |
| `tools/mode-reachability.test.ts` | 7 files |
| `tools/schema-bounds.test.ts` | 3 files |
| `schemas/advertised-schema-conformance.test.ts` | 1 files |
| `schemas/analyze-custom-modes.test.ts` | 4 files |
| `schemas/bounded-inputs.test.ts` | 2 files |
| `schemas/bounds.test.ts` | 16 files |
| `schemas/field-reach.test.ts` | 42 files |
| `schemas/handler-field-declaration.test.ts` | 2 files |
| `schemas/schema-contract.test.ts` | 5 files |
| `schemas/schema-validation.test.ts` | 1 files |
| `schemas/tool-definitions.test.ts` | 1 files |
| `types/thought-guard-coverage.test.ts` | 1 files |
| `types/thought-guard-single-definition.test.ts` | 21 files |
| `unit/types.test.ts` | 1 files |
| `validation/advisory.test.ts` | 3 files |
| `validation/cache-key.test.ts` | 24 files |
| `validation/input-warnings.test.ts` | 25 files |
| `validation/registry-mode-coverage.test.ts` | 4 files |
| `validation/unknown-mode.test.ts` | 53 files |
| `validation/validator-file-coverage.test.ts` | 1 files |
| `validation/validator-load-failure.test.ts` | 3 files |
| `modes/bayesian.test.ts` | 24 files |
| `modes/causal.test.ts` | 24 files |
| `modes/computability.test.ts` | 5 files |
| `modes/constraint.test.ts` | 4 files |
| `modes/cryptanalytic.test.ts` | 5 files |
| `modes/deductive.test.ts` | 4 files |
| `modes/evidential.test.ts` | 24 files |
| `modes/gametheory.test.ts` | 24 files |
| `modes/inductive.test.ts` | 4 files |
| `modes/metareasoning.test.ts` | 5 files |
| `modes/modal.test.ts` | 4 files |
| `modes/optimization.test.ts` | 5 files |
| `modes/recursive.test.ts` | 4 files |
| `modes/stochastic.test.ts` | 4 files |
| `modes/validator-contract.test.ts` | 27 files |
| `unit/visual.test.ts` | 62 files |
