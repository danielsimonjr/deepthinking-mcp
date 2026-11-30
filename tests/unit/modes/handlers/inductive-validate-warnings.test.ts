/**
 * The add_thought flow reports the `validate()` findings of the inductive handler.
 *
 * The live flow calls `createThought` and never `validate`. The registry records
 * each `validate()` finding of the inductive mode as one `inputWarnings`
 * sentence. A `confidence` outside 0 to 1 is an error of `validate()` and is
 * reported the same way: nothing is rejected, and the thought is still created.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  ModeHandlerRegistry,
  registerAllHandlers,
} from "../../../../src/modes/index.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

const THREE = ["swan 1 is white", "swan 2 is white", "swan 3 is white"];

function inputFor(extra: Record<string, unknown> = {}): ThinkingToolInput {
  return {
    action: "add_thought",
    mode: "inductive",
    thought: "swans are white",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    observations: THREE,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("inductive: validate() findings reach inputWarnings", () => {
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

  function reported(thought: Stored, start: string): boolean {
    return (thought.inputWarnings ?? []).some((s) => s.startsWith(start));
  }

  it("reports a request without observations and keeps the thought", () => {
    const thought = create({ observations: undefined });
    expect(thought.mode).toBe("inductive");
    expect(
      reported(
        thought,
        "observations: No observations provided for inductive reasoning",
      ),
    ).toBe(true);
  });

  it("reports fewer than three observations", () => {
    const thought = create({ observations: ["swan 1 is white"] });
    expect(
      reported(thought, "observations: Only 1 observation(s) provided"),
    ).toBe(true);
  });

  it("reports a generalization with no observations", () => {
    const thought = create({
      observations: undefined,
      generalization: "all swans are white",
    });
    expect(
      reported(
        thought,
        "generalization: Generalization stated without supporting observations",
      ),
    ).toBe(true);
  });

  it("reports a sample size that differs from the observation count", () => {
    const thought = create({ sampleSize: 10 });
    expect(
      reported(
        thought,
        "sampleSize: Sample size (10) differs from observation count (3)",
      ),
    ).toBe(true);
  });

  it("reports a high confidence despite counterexamples", () => {
    const thought = create({
      confidence: 0.9,
      counterexamples: ["a black swan"],
    });
    expect(
      reported(
        thought,
        "confidence: High confidence despite known counterexamples",
      ),
    ).toBe(true);
  });

  it("reports an out-of-range confidence and keeps the thought", () => {
    const thought = create({ confidence: 1.5 });
    expect(thought.mode).toBe("inductive");
    expect(
      reported(thought, "confidence: Confidence (1.5) must be between 0 and 1"),
    ).toBe(true);
  });

  it("adds nothing for a complete request", () => {
    const thought = create({
      sampleSize: 3,
      confidence: 0.6,
      generalization: "all swans are white",
    });
    expect(thought.inputWarnings).toBeUndefined();
  });
});
