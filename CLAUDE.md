# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

DeepThinking MCP is a TypeScript-based Model Context Protocol server featuring **34 reasoning modes** (30 with dedicated thought types + 4 advanced runtime) with taxonomy-based classification (69 implemented reasoning types across 12 categories), enterprise security, proof decomposition, ModeHandler architecture, and visual export capabilities including native SVG.

**Version**: 10.2.0 | **Node**: >=20.0.0 | **Entry Point**: `dist/index.js` | **Module**: ESM-only

## Project Metrics

This file holds no size counts (files, lines, exports, tests). Hand-copied counts drift.
Read the generated `docs/architecture/OVERVIEW.md` and `docs/architecture/DEPENDENCY_GRAPH.md`.
Regenerate `DEPENDENCY_GRAPH.md` with `npm run docs:deps`. `repo-tools map` updates the Verification rows of `OVERVIEW.md`.
The count of tests comes from `npm test`.

These design facts are kept because tests compare them with the source
(`tests/unit/docs/claude-md-metrics.test.ts` and the tool-list tests):

- Reasoning modes: 34 (`FULLY_IMPLEMENTED_MODES` in `src/types/core.ts`).
- MCP tools: 13 listed. The legacy `deepthinking` tool is still callable but hidden (see below).
- Mode handlers: 37 files in `src/modes/handlers/` (34 modes, `GenericModeHandler`, `CustomHandler`, the `ModeHandler` interface).

## Build & Development Commands

Build uses **tsup** (ESM output, tree-shaking enabled, sourcemaps, single-file bundle to `dist/`). Runtime dependencies are `@modelcontextprotocol/server`, `@modelcontextprotocol/client`, `@modelcontextprotocol/core` (all v2) and `zod` v4.

```bash
npm run build        # tsup bundle to dist/, then tsc emits the .d.ts files
npm run dev          # Watch mode compilation
npm run typecheck    # Type check without emitting
npm run typecheck:tools # Type check each tool under tools/ with its own tsconfig
npm run lint         # oxlint on src/ (max 356 warnings)
npm run format       # Prettier auto-format
npm run format:check # Check formatting
npm run docs:deps    # Generate dependency graph documentation
```

## Testing

```bash
npm test             # Run tests in watch mode
npm run test:run     # Run all tests once with coverage (summary mode)
npm run test:debug   # Run tests with coverage (failed files with details)
npm run test:all     # Run tests with coverage (all files - audit mode)
npm run test:publish # Run tests for publishing (skips benchmarks)
npm run test:coverage # Generate coverage reports only

# Run a single test file
npm test -- tests/unit/session/manager.test.ts

# Run tests matching a pattern
npm test -- -t "SessionManager"
```

Test framework: Vitest with V8 coverage provider. Tests are organized as `tests/{unit,integration,edge-cases,performance}/` mirroring `src/` structure. Benchmarks in `performance/` are skipped during `test:publish` via `SKIP_BENCHMARKS=1`.

**Test Reports:** Generated in `tests/test-results/` with JSON and HTML formats (custom per-file reporter). Coverage reports go to `./coverage/`.

## Environment Variables

14 of these 15 are read in `src/config/index.ts` (`SESSION_DIR` is read separately, in
`getSessionManager()` in `src/index.ts`). The "Not enforced" rows are parsed and validated on startup but not currently
consumed anywhere else in `src/` (verified by grep, 2026-08-03) — setting them changes nothing yet.
Don't rely on them; either wait for them to be wired up or treat the default as fixed.

