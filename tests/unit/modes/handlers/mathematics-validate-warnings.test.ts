/**
 * The add_thought flow reports the `validate()` findings of the mathematics handler.
 *
 * The registry records each `validate()` finding of the mathematics mode as one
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
    mode: "mathematics",
    thought: "prove the sum formula",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("mathematics: validate() findings reach inputWarnings", () => {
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

  it("reports a model without LaTeX or symbolic form", () => {
    const thought = create({ mathematicalModel: { ascii: "x+1" } });
    expect(reported(thought, "mathematicalModel: Model has no LaTeX")).toBe(
      true,
    );
  });

  it("reports an invalid proof type and keeps the thought", () => {
    const thought = create({ proofStrategy: { type: "magic", steps: [] } });
    expect(thought.mode).toBe("mathematics");
    expect(
      reported(thought, "proofStrategy.type: Invalid proof type: magic"),
    ).toBe(true);
  });

  it("reports an induction proof with no base case or inductive step", () => {
    const thought = create({ proofStrategy: { type: "induction", steps: [] } });
    expect(reported(thought, "proofStrategy.baseCase:")).toBe(true);
    expect(reported(thought, "proofStrategy.inductiveStep:")).toBe(true);
  });

  it("does not report an induction proof that names both", () => {
    const thought = create({
      proofStrategy: {
        type: "induction",
        steps: [],
        baseCase: "n = 1",
        inductiveStep: "k to k + 1",
      },
    });
    expect(reported(thought, "proofStrategy.")).toBe(false);
  });

  it("reports a completeness outside 0 to 1", () => {
    const thought = create({
      proofStrategy: { type: "direct", steps: [], completeness: 2 },
    });
    expect(
      reported(thought, "proofStrategy.completeness: Completeness (2)"),
    ).toBe(true);
  });

  it("reports a theorem statement with no assumptions", () => {
    const thought = create({ thoughtType: "theorem_statement" });
    expect(reported(thought, "assumptions: Theorem stated without")).toBe(true);
  });

  it("reports a proof construction with no strategy", () => {
    const thought = create({ thoughtType: "proof_construction" });
    expect(reported(thought, "proofStrategy: Proof construction without")).toBe(
      true,
    );
  });

  it("reports nothing for a plain thought", () => {
    expect(create().inputWarnings).toBeUndefined();
  });

  it("reports an out-of-range uncertainty and keeps the thought", () => {
    const thought = create({ uncertainty: 1.5 });
    expect(thought.uncertainty).toBe(1.5);
    expect(
      reported(
        thought,
        "uncertainty: Uncertainty (1.5) must be between 0 and 1",
      ),
    ).toBe(true);
  });
});
