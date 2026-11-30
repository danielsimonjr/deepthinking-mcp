/**
 * Write the measured counts into the Verification tables of the architecture documents.
 *
 * `repo-tools check` builds a fresh graph and reports each row whose value differs.
 * This script reads that report and writes the measured value into each such row.
 * Unlike `repo-tools map`, it changes no generated report.
 * Run `npm run docs:deps` separately to regenerate the dependency reports.
 *
 * Usage: node scripts/update-verification-counts.mjs [docs-dir]
 *   docs-dir          Folder of the documents. Default: docs/architecture.
 *   REPO_TOOLS_BIN    The repo-tools command. Default: repo-tools.
 * Exit 0 when the final check passes, 1 otherwise.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MISMATCH = /^(\S+\.md): (\w+) claims (\d+) but actual is (\d+)\s*$/gm;

/** Return one entry for each mismatch line of the `repo-tools check` output. */
export function parseMismatches(output) {
  return [...output.matchAll(MISMATCH)].map((m) => ({ file: m[1], claim: m[2], actual: m[4] }));
}

/** Return the document text with the value of one claim row replaced, or null when no row exists. */
export function applyCorrection(markdown, claim, actual) {
  const row = new RegExp(String.raw`^(\|\s*${claim}\s*\|\s*)\d+(\s*\|[^|\n]*\|\s*)$`, 'm');
  return row.test(markdown) ? markdown.replace(row, `$1${actual}$2`) : null;
}

function runCheck(bin, root, docsDir) {
  const r = spawnSync(bin, ['check', '.', `--docs=${docsDir}`], { cwd: root, encoding: 'utf8', shell: true });
  return { status: r.status, text: `${r.stdout ?? ''}\n${r.stderr ?? ''}` };
}

function main() {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const docsDir = process.argv[2] ?? 'docs/architecture';
  const bin = process.env.REPO_TOOLS_BIN ?? 'repo-tools';
  const first = runCheck(bin, root, docsDir);
  for (const { file, claim, actual } of parseMismatches(first.text)) {
    const path = join(resolve(root, docsDir), file);
    if (!existsSync(path)) throw new Error(`Document not found: ${path}`);
    const next = applyCorrection(readFileSync(path, 'utf8'), claim, actual);
    if (next === null) throw new Error(`${file} has no row for ${claim}`);
    writeFileSync(path, next);
    console.log(`Updated: ${file} ${claim} -> ${actual}`);
  }
  const last = runCheck(bin, root, docsDir);
  console.log(last.text.trim().split('\n').pop());
  process.exit(last.status === 0 ? 0 : 1);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
