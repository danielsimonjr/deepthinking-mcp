/**
 * The UML utilities export no builder that no source file calls.
 *
 * `generateClassDiagram` and `generateComponentDiagram` in
 * `src/export/visual/utils/uml.ts` had no caller under `src/` or the tests.
 * The package exports do not reach `utils/uml.ts`, so no client could call
 * them. This test fails when either builder returns.
 */

import { describe, it, expect } from 'vitest';
import * as uml from '../../../src/export/visual/utils/uml.js';

describe('UML utilities', () => {
  it.each(['generateClassDiagram', 'generateComponentDiagram'])('do not export %s', (name) => {
    expect(name in uml).toBe(false);
  });

  it('keep the builders that the mode exporters call', () => {
    expect(typeof uml.generateUmlDiagram).toBe('function');
    expect(typeof uml.generateActivityDiagram).toBe('function');
    expect(typeof uml.generateStateDiagram).toBe('function');
  });
});