| Variable | Description | Default | Status |
|----------|-------------|---------|--------|
| `SESSION_DIR` | Shared session storage for multi-instance | `` (in-memory) | Live |
| `MCP_EXPORT_PATH` | Default directory for file exports | `` (returns content) | Live |
| `MCP_EXPORT_OVERWRITE` | Overwrite existing files | `false` | Live |
| `MCP_LOG_LEVEL` | Log level (debug/info/warn/error) | `info` | **Not enforced** — not read outside `src/config/` |
| `MCP_MAX_SESSIONS` | Maximum active sessions | `100` | Live |
| `MCP_SESSION_TIMEOUT_MS` | Session timeout (0 = none) | `0` | Live |
| `MCP_ENABLE_VALIDATION_CACHE` | Enable validation-result caching | `true` | Live (`src/validation/validator.ts`) |
| `MCP_VALIDATION_CACHE_SIZE` | Validation cache max size (entries) | `1000` | Live (`src/validation/cache.ts`) |
| `MCP_MAX_THOUGHTS` | Max thoughts kept in memory per session | `1000` | **Not enforced** — `SessionManager` uses its own hardcoded `1000`, not this value |
| `MCP_COMPRESSION_THRESHOLD` | Thought-count threshold for compressing old thoughts | `500` | **Not enforced** — no compression logic exists in `src/session/` |
| `MCP_MAX_CONTENT_LENGTH` | Max content length in characters | `10000` | **Not enforced** — not read outside `src/config/` |
| `MCP_VALIDATION_TOLERANCE` | Numeric tolerance for validation checks (e.g. mass sum) | `0.01` | **Not enforced** — not read outside `src/config/` |
| `MCP_ENABLE_PERSISTENCE` | Enable session persistence to disk | `false` | **Not enforced** — not read outside `src/config/` |
| `MCP_PERSISTENCE_DIR` | Session persistence directory | `./.deepthinking-sessions` | **Not enforced** — not read outside `src/config/` |
| `MCP_ENABLE_PERF_METRICS` | Enable performance metrics logging | `false` | **Not enforced** — not read outside `src/config/` |

## Architecture

### Service Layer Pattern

Business logic extracted from `src/index.ts` into focused services:

| Service | File | Purpose |
|---------|------|---------|
| **ThoughtFactory** | `src/services/ThoughtFactory.ts` | Mode-specific thought creation for all 34 modes |
| **ExportService** | `src/services/ExportService.ts` | Multi-format export orchestration |
| **SessionManager** | `src/session/manager.ts` | Session lifecycle + meta-monitoring |

### ModeHandler Architecture

The Strategy Pattern-based ModeHandler system in `src/modes/handlers/` provides 36 total handlers:

| Category | Handlers | Key Features |
|----------|----------|--------------|
| **Core (5)** | Sequential, Shannon, Mathematics, Physics, Hybrid | Mode-specific validation and thought creation |
| **Fundamental (3)** | Inductive, Deductive, Abductive | Reasoning triad implementation |
| **Causal/Probabilistic (7)** | Causal, Bayesian, Counterfactual, Temporal, Historical, GameTheory, Evidential | Auto computation (posteriors, equilibria), source reliability, validation |
| **Analogical (2)** | Analogical, FirstPrinciples | Mapping and decomposition logic |
| **Systems/Scientific (3)** | SystemsThinking, ScientificMethod, FormalLogic | Proof logic and scientific-method validation |
| **Academic (4)** | Synthesis, Argumentation, Critique, Analysis | Coverage tracking, critique validation |
| **Engineering (4)** | Engineering, Computability, Cryptanalytic, Algorithmic | CLRS coverage, Turing machines, Decibans |
| **Advanced Runtime (4)** | MetaReasoning, Recursive, Modal, Stochastic | Strategic oversight, constraint solving |
| **Strategic (2)** | Constraint, Optimization | Mode-specific validation and thought creation |
| **Fallback (2)** | GenericModeHandler, CustomHandler | Default behavior, user-defined modes |

**ModeHandlerRegistry** singleton manages all handlers via Strategy pattern:

- `hasSpecializedHandler(mode)` - Check implementation status
- `getHandler(mode)` - Get handler (specialized or generic fallback)
- `createThought(input, sessionId)` - Delegate to appropriate handler
- `registerAllHandlers()` (a function in `src/modes/index.ts`) - Initialize all handlers at startup

