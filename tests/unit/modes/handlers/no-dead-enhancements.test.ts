/**
 * A handler declares no per-thought enhancements member.
 *
 * No request path reads such a member, so a declaration would be code that
 * nothing reaches. The advisory data that a response carries comes from
 * `validation`, `proofAnalysis` and the analysis fields, which the session
 * and the response builder attach. This test fails when the member or its
 * type returns without a caller.
 */

import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { registerAllHandlers } from '../../../../src/modes/index.js';
import { getRegistry } from '../../../../src/modes/registry.js';
import { ThinkingMode } from '../../../../src/types/core.js';

const SRC = join(__dirname, '../../../../src');
const MEMBER = ['get', 'Enhancements'].join('');
const TYPE = ['Mode', 'Enhancements'].join('');

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return path.endsWith('.ts') ? [path] : [];
  });

describe('handlers declare no enhancements member', () => {
  it('no file under src names the member or its type', () => {
    const hits = sourceFiles(SRC).filter((file) => {
      const text = readFileSync(file, 'utf8');
      return text.includes(MEMBER) || text.includes(TYPE);
    });
    expect(hits).toEqual([]);
  });

  it('no registered handler has the member', () => {
    registerAllHandlers();
    const registry = getRegistry();
    const withMember = Object.values(ThinkingMode).filter(
      (mode) => MEMBER in registry.getHandler(mode),
    );
    expect(withMember).toEqual([]);
  });
});
