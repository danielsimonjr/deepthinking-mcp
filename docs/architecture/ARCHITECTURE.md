# DeepThinking MCP — System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│  MCP Client (Claude Code, Claude Desktop, etc.)          │
└───────────────────────────┬───────────────────────────────┘
                              │ stdio (JSON-RPC)
┌───────────────────────────▼───────────────────────────────┐
│  src/index.ts — MCP server, 13 tool handlers               │
└───────────────────────────┬───────────────────────────────┘
                              │
        ┌────────────────────┼────────────────────┐
        ▼                     ▼                     ▼
  ThoughtFactory       SessionManager        ExportService
  (src/services/)      (src/session/)        (src/services/)
        │                     │                     │
        ▼                     ▼                     ▼
  ModeHandlerRegistry   in-memory or file    format-specific
  → 35 handlers          storage + locks      exporters (src/export/)
  (src/modes/)
```

The server validates a tool call against a Zod schema (`src/tools/schemas/`). `ThoughtFactory`
turns the call into a typed thought. The mode's specialized handler, or a generic fallback,
handles the thought. `SessionManager` stores the thought. Export follows a parallel path from
`ExportService` into
format-specific exporters. See `DATAFLOW.md` for the full sequence.

## Core Layers

| Layer | Location | Role |
|---|---|---|
| MCP server | `src/index.ts` | Registers 13 tools, routes requests, owns lazy service init |
| Service layer | `src/services/` | `ThoughtFactory` (thought creation), `ExportService` (export orchestration) |
| Mode layer | `src/modes/` | `ModeHandlerRegistry` (Strategy pattern) + 35 handlers, one per mode |
| Session layer | `src/session/` | `SessionManager`, storage backends, cross-process file locks |
| Validation layer | `src/validation/` | `ThoughtValidator`, 35 per-mode validators, a lazy dynamic-import registry |
| Export layer | `src/export/` | Document exporters + `src/export/visual/` (23 mode-specific visual exporters) |
| Type layer | `src/types/` | `ThinkingMode` enum, `Thought` discriminated union, per-mode type files |
| Taxonomy layer | `src/taxonomy/` | 69 reasoning-type definitions, classifier, navigator |
| Proof layer | `src/proof/` | Proof decomposition, gap/inconsistency/circularity analysis |

## Architectural Patterns in Use

- **Service-oriented**: business logic lives in `src/services/`, not in `src/index.ts`.
- **Factory**: `ThoughtFactory` builds the correct typed thought for any of the 34 modes.
- **Strategy**: `ModeHandlerRegistry` dispatches to one of 35 handlers by mode; a mode string with
  no handler falls back to a generic handler.
- **Registry**: both `ModeHandlerRegistry` and the validator registry
  (`src/validation/validators/registry.ts`) are lookup tables keyed by mode name.
- **Lazy initialization**: `SessionManager` and other services init on first use via a cached
  promise, not at module load.

## Circular dependencies

Run `repo-tools query cycles --out=docs/architecture/repo-tools` to inspect the [repository graph](repo-tools/dependency-graph.json).
The graph reports 97 simple cycles with type edges and no runtime cycle.

| Paths | Count | Example or route |
| --- | ---: | --- |
| Core types and a single mode module | 32 | `core.ts` imports a mode interface and the mode module imports from core. |
| Core types through hybrid types | 2 | `hybrid.ts` imports types from `mathematics.ts` and `physics.ts`. Each leads back to core. |
| Session types | 4 | The paths include `session.ts`. Two also pass through proof modules. |
| Validation | 59 | The validator index exposes mode validators directly or through the registry. The mode validators import the validation context as a type. |

The [core module](../../src/types/core.ts) imports `EngineeringThought` with `import type`.
The [engineering module](../../src/types/modes/engineering.ts) re-exports `isEngineeringThought` from core.
The return edge can carry a runtime value. Compilation removes the outbound type import.
An import without a `type` modifier can also appear only in a type annotation.
Check both the import and the use before drawing a conclusion about runtime loading.

## Key Findings for Maintainers

**1. Thought guards use the shared discriminant.**
`src/types/core.ts` implements the guards for the `Thought` union.
For example, `isEngineeringThought` checks the `mode` field against `ThinkingMode.ENGINEERING`.
The [engineering module](../../src/types/modes/engineering.ts) re-exports the same function.
The guard narrows a typed thought. Input validation belongs to the schema and validator layers.

**2. `escapeLatex` has one implementation.** `src/utils/sanitization.ts` holds a single-pass
escape, and the TikZ (`tikz.ts`) and LaTeX (`latex.ts`) export paths both import it. The escape
must be single-pass. Chained `.replace()` calls re-escape the braces that `\textbackslash{}`
inserts. So a backslash in a node label, edge label, title or metric typesets as `\{}`. Keep one
implementation. A second copy can be wrong with no test that compares the two outputs.

**3. `HandlerValidationError` and `ValidationError` name different things.** The plain data
interface in `ModeHandler.ts` is `HandlerValidationError`. The throwable class in
`utils/errors.ts` keeps the conventional name `ValidationError`. TypeScript keeps types and values
in separate namespaces. So one shared name would compile, and `import { ValidationError }` would
not show which of the two a module meant. (`ValidationIssue` is not available as a name:
`src/types/session.ts:530` defines it for a third shape.)

**4. Six files have no importer anywhere.** The barrels `src/cache/index.ts`,
`src/export/index.ts`, `src/proof/index.ts`, `src/validation/index.ts`,
`src/tools/schemas/index.ts` and `src/tools/schemas/modes/index.ts`. Nothing in `src/` or
`tests/` imports any of them. `OVERVIEW.md` lists them, and explains why the other files that
lack a static importer are nonetheless live.

The [repository duplicate report](repo-tools/duplicate-symbols.md) groups definitions by name.
All flagged names are types. A re-export does not introduce another definition.
Check the source paths in the report before combining declarations that share a name.

## Verification

Claim values come from `repo-tools map`. The generated reports come from `npm run docs:deps`.
Regenerate the generated reports: `npm run docs:deps` · Write measured values into stale rows: `npm run docs:counts` · Check: `repo-tools check . --docs=docs/architecture`

The claims below come from `repo-tools map .`, which reads the whole repository. The generated reports in this
directory come from `tools/create-dependency-graph`, which counts files and exports with its own rules. Their
counts differ for that reason.

| Claim | Value | Source |
|---|---|---|
| totalTypeScriptFiles | 602 | repo-tools map (whole repository) |
| totalModules | 5 | repo-tools map (whole repository) |
| runtimeCircularDeps | 0 | repo-tools map (whole repository) |
| typeOnlyCircularDeps | 97 | repo-tools map (whole repository) |
| orphanedFiles | 12 | repo-tools map (whole repository) |
| noImporterFileCount | 12 | repo-tools map (whole repository) |

Duplicate-symbol counts come from the `duplicate-symbols.json` that `repo-tools map` writes
(`duplicateCount: 64`, `totalSymbols: 1348`), not from the file of that name in this directory.
That file comes from `tools/create-dependency-graph` and counts 65 names (`duplicateSymbolCount`:
61 drift-risk and 4 name collisions) under its own rules. The identical-declaration check compares the
declarations of each duplicated type name with comments and whitespace removed. The cycle groups
come from `repo-tools query cycles`. They are not graph metrics, so they do not appear in the
table above.