### Request Flow (Big Picture)

A tool call flows through: `src/index.ts` (MCP handler) → validates via `src/tools/definitions.ts` → `ThoughtFactory.createThought()` → `ModeHandlerRegistry.getHandler(mode)` → specific handler in `src/modes/handlers/` → returns typed thought → `SessionManager.addThought()`. Exports follow a parallel path through `ExportService` which delegates to format-specific exporters in `src/export/`.

Key architectural constraint: `SessionManager` uses lazy async initialization (cached promise pattern) to support both in-memory (default) and file-based storage (`SESSION_DIR` env var). All tool handlers must `await getSessionManager()`.

### Key Directories

```
src/
├── index.ts           # MCP server entry point (tool handlers)
├── types/             # Type definitions for 34 modes
│   ├── core.ts        # ThinkingMode enum, Thought union type
│   └── modes/         # One file per reasoning mode
├── services/          # Business logic layer
│   ├── ThoughtFactory.ts
│   └── ExportService.ts
├── session/           # SessionManager, persistence, storage abstraction
│   ├── manager.ts
│   └── storage/
├── taxonomy/          # 69 reasoning types, classifier
├── export/            # Visual and document exporters
│   ├── visual/        # Per-mode visual exporters (Mermaid, DOT, ASCII, SVG)
│   └── utilities
├── proof/             # Proof decomposition system (16 files)
│   ├── index.ts
│   ├── advisory.ts
│   ├── extended-advisory.ts
│   ├── decomposer.ts
│   ├── gap-analyzer.ts
│   ├── assumption-tracker.ts
│   ├── inconsistency-detector.ts
│   ├── circular-detector.ts
│   ├── dependency-graph.ts
│   ├── hierarchical-proof.ts
│   ├── branch-analyzer.ts
│   ├── branch-types.ts
│   ├── verifier.ts
│   ├── strategy-recommender.ts
│   ├── word-overlap.ts
│   └── patterns/warnings.ts
├── cache/             # LRU/LFU/FIFO caching strategies
├── modes/             # Advanced reasoning mode implementations
│   ├── handlers/      # Strategy pattern handlers (36 total)
│   ├── combinations/  # Mode combination logic
│   ├── stochastic/    # Stochastic reasoning implementations
│   ├── registry.ts    # Handler registry
│   └── index.ts
├── tools/             # MCP tool definitions and schemas
│   └── schemas/       # Zod tool schemas (the hand-written JSON schemas are in tools/json-schemas.ts)
├── validation/        # ThoughtValidator, advisory validation, validation cache, per-mode validators
│   ├── validators/    # Per-mode and cross-mode validators
│   └── index.ts
├── interfaces/        # TypeScript interfaces
├── config/            # Configuration management
└── utils/             # Utility functions (errors, logger, sanitization)
```

### Type System

All 34 reasoning modes defined in `src/types/core.ts`:

- `ThinkingMode` enum - Mode identifiers
- `Thought` union type - Discriminated union of all thought types
- `FULLY_IMPLEMENTED_MODES` - Modes with complete runtime logic
- `EXPERIMENTAL_MODES` - Currently empty
- Type guards: `isSequentialThought()`, `isAlgorithmicThought()`, `isSynthesisThought()`, etc.

Mode-specific types in `src/types/modes/` (one file per mode, except inductive, deductive and abductive, which live in `core.ts`; plus `custom.ts` and `recommendations.ts`).

### Path Aliases

Configured in `tsconfig.json`:

- `@/*` → `src/*`
- `@types/*` → `src/types/*`
- `@utils/*` → `src/utils/*`
- `@validation/*` → `src/validation/*`
- `@modes/*`, `@session/*`, `@cache/*`, `@export/*`, `@taxonomy/*`

## MCP Tools

The server lists **13** tools. A live `tools/list` handshake returns exactly these 13.

