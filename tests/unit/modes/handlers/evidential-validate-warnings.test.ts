/**
 * The add_thought flow reports the `validate()` findings of the evidential handler.
 *
 * The registry records each `validate()` finding of the evidential mode as one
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
    mode: "evidential",
    thought: "combine the sources",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("evidential: validate() findings reach inputWarnings", () => {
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

  const belief = (...masses: number[]) => ({
    id: "bf",
    source: "s",
    massAssignments: masses.map((mass, i) => ({
      hypothesisSet: [`h${i}`],
      mass,
    })),
  });

  it("reports an empty frame of discernment", () => {
    const thought = create();
    expect(thought.mode).toBe("evidential");
    expect(
      reported(thought, "frameOfDiscernment: Frame of discernment is empty"),
    ).toBe(true);
  });

  it("reports a belief function whose masses do not sum to 1", () => {
    const thought = create({
      frameOfDiscernment: ["h0", "h1"],
      beliefFunctions: [belief(0.5, 0.2)],
    });
    expect(
      reported(
        thought,
        "beliefFunctions: Mass function must sum to 1 (currently 0.700)",
      ),
    ).toBe(true);
  });

  it("reports evidence objects that have no reliability", () => {
    const thought = create({
      frameOfDiscernment: ["h0"],
      evidence: [{ id: "e1" }, { id: "e2", reliability: 0.9 }],
    });
    expect(
      reported(thought, "evidence: 1 evidence items lack reliability scores"),
    ).toBe(true);
  });

  it("does not flag evidence that is a list of ids, the form the tool schema declares", () => {
    const thought = create({
      frameOfDiscernment: ["h0"],
      evidence: ["e1", "e2"],
    });
    expect(reported(thought, "evidence:")).toBe(false);
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("reports nothing for a complete request", () => {
    const thought = create({
      frameOfDiscernment: ["h0", "h1"],
      beliefFunctions: [belief(0.6, 0.4)],
      evidence: [{ id: "e1", reliability: 0.8 }],
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("does not let a null entry make validate() fail", () => {
    const thoughts = [
      create({ frameOfDiscernment: ["h"], beliefFunctions: [null] }),
      create({
        frameOfDiscernment: ["h"],
        beliefFunctions: [{ massAssignments: [null] }],
      }),
    ];
    for (const thought of thoughts) {
      expect(thought.mode).toBe("evidential");
      expect(reported(thought, "validate() failed")).toBe(false);
    }
  });
});
