/**
 * `MultiModalAnalyzer.analyzeFlow().adaptability` stays in [0, 1].
 *
 * Adaptability is half mode diversity and half transition quality. Mode
 * diversity is the number of distinct modes in the session divided by the
 * number of `ThinkingMode` members. A fixed divisor smaller than the mode
 * count lets diversity pass 1, and adaptability then passes 1 too.
 */

import { describe, it, expect } from 'vitest';
import { MultiModalAnalyzer } from '../../../src/taxonomy/multi-modal-analyzer.js';
import { ThinkingMode } from '../../../src/types/core.js';

const ALL_MODES = Object.values(ThinkingMode);

function sessionOf(modes: string[]): any {
  return {
    id: 's',
    title: 't',
    mode: modes[0],
    thoughts: modes.map((mode, i) => ({
      thoughtNumber: i + 1,
      totalThoughts: modes.length,
      nextThoughtNeeded: i < modes.length - 1,
      content: `step ${i + 1}`,
      mode,
    })),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

describe('MultiModalAnalyzer adaptability', () => {
  it('stays at or below 1 when a session uses every mode', () => {
    const flow = new MultiModalAnalyzer().analyzeFlow(sessionOf(ALL_MODES));
    expect(flow.transitions.length).toBeGreaterThan(0);
    // Diversity is 1 here, so adaptability is 0.5 + 0.5 * transition quality.
    expect(flow.adaptability).toBeGreaterThanOrEqual(0.5);
    expect(flow.adaptability).toBeLessThanOrEqual(1);
  });

  it('scales diversity by the ThinkingMode count', () => {
    const two = new MultiModalAnalyzer().analyzeFlow(sessionOf(['sequential', 'mathematics']));
    const all = new MultiModalAnalyzer().analyzeFlow(sessionOf(ALL_MODES));
    const quality = (f: any) =>
      f.transitions.filter((t: any) => t.effectiveness > 0.7).length / f.transitions.length;
    expect(two.adaptability).toBeCloseTo((2 / ALL_MODES.length) * 0.5 + quality(two) * 0.5);
    expect(all.adaptability).toBeCloseTo(0.5 + quality(all) * 0.5);
  });
});
