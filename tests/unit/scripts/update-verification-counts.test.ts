import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
// @ts-expect-error - plain ES module without declarations
import { parseMismatches, applyCorrection } from '../../../scripts/update-verification-counts.mjs';

const OUTPUT = [
  'OVERVIEW.md: totalLinesOfCode claims 999 but actual is 221731',
  'ARCHITECTURE.md: totalTypeScriptFiles claims 585 but actual is 586',
  'check failed: 2 problems',
].join('\n');

const TABLE = [
  '| Claim | Value | Source |',
  '|---|---|---|',
  '| totalLinesOfCode | 999 | repo-tools map (whole repository) |',
  '| totalExports | 2095 | repo-tools map (whole repository) |',
].join('\n');

describe('update-verification-counts', () => {
  it('reads each mismatch line of the check output', () => {
    expect(parseMismatches(OUTPUT)).toEqual([
      { file: 'OVERVIEW.md', claim: 'totalLinesOfCode', actual: '221731' },
      { file: 'ARCHITECTURE.md', claim: 'totalTypeScriptFiles', actual: '586' },
    ]);
  });

  it('writes the measured value into the matching row only', () => {
    const out = applyCorrection(TABLE, 'totalLinesOfCode', '221731');
    expect(out).toContain('| totalLinesOfCode | 221731 | repo-tools map (whole repository) |');
    expect(out).toContain('| totalExports | 2095 |');
  });

  it('returns null when the document has no row for the claim', () => {
    expect(applyCorrection(TABLE, 'orphanedFiles', '12')).toBeNull();
  });
});

describe('update-verification-counts: no stray rows', () => {
  it('changes only the matching line and never touches a glued row on line 1', () => {
    const doc = `| totalExports | 1 || totalLinesOfCode | 2 |# Title\n\n${TABLE}\n`;
    const out = applyCorrection(doc, 'totalExports', '2097') as string;
    const before = doc.split('\n');
    const after = out.split('\n');
    expect(after).toHaveLength(before.length);
    expect(after[0]).toBe(before[0]);
    expect(after.filter((l, i) => l !== before[i])).toHaveLength(1);
  });

  it('keeps each document title on line 1 of the architecture documents', () => {
    const dir = join(__dirname, '../../../docs/architecture');
    for (const f of readdirSync(dir).filter((n) => n.endsWith('.md'))) {
      expect(readFileSync(join(dir, f), 'utf8').split('\n')[0], f).not.toMatch(/^\|/);
    }
  });
});