The legacy `deepthinking` tool is **hidden from `tools/list`** as of the 2026-08-03 audit (L-2) — it
advertised itself as deprecated to every client on every session — but its branch in the `tools/call`
handler is retained, so callers that already hardcode the name keep working and still receive the
deprecation warning. Its input schema (`src/tools/thinking.ts`) is bounded to the same limits as the focused tools -- strings, arrays AND record entry counts (arrays were missed until 9.3.2); leaving it unbounded would have let a caller bypass the H-2 input caps entirely via
the old tool name.

| Tool | Modes/Functions |
|------|-----------------|
| `deepthinking_core` | inductive, deductive, abductive |
| `deepthinking_standard` | sequential, shannon, hybrid |
| `deepthinking_mathematics` | mathematics, physics, computability |
| `deepthinking_temporal` | temporal, historical |
| `deepthinking_probabilistic` | bayesian, evidential, stochastic |
| `deepthinking_causal` | causal, counterfactual |
| `deepthinking_strategic` | gametheory, optimization, constraint |
| `deepthinking_analytical` | analogical, firstprinciples, metareasoning, cryptanalytic |
| `deepthinking_scientific` | scientificmethod, systemsthinking, formallogic, modal |
| `deepthinking_engineering` | engineering, algorithmic, recursive |
| `deepthinking_academic` | synthesis, argumentation, critique, analysis |
| `deepthinking_session` | Session management (summarize, export, export_all, get_session, switch_mode, recommend_mode, delete_session) |
| `deepthinking_analyze` | Multi-mode analysis with presets and merge strategies |

All 34 modes in `FULLY_IMPLEMENTED_MODES` are selectable through the table above; the guard that
enforces it is `tests/unit/tools/mode-reachability.test.ts`. `custom` is deliberately excluded — it
is the one `ThinkingMode` outside `FULLY_IMPLEMENTED_MODES`, and its arbitrary payload cannot be
bounded by `MAX_LENGTHS`.

> **`deepthinking_analyze` keeps its own mode list.** Its `customModes` enum names the same 34
> modes as `FULLY_IMPLEMENTED_MODES` (every `ThinkingMode` except `custom`), and
> `tests/unit/tools/schemas/analyze-custom-modes.test.ts` pins both forms of it. A new mode must be
> added to that enum as well as to a focused tool. `MultiModeAnalyzer.runMode()` runs the mode's
> real handler through `ThoughtFactory`, so a mode in the enum with no specialized handler would
> run through `GenericModeHandler`, which builds a hybrid-shaped thought for a mode it has no case for, and report no error. `timeoutPerMode` is accepted and
> ignored: every mode runs synchronously and no time limit applies.

## Adding New Features

### New Reasoning Mode

1. Create type definition: `src/types/modes/newmode.ts`
2. Add to `ThinkingMode` enum in `src/types/core.ts`
3. Add to `Thought` union type and appropriate mode array
4. Create handler: `src/modes/handlers/NewModeHandler.ts`
5. Register in `registerAllHandlers()` in `src/modes/index.ts`
6. Add the mode to `modeToToolMap` and a focused tool schema (`src/tools/definitions.ts`, `src/tools/schemas/modes/`), to `customModes` in `src/tools/schemas/analyze.ts` and to `VALIDATOR_REGISTRY` in `src/validation/validators/registry.ts` (`ThoughtFactory` only delegates to the registry)
7. Add Zod validator in `src/validation/validators/modes/`
8. Create visual exporter in `src/export/visual/modes/`

### New Export Format

1. Create exporter: `src/export/newformat.ts`
2. Register in `src/services/ExportService.ts`
3. Add to export format enum/list

### New MCP Tool

1. Define schema in `src/tools/schemas/`
2. Add handler in `src/index.ts`
3. Implement logic in appropriate service

## Claude Code plugin packaging

This repo is a `local-marketplace` plugin: `.claude-plugin/plugin.json` + `.mcp.json`.

