/**
 * The add_thought flow reports the `validate()` findings of the counterfactual handler.
 *
 * The registry records each `validate()` finding of the counterfactual mode as one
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
    mode: "counterfactual",
    thought: "what if the bridge held",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("counterfactual: validate() findings reach inputWarnings", () => {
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

  const scenario = (extra: Record<string, unknown> = {}) => ({
    name: "S",
    conditions: [{ factor: "load", value: "high", isIntervention: true }],
    outcomes: [{ description: "ok", impact: "positive", magnitude: 0.5 }],
    ...extra,
  });

  it("reports a scenario with no name", () => {
    const thought = create({ actual: scenario({ name: undefined }) });
    expect(thought.mode).toBe("counterfactual");
    expect(reported(thought, "actual.name: Scenario has no name")).toBe(true);
  });

  it("reports a condition with no factor and an outcome magnitude out of range", () => {
    const thought = create({
      actual: scenario({
        conditions: [{ value: "x" }],
        outcomes: [{ magnitude: 2 }],
      }),
    });
    expect(
      reported(thought, "actual.conditions[0].factor: Condition has no factor"),
    ).toBe(true);
    expect(
      reported(thought, "actual.outcomes[0].magnitude: Outcome magnitude 2"),
    ).toBe(true);
  });

  it("reports a counterfactual with no intervention marker", () => {
    const thought = create({
      counterfactuals: [
        scenario({ conditions: [{ factor: "f", value: "v" }] }),
      ],
    });
    expect(
      reported(
        thought,
        "counterfactuals[0]: Counterfactual scenario has no conditions marked",
      ),
    ).toBe(true);
  });

  it("reports an empty counterfactual list next to an actual scenario", () => {
    const thought = create({ actual: scenario(), counterfactuals: [] });
    expect(
      reported(
        thought,
        "counterfactuals: No counterfactual scenarios provided",
      ),
    ).toBe(true);
  });

  it("reports an intervention point with no description or timing", () => {
    const thought = create({ interventionPoint: { feasibility: 2 } });
    expect(
      reported(
        thought,
        "interventionPoint.description: Intervention point has no description",
      ),
    ).toBe(true);
    expect(
      reported(
        thought,
        "interventionPoint.timing: Intervention point has no timing",
      ),
    ).toBe(true);
    expect(reported(thought, "interventionPoint.feasibility:")).toBe(true);
  });

  it("reports a causal chain with no id, events or branching point", () => {
    const thought = create({ causalChains: [{}] });
    expect(
      reported(thought, "causalChains[0].id: Causal chain has no ID"),
    ).toBe(true);
    expect(
      reported(thought, "causalChains[0].events: Causal chain has no events"),
    ).toBe(true);
    expect(
      reported(
        thought,
        "causalChains[0].branchingPoint: Causal chain has no branching point",
      ),
    ).toBe(true);
  });

  it("reports a comparison with no differences", () => {
    const thought = create({ comparison: { differences: [] } });
    expect(
      reported(thought, "comparison.differences: No differences identified"),
    ).toBe(true);
  });

  it("reports nothing for a complete request", () => {
    const thought = create({
      actual: scenario(),
      counterfactuals: [scenario({ name: "CF" })],
      interventionPoint: {
        description: "d",
        timing: "t",
        feasibility: 0.5,
        expectedImpact: 0.5,
      },
      causalChains: [{ id: "c", events: ["a", "b"], branchingPoint: "a" }],
      comparison: {
        differences: [{ aspect: "x", actual: "a", counterfactual: "b" }],
      },
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("reports nothing for a plain thought", () => {
    expect(create().inputWarnings).toBeUndefined();
  });

  it("does not let a null entry make validate() fail", () => {
    const thoughts = [
      create({ counterfactuals: [null] }),
      create({ causalChains: [null] }),
      create({ actual: scenario({ conditions: [null], outcomes: [null] }) }),
    ];
    for (const thought of thoughts) {
      expect(thought.mode).toBe("counterfactual");
      expect(reported(thought, "validate() failed")).toBe(false);
    }
  });
});
