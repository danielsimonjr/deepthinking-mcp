/**
 * Unit tests for Visual Format Builder classes (Phase 13 Sprint 2)
 * Tests the ASCIIDocBuilder fluent API
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  ASCIIDocBuilder,
  AsciiBoxStyle,
  AsciiNode,
  AsciiEdge,
  AsciiTreeNode,
  generateAsciiHeader,
  generateAsciiBox,
  generateAsciiBulletList,
  generateAsciiTable,
} from '../../../../../src/export/visual/utils/ascii.js';

// =============================================================================
// ASCIIDocBuilder Tests
// =============================================================================

describe('ASCIIDocBuilder', () => {
  let builder: ASCIIDocBuilder;

  beforeEach(() => {
    builder = new ASCIIDocBuilder();
  });

  describe('constructor and initialization', () => {
    it('should create an empty builder', () => {
      expect(builder.sectionCount).toBe(0);
      expect(builder.lineCount).toBe(0);
    });
  });

  describe('addHeader', () => {
    it('should add a header with equals underline by default', () => {
      builder.addHeader('My Title');
      const output = builder.render();
      expect(output).toContain('My Title');
      expect(output).toContain('========');
    });

    it('should support different header styles', () => {
      builder.addHeader('Double', 'double');
      const output = builder.render();
      expect(output).toContain('══════');
    });

    it('should return this for chaining', () => {
      const result = builder.addHeader('Title');
      expect(result).toBe(builder);
    });
  });

  describe('addSection', () => {
    it('should add a section header', () => {
      builder.addSection('Section Title');
      const output = builder.render();
      expect(output).toContain('Section Title:');
      expect(output).toContain('-');
    });

    it('should support icons', () => {
      builder.addSection('Section', '📋');
      const output = builder.render();
      expect(output).toContain('📋 Section:');
    });
  });

  describe('addBulletList', () => {
    it('should add a bullet list', () => {
      builder.addBulletList(['Item 1', 'Item 2', 'Item 3']);
      const output = builder.render();
      expect(output).toContain('• Item 1');
      expect(output).toContain('• Item 2');
      expect(output).toContain('• Item 3');
    });

    it('should support different bullet styles', () => {
      builder.addBulletList(['Item'], 'filledSquare');
      const output = builder.render();
      expect(output).toContain('■ Item');
    });
  });

  describe('addNumberedList', () => {
    it('should add a numbered list', () => {
      builder.addNumberedList(['First', 'Second', 'Third']);
      const output = builder.render();
      expect(output).toContain('1. First');
      expect(output).toContain('2. Second');
      expect(output).toContain('3. Third');
    });

    it('should support custom start number', () => {
      builder.addNumberedList(['Item'], undefined, 5);
      const output = builder.render();
      expect(output).toContain('5. Item');
    });
  });

  describe('addBox', () => {
    it('should add a box around content', () => {
      builder.addBox('Content');
      const output = builder.render();
      expect(output).toContain('┌');
      expect(output).toContain('┐');
      expect(output).toContain('└');
      expect(output).toContain('┘');
      expect(output).toContain('Content');
    });

    it('should support title', () => {
      builder.addBox('Content', { title: 'Box Title' });
      const output = builder.render();
      expect(output).toContain('Box Title');
    });

    it('should support different box styles', () => {
      builder.addBox('Content', { style: 'double' });
      const output = builder.render();
      expect(output).toContain('╔');
      expect(output).toContain('╗');
    });
  });

  describe('addTable', () => {
    it('should add a table', () => {
      builder.addTable(['Name', 'Age'], [['Alice', '30'], ['Bob', '25']]);
      const output = builder.render();
      expect(output).toContain('Name');
      expect(output).toContain('Age');
      expect(output).toContain('Alice');
      expect(output).toContain('30');
    });
  });

  describe('addTree', () => {
    it('should add a tree structure', () => {
      const tree: AsciiTreeNode = {
        label: 'Root',
        children: [
          { label: 'Child 1' },
          { label: 'Child 2', children: [{ label: 'Grandchild' }] },
        ],
      };
      builder.addTree(tree);
      const output = builder.render();
      expect(output).toContain('Root');
      expect(output).toContain('Child 1');
      expect(output).toContain('Child 2');
      expect(output).toContain('Grandchild');
    });
  });

  describe('addFlowDiagram', () => {
    it('should add a flow diagram', () => {
      builder.addFlowDiagram(['Step 1', 'Step 2', 'Step 3']);
      const output = builder.render();
      expect(output).toContain('Step 1');
      expect(output).toContain('Step 2');
      expect(output).toContain('Step 3');
      expect(output).toContain('↓');
    });

    it('should support horizontal direction', () => {
      builder.addFlowDiagram(['A', 'B'], 'horizontal');
      const output = builder.render();
      expect(output).toContain('→');
    });
  });

  describe('addProgressBar', () => {
    it('should add a progress bar', () => {
      builder.addProgressBar(50, 100);
      const output = builder.render();
      expect(output).toContain('[');
      expect(output).toContain(']');
      expect(output).toContain('50%');
    });
  });

  describe('addMetricsPanel', () => {
    it('should add a metrics panel', () => {
      builder.addMetricsPanel([
        { label: 'Count', value: 42 },
        { label: 'Status', value: 'OK' },
      ]);
      const output = builder.render();
      expect(output).toContain('Count');
      expect(output).toContain('42');
      expect(output).toContain('Status');
      expect(output).toContain('OK');
    });
  });

  describe('addGraph', () => {
    it('should add a graph representation', () => {
      const nodes: AsciiNode[] = [
        { id: 'a', label: 'Node A' },
        { id: 'b', label: 'Node B' },
      ];
      const edges: AsciiEdge[] = [
        { source: 'a', target: 'b' },
      ];
      builder.addGraph(nodes, edges);
      const output = builder.render();
      expect(output).toContain('Node A');
      expect(output).toContain('Node B');
      expect(output).toContain('→');
    });
  });

  describe('addText and addEmptyLine', () => {
    it('should add raw text', () => {
      builder.addText('Raw text content');
      const output = builder.render();
      expect(output).toBe('Raw text content');
    });

    it('should add empty lines', () => {
      builder.addText('Line 1').addEmptyLine(2).addText('Line 2');
      const output = builder.render();
      expect(output).toContain('Line 1');
      expect(output).toContain('Line 2');
      expect(output.split('\n').length).toBeGreaterThan(2);
    });
  });

  describe('addHorizontalRule', () => {
    it('should add a horizontal rule', () => {
      builder.addHorizontalRule(20, '-');
      const output = builder.render();
      expect(output).toBe('--------------------');
    });
  });

  describe('setOptions and static methods', () => {
    it('should set box style', () => {
      builder.setBoxStyle('double').addBox('Content');
      const output = builder.render();
      expect(output).toContain('╔');
    });

    it('should include timestamp when enabled', () => {
      builder.setOptions({ includeTimestamp: true }).addText('Content');
      const output = builder.render();
      expect(output).toContain('Generated:');
    });

    it('should create builder with options', () => {
      const b = ASCIIDocBuilder.withOptions({ boxStyle: 'rounded' });
      b.addBox('Content');
      const output = b.render();
      expect(output).toContain('╭');
    });
  });

  describe('clear and reset', () => {
    it('should clear all content', () => {
      builder.addHeader('Title').addText('Content').clear();
      expect(builder.sectionCount).toBe(0);
    });

    it('should reset options', () => {
      builder.setBoxStyle('double').resetOptions();
      builder.addBox('Content');
      const output = builder.render();
      expect(output).toContain('┌'); // Back to single style
    });
  });

  describe('chaining', () => {
    it('should support method chaining', () => {
      const output = builder
        .addHeader('Document')
        .addEmptyLine()
        .addSection('Overview')
        .addBulletList(['Point 1', 'Point 2'])
        .addEmptyLine()
        .addTable(['A', 'B'], [['1', '2']])
        .render();

      expect(output).toContain('Document');
      expect(output).toContain('Overview');
      expect(output).toContain('Point 1');
    });
  });
});

// =============================================================================
// Integration Tests
// =============================================================================

describe('Visual Builders Integration', () => {
  describe('ASCIIDocBuilder complex document', () => {
    it('should create a complete document', () => {
      const doc = new ASCIIDocBuilder()
        .addBoxedTitle('Project Report', 'double')
        .addEmptyLine()
        .addSection('Summary', '📋')
        .addBulletList(['Task 1 complete', 'Task 2 in progress', 'Task 3 pending'])
        .addEmptyLine()
        .addSection('Metrics')
        .addTable(['Metric', 'Value'], [['Coverage', '85%'], ['Tests', '150']])
        .addEmptyLine()
        .addSection('Progress')
        .addProgressBar(85)
        .render();

      expect(doc.length).toBeGreaterThan(100);
      expect(doc).toContain('Project Report');
      expect(doc).toContain('Summary');
      expect(doc).toContain('Metrics');
      expect(doc).toContain('Coverage');
    });
  });

});