**`.mcp.json` launches `node ${CLAUDE_PLUGIN_ROOT}/cli/mcp-server-wrapper.mjs`.** The wrapper
guarantees the declared dependencies are installed, then spawns `dist/index.js` as its own process.

> ### ⚠ It used to launch via `npx`, and that NEVER WORKED as a plugin (corrected 2026-09-16)
>
> The previous text here said running `npx -y deepthinking-mcp@<version>` was *deliberate*. It was
> also **broken every single session**, and the note kept anyone who read it from looking.
>
> An MCP client spawns its server with `child_process.spawn` and **no shell**. On Windows `npx` is a
> `.cmd` shim, not an executable. Measured:
>
> | spawn | result |
> |---|---|
> | `spawn("npx")` | **`ENOENT`** ← the actual failure |
> | `spawn("npx.cmd")` | `EINVAL` (Node refuses `.cmd` without a shell, CVE-2024-27980) |
> | `spawn("npx", {shell:true})` | starts — but **cmd.exe consumes piped stdin**, which *is* the MCP transport |
> | `spawn("node")` | works |
>
> The server never started, so there was no handshake to time out — the client reported
> `CONNECT_TIMEOUT` after 30 s, which reads like a slow server rather than an absent one. Across the
> whole marketplace the correlation was perfect: **both** npx-launched servers failed, **all 60**
> node-launched ones bound fine.
>
> `npx` still works fine from a shell, which is why this survived so long: every manual test passed.
> Only a real `spawn()` without a shell reproduces it.

**Version is pinned in FIVE places that must move together.** Four in this repo —
`package.json`, `.claude-plugin/plugin.json`, the `**Version**:` line at the top of this file, and
the `## Available Modes (vX.Y.Z)` heading in `skills/think/SKILL.md` — plus the marketplace manifest
in the `skills` repo.

The four in-repo ones are enforced by the **artifact/schema/version consistency** job, which fails
the build on any mismatch. It earned its keep on 2026-09-16: a 10.0.1 bump moved `package.json` and
`.claude-plugin/plugin.json`, and CI caught the two doc strings left behind. Do not bump by hand
without running that job.

The marketplace manifest is in a **different repo, so nothing gates it** — and that is exactly how
it drifted: it was found still advertising `9.5.3` against a repo at `10.0.0`, the same split that
once made memory-mcp's `12.9.0` release invisible to the plugin system. Bump it in the same change.

> ### Do not try to replace this with a committed `bundle/index.mjs`
>
> The sibling `*-mcp` plugins ship a self-contained esbuild bundle. **That approach does not work
> here**, and it fails in two different ways that both look like success:
>
> 1. **Flattening zod v4 into one module breaks it.** The bundled server dies on startup with
>    `TypeError: Class2 is not a constructor` — zod's `ZodCustom` is still undefined when a
>    top-level consumer calls `z.custom()`. Verified against esbuild ESM, ESM without tree-shaking,
>    ESM with `keepNames`, `target: node22`, CJS (with an `import.meta.url` shim), and tsup with
>    `noExternal: [/.*/]`. All six fail identically. This is why tsup's own config leaves zod
>    external and why `dist/index.js` never hit it.
> 2. **A wrapper entry that imports zod first gets tree-shaken away.** `package.json` sets
>    `"sideEffects": false`, so esbuild reduces a side-effect-only entry to a **0.1 KB empty file
>    that exits 0** — indistinguishable from a healthy start unless you complete a real MCP
>    handshake. A bare `import "zod"` inside `src/index.ts` is dropped for the same reason.
>
> If you do revisit this: **verify with a real `initialize` + `tools/list` handshake**, never with
> "the process didn't crash". Both failure modes above exit 0.
>
> **Re-confirmed 2026-09-16.** Someone fixing the `npx` spawn bug tried bundling first *without
> reading this section*, and hit failure mode 1 within minutes: `TypeError: ZodLazy is not a
> constructor`. The warning is accurate and the cost of ignoring it is real. The launch problem was
> never solvable by bundling — it was solved by `node` + a wrapper, above.

