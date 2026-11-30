/**
 * The add_thought flow reports the `validate()` findings of the algorithmic handler.
 *
 * The live flow calls `createThought` and never `validate`. The registry records
 * each `validate()` finding of the algorithmic mode as one `inputWarnings`
 * sentence. An out-of-range `uncertainty` is an error of `validate()` and is
 * reported the same way: nothing is rejected, and the thought is still created.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  ModeHandlerRegistry,
  registerAllHandlers,
} from "../../../../src/modes/index.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

function inputFor(extra: Record<string, unknown> = {}): ThinkingToolInput {
  return {
    action: "add_thought",
    mode: "algorithmic",
    thought: "sort with a heap",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("algorithmic: validate() findings reach inputWarnings", () => {
  let registry: ModeHandlerRegistry;

  beforeEach(() => {
    ModeHandlerRegistry.resetInstance();
    registerAllHandlers();
    registry = ModeHandlerRegistry.getInstance();
  });

  afterEach(() => {
    ModeHandlerRegistry.resetInstance();
  });

  function create(extra: Record<string, unknown> = {}): Stored {
    return registry.createThought(inputFor(extra), "s1") as unknown as Stored;
  }

  it("reports an out-of-range uncertainty and keeps the thought", () => {
    const thought = create({ uncertainty: 2 });
    expect(thought.mode).toBe("algorithmic");
    expect(thought.uncertainty).toBe(2);
    expect(
      (thought.inputWarnings ?? []).some((s) =>
        s.startsWith("uncertainty: Uncertainty (2) must be between 0 and 1"),
      ),
    ).toBe(true);
  });

  it("reports an algorithm definition without a time complexity", () => {
    const thought = create({ thoughtType: "algorithm_definition" });
    expect(
      (thought.inputWarnings ?? []).some((s) =>
        s.startsWith(
          "timeComplexity: Algorithm definition without complexity analysis",
        ),
      ),
    ).toBe(true);
  });

  it("reports a dynamic programming thought without a formulation", () => {
    const thought = create({ thoughtType: "dynamic_programming" });
    expect(
      (thought.inputWarnings ?? []).some((s) =>
        s.startsWith("dpFormulation: DP thought without formulation"),
      ),
    ).toBe(true);
  });

  it("adds nothing for a complete dynamic programming thought", () => {
    const thought = create({
      thoughtType: "dynamic_programming",
      dpFormulation: {
        problem: "longest common subsequence",
        characterization: { optimalSubstructure: "a prefix pair" },
        recursiveDefinition: {
          recurrence: "L[i][j] = L[i-1][j-1] + 1",
          baseCases: ["L[0][j] = 0"],
        },
      },
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("adds nothing for a complete correctness proof", () => {
    const thought = create({
      correctnessProof: {
        method: "loop_invariant",
        preconditions: ["the array is non-empty"],
        postconditions: ["the array is sorted"],
        invariants: ["the prefix is sorted"],
        terminationArgument: { decreasingQuantity: "unsorted length" },
      },
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("adds nothing for a plain thought", () => {
    expect(create().inputWarnings).toBeUndefined();
  });

  it("says an unknown designPattern once", () => {
    const thought = create({ designPattern: "no_such_pattern" });
    const sentences = (thought.inputWarnings ?? []).filter(
      (s) => s.includes("designPattern") || s.includes("design pattern"),
    );
    expect(sentences).toHaveLength(1);
    expect(sentences[0]).toMatch(/^Unknown designPattern /);
  });
});
