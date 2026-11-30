/**
 * Integration Tests for Visual Export Builders (Phase 13 Sprint 4)
 *
 * These tests demonstrate real-world usage patterns for the fluent builder APIs,
 * showing how they can be used to refactor existing visual exporter code.
 */

import { describe, it, expect } from 'vitest';
import {
  // Graph builders
  DOTGraphBuilder,
  MermaidGraphBuilder,
} from '../../../../src/export/visual/utils/index.js';
import {
  // Visual format builders
  ASCIIDocBuilder,
} from '../../../../src/export/visual/utils/ascii.js';

describe('Builder Integration Tests', () => {
  // ============================================================================
  // DOTGraphBuilder Integration
  // ============================================================================
  describe('DOTGraphBuilder - Real-world usage patterns', () => {
    it('should build a sequential reasoning flow diagram', () => {
      const thoughts = [
        { id: 'step1', content: 'Identify problem' },
        { id: 'step2', content: 'Analyze causes' },
        { id: 'step3', content: 'Propose solution' },
        { id: 'step4', content: 'Evaluate outcome' },
      ];

      const builder = new DOTGraphBuilder()
        .setGraphName('SequentialReasoning')
        .setRankDir('LR');

      // Add nodes for each thought
      thoughts.forEach((thought, index) => {
        builder.addNode({
          id: thought.id,
          label: thought.content,
          shape: index === 0 ? 'ellipse' : index === thoughts.length - 1 ? 'doubleoctagon' : 'box',
          color: index === 0 ? 'lightblue' : index === thoughts.length - 1 ? 'lightgreen' : 'white',
        });
      });

      // Add edges between consecutive thoughts
      for (let i = 0; i < thoughts.length - 1; i++) {
        builder.addEdge({
          source: thoughts[i].id,
          target: thoughts[i + 1].id,
          label: `step ${i + 1}`,
        });
      }

      const result = builder.render();

      expect(result).toContain('digraph SequentialReasoning');
      expect(result).toContain('rankdir=LR');
      expect(result).toContain('step1');
      expect(result).toContain('step4');
      expect(result).toContain('->');
    });

    it('should build a causal network with subgraphs', () => {
      const builder = new DOTGraphBuilder()
        .setGraphName('CausalNetwork')
        .setRankDir('TB')
        .addSubgraph({
          id: 'causes',
          label: 'Root Causes',
          nodes: ['cause1', 'cause2'],
          style: { fillcolor: 'lightpink' },
        })
        .addSubgraph({
          id: 'effects',
          label: 'Effects',
          nodes: ['effect1', 'effect2'],
          style: { fillcolor: 'lightblue' },
        })
        .addNode({ id: 'cause1', label: 'Root Cause 1' })
        .addNode({ id: 'cause2', label: 'Root Cause 2' })
        .addNode({ id: 'effect1', label: 'Effect 1' })
        .addNode({ id: 'effect2', label: 'Effect 2' })
        .addEdge({ source: 'cause1', target: 'effect1', label: 'leads to' })
        .addEdge({ source: 'cause2', target: 'effect2', label: 'causes' });

      const result = builder.render();

      expect(result).toContain('cluster_causes');
      expect(result).toContain('cluster_effects');
      expect(result).toContain('Root Causes');
      expect(result).toContain('Effects');
    });
  });

  // ============================================================================
  // MermaidGraphBuilder Integration
  // ============================================================================
  describe('MermaidGraphBuilder - Real-world usage patterns', () => {
    it('should build a Bayesian reasoning flow', () => {
      const builder = new MermaidGraphBuilder()
        .setDirection('TD')
        .addNode({ id: 'prior', label: 'Prior P(H) = 0.3', shape: 'stadium' })
        .addNode({ id: 'evidence', label: 'Evidence E', shape: 'rectangle' })
        .addNode({ id: 'likelihood', label: 'P(E|H) = 0.8', shape: 'rectangle' })
        .addNode({ id: 'posterior', label: 'Posterior P(H|E) = 0.63', shape: 'stadium' })
        .addEdge({ source: 'prior', target: 'posterior', style: 'arrow' })
        .addEdge({ source: 'evidence', target: 'likelihood', style: 'arrow' })
        .addEdge({ source: 'likelihood', target: 'posterior', style: 'arrow' });

      const result = builder.render();

      expect(result).toContain('graph TD');
      expect(result).toContain('prior');
      expect(result).toContain('posterior');
      expect(result).toContain('-->');
    });

    it('should build a workflow with subgraphs', () => {
      const builder = new MermaidGraphBuilder()
        .setDirection('LR')
        .addSubgraph('input', 'Input Processing', ['read', 'validate'])
        .addSubgraph('output', 'Output Generation', ['transform', 'write'])
        .addNode({ id: 'read', label: 'Read Data', shape: 'rectangle' })
        .addNode({ id: 'validate', label: 'Validate', shape: 'diamond' })
        .addNode({ id: 'transform', label: 'Transform', shape: 'rectangle' })
        .addNode({ id: 'write', label: 'Write Output', shape: 'stadium' })
        .addEdge({ source: 'read', target: 'validate', style: 'arrow' })
        .addEdge({ source: 'validate', target: 'transform', style: 'arrow' })
        .addEdge({ source: 'transform', target: 'write', style: 'arrow' });

      const result = builder.render();

      expect(result).toContain('subgraph input');
      expect(result).toContain('subgraph output');
      expect(result).toContain('Input Processing');
    });
  });

  // ============================================================================
  // ASCIIDocBuilder Integration
  // ============================================================================
  describe('ASCIIDocBuilder - Real-world usage patterns', () => {
    it('should build a reasoning summary document', () => {
      const builder = new ASCIIDocBuilder()
        .addHeader('Reasoning Analysis Report')
        .addSection('Summary')
        .addText('This document summarizes the reasoning process and conclusions.')
        .addSection('Key Findings')
        .addBulletList([
          'Finding 1: Primary cause identified',
          'Finding 2: Secondary effects observed',
          'Finding 3: Mitigation strategy proposed',
        ]);

      const result = builder.render();

      expect(result).toContain('Reasoning Analysis Report');
      expect(result).toContain('Summary');
      expect(result).toContain('Key Findings');
      expect(result).toContain('Finding 1');
    });
  });

  // ============================================================================
  // Error Handling Tests
  // ============================================================================
  describe('Builder error handling', () => {
    it('DOTGraphBuilder should handle empty graph gracefully', () => {
      const builder = new DOTGraphBuilder();
      const result = builder.render();
      expect(result).toContain('digraph');
      expect(result).toContain('}');
    });

    it('DOTGraphBuilder should handle nodes with special characters in IDs', () => {
      const builder = new DOTGraphBuilder()
        .addNode({ id: 'node-with-dashes', label: 'Test' })
        .addNode({ id: 'node_with_underscores', label: 'Test 2' })
        .addNode({ id: 'node123', label: 'Test 3' });

      const result = builder.render();
      expect(result).toContain('node-with-dashes');
      expect(result).toContain('node_with_underscores');
    });

    it('MermaidGraphBuilder should handle empty graph gracefully', () => {
      const builder = new MermaidGraphBuilder();
      const result = builder.render();
      expect(result).toContain('graph');
    });

    it('DOTGraphBuilder should track node and edge counts accurately', () => {
      const builder = new DOTGraphBuilder()
        .addNode({ id: 'a', label: 'A' })
        .addNode({ id: 'b', label: 'B' })
        .addNode({ id: 'c', label: 'C' })
        .addEdge({ source: 'a', target: 'b' })
        .addEdge({ source: 'b', target: 'c' });

      expect(builder.nodeCount).toBe(3);
      expect(builder.edgeCount).toBe(2);
    });

    it('ASCIIDocBuilder should handle empty document gracefully', () => {
      const builder = new ASCIIDocBuilder();
      const result = builder.render();
      expect(typeof result).toBe('string');
    });

  });

  // ============================================================================
  // Builder Chaining and Composition Patterns
  // ============================================================================
  describe('Builder composition patterns', () => {
    it('should demonstrate builder reuse with clear()', () => {
      const builder = new DOTGraphBuilder()
        .setGraphName('Graph1')
        .addNode({ id: 'a', label: 'Node A' });

      const result1 = builder.render();
      expect(result1).toContain('Graph1');

      builder.clear();
      builder.setGraphName('Graph2').addNode({ id: 'b', label: 'Node B' });

      const result2 = builder.render();
      expect(result2).toContain('Graph2');
      expect(result2).not.toContain('Graph1');
      expect(result2).not.toContain('Node A');
    });

    it('should demonstrate builder reset with separate instances', () => {
      const config = { direction: 'LR' as const };

      const builder1 = new MermaidGraphBuilder()
        .setDirection(config.direction)
        .addNode({ id: 'a', label: 'Start' });

      const builder2 = new MermaidGraphBuilder()
        .setDirection(config.direction)
        .addNode({ id: 'z', label: 'End' });

      expect(builder1.render()).toContain('Start');
      expect(builder2.render()).toContain('End');
      expect(builder1.render()).not.toContain('End');
    });
  });
});
