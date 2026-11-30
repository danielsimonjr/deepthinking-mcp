/**
 * deepthinking_causal declares a simple counterfactual form,
 * `counterfactual: { actual, hypothetical, consequence }`. The counterfactual
 * handler maps it into the scenario shape it stores.
 */
import { describe, it, expect } from "vitest";
import { CounterfactualHandler } from "../../../../src/modes/handlers/CounterfactualHandler.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

const SESSION = "00000000-0000-4000-8000-000000000000";

function create(extra: Record<string, unknown>) {
  const input = {
    mode: "counterfactual",
    thought: "What if",
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    ...extra,
  } as unknown as ThinkingToolInput;
  return new CounterfactualHandler().createThought(input, SESSION) as any;
}

const SIMPLE = {
  actual: "The deploy ran on Friday",
  hypothetical: "The deploy runs on Monday",
  consequence: "The outage hits fewer users",
};

describe("counterfactual simple form", () => {
  it("maps actual into the actual scenario", () => {
    expect(create({ counterfactual: SIMPLE }).actual.description).toBe(
      SIMPLE.actual,
    );
  });

  it("maps hypothetical and consequence into one counterfactuals entry", () => {
    const t = create({ counterfactual: SIMPLE });
    expect(t.counterfactuals).toHaveLength(1);
    const s = t.counterfactuals[0];
    expect(s.description).toBe(SIMPLE.hypothetical);
    expect(s.conditions).toEqual([
      { factor: SIMPLE.hypothetical, value: "", isIntervention: true },
    ]);
    expect(s.outcomes).toEqual([{ description: SIMPLE.consequence }]);
  });

  it("invents no impact for the mapped outcome", () => {
    const outcome = create({ counterfactual: SIMPLE }).counterfactuals[0]
      .outcomes[0];
    expect("impact" in outcome).toBe(false);
    expect("magnitude" in outcome).toBe(false);
  });

  it("keeps an explicit actual scenario and counterfactuals (control)", () => {
    const actual = {
      id: "a",
      name: "A",
      description: "own",
      conditions: [],
      outcomes: [],
    };
    const counterfactuals = [{ ...actual, id: "c", description: "other" }];
    const t = create({ counterfactual: SIMPLE, actual, counterfactuals });
    expect(t.actual).toEqual(actual);
    expect(t.counterfactuals).toEqual(counterfactuals);
  });

  it("adds no scenario when the simple form is absent (control)", () => {
    const t = create({});
    expect(t.counterfactuals).toEqual([]);
    expect(t.actual.description).toBe("");
  });
});
