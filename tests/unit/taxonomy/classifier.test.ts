/**
 * Direct tests for `src/taxonomy/classifier.ts` (`TaxonomyClassifier`).
 *
 * Other taxonomy tests reach the classifier only through the taxonomy
 * system. These tests pin the scoring rules of the class itself.
 */

import { describe, it, expect } from 'vitest';
import { TaxonomyClassifier } from '../../../src/taxonomy/classifier.js';
import { REASONING_TAXONOMY } from '../../../src/taxonomy/reasoning-types.js';

const classifier = new TaxonomyClassifier();

/** A name token that the keyword index holds: lower case, letters only, longer than 3. */
const indexedToken = (() => {
  for (const t of REASONING_TAXONOMY) {
    const w = t.name
      .toLowerCase()
      .split(/\s+/)
      .find((x) => x.length > 3 && /^[a-z]+$/.test(x));
    if (w) return w;
  }
  throw new Error('no indexable name token in the taxonomy');
})();

describe('TaxonomyClassifier.classifyText', () => {
  it('falls back to the first taxonomy entry with confidence 0.3 when no keyword matches', () => {
    // The source asks for the id `practical_common_sense` first. The taxonomy
    // has no entry with that id, so the `|| this.taxonomy[0]` branch decides.
    // This test pins that behaviour; changing the fallback is a separate fix.
    expect(REASONING_TAXONOMY.some((t) => t.id === 'practical_common_sense')).toBe(false);
    const result = classifier.classifyText('zzz qqq xxx');
    expect(result.primaryType).toBe(REASONING_TAXONOMY[0]);
    expect(result.primaryCategory).toBe(result.primaryType.category);
    expect(result.confidence).toBe(0.3);
    expect(result.secondaryTypes).toEqual([]);
    expect(result.matchedKeywords).toEqual([]);
  });

  it('matches a type by a name token and reports the matched keyword', () => {
    const result = classifier.classifyText(`${indexedToken} ${indexedToken}`);
    expect(result.matchedKeywords).toContain(indexedToken);
    expect(result.confidence).toBeGreaterThan(0);
    expect(result.confidence).toBeLessThanOrEqual(1);
  });

  it('returns at most three secondary types, none equal to the primary', () => {
    const result = classifier.classifyText(
      'deduction induction abduction analogy causal probability hypothesis evidence',
    );
    expect(result.secondaryTypes.length).toBeLessThanOrEqual(3);
    for (const t of result.secondaryTypes) {
      expect(t.id).not.toBe(result.primaryType.id);
    }
  });

  it('is case-insensitive', () => {
    const a = classifier.classifyText(`${indexedToken.toUpperCase()} Evidence`);
    const b = classifier.classifyText(`${indexedToken} evidence`);
    expect(a.primaryType.id).toBe(b.primaryType.id);
    expect(a.confidence).toBe(b.confidence);
  });

  it('classifyThought reads thought.content only', () => {
    const text = `${indexedToken} from a hypothesis`;
    const viaThought = classifier.classifyThought({ content: text, mode: 'hybrid' } as any);
    expect(viaThought).toEqual(classifier.classifyText(text));
  });
});

describe('TaxonomyClassifier lookups', () => {
  it('getType returns the taxonomy entry, or undefined for an unknown id', () => {
    const first = REASONING_TAXONOMY[0];
    expect(classifier.getType(first.id)).toBe(first);
    expect(classifier.getType('no_such_type')).toBeUndefined();
  });

  it('getCategories and getTypesByCategory partition the taxonomy', () => {
    const categories = classifier.getCategories();
    expect(new Set(categories).size).toBe(categories.length);
    const total = categories.reduce(
      (n, c) => n + classifier.getTypesByCategory(c).length,
      0,
    );
    expect(total).toBe(REASONING_TAXONOMY.length);
  });

  it('getStatistics counts every type once per dimension', () => {
    const stats = classifier.getStatistics();
    const sum = (m: Map<string, number>) => [...m.values()].reduce((a, b) => a + b, 0);
    expect(stats.totalTypes).toBe(REASONING_TAXONOMY.length);
    expect(sum(stats.categories)).toBe(stats.totalTypes);
    expect(sum(stats.difficulties)).toBe(stats.totalTypes);
    expect(sum(stats.frequencies)).toBe(stats.totalTypes);
  });
});
