/**
 * getModeStatus().supportedThoughtTypes must come from the handler that
 * serves the mode, not from a separate table in the registry.
 */

import { describe, it, expect } from 'vitest';
import { ModeHandlerRegistry } from '../../../src/modes/registry.js';
import { ThinkingMode } from '../../../src/types/core.js';
import { registerAllHandlers } from '../../../src/modes/index.js';

registerAllHandlers();
const registry = ModeHandlerRegistry.getInstance();
const modes = Object.values(ThinkingMode).filter(
  (v) => typeof v === 'string',
) as ThinkingMode[];

describe('ModeHandlerRegistry supportedThoughtTypes', () => {
  it('reports the mathematics handler list', () => {
    const status = registry.getModeStatus(ThinkingMode.MATHEMATICS);
    expect(status.supportedThoughtTypes).toContain('axiom_definition');
    expect(status.supportedThoughtTypes).not.toContain('problem_definition');
  });

  it.each(modes)('%s: every reported type is accepted by the handler', (mode) => {
    const handler = registry.getHandler(mode);
    const reported = registry.getModeStatus(mode).supportedThoughtTypes;
    expect(reported).toEqual(
      handler.supportedThoughtTypes ? [...handler.supportedThoughtTypes] : undefined,
    );
    if (reported && handler.supportsThoughtType) {
      for (const t of reported) {
        expect(handler.supportsThoughtType(t), t).toBe(true);
      }
      expect(handler.supportsThoughtType('no_such_thought_type')).toBe(false);
    }
  });
});

describe('registry coverage of handler lists', () => {
  it('reports a list for every handler that keeps one', () => {
    const withList = modes.filter((m) => registry.getModeStatus(m).supportedThoughtTypes);
    // 29 handlers keep a field list and Mathematics and Physics a module list.
    expect(withList.length).toBeGreaterThanOrEqual(31);
  });
});