## MCP Configuration

```json
{
  "mcpServers": {
    "deepthinking": {
      "command": "node",
      "args": ["C:/path/to/deepthinking-mcp/dist/index.js"]
    }
  }
}
```

### Multi-Instance Configuration

For parallel reasoning or handling multiple concurrent sessions:

```json
{
  "mcpServers": {
    "deepthinking-1": {
      "command": "node",
      "args": ["C:/path/to/deepthinking-mcp/dist/index.js"],
      "env": { "SESSION_DIR": "C:/shared/deepthinking-sessions" }
    },
    "deepthinking-2": {
      "command": "node",
      "args": ["C:/path/to/deepthinking-mcp/dist/index.js"],
      "env": { "SESSION_DIR": "C:/shared/deepthinking-sessions" }
    }
  }
}
```

**Features:**
- **Shared Sessions**: All instances share sessions via file-based storage
- **File Locking**: Automatic cross-process file locking prevents race conditions
- **Concurrent Reads**: Multiple instances can read sessions simultaneously
- **Safe Writes**: Exclusive locks ensure atomic writes

## Key Files

| File | Purpose |
|------|---------|
| `src/index.ts` | MCP server entry, all tool handlers |
| `src/types/core.ts` | Core types, mode enums, thought union |
| `src/session/manager.ts` | SessionManager lifecycle management |
| `src/services/ThoughtFactory.ts` | Thought creation and validation |
| `src/taxonomy/reasoning-types.ts` | All 69 reasoning type definitions |
| `src/proof/decomposer.ts` | Proof decomposition engine |
| `src/modes/handlers/ModeHandler.ts` | Handler interface definition |
| `src/modes/registry.ts` | ModeHandlerRegistry singleton |
| `src/modes/handlers/HistoricalHandler.ts` | Historical source evaluation, pattern detection |
| `src/modes/handlers/SystemsThinkingHandler.ts` | Systems-thinking validation (feedback loops, leverage points) |
| `src/modes/handlers/BayesianHandler.ts` | Auto posterior calculation |
| `src/modes/handlers/GameTheoryHandler.ts` | Nash equilibria detection |

## Development Best Practices

### Build & Publish Workflow

**CRITICAL**: Always follow this exact order - typecheck and test BEFORE building:

```bash
# Correct workflow
1. Make source changes in src/
2. npm run typecheck          # Type check FIRST
3. npm run test:publish       # Test BEFORE building
4. npm run build              # Build AFTER typecheck and tests pass
5. git add -A && git commit   # Commit source + dist
6. git push origin master     # Push to GitHub
7. git tag vX.Y.Z && git push origin vX.Y.Z   # publish.yml checks the release
```

`.github/workflows/publish.yml` checks each `v*` tag. It stops when the tag does not match the
`package.json` version. It stops when `sbom.json` names another version than `package.json`
(`scripts/check-sbom-version.mjs`). It installs, type-checks, builds, tests and packs the package
(`npm pack --dry-run`: `package.json`, `main` and `bin` must be in it).

- With the repository secret `NPM`, a tag push also publishes a version that is not on npm yet, with
  provenance. This is the only automated npm publisher (`release.yml` does not publish to npm).
- Without the secret, the package is published by hand. The run then publishes nothing. It waits
  up to `REGISTRY_WAIT_MINUTES` for the version on npm, warns when it is still absent, and ends
  green with the notice "Published by hand". A lookup error that is not a 404 fails the run.
- A manual run (`workflow_dispatch`) takes a `tag` input and a branch whose `package.json` holds that
  version. It runs the same checks and never publishes. It fails when the version is absent on npm,
  so run it after a hand publish to confirm the release.
