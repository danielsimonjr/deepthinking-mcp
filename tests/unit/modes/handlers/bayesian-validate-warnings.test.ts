/**
 * The add_thought flow reports the `validate()` findings of the bayesian handler.
 *
 * The registry records each `validate()` finding of the bayesian mode as one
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
    mode: "bayesian",
    thought: "update the prior",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("bayesian: validate() findings reach inputWarnings", () => {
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

  const item = (extra: Record<string, unknown> = {}) => ({
    id: "e1",
    description: "test result",
    likelihoodGivenHypothesis: 0.9,
    likelihoodGivenNotHypothesis: 0.2,
    ...extra,
  });

  it("suggests evidence when there is none", () => {
    const thought = create();
    expect(thought.mode).toBe("bayesian");
    expect(reported(thought, "evidence: No evidence provided")).toBe(true);
  });

  it("reports a probability outside 0 to 1 and keeps the thought", () => {
    const thought = create({ priorProbability: 1.5, likelihood: -1 });
    expect(thought.mode).toBe("bayesian");
    expect(
      reported(
        thought,
        "priorProbability: priorProbability (1.5) must be between 0 and 1",
      ),
    ).toBe(true);
    expect(
      reported(thought, "likelihood: likelihood (-1) must be between 0 and 1"),
    ).toBe(true);
  });

  it("reports an extreme probability", () => {
    const thought = create({ posteriorProbability: 1 });
    expect(
      reported(thought, "posteriorProbability: Extreme probability value (1)"),
    ).toBe(true);
  });

  it("reports a high prior with many alternatives", () => {
    const thought = create({
      priorProbability: 0.95,
      hypothesis: { id: "h", alternatives: ["a", "b", "c"] },
    });
    expect(
      reported(
        thought,
        "priorProbability: High prior probability (0.95) with 3 alternatives",
      ),
    ).toBe(true);
  });

  it("reports an evidence object with no id, a bad likelihood and a low diagnostic value", () => {
    const thought = create({
      evidence: [
        item({ id: undefined }),
        item({ likelihoodGivenHypothesis: 2 }),
        item({
          likelihoodGivenHypothesis: 0.5,
          likelihoodGivenNotHypothesis: 0.5,
        }),
      ],
    });
    expect(
      reported(thought, "evidence[0]: Evidence item missing id or description"),
    ).toBe(true);
    expect(
      reported(
        thought,
        "evidence[1].likelihoodGivenHypothesis: Likelihood given hypothesis (2)",
      ),
    ).toBe(true);
    expect(
      reported(thought, "evidence[2]: Evidence has low diagnostic value"),
    ).toBe(true);
  });

  it("does not flag evidence that is a list of ids, the form the tool schema declares", () => {
    const thought = create({ evidence: ["e1", "e2"], priorProbability: 0.5 });
    expect(reported(thought, "evidence[")).toBe(false);
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("reports nothing for a complete request", () => {
    const thought = create({
      priorProbability: 0.5,
      likelihood: 0.7,
      posteriorProbability: 0.6,
      evidence: [item()],
    });
    expect(thought.inputWarnings).toBeUndefined();
  });
});
