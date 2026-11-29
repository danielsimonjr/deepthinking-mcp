/**
 * Guards the design facts that CLAUDE.md states, and keeps size counts out of it.
 */

import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { FULLY_IMPLEMENTED_MODES } from '../../../src/types/core.js';

const root = join(__dirname, '..', '..', '..');
const claudeMd = readFileSync(join(root, 'CLAUDE.md'), 'utf8');

describe('CLAUDE.md metrics', () => {
  it('holds no numeric metrics table', () => {
    expect(claudeMd).not.toMatch(/^\|\s*Metric\s*\|\s*Value\s*\|/m);
    expect(claudeMd).not.toMatch(/^\|\s*(TypeScript Files|Lines of Code|Total Exports|Passing Tests)\s*\|/m);
  });

  it('states the mode count that FULLY_IMPLEMENTED_MODES holds', () => {
    expect(claudeMd).toContain(`Reasoning modes: ${FULLY_IMPLEMENTED_MODES.length} (`);
  });

  it('states the handler file count in src/modes/handlers', () => {
    const files = readdirSync(join(root, 'src', 'modes', 'handlers')).filter((f) =>
      f.endsWith('Handler.ts'),
    );
    expect(claudeMd).toContain(`Mode handlers: ${files.length} files`);
  });
});
