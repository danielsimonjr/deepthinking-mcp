/**
 * The specialized handlers are the one source of mode names and descriptions.
 *
 * `registerAllHandlers` registers a specialized handler for every mode, so the
 * generic handler never answers a tool call for a known mode. It kept a second
 * table of names and descriptions, and that table drifted from the handlers
 * (the Shannon description). The generic handler now names a mode by its value.
 */

import { describe, it, expect } from 'vitest';
import { GenericModeHandler } from '../../../../src/modes/handlers/GenericModeHandler.js';
import { getRegistry, registerAllHandlers } from '../../../../src/modes/index.js';
import { ThinkingMode } from '../../../../src/types/core.js';

const allModes = Object.values(ThinkingMode).filter((v) => typeof v === 'string') as ThinkingMode[];

describe('mode names have one source', () => {
  it('registers a specialized handler for every mode', () => {
    registerAllHandlers();
    const registry = getRegistry();
    const missing = allModes.filter((mode) => !registry.hasSpecializedHandler(mode));
    expect(missing).toEqual([]);
  });

  it.each(allModes)('the generic handler names %s by its value', (mode) => {
    const handler = new GenericModeHandler(mode);
    expect(handler.modeName).toBe(mode);
    expect(handler.description).toBe(`Generic handler for the ${mode} mode`);
  });
});
