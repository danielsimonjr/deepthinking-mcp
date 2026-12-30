# DeepThinking MCP — Codebase Overview

## Project Summary

DeepThinking MCP is a TypeScript Model Context Protocol (MCP) server. It gives an LLM client
34 structured reasoning modes through 13 focused MCP tools. Each mode has typed thought
records, validation, session tracking, and multi-format export (Markdown, JSON, Mermaid, DOT,
SVG, and more).

The server runs as an ESM Node process (Node >=20) over stdio. The server has one entry point:
`src/index.ts`. DeepThinking MCP has zero runtime circular dependencies. It publishes to npm as
`deepthinking-mcp`.

## Key Metrics

Numbers below are given at two scopes, because the repository is much larger than the shipped
package. **Whole repo** counts every source file in the repository (`src/`, `tests/`, `tools/`,
`templates/`, `cli/`, `scripts/`, `docs/` and the root configuration files). **`src/` only**
counts what ships. A metric quoted at the wrong scope looks like a contradiction, so each row
names its scope and its origin.

For per-file and per-module detail, see [`DEPENDENCY_GRAPH.md`](DEPENDENCY_GRAPH.md) — this
document does not repeat it.

| Metric | Value | Scope | Source |
|---|---|---|---|
| Source files, whole repo | 602 | repo-wide | `dependency-graph.json`, `totalSourceFiles` |
| TypeScript files, `src/` | 245 | src only | `repo-tools map`, files under `src/` |
| Lines of code, whole repo | 224957 | repo-wide | `dependency-graph.json`, `totalLinesOfCode` |
| Lines of code, `src/` | 112,581 | src only | `repo-tools map`, files under `src/` |
| Total exports, whole repo | 2112 | repo-wide | `dependency-graph.json`, `totalExports` |
| Total exports, `src/` | 1,166 (515 re-exports) | src only | `DEPENDENCY_GRAPH.md` |
| Entry roots | 1 (`src/index.ts`) | repo-wide | `repo-tools map` |
| Runtime circular dependencies | 0 | repo-wide | `repo-tools map`, confirmed by direct edge inspection |
| Type-only circular dependencies | 97 | repo-wide | `repo-tools map` |
| Files with no static importer | 12 (6 barrel files, 5 scaffolding templates, 1 launcher script) | repo-wide | `repo-tools map`, checked with `repo-tools query dependents` — see below |
| Duplicate symbol names | 27 type names | repo-wide | [duplicate report](repo-tools/duplicate-symbols.md) |
| Reasoning modes | 34, plus `custom` (35 `ThinkingMode` members) | src | `src/types/core.ts` `ThinkingMode` enum |
| Reasoning types defined | 69 | src | `src/taxonomy/reasoning-types.ts` (surfaced by `recommend_mode`) |
| MCP tools | 13 | src | `src/index.ts` tool registrations, live-checked below |
| Specialized mode handlers | 35 | src | `src/modes/index.ts` registers them; `src/modes/handlers/` holds 40 files (the 35 handlers, `GenericModeHandler.ts`, `ModeHandler.ts` and the helpers `input-warnings.ts`, `resolve-mode.ts` and `causal-fields.ts`) |
| Mode validators | 35 files (34 mode validators and `meta.ts`) | src | `src/validation/validators/modes/` |
| Visual exporters | 44 files (24 in `modes/`, 14 in `utils/`, 6 at the root) | src | `src/export/visual/` |
| Fluent builder classes | 14 | src | `src/export/visual/utils/` |

The [repository graph](repo-tools/dependency-graph.json) includes tests, scripts and templates.
The [server graph](DEPENDENCY_GRAPH.md) counts exports under `src/` with the project generator.
The source line count sums `loc` for paths under `src/` in the [inventory](repo-tools/file-inventory.json).

## Project Structure

```
deepthinking-mcp/
├── src/                # 245 files, 112,581 lines — the package
│   ├── index.ts        # entry point, all 13 tool handlers
│   ├── types/           # ThinkingMode enum, Thought union, per-mode types
│   ├── modes/            # mode handlers, registry, combinations, stochastic
│   ├── services/       # ThoughtFactory, ExportService
│   ├── session/         # SessionManager, storage, metrics
│   ├── validation/       # per-mode thought validators, advisory wrapper
│   ├── export/           # document + visual exporters
│   ├── proof/             # proof decomposition engine
│   ├── taxonomy/         # reasoning-type definitions, surfaced by recommend_mode
│   ├── cache/             # LRU cache
│   ├── config/            # environment-variable configuration
│   ├── interfaces/       # DI interfaces
│   └── utils/             # errors, logger, sanitization
├── tests/               # 324 files, 104,043 lines
├── tools/                # 15 files, 4,784 lines — standalone CLI utilities
├── cli/                  # mcp-server-wrapper.mjs — launcher script for the Claude Code plugin
├── templates/mode-scaffolding/  # 5 copy-paste templates for authoring a new mode
└── docs/architecture/   # this document set + generated reports
```

