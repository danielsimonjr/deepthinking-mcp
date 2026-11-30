/**
 * Snapshot Tests for Mode Visual Exporters (Phase 13 Sprint 4)
 *
 * These tests validate the structure of outputs from mode exporters
 * without requiring full thought fixtures.
 */

import { describe, it, expect } from 'vitest';
import {
  // Graph builders
  DOTGraphBuilder,
  MermaidGraphBuilder,
} from '../../../../src/export/visual/utils/index.js';
import {
  ASCIIDocBuilder,
} from '../../../../src/export/visual/utils/ascii.js';

// ============================================================================
// Snapshot Tests - DOT Builder Output
// ============================================================================

describe('DOT Builder Output Snapshots', () => {
  it('should generate consistent DOT output for sequential flow', () => {
    const result = new DOTGraphBuilder()
      .setGraphName('SequentialFlow')
      .setRankDir('LR')
      .addNode({ id: 'step1', label: 'Identify Problem', shape: 'ellipse', color: 'lightblue' })
      .addNode({ id: 'step2', label: 'Analyze', shape: 'box' })
      .addNode({ id: 'step3', label: 'Solve', shape: 'box' })
      .addNode({ id: 'step4', label: 'Verify', shape: 'doubleoctagon', color: 'lightgreen' })
      .addEdge({ source: 'step1', target: 'step2' })
      .addEdge({ source: 'step2', target: 'step3' })
      .addEdge({ source: 'step3', target: 'step4' })
      .render();

    expect(result).toContain('digraph SequentialFlow');
    expect(result).toContain('rankdir=LR');
    expect(result).toContain('step1');
    expect(result).toContain('->');
    expect(result).toMatchSnapshot();
  });

  it('should generate consistent DOT output with subgraphs', () => {
    const result = new DOTGraphBuilder()
      .setGraphName('CausalNetwork')
      .addSubgraph({
        id: 'cluster_causes',
        label: 'Causes',
        nodes: ['c1', 'c2'],
        style: { fillcolor: 'lightpink' },
      })
      .addNode({ id: 'c1', label: 'Cause 1' })
      .addNode({ id: 'c2', label: 'Cause 2' })
      .addNode({ id: 'e1', label: 'Effect' })
      .addEdge({ source: 'c1', target: 'e1' })
      .addEdge({ source: 'c2', target: 'e1' })
      .render();

    expect(result).toContain('subgraph');
    expect(result).toContain('Causes');
    expect(result).toContain('c1');
    expect(result).toContain('e1');
  });
});

// ============================================================================
// Snapshot Tests - Mermaid Builder Output
// ============================================================================

describe('Mermaid Builder Output Snapshots', () => {
  it('should generate consistent Mermaid flowchart', () => {
    const result = new MermaidGraphBuilder()
      .setDirection('TD')
      .addNode({ id: 'a', label: 'Start', shape: 'stadium' })
      .addNode({ id: 'b', label: 'Process', shape: 'rectangle' })
      .addNode({ id: 'c', label: 'Decision', shape: 'diamond' })
      .addNode({ id: 'd', label: 'End', shape: 'stadium' })
      .addEdge({ source: 'a', target: 'b', style: 'arrow' })
      .addEdge({ source: 'b', target: 'c', style: 'arrow' })
      .addEdge({ source: 'c', target: 'd', label: 'yes', style: 'arrow' })
      .render();

    expect(result).toContain('graph TD');
    expect(result).toContain('-->');
    expect(result).toMatchSnapshot();
  });
});

// ============================================================================
// Cross-Builder Consistency Tests
// ============================================================================

describe('Cross-Builder Format Consistency', () => {
  const testNodes = [
    { id: 'a', label: 'Node A' },
    { id: 'b', label: 'Node B' },
    { id: 'c', label: 'Node C' },
  ];
  const testEdges = [
    { source: 'a', target: 'b' },
    { source: 'b', target: 'c' },
  ];

  it('should produce DOT with correct node count', () => {
    const builder = new DOTGraphBuilder();
    testNodes.forEach(n => builder.addNode(n));
    testEdges.forEach(e => builder.addEdge(e));

    expect(builder.nodeCount).toBe(3);
    expect(builder.edgeCount).toBe(2);
  });

  it('should produce Mermaid with correct structure', () => {
    const builder = new MermaidGraphBuilder();
    testNodes.forEach(n => builder.addNode({ ...n, shape: 'rectangle' }));
    testEdges.forEach(e => builder.addEdge({ ...e, style: 'arrow' }));

    const result = builder.render();
    expect(result).toContain('Node A');
    expect(result).toContain('Node B');
    expect(result).toContain('Node C');
  });

});
