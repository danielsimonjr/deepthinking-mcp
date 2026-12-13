# TODO — deepthinking-mcp

Repo-level task tracker. Cross-repo roll-up lives in `~/Github/TODO.md`; per-change history is in
[`CHANGELOG.md`](CHANGELOG.md).

## Flaky on Windows

- [x] 🔴 **`FileSessionStore` concurrent reads return `undefined` on Windows.** `tests/unit/file-store.test.ts > concurrent operations > should handle concurrent reads` failed on windows-latest (Node 22.x) in run 36910387395 attempt 1 and passed on the rerun. The log shows ENOENT opening lock files in `<session>.json.locks\` just before the failure, so concurrent readers race in `src/utils/file-lock.ts` and a read can report an existing session as missing. Find the cause, reproduce it locally on Windows, fix it with a RED test first.
- [x] 🔴 **The shared-lock `mkdir` itself loses the same race.** The coverage job on `master` 82c8907 (run 37135019767) failed "never fails concurrent staggered readers": 22 of 40 readers rejected. The recursive `mkdir` in `acquireSharedLock` sat outside the retry, and a concurrent `rmdir` makes it throw `ENOENT` (and `EPERM` on Windows): 1,860 and 14 in an 8 s Node 24 probe. Fixed with RED tests per error code, an `EACCES` test that must still fail at once, and a staggered test that names the rejected codes.
- [x] 2026-10-03 · five-axis pass (shared-lock mkdir race): stability — the read path no longer fails on a concurrent release, and the staggered test now names each rejection's code; reliability — no non-race `mkdir` error is swallowed (`EACCES` still fails in under 1 s). NOT done: speed not measured (no hot-path change); `ENOENT` retries without a sleep, as the existing `writeFile` retry does, so a sustained race spins until `timeout`. CHANGELOG: folded two stray `[Unreleased]` sections (one shipped in 10.0.1, one belongs to the next release) and dropped the superseded "TypeScript stays at 6" bullet; duplicate subsection headings inside 10.0.0 and older were left as they are.

## Handler fields under the tool size cap

- [x] 🟡 **`deepthinking_academic` and the computability mode of `deepthinking_mathematics` drop the fields that their handlers read.** Zod removes an undeclared property before the handler runs. The academic handlers read 34 fields and the computability handler reads 12 that no schema declares. Declare them in the Zod schemas, advertise the part that fits under the 16,000-byte tool cap, and pin and name the rest as in `advertised-omissions.ts`. No tool is added, removed, renamed or split.

- [ ] 🟢 **`CritiqueHandler` reads `work`, an alias that no schema accepts.** `src/modes/handlers/CritiqueHandler.ts` reads `work || critiquedWork` (lines 77 and 138), and Zod removes `work` before the handler runs, so only `critiquedWork` ever arrives. Decide: declare `work` as an accepted alias, or remove the dead read. The behaviour stays as it is until then.

## Lockfile integrity

- [x] 🟡 **`bun.lock` holds 63 registry entries with an empty integrity field.** A frozen install cannot verify these packages, and the Claude Code plugin updater refuses to install them. The empty fields date from `064d14d`, which replaced `package-lock.json` with `bun.lock`: the npm lock had no `integrity` for those entries, and the Bun migration copied them as `""`. Later `bun install` runs keep an entry that is already locked, so only a re-resolved entry gained a hash. Fill each empty field with the `dist.integrity` of the registry for the locked `name@version`, with no version change. Add `scripts/check-lockfile-integrity.mjs`, wired to `bun run check:lockfile` in the `build` job and to a unit test that reads the committed `bun.lock`, so an empty field fails CI. Done: 63 of 63 hashes filled from the registry; the 234 `name@version` pairs and the lock header are unchanged; a frozen install on Bun 1.4.2 with an empty cache downloaded every package and passed, and a changed hash fails it.

## Dependabot ignore rules to restore when remediation returns

The root Dependabot entry was removed on 2026-10-01 because no updater ecosystem works on a
Bun-managed root (see `.github/dependabot.yml`). The ignore rules below went with it. They are
NOT obsolete - they are inert only while nothing proposes updates, and each one must be restored
with the entry.

- [ ] 🟡 **The `typescript` semver-major ignore must come back with the entry.** It was:

      ```yaml
      - dependency-name: "typescript"
        update-types: ["version-update:semver-major"]
      ```

      WHY, and it still holds: TypeScript 7 is un-adoptable until the lint toolchain supports it.
      `@typescript-eslint/eslint-plugin@8.63.0` (latest at the time) declares
      `peer typescript: >=4.8.4 <6.1.0`, so `npm ci` fails with ERESOLVE. Drop the ignore only
      once `@typescript-eslint` ships TS 7 support — check with
      `npm view @typescript-eslint/eslint-plugin peerDependencies.typescript`.

## Resolved: vitest 5 major (filed + closed 2026-09-07)

- [x] **vitest 4 -> 5 cannot land here yet: `@vitest/coverage-v8` 5 breaks the coverage step.**
      **RESOLVED 2026-09-07 by landing both halves together (#309)** — and the heading above
      is kept verbatim on purpose: a closed item must still be findable by the words it was
      filed under.
      The original diagnosis below was WRONG in a way worth keeping: it read as "coverage-v8 5
      breaks the coverage step", when nothing was broken. vitest 5 changed the core/provider
      contract — `onAfterSuiteRun({ coverage })` now expects a FILENAME the provider has
      written (`dist/chunks/index.B89dZ0-N.js:15000`), while coverage-v8 v4 passes the raw V8
      object inline. #309 (vitest 5 + coverage-v8 4) and #308 (the mirror) were two halves of
      one bump, each red for the other's absence. Verified locally before pushing:
      `bun run test:coverage` completes at 68.56% lines vs a threshold of 55. #308 closed as
      superseded. **The tell was there and I under-read it: math-mcp took vitest 5 cleanly the
      same morning — not because it is different, but because it runs no coverage job and so
      never paired the two majors.**

## Done

- [x] **SHA-pin the three third-party GitHub Actions** (`c879b038`, 2026-08-27).
  `codecov/codecov-action`, `schneegans/dynamic-badges-action` and `softprops/action-gh-release`
  were on mutable tags. A tag can be repointed by its owner, so a bare tag grants that owner the
  ability to change what runs in this repo's CI. Each now pins the resolved commit with the
  version as a trailing comment. Verified: no unpinned third-party action remains, all workflow
  YAML parses, and Code Coverage passed on the pin commit.
- [x] **Fix the red `master`** (`64c2bfa`, 2026-08-27). The repo's own version-consistency gate had
  been failing since 2026-08-25: the 9.5.3 release bumped `plugin.json` and `package.json` but left
  `skills/think/SKILL.md` and `CLAUDE.md` claiming v9.5.2. Verified locally
  (`test/test_version_consistency.py` exits 0) before pushing; CI green after.

- [x] **Gitignore `.tracker-watch.json`** (`89e9c5b`, 2026-08-27) — agent-local
  infrastructure, kept out of the published tree.

## Open

- [x] 🟡 **The tree holds 33 merged changes since `v10.1.0` and no release.** `package.json` still says 10.1.0. The release preparation is one pull request: version 10.2.0 in the five in-repo places (`package.json`, `.claude-plugin/plugin.json`, the `**Version**:` line of `CLAUDE.md`, the `## Available Modes` heading of `skills/think/SKILL.md`, `sbom.json`), a `## [10.2.0]` heading under `## Unreleased` in `CHANGELOG.md`, and the generated reports. Run every Test Suite and Publish gate on the result. Done: the pull request `release/10.2.0` holds the bump; the tag, the GitHub release, the npm publish, the marketplace manifest in the `skills` repository and the `create-dependency-graph.exe` asset follow the merge.
- [x] 🟡 **CI pins repo-tools 2.8.0; the published version is 2.15.0, and the two versions do not agree on `unusedExportsCount`.** Fixed: the pin is 2.15.0 and the Verification row holds 202. Version 2.8.0 matched an import by name only: it counted the `HybridThought` of `src/modes/handlers/HybridHandler.ts` as used, because other files import a type of the same name from `src/types/core.ts`. No file imports the handler type.
- [x] 🟡 **`npm run typecheck:tools` fails: `tools/tsconfig.json` does not exist.** No workflow runs the script, so nothing type-checks the three tools under `tools/`. Fixed: the script type-checks each tool with its own config, and the Test Suite runs it.
- [x] 🔴 **The generated dependency reports hold today's date, so the Test Suite gate fails every day.** `tools/create-dependency-graph` writes `new Date()` into five reports (`markdown-report.ts` twice, `json-reports.ts` twice, `unused-report.ts`). The Test Suite step "Check the generated architecture reports are current" regenerates the reports and fails on any difference, so it passes only on the UTC day of the commit that wrote them. A generated report must be a function of the source only. Remove every clock value from the generators; the version from `package.json` is the stamp. Add a test that two runs on different dates give equal reports, and regenerate the reports. Done: the five date fields are gone, `unused-analysis.md` states the version, and `tests/unit/dependency-graph/report-clock.test.ts` pins equal output on two dates.
- [x] 🔴 **The `Publish` workflow fails on every version tag.** The repository has no `NPM` secret (`gh secret list` is empty) and releases are published by hand. The first step of `.github/workflows/publish.yml` exits 1 when the secret is empty, so the runs for `v10.0.2` and `v10.1.0` ended red. Make the workflow end green with a notice that says the package is published by hand. It must still check the tag against `package.json`, build, test and pack the package, and look up the version on npm. It must publish as before when the secret is set. A manual run with a tag name must check the release and never publish. Done: without the secret the workflow ends green with the notice "Published by hand"; it checks the tag, install, type check, build, tests and package files, and waits for the version on npm (`scripts/check-npm-registry.mjs`). A manual run checks a tag name and never publishes.
- [x] 🟡 **`sbom.json` describes version 9.1.3; `package.json` says 10.1.0.** No script, workflow or document writes or reads the file. Regenerate it, and add a gate that fails when the file and `package.json` name different versions. The `Publish` fix did not touch the file. Done: `bun run sbom` writes the file (10.1.0, 112 components), `bun run check:sbom` checks it, and the `Test Suite` and `Publish` workflows run the check.
- [x] 🔴 **`Dependency Audit` fails on `master` every day.** `bun audit --audit-level=high` reports `cross-spawn` 7.0.6 (one critical and two high advisories: GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f). It comes in through `@modelcontextprotocol/client` (`^7.0.5`) and `cross-env` (`^7.0.6`). Both ranges admit the fixed 7.1.2, so the lockfile pin is the cause. Refresh the lockfile so `cross-spawn` resolves to a fixed release, and check that `bun audit --audit-level=high` finds nothing. Done: `bun update cross-spawn` moves the lockfile to 7.1.2, with no change to `package.json`; the audit finds no advisory.
- [x] 🔴 **The CodeQL workflow fails on every Dependabot bump of `github/codeql-action`.** `codeql.yml` pins `init`, `autobuild` and `analyze` to one commit, and Dependabot opens one pull request for each step. A pull request that moves one step leaves the other two behind, and the action stops: "All steps in a workflow that use `github/codeql-action` must use the same version". Fix: pin the three steps to 4.39.6 together, and group the three actions in `.github/dependabot.yml` so a later bump arrives as one pull request. | DONE 2026-12-13: the three pins are 4.39.6 and `dependabot.yml` has the `codeql-action` group.
- [ ] **Remove the duplicates that `repo-tools clones` found and this change left.**
  - Three exporters in `src/export/visual/modes/` keep their own `switch (format)`.
    `proof-decomposition` has no GraphML or TikZ case and passes other arguments to SVG.
    `computability` and `historical` render the shared graph model in a `default:` case.
  - The pairs scored 0.6 to 0.8 and the containment pairs are not read. A sample of 25 gave 3 real
    duplicates, so a full read costs more than it removes.
  - Left alone on purpose: `CausalHandler.findEntryNodes` and `findExitNodes`.
