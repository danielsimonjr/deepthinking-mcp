/**
 * Guards the design facts that CLAUDE.md states, and keeps size counts out of it.
 */

import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { FULLY_IMPLEMENTED_MODES } from '../../../src/types/core.js';

const root = join(__dirname, '..', '..', '..');
const claudeMd = readFileSync(join(root, 'CLAUDE.md'), 'utf8');

describe('CLAUDE.md metrics', () => {
  it('holds no numeric metrics table', () => {
    expect(claudeMd).not.toMatch(/^\|\s*Metric\s*\|\s*Value\s*\|/m);
    expect(claudeMd).not.toMatch(/^\|\s*(TypeScript Files|Lines of Code|Total Exports|Passing Tests)\s*\|/m);
  });

  it('states the mode count that FULLY_IMPLEMENTED_MODES holds', () => {
    expect(claudeMd).toContain(`Reasoning modes: ${FULLY_IMPLEMENTED_MODES.length} (`);
  });

  it('states the handler file count in src/modes/handlers', () => {
    const files = readdirSync(join(root, 'src', 'modes', 'handlers')).filter((f) =>
      f.endsWith('Handler.ts'),
    );
    expect(claudeMd).toContain(`Mode handlers: ${files.length} files`);
  });
});

describe('CLAUDE.md facts that name the toolchain and the layout', () => {
  it('states the Node floor that package.json engines holds', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
      engines: { node: string };
    };
    const floor = pkg.engines.node.replace(/^>=\s*/, '');
    expect(claudeMd).toContain(`**Node**: >=${floor}`);
  });

  it('lists in the Key Directories tree only directories that exist under src/', () => {
    const tree = claudeMd.split('### Key Directories')[1]?.split('```')[1] ?? '';
    // Two-level entries such as "│   ├── storage/" belong to the parent printed before them.
    let parent = '';
    const missing: string[] = [];
    for (const line of tree.split('\n')) {
      const top = line.match(/^├── ([\w.-]+)\/\s/) ?? line.match(/^└── ([\w.-]+)\/\s/);
      const sub = line.match(/^│   [├└]── ([\w.-]+)\/(\s|$)/);
      if (top) {
        parent = top[1];
        if (!existsSync(join(root, 'src', parent))) missing.push(`src/${parent}`);
      } else if (sub && parent && !existsSync(join(root, 'src', parent, sub[1]))) {
        missing.push(`src/${parent}/${sub[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('does not name CallToolRequestSchema, which the SDK v2 handler replaced', () => {
    expect(claudeMd).not.toContain('CallToolRequestSchema');
  });
});
