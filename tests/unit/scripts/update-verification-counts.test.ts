import { describe, it, expect } from 'vitest';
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
