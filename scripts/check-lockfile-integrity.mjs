/**
 * Fail when a registry entry of bun.lock has no integrity hash.
 *
 * A frozen install checks each downloaded package against the integrity hash of its lock entry.
 * An entry with an empty hash cannot be checked, and the Claude Code plugin updater refuses to
 * install such a package. Bun keeps an entry that is already locked, so an empty hash that
 * enters the lockfile stays there until someone fills it. The empty hashes of this repository
 * came from the move from package-lock.json: the npm lock had no `integrity` for those entries.
 *
 * bun.lock is JSON with trailing commas. A registry entry is a four-item list:
 * `[ident, registry, metadata, integrity]`. Workspace, git and file entries have fewer items
 * and no integrity field by design, so this check skips them.
 *
 * Usage: node scripts/check-lockfile-integrity.mjs [lock-path]
 *   The path is optional. It defaults to bun.lock in the repository root.
 * Exit 0 when every registry entry has a hash, 1 otherwise.
 */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const REGISTRY_ENTRY_LENGTH = 4;
const INTEGRITY_PATTERN = /^sha(1|256|384|512)-[A-Za-z0-9+/]+={0,2}$/;

/**
 * Removes each comma that is followed by a closing bracket or brace. A comma inside a string stays.
 *
 * @param {string} text
 * @returns {string}
 */
function stripTrailingCommas(text) {
  let out = '';
  let inString = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      out += ch;
      if (ch === '\\') out += text[++i] ?? '';
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === ',') {
      let next = i + 1;
      while (next < text.length && /\s/.test(text[next])) next++;
      if (text[next] === '}' || text[next] === ']') continue;
    }
    out += ch;
  }
  return out;
}

/**
 * Parses the text of a bun.lock file.
 *
 * @param {string} text
 * @returns {{ packages: Record<string, unknown[]> }}
 */
export function parseBunLock(text) {
  return JSON.parse(stripTrailingCommas(text));
}

/**
 * Returns each registry entry whose integrity field is empty or is not a hash.
 *
 * @param {{ packages?: Record<string, unknown[]> }} lock The parsed bun.lock.
 * @returns {{ key: string, id: string, integrity: unknown }[]}
 */
export function integrityProblems(lock) {
  const problems = [];
  for (const [key, entry] of Object.entries(lock.packages ?? {})) {
    if (!Array.isArray(entry) || entry.length !== REGISTRY_ENTRY_LENGTH) continue;
    const [id, , , integrity] = entry;
    if (typeof integrity !== 'string' || !INTEGRITY_PATTERN.test(integrity)) {
      problems.push({ key, id, integrity });
    }
  }
  return problems;
}

function main() {
  const lockPath = process.argv[2] ?? new URL('../bun.lock', import.meta.url);
  const lock = parseBunLock(readFileSync(lockPath, 'utf8'));
  const problems = integrityProblems(lock);
  if (problems.length > 0) {
    console.error(`bun.lock has ${problems.length} registry entries without an integrity hash:`);
    for (const { key, id, integrity } of problems) {
      console.error(`  - ${key} (${id}): ${JSON.stringify(integrity)}`);
    }
    console.error(
      'Fill each hash with the dist.integrity of the registry for the locked version. Do not re-resolve the versions.',
    );
    process.exit(1);
  }
  const total = Object.keys(lock.packages ?? {}).length;
  console.log(`bun.lock: every registry entry has an integrity hash (${total} entries)`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
