/**
 * Pins the removal of nine builder classes that no code under `src/` constructed.
 * The five builders that the mode exporters use stay.
 */
import { describe, it, expect } from 'vitest';
import * as utils from '../../../../../src/export/visual/utils/index.js';

describe('visual utils builder classes', () => {
  it.each([
    'GraphMLBuilder',
    'SVGBuilder',
    'SVGGroupBuilder',
    'TikZBuilder',
    'UMLBuilder',
    'HTMLDocBuilder',
    'MarkdownBuilder',
    'ModelicaBuilder',
    'JSONExportBuilder',
  ])('does not export %s', (name) => {
    expect(name in utils).toBe(false);
  });

  it.each([
    'DOTGraphBuilder',
    'MermaidGraphBuilder',
    'MermaidGanttBuilder',
    'MermaidStateDiagramBuilder',
    'ASCIIDocBuilder',
    'LaTeXExporter',
  ])('still exports %s', (name) => {
    expect(name in utils).toBe(true);
  });
});