Do not treat `templates/mode-scaffolding/*.ts` as source code that runs. Those 5 files are
scaffolding a human copies to start a new mode. No code imports them — that is by design (see
"How code gets loaded" below).

## MCP Tools

The server lists exactly 13 tools. Confirmed live from `src/index.ts`:

`deepthinking_core`, `deepthinking_standard`, `deepthinking_mathematics`,
`deepthinking_temporal`, `deepthinking_probabilistic`, `deepthinking_causal`,
`deepthinking_strategic`, `deepthinking_analytical`, `deepthinking_scientific`,
`deepthinking_engineering`, `deepthinking_academic`, `deepthinking_session`,
`deepthinking_analyze`.

Each mode-grouping tool (`deepthinking_core` through `deepthinking_academic`) carries 2-4
related reasoning modes. `deepthinking_session` bundles session-lifecycle actions
(`summarize`, `export`, `export_all`, `get_session`, `switch_mode`, `recommend_mode` and `delete_session`). `deepthinking_analyze` runs multi-mode
analysis. See `DATAFLOW.md` for the full tool-to-mode mapping and the request path.

## How code gets loaded

Three mechanisms bring code in besides a plain `import` statement. Each is deliberate, and
together they account for most of what looks unreferenced at a glance:

- **Mode validators load on the first thought of their mode.** `loadValidator` in
  `validators/registry.ts` loads all 34 registered mode validators through a table of `load`
  functions. Each `load` function calls `import()` with a literal specifier, so the bundler
  puts every validator into the single-file build (`dist/index.js`). Ten of them
  (`algorithmic`, `analysis`, `argumentation`, `critique`, `engineering`, `firstprinciples`,
  `formallogic`, `scientificmethod`, `synthesis`, `systemsthinking`) have no other importer. The
  other 24 are also exported by the static `validators/index.ts` barrel, which exports 25
  classes: those 24 and `MetaValidator`, which is not a registered mode.
- **Multi-mode analysis loads on demand.** `handleAnalyze` in `src/index.ts` pulls in
  `src/modes/combinations/` only when a combination request arrives.
- **Scaffolding templates are never imported.** The 5 files under
  `templates/mode-scaffolding/` are copy-paste starting points for authoring a new mode.

## Unused code

Six files under `src/` have no importer anywhere — not in `src/`, not in `tests/`. Each one is a
barrel file. Consumers import the concrete modules directly.

- `cache/index.ts`, `export/index.ts`, `proof/index.ts`, `validation/index.ts`
- `tools/schemas/index.ts`, `tools/schemas/modes/index.ts`

Two more files are reached only by tests: `modes/stochastic/models/distribution.ts` and
`modes/stochastic/sampling/rng.ts`.

The [unused analysis](repo-tools/unused-analysis.md) separates names used in their defining module from names with no other text match.
The [test import report](repo-tools/TEST_COVERAGE.md) lists direct dependencies of individual tests.
Use the [coverage guide](TEST_COVERAGE.md) to interpret runtime coverage.

> **Before deleting any of it:** this package publishes to npm, so an export nothing uses
> in-repo may still be public API that an external caller depends on. Removing one from
> `src/index.ts` or a barrel is a breaking change. The methodology behind these numbers, and
> the two cases where it is known to be wrong, are in
> [`DRIFT_REPORT.md`](DRIFT_REPORT.md#analysis-limitations).

## Verification

Run `npm run tools:deps` to update the [repository reports](repo-tools/), server reports and claim tables.
Regenerate the generated reports: `npm run docs:deps` · Write measured values into stale rows: `npm run docs:counts` · Check: `repo-tools check . --docs=docs/architecture`

The claims below come from `repo-tools map .`, which reads the whole repository. The generated reports in this
directory come from `tools/create-dependency-graph`, which counts files and exports with its own rules. Their
counts differ for that reason.

| Claim | Value | Source |
|---|---|---|
| totalTypeScriptFiles | 602 | repo-tools map (whole repository) |
| totalLinesOfCode | 224957 | repo-tools map (whole repository) |
| totalExports | 2112 | repo-tools map (whole repository) |
| totalModules | 5 | repo-tools map (whole repository) |
| entryRoots | 1 | repo-tools map (whole repository) |
| reachableFiles | 237 | repo-tools map (whole repository) |
| dormantFiles | 14 | repo-tools map (whole repository) |
| orphanedFiles | 12 | repo-tools map (whole repository) |
| testOnlyFiles | 2 | repo-tools map (whole repository) |
| runtimeCircularDeps | 0 | repo-tools map (whole repository) |
| typeOnlyCircularDeps | 97 | repo-tools map (whole repository) |
| noImporterFileCount | 12 | repo-tools map (whole repository) |
| unusedExportsCount | 202 | repo-tools map (whole repository) |

Note on `totalModules`: `repo-tools map` counts 5 top-level project areas (`docs`, `config`, `src`,
`tools`, `tests`), not `src/` subdirectories. DEPENDENCY_GRAPH.md's "14 modules" counts `src/`
subdirectories only — a different unit, not a disagreement.
