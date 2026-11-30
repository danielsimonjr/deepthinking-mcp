/**
 * The effect text of a causal intervention reaches the exporters.
 *
 * The tool schema declares an intervention as `{ node, value, effect }`. The effect is free text
 * and carries no confidence. ExportService (markdown) and LaTeXExporter show it, and show no confidence
 * for it.
 */

import { describe, it, expect } from 'vitest';
import { SessionManager } from '../../../src/session/manager.js';
import { ThoughtFactory } from '../../../src/services/ThoughtFactory.js';
import { ExportService } from '../../../src/services/ExportService.js';
import { LaTeXExporter } from '../../../src/export/visual/utils/latex.js';
import type { ThinkingToolInput } from '../../../src/tools/thinking.js';

const EFFECT = 'Smoking rate falls by half';

const exportAs = async (format: 'markdown' | 'latex', interventions: unknown[]): Promise<string> => {
  const manager = new SessionManager();
  const created = await manager.createSession();
  const thought = new ThoughtFactory().createThought(
    {
      thought: 'Test an intervention',
      thoughtNumber: 1,
      totalThoughts: 1,
      nextThoughtNeeded: false,
      mode: 'causal',
      nodes: [{ id: 'tax', name: 'Tax', type: 'cause' }],
      edges: [],
      interventions,
    } as unknown as ThinkingToolInput,
    created.id,
  );
  await manager.addThought(created.id, thought);
  const session = (await manager.getSession(created.id))!;
  return format === 'latex' ? new LaTeXExporter().export(session) : new ExportService().exportSession(session, format);
};

describe('causal intervention effect text in exports', () => {
  for (const format of ['markdown', 'latex'] as const) {
    it(`${format} shows the effect text, with no confidence and no undefined or NaN`, async () => {
      const out = await exportAs(format, [{ node: 'tax', value: 'raise', effect: EFFECT }]);
      expect(out).toContain(EFFECT);
      expect(out).not.toMatch(/undefined|NaN|confidence/);
    });

    it(`${format} stays clean for an intervention with no effect`, async () => {
      const out = await exportAs(format, [{ node: 'tax', value: 'raise' }]);
      expect(out).not.toMatch(/undefined|NaN|confidence/);
    });
  }

  it('latex still shows a confidence that the client sent', async () => {
    const out = await exportAs('latex', [
      {
        nodeId: 'tax',
        action: 'raise',
        expectedEffects: [{ nodeId: 'tax', expectedChange: 'drops', confidence: 0.5 }],
      },
    ]);
    expect(out).toContain('confidence: 50');
  });

  it('latex omits the confidence of an expected effect that has none', async () => {
    const out = await exportAs('latex', [
      {
        nodeId: 'tax',
        action: 'raise',
        expectedEffects: [{ nodeId: 'tax', expectedChange: 'drops' }],
      },
    ]);
    expect(out).toContain('drops');
    expect(out).not.toMatch(/undefined|NaN|confidence/);
  });
});
