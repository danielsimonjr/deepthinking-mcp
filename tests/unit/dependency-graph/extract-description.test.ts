/**
 * The dependency-graph generator names a module by its FILE comment: a
 * comment before the first statement. A doc comment on a later declaration
 * describes that declaration, not the file.
 */

import { describe, it, expect } from 'vitest';
import { extractDescription } from '../../../tools/create-dependency-graph/src/scanner.js';

describe('extractDescription', () => {
  it('takes the file comment before the first import', () => {
    const src = '/**\n * The file.\n */\n\nimport { a } from "a";\n';
    expect(extractDescription(src)).toBe('The file.');
  });

  it('skips a shebang line', () => {
    const src = '#!/usr/bin/env node\n/**\n * Entry.\n */\nimport x from "x";\n';
    expect(extractDescription(src)).toBe('Entry.');
  });

  it('ignores a doc comment on a declaration after the imports', () => {
    const src =
      '#!/usr/bin/env node\n\nimport { a } from "a";\n\n// Import package.json\nconst x = 1;\n\n/**\n * The protocol revision this server actually implements.\n */\nexport const V = a;\n';
    expect(extractDescription(src)).toBeNull();
  });

  it('takes a single-line file comment before the first statement', () => {
    expect(extractDescription('// Helpers.\nexport const a = 1;\n')).toBe('Helpers.');
  });
});
