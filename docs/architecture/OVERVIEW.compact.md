# DeepThinking MCP — Compact Overview

TypeScript MCP server. 34 reasoning modes, 13 focused MCP tools, session tracking, multi-format
export. ESM, Node >=20, stdio transport. Entry point: `src/index.ts`. Publishes to npm as
`deepthinking-mcp`. Full detail: `OVERVIEW.md`.

## Server capabilities

See the [overview metrics](OVERVIEW.md#key-metrics) for the repository census, server exports and duplicate analysis.

| Metric | Value |
|---|---|
| Reasoning modes | 34, plus `custom` |
| MCP tools | 13 |
| Mode handlers | 35 |
| Mode validators | 35 files (34 mode validators and `meta.ts`) |

## Structure

```
src/            index.ts, types/, modes/, services/, session/,
                 validation/, export/, proof/, taxonomy/, cache/, config/,
                 interfaces/, utils/
tests/          unit and integration suites
tools/          standalone CLI utilities
cli/            mcp-server-wrapper.mjs — launcher script for the Claude Code plugin
templates/mode-scaffolding/  source templates for new modes
docs/architecture/  this doc set + generated reports
```

## MCP tools

The [advertised tool list](../../src/tools/definitions.ts) supplies the 13 entries in the `tools/list` response.

There are 11 mode-grouping tools, with 2-4 modes each: `deepthinking_core`, `_standard`,
`_mathematics`, `_temporal`, `_probabilistic`, `_causal`, `_strategic`, `_analytical`,
`_scientific`, `_engineering` and `_academic`.
`_session` has 7 actions: summarize, export, export_all, get_session, switch_mode, recommend_mode and delete_session.
`_analyze` runs multi-mode analysis.

## Reading the reports

- The [unused analysis](repo-tools/unused-analysis.md) includes the plugin launcher and mode templates.
  The launcher runs as an entry point. The templates provide starting points for new implementations.
- [Core types](../../src/types/core.ts) define the thought guards.
  The [engineering module](../../src/types/modes/engineering.ts) re-exports the shared guard.
  The [hybrid module](../../src/types/modes/hybrid.ts) re-exports types from the mathematics and physics modules.
- [Server startup](../../src/index.ts) reads `SESSION_DIR` to select file storage.
  Setting `MCP_ENABLE_PERSISTENCE` or `MCP_PERSISTENCE_DIR` alone leaves the default in-memory store in use.
- The [cycle analysis](ARCHITECTURE.md#circular-dependencies) explains why a type import breaks a runtime dependency path.

## Verification

Run `npm run tools:deps` to update the [repository reports](repo-tools/), server reports and claim tables.
Regenerate the generated reports: `npm run docs:deps` · Write measured values into stale rows: `npm run docs:counts` · Check: `repo-tools check . --docs=docs/architecture`

The claims below come from `repo-tools map .`, which reads the whole repository. The generated reports in this
directory come from `tools/create-dependency-graph`, which counts files and exports with its own rules. Their
counts differ for that reason.

| Claim | Value | Source |
|---|---|---|
| totalTypeScriptFiles | 602 | repo-tools map (whole repository) |
| typeOnlyCircularDeps | 97 | repo-tools map (whole repository) |
| runtimeCircularDeps | 0 | repo-tools map (whole repository) |
