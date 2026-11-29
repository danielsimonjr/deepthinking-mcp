/**
 * The LaTeX-Mermaid integrator is not part of the source tree.
 *
 * `LatexMermaidIntegrator` had no caller under `src/`: only the `export *`
 * barrel and its own tests named it, and its `convertMermaidToTikZ` returned a
 * placeholder picture. No tool or exporter reached it. This test fails when
 * the class or its file returns.
 */

import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SRC = join(__dirname, '../../../src');

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return path.endsWith('.ts') ? [path] : [];
  });

describe('LaTeX-Mermaid integrator', () => {
  it('has no file under src', () => {
    expect(
      existsSync(join(SRC, 'export/visual/utils/latex-mermaid-integration.ts')),
    ).toBe(false);
  });

  it('is not named by any file under src', () => {
    const hits = sourceFiles(SRC).filter((file) => {
      const text = readFileSync(file, 'utf8');
      return (
        text.includes('LatexMermaidIntegrator') ||
        text.includes('latex-mermaid-integration')
      );
    });
    expect(hits).toEqual([]);
  });
});
