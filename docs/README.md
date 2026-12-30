# Documentation

Start with the [server guide](../README.md) or the [standalone tools](../tools/README.md).
The [task list](../TODO.md) tracks open issues.

## Guides and reference

| Topic | Where to look |
| --- | --- |
| Architecture | [Overview](architecture/OVERVIEW.md), [components](architecture/COMPONENTS.md), [data flow](architecture/DATAFLOW.md), [API](architecture/API.md) and [server reports](architecture/) and [repository reports](architecture/repo-tools/) |
| Development | [Setup and mode development](setup/), [contributor notes](../CLAUDE.md) and [migration guides](migration/) |
| Reasoning | [Server modes](modes/), [reasoning taxonomy](reference/), [knowledge packs](superpowers/knowledge-packs/) and [plugin guides](skills/) |
| Examples | [Visual exports](examples/demo-visual-exports.md) |
| Historical findings | [Analyses](analysis/), [audits](audits/) and [reports](reports/) |

## Website

The [project page](https://danielsimonjr.com/deepthinking-mcp/) includes the installation command and the first README example.
The [MCP tool reference](https://danielsimonjr.com/deepthinking-mcp/api/) lists the inputs for each tool in [`toolList`](../src/tools/definitions.ts).
The generator reads the same definitions as the server's `tools/list` handler.

Run these commands from the repository root.

```sh
bun install --frozen-lockfile
npm run docs:site
bunx vitest run tests/unit/scripts/generate-site.test.ts
```

Serve `site/` with a local HTTP server to inspect `index.html` and `api/index.html`.
The test compares two builds and checks the tool names against an in-memory MCP connection.
The test also sends the quick start example to the server.

The [Site workflow](../.github/workflows/site.yml) runs on pushes to `master` and manual runs from `master`.
The build job has read access. A separate job accepts only the two HTML files.
The deployment job sends the artifact to GitHub Pages. The last job verifies both live pages.
After merge, select GitHub Actions as the Pages source.

## Open plans

- [Phase 13, sprint 10](planning/PHASE_13_SPRINT_10_TODO.json) covers exporter file sizes and integration tests.
  Several files under `src/export/visual/modes/` still exceed 1,000 lines.
- [Phase 16](planning/PHASE_16_WORKERPOOL_INTEGRATION_PLAN.md) proposes parallel execution.
  The server has no workerpool dependency.

## Archive

The [archive](archive/) contains the plugin plans, superseded roadmaps and Shannon integration material.
It also contains these planning records.

- ~~Phase 13, [sprint 8](archive/PHASE_13_SPRINT_8_TODO.json) and [sprint 9](archive/PHASE_13_SPRINT_9_TODO.json)~~ (done, `9598f3c` and `95f031e`).
- ~~[Phase 14 validator coverage](archive/PHASE_14_TEST_COVERAGE_PLAN.md)~~ (done, `1b5eff3`).
- [Phase 15](archive/PHASE_15_REFACTORING_PLAN.md) closed after ~~sprints 1–3 and 8~~ (done, `e199414`, `8f6b985`, `eba753b` and `88bd3c5`).
  The team cancelled the other sprints in `af1f84b`.

The [earlier planning archive](planning/archive/) holds phases 1–12 and the first seven sprints of phase 13.
