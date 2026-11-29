/**
 * Direct tests for `src/session/SessionMetricsCalculator.ts`.
 *
 * `SessionManager` tests reach the calculator only through `addThought`.
 * These tests pin the counters and the mode-specific metrics directly.
 */

import { describe, it, expect } from 'vitest';
import { SessionMetricsCalculator } from '../../../src/session/SessionMetricsCalculator.js';

const calc = new SessionMetricsCalculator();

function sessionWith(thoughts: any[]): any {
  return {
    thoughts,
    createdAt: new Date(1_000),
    updatedAt: new Date(4_000),
    metrics: calc.initializeMetrics(),
  };
}

describe('SessionMetricsCalculator', () => {
  it('initializeMetrics returns zeroed counters and a new object each call', () => {
    const m = calc.initializeMetrics();
    expect(m.totalThoughts).toBe(0);
    expect(m.thoughtsByType).toEqual({});
    expect(m.revisionCount).toBe(0);
    expect(m.customMetrics.size).toBe(0);
    expect(calc.initializeMetrics()).not.toBe(m);
  });

  it('counts thoughts by mode, revisions, time spent and dependency depth', () => {
    const t1 = { mode: 'sequential', dependencies: ['a'] };
    const t2 = { mode: 'sequential', isRevision: true, dependencies: ['a', 'b', 'c'] };
    const t3 = { mode: 'shannon', dependencies: ['a'] };
    const s = sessionWith([t1, t2, t3]);
    for (const t of [t1, t2, t3]) calc.updateMetrics(s, t as any);
    expect(s.metrics.totalThoughts).toBe(3);
    expect(s.metrics.thoughtsByType).toEqual({ sequential: 2, shannon: 1 });
    expect(s.metrics.revisionCount).toBe(1);
    expect(s.metrics.timeSpent).toBe(3_000);
    expect(s.metrics.dependencyDepth).toBe(3);
  });

  it('keeps a running average of numeric uncertainty and skips thoughts without one', () => {
    const s = sessionWith([]);
    calc.updateMetrics(s, { mode: 'hybrid', uncertainty: 0.2 } as any);
    calc.updateMetrics(s, { mode: 'hybrid' } as any);
    calc.updateMetrics(s, { mode: 'hybrid', uncertainty: 0.6 } as any);
    expect(s.metrics.averageUncertainty).toBeCloseTo(0.4);
  });

  it('records temporal metrics only for temporal thoughts', () => {
    const s = sessionWith([]);
    calc.updateMetrics(s, {
      mode: 'temporal',
      events: [{}, {}],
      timeline: { timeUnit: 'days' },
      relations: [{ relationType: 'causes' }, { relationType: 'before' }],
      constraints: [{}],
      intervals: [{}, {}, {}],
    } as any);
    expect(Object.fromEntries(s.metrics.customMetrics)).toEqual({
      totalEvents: 2,
      timelineUnit: 'days',
      causalRelations: 1,
      temporalConstraints: 1,
      timeIntervals: 3,
    });
    const other = sessionWith([]);
    calc.updateMetrics(other, { mode: 'sequential', events: [{}] } as any);
    expect(other.metrics.customMetrics.size).toBe(0);
  });

  it('records game-theory metrics and counts mixed strategies', () => {
    const s = sessionWith([]);
    calc.updateMetrics(s, {
      mode: 'gametheory',
      players: [{}, {}],
      strategies: [{ isPure: true }, { isPure: false }, { isPure: false }],
      nashEquilibria: [{}],
    } as any);
    expect(s.metrics.customMetrics.get('numPlayers')).toBe(2);
    expect(s.metrics.customMetrics.get('totalStrategies')).toBe(3);
    expect(s.metrics.customMetrics.get('mixedStrategies')).toBe(2);
    expect(s.metrics.customMetrics.get('nashEquilibria')).toBe(1);
  });

  it('records evidential metrics and averages evidence reliability', () => {
    const s = sessionWith([]);
    calc.updateMetrics(s, {
      mode: 'evidential',
      hypotheses: [{}],
      evidence: [{ reliability: 0.5 }, { reliability: 1 }],
      combinedBelief: { conflictMass: 0.25 },
      decisions: [{}, {}],
    } as any);
    expect(s.metrics.customMetrics.get('totalHypotheses')).toBe(1);
    expect(s.metrics.customMetrics.get('totalEvidence')).toBe(2);
    expect(s.metrics.customMetrics.get('avgEvidenceReliability')).toBeCloseTo(0.75);
    expect(s.metrics.customMetrics.get('hasCombinedBelief')).toBe(true);
    expect(s.metrics.customMetrics.get('conflictMass')).toBe(0.25);
    expect(s.metrics.customMetrics.get('decisions')).toBe(2);
  });

  it('copies the validation cache statistics into the session', () => {
    const s = sessionWith([]);
    calc.updateMetrics(s, { mode: 'hybrid' } as any);
    for (const k of ['hits', 'misses', 'hitRate', 'size', 'maxSize']) {
      expect(typeof s.metrics.cacheStats[k], k).toBe('number');
    }
  });
});
