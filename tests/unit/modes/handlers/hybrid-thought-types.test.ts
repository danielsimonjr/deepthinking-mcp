/**
 * Hybrid: the stored-type check accepts the six hybrid-mode thought types
 *
 * `ExtendedThoughtType` declares six hybrid-mode thought types, but the list in
 * `src/utils/type-guards.ts` left them out. So `GenericModeHandler` in hybrid
 * mode stored "synthesis" in place of each of them. `HybridHandler`, which the
 * server registers for hybrid mode, stores `thoughtType` without the check;
 * the control case pins that.
 */

import { describe, it, expect } from 'vitest';
import { GenericModeHandler } from '../../../../src/modes/handlers/GenericModeHandler.js';
import { HybridHandler } from '../../../../src/modes/handlers/HybridHandler.js';
import { ThinkingMode } from '../../../../src/types/core.js';
import { isExtendedThoughtType } from '../../../../src/utils/type-guards.js';
import type { ThinkingToolInput } from '../../../../src/tools/thinking.js';

const TYPES = [
  'mode_selection',
  'parallel_analysis',
  'sequential_analysis',
  'convergence_check',
  'confidence_assessment',
  'mode_switching',
];

function inputFor(thoughtType: string): ThinkingToolInput {
  return {
    mode: 'hybrid',
    thought: 'combine the modes',
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    thoughtType,
  } as unknown as ThinkingToolInput;
}

describe('hybrid-mode thought types', () => {
  it.each(TYPES)('the check accepts %s', (t) => {
    expect(isExtendedThoughtType(t)).toBe(true);
  });

  it.each(TYPES)('GenericModeHandler in hybrid mode stores %s', (t) => {
    const thought = new GenericModeHandler(ThinkingMode.HYBRID).createThought(inputFor(t), 's1') as unknown as Record<string, unknown>;
    expect(thought.thoughtType).toBe(t);
  });

  it('GenericModeHandler keeps the default for an unknown type', () => {
    const thought = new GenericModeHandler(ThinkingMode.HYBRID).createThought(inputFor('not_a_type'), 's1') as unknown as Record<string, unknown>;
    expect(thought.thoughtType).toBe('synthesis');
  });

  it('control: HybridHandler already stores the hybrid type', () => {
    const thought = new HybridHandler().createThought(inputFor('mode_selection'), 's1') as unknown as Record<string, unknown>;
    expect(thought.thoughtType).toBe('mode_selection');
  });
});