- [ ] **A release bump must update the prose mentions, not only the manifests.** That is exactly
  what went red above, and `test/test_version_consistency.py` is the gate that catches it — run it
  as part of the release step rather than discovering it on CI two days later.
- [ ] **`npm audit` does not work here.** This repo uses `bun.lock`, so
  `npm audit --package-lock-only` silently audits **nothing** and reports no lockfile — which
  reads like a clean result and is not one. Audit from a temp-generated lock
  (`npm install --package-lock-only --ignore-scripts` on a copied `package.json`) until Bun is
  installed on the machine. Last audited 2026-08-27: **clean**.

## State (2026-09-04)

Version **10.0.0**, in sync with npm and with the tag (`v10.0.0`); 0 open PRs; 0 open Dependabot
alerts. Released as a **dependency major** — the runtime moved from `@modelcontextprotocol/sdk@1.x`
to `@modelcontextprotocol/{server,client,core}@2.x`. It is **not** a protocol change: the negotiated
MCP wire revision is `2025-11-25` before and after, verified by a live stdio round trip against the
published artifact.

Known stale: `sbom.json` still describes 9.1.3 and lists `@modelcontextprotocol/sdk 1.29.0`, a
dependency this package no longer has. It was generated once (2026-05-02) by
`@cyclonedx/cyclonedx-npm`, which reads an npm tree; this repo is now bun-only, so the generator
was orphaned by that migration and nothing regenerates it. Needs a bun-capable generator, a
synthesised lockfile, or removal — tracked, not silently patched.
Resolved: `cyclonedx-npm` 4.2.1 reads the tree that `bun install --frozen-lockfile` writes when it runs with `--ignore-npm-errors`, so `bun run sbom` works on this repo (see the `Open` row for `sbom.json`).
