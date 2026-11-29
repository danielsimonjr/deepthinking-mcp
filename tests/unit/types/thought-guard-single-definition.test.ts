/**
 * Each `isXThought` guard has one definition, in `src/types/core.ts`.
 *
 * A mode file under `src/types/modes/` and the barrel `src/types/index.ts`
 * may export a guard, but only as a re-export of the core function. Two
 * definitions can give two answers for one thought, and the import path then
 * decides the answer.
 */

import { describe, it, expect } from 'vitest';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import * as core from '../../../src/types/core.js';
import * as barrel from '../../../src/types/index.js';

const MODES_DIR = join(__dirname, '../../../src/types/modes');
const GUARD_NAME = /^is[A-Z][A-Za-z]*Thought$/;
const coreGuards = Object.keys(core).filter((name) => GUARD_NAME.test(name));

const thoughtOfMode = (mode: string) =>
  ({
    id: 'id',
    sessionId: 'session',
    thoughtNumber: 1,
    totalThoughts: 1,
    content: 'content',
    timestamp: new Date(),
    mode,
    nextThoughtNeeded: false,
  }) as core.Thought;

describe('one definition per thought guard', () => {
  it('core.ts defines a guard for every ThinkingMode', () => {
    expect(coreGuards.length).toBe(Object.values(core.ThinkingMode).length);
  });

  it('the barrel exports the core function for every guard', () => {
    for (const name of coreGuards) {
      expect((barrel as Record<string, unknown>)[name], name).toBe(
        (core as Record<string, unknown>)[name],
      );
    }
  });

  it('a mode file exports a guard only as the core function', async () => {
    const files = readdirSync(MODES_DIR).filter((f) => f.endsWith('.ts'));
    let checked = 0;
    for (const file of files) {
      const mod = await import(pathToFileURL(join(MODES_DIR, file)).href);
      for (const name of Object.keys(mod).filter((n) => GUARD_NAME.test(n))) {
        expect(mod[name], `${file}: ${name}`).toBe(
          (core as Record<string, unknown>)[name],
        );
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(0);
  });

  it('every import path gives the same answer for every mode', () => {
    const modes = Object.values(core.ThinkingMode);
    for (const name of coreGuards) {
      const a = (core as Record<string, (t: core.Thought) => boolean>)[name];
      const b = (barrel as Record<string, (t: core.Thought) => boolean>)[name];
      for (const mode of modes) {
        expect(b(thoughtOfMode(mode)), `${name}(${mode})`).toBe(
          a(thoughtOfMode(mode)),
        );
      }
    }
  });
});
