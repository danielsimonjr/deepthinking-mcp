/**
 * @file check-lockfile-integrity.test.ts
 * @description Unit tests for the bun.lock integrity gate (scripts/check-lockfile-integrity.mjs).
 *
 * The gate fails when a registry entry of bun.lock has no integrity hash. The tests also run the
 * committed bun.lock, so a lockfile with an empty hash fails here and not only in CI.
 */

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  integrityProblems,
  parseBunLock,
  // @ts-expect-error - plain ES module without declarations
} from '../../../scripts/check-lockfile-integrity.mjs';

const HASH = 'sha512-' + 'A'.repeat(86) + '==';

function lockWith(packages: string): string {
  return `{\n  "lockfileVersion": 2,\n  "workspaces": {},\n  "packages": {\n${packages}\n  }\n}\n`;
}

describe('parseBunLock', () => {
  it('reads the trailing commas that bun writes', () => {
    const lock = parseBunLock(lockWith(`    "a": ["a@1.0.0", "", {}, "${HASH}"],`));
    expect(Object.keys(lock.packages)).toEqual(['a']);
  });

  it('keeps a comma that sits inside a string', () => {
    const lock = parseBunLock(lockWith(`    "a": ["a@1.0.0", "", { "peer": "x, ]" }, "${HASH}"],`));
    expect(lock.packages.a[2].peer).toBe('x, ]');
  });
});

describe('integrityProblems', () => {
  it('accepts a registry entry that has a sha512 hash', () => {
    const lock = parseBunLock(lockWith(`    "a": ["a@1.0.0", "", {}, "${HASH}"],`));
    expect(integrityProblems(lock)).toEqual([]);
  });

  it('reports an empty hash on an entry without dependencies', () => {
    const lock = parseBunLock(lockWith(`    "ms": ["ms@2.1.3", "", {}, ""],`));
    expect(integrityProblems(lock)).toEqual([{ key: 'ms', id: 'ms@2.1.3', integrity: '' }]);
  });

  it('reports an empty hash on an entry whose metadata holds a nested object', () => {
    // A pattern that looks for `{...}, ""]` on one line misses this shape.
    const lock = parseBunLock(
      lockWith(`    "debug": ["debug@4.4.3", "", { "dependencies": { "ms": "^2.1.3" } }, ""],`),
    );
    expect(integrityProblems(lock)).toEqual([{ key: 'debug', id: 'debug@4.4.3', integrity: '' }]);
  });

  it('reports the key path of a nested override entry', () => {
    const lock = parseBunLock(lockWith(`    "a/b": ["b@2.0.0", "", {}, ""],`));
    expect(integrityProblems(lock).map((p: { key: string }) => p.key)).toEqual(['a/b']);
  });

  it('reports a hash that has no algorithm prefix', () => {
    const lock = parseBunLock(lockWith(`    "a": ["a@1.0.0", "", {}, "not-a-hash"],`));
    expect(integrityProblems(lock)).toHaveLength(1);
  });

  it('skips the entries that have no integrity field by design', () => {
    const lock = parseBunLock(
      lockWith(
        [
          `    "w": ["w@workspace:packages/w"],`,
          `    "g": ["g@github:owner/g#abc123", {}, "abc123"],`,
          `    "f": ["f@file:../f", {}],`,
        ].join('\n'),
      ),
    );
    expect(integrityProblems(lock)).toEqual([]);
  });
});

describe('the committed bun.lock', () => {
  it('has an integrity hash on every registry entry', () => {
    const lock = parseBunLock(readFileSync(new URL('../../../bun.lock', import.meta.url), 'utf8'));
    expect(integrityProblems(lock)).toEqual([]);
  });
});