- Release step: after each version bump, run `bun install --frozen-lockfile` and `bun run sbom`, and
  commit `sbom.json` with the bump. `bun run check:sbom` fails when the `version`, `bom-ref` or `purl`
  of the root component differs from `package.json`. The `Test Suite` workflow and the `Publish`
  workflow run it. `sbom.json` is a sixth place that names the version; the Python consistency job
  does not read it.
- `bun run check:lockfile` fails when a registry entry of `bun.lock` has an empty or malformed integrity hash.
  The `build` job of the `Test Suite` workflow runs it. To fill a hash, take `dist.integrity` from the registry
  for the locked `name@version`. Do not delete the lock: Bun then re-resolves the versions.
- Release step: rebuild `create-dependency-graph.exe`. It is a release asset and not a tracked file, so a
  rebuild at release keeps the asset equal to the generator sources. Run `cd tools/create-dependency-graph &&
  npm run build` (needs Bun), generate the reports with the binary and with `npm run docs:deps`, check
  that the five reports are equal, and replace the asset of the GitHub release.
- `scripts/check-npm-registry.mjs` does the registry lookup for both runs. Exit 0: on npm. Exit 2:
  absent. Exit 1: the lookup failed.

### Entry-point guard (`src/index.ts`)

`main()` is called only when `isProcessEntryPoint()` is true, so the module can be imported by a
test without starting a stdio server. That guard is what makes
`tests/integration/index-server.test.ts` possible — before it, nothing in `src/` or `tests/` imported
`src/index.ts` at all, and its 13 tool handlers had no test that ran them.

**Every way of getting this guard wrong fails by exiting 0 with no output**, which is
indistinguishable from a healthy start. So after ANY change to `isProcessEntryPoint()` or to the
`bin`/`main` fields in `package.json`, re-run this by hand — a passing unit suite proves nothing here:

```bash
npm run build
# 1. Direct launch
node dist/index.js
# 2. POSIX npm/npx bin: a SYMLINK to dist/index.js must also start
#    (on Windows use PowerShell New-Item -ItemType SymbolicLink; Git Bash's `ln -s` silently COPIES)
# 3. Packed + installed: npm pack, install the tarball in a clean dir,
#    then run node_modules/deepthinking-mcp/dist/index.js
# 4. The bin shim: node_modules/.bin/deepthinking-mcp
```

Each must complete a real `initialize` + `tools/list` handshake returning **13 tools**. "The process
didn't crash" is not a pass — check the tool count. (A `.cmd` shim cannot be probed this way: cmd.exe
consumes piped stdin as commands. Test the `.ps1`/POSIX shim or the resolved `dist/index.js` path,
which is what the `.cmd` invokes anyway.)

### Cleanup Before Committing

**CRITICAL**: Remove temporary debug/test artifacts before committing:

```bash
# Before git commit - check for junk files
git status

# Common temporary files to remove:
rm test-*.mjs test-*.js debug-*.js temp-*.js .error.txt

# Verify only intended files are staged
git diff --cached
```

### Key Conventions

1. **No mode logic in index.ts** → Use handlers in `src/modes/handlers/`
2. **Use ModeHandlerRegistry** → For all mode-specific operations
3. **Lazy service initialization** → `SessionManager` is lazy (`getSessionManager()` in `src/index.ts`); `ThoughtFactory` and `ExportService` are module-level instances
4. **Sync schemas** → Update both hand-written JSON and Zod schemas in `src/tools/`
5. **Type safety first** → Run `typecheck` before building

## Memory Usage Reminder

**IMPORTANT**: Use the `memory-mcp` tools periodically during sessions to:

1. **At session start**: Search for existing context with `mcp__memory-mcp__search_nodes` using query "deepthinking-mcp"
2. **During work**: Add observations for significant changes with `mcp__memory-mcp__add_observations`
3. **At session end**: Update memory with session summary and any new findings

## Documentation

