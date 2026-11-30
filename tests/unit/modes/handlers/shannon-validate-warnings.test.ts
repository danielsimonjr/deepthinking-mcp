/**
 * The add_thought flow reports the `validate()` findings of the shannon handler.
 *
 * The registry records each `validate()` finding of the shannon mode as one
 * `inputWarnings` sentence. An error of `validate()` is reported the same way:
 * nothing is rejected, and the thought is still created.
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
    mode: "shannon",
    thought: "define the problem",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("shannon: validate() findings reach inputWarnings", () => {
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

  it("reports a missing stage", () => {
    const thought = create();
    expect(thought.mode).toBe("shannon");
    expect(reported(thought, "stage: No stage specified")).toBe(true);
  });

  it("reports an unknown stage and keeps the thought", () => {
    const thought = create({ stage: "nonsense" });
    expect(thought.mode).toBe("shannon");
    expect(reported(thought, "stage: Invalid Shannon stage: nonsense")).toBe(
      true,
    );
  });

  it("reports a confidence factor outside 0 to 1", () => {
    const thought = create({
      stage: "model",
      assumptions: ["a"],
      confidenceFactors: { dataQuality: 1.5 },
    });
    expect(
      reported(thought, "confidenceFactors.dataQuality: dataQuality (1.5)"),
    ).toBe(true);
  });

  it("asks for assumptions in an early stage", () => {
    const thought = create({ stage: "constraints" });
    expect(reported(thought, "assumptions: No assumptions stated")).toBe(true);
  });

  it("does not ask for assumptions in a later stage", () => {
    const thought = create({ stage: "proof" });
    expect(reported(thought, "assumptions:")).toBe(false);
  });

  it("reports a recheck step with no reason", () => {
    const thought = create({
      stage: "model",
      recheckStep: { stepToRecheck: "1" },
    });
    expect(reported(thought, "recheckStep: Recheck step missing")).toBe(true);
  });

  it("reports nothing for a complete request", () => {
    const thought = create({
      stage: "model",
      confidenceFactors: { dataQuality: 0.5 },
      recheckStep: { stepToRecheck: "1", reason: "new data" },
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("reports an out-of-range uncertainty and keeps the thought", () => {
    const thought = create({ stage: "model", uncertainty: 1.5 });
    expect(thought.uncertainty).toBe(1.5);
    expect(
      reported(
        thought,
        "uncertainty: Uncertainty (1.5) must be between 0 and 1",
      ),
    ).toBe(true);
  });
});
