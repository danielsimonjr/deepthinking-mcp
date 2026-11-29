/**
 * The causal-graph algorithm folder is not part of the source tree.
 *
 * `src/modes/causal/graph/` held centrality, d-separation, intervention and
 * graph-utility algorithms. No file under `src/` imported them, and no tool,
 * handler or answer reached them, so they were code that only tests ran.
 * `CausalHandler` reads the causal graph through `causal-fields.ts`. This test
 * fails when the folder returns without an importer.
 */

import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SRC = join(__dirname, '../../../src');
const FOLDER = ['modes', 'causal', 'graph'].join('/');

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return path.endsWith('.ts') ? [path] : [];
  });

describe('causal-graph algorithm folder', () => {
  it('is absent from src', () => {
    expect(existsSync(join(SRC, FOLDER))).toBe(false);
  });

  it('no file under src imports from it', () => {
    const hits = sourceFiles(SRC).filter((file) =>
      readFileSync(file, 'utf8').includes(`causal/graph`),
    );
    expect(hits).toEqual([]);
  });
});