| Location | Contents |
|----------|----------|
| `docs/architecture/` | OVERVIEW.md, ARCHITECTURE.md, COMPONENTS.md, DATAFLOW.md, DEPENDENCY_GRAPH.md |
| `docs/modes/` | Per-mode docs for all 34 modes (SYNTHESIS.md, BAYESIAN.md, etc.) |
| `docs/planning/` | Open work covers phase 13 sprint 10 and the phase 16 workerpool proposal. See the [documentation index](docs/README.md) for both archives. |
| `docs/reference/` | Types of Thinking and Reasonings.md (110 reasoning types taxonomy) |
| `docs/analysis/` | REASONING_TYPES_GAP_ANALYSIS.md, codebase reviews |
| `docs/setup/` | ADDING_NEW_MODE.md (complete guide with templates), CLAUDE_CODE_SETUP.md |

Generate dependency docs: `npm run docs:deps`

## Standalone Tools

The [tools guide](tools/README.md) covers the standalone utilities and the optional schema comparison.

| Tool | Purpose |
|------|---------|
| `tools/chunking-for-files/chunking-for-files.exe` | Split large files into editable sections, merge back |
| `tools/compress-for-context/compress-for-context.exe` | CTON context compression for LLM context windows |
| `tools/create-dependency-graph/create-dependency-graph.ts` | Generates dependency graph documentation — run via `npm run docs:deps` |

> **`create-dependency-graph.exe` is no longer tracked in git** (2026-08-07). Use `npm run
> docs:deps`, which runs the `.ts` through tsx and is the supported path. The binary embeds the Bun
> runtime at ~95 MB, so every rebuild added that much to history permanently — and the committed
> copy had drifted 8 months behind its source, silently generating stale output that would have
> stripped the drift-gate banner the generator now emits. It ships as a **GitHub release asset**;
> `cd tools/create-dependency-graph && npm run build` rebuilds it locally (needs Bun).
>
> If you do rebuild it, verify it the way the release did: generate with `npm run docs:deps`, save
> the five outputs, run the `.exe`, and diff — they must be byte-identical. Bun and Node resolve
> `js-yaml` differently and take different branches of the interop fallback, so a compiled binary
> is a genuinely different runtime from its source.
>
> The tool's sources are layered under `tools/create-dependency-graph/src/`; see that README.

### Usage

```bash
# Split markdown by ## headings
tools/chunking-for-files/chunking-for-files.exe split docs/architecture/ARCHITECTURE.md -l 2

# Check status and merge
tools/chunking-for-files/chunking-for-files.exe status docs/architecture/ARCHITECTURE_chunks/manifest.json
tools/chunking-for-files/chunking-for-files.exe merge docs/architecture/ARCHITECTURE_chunks/manifest.json

# Compress files for LLM context
tools/compress-for-context/compress-for-context.exe README.md -l aggressive

# Generate dependency graph
npm run docs:deps
```

### Recommended Workflow for Large Files

| Phase | Tool | Purpose |
|-------|------|---------|
| **Reading** | compress-for-context | Reduce large file to fit context window |
| **Editing** | chunking-for-files | Split into sections, edit, merge back |

## Visual Builder APIs

5 fluent builder classes for visual export:

| Builder | Format | Location |
|---------|--------|----------|
| DOTGraphBuilder | GraphViz DOT | `src/export/visual/utils/dot.ts` |
| MermaidGraphBuilder | Mermaid diagrams | `src/export/visual/utils/mermaid.ts` |
| MermaidGanttBuilder | Mermaid Gantt | `src/export/visual/utils/mermaid.ts` |
| MermaidStateDiagramBuilder | Mermaid state | `src/export/visual/utils/mermaid.ts` |
| ASCIIDocBuilder | ASCII art | `src/export/visual/utils/ascii.ts` |

**Usage Pattern:**
```typescript
const dot = new DOTGraphBuilder()
  .setRankDir('TB')
  .addNode({ id: 'n1', label: 'Node 1' })
  .addEdge({ source: 'n1', target: 'n2' })
  .render();
```
