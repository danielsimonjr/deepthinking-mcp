/**
 * deepthinking_strategic declares `objectiveFunction`, `optimizationMethod`
 * and `solution { value, variables }` for the optimization mode. The handler
 * maps each into the shape it stores.
 */
import { describe, it, expect } from "vitest";
import { OptimizationHandler } from "../../../../src/modes/handlers/OptimizationHandler.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

const SESSION = "00000000-0000-4000-8000-000000000000";

function create(extra: Record<string, unknown>) {
  const input = {
    mode: "optimization",
    thought: "Optimize",
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    ...extra,
  } as unknown as ThinkingToolInput;
  return new OptimizationHandler().createThought(input, SESSION) as any;
}

describe("optimization schema fields", () => {
  it("maps objectiveFunction to the formula of one objective", () => {
    const t = create({ objectiveFunction: "min p99(instances)" });
    expect(t.objectives).toHaveLength(1);
    expect(t.objectives[0].formula).toBe("min p99(instances)");
  });

  it("keeps explicit objectives over objectiveFunction (control)", () => {
    const objectives = [{ id: "o1", formula: "max x", type: "maximize" }];
    const t = create({ objectiveFunction: "min y", objectives });
    expect(t.objectives).toHaveLength(1);
    expect(t.objectives[0].id).toBe("o1");
  });

  it("maps optimizationMethod to solution.method", () => {
    const t = create({ solution: {}, optimizationMethod: "simplex" });
    expect(t.solution.method).toBe("simplex");
  });

  it("keeps solution.method over optimizationMethod (control)", () => {
    const t = create({
      solution: { method: "gradient" },
      optimizationMethod: "simplex",
    });
    expect(t.solution.method).toBe("gradient");
  });

  it("maps solution.variables to variableValues", () => {
    const t = create({ solution: { variables: { x: 1, y: 2 } } });
    expect(t.solution.variableValues).toEqual({ x: 1, y: 2 });
  });

  it("stores solution.value", () => {
    const t = create({ solution: { value: "42.5" } });
    expect(t.solution.value).toBe("42.5");
  });

  it("adds no objective and no solution when none is sent (control)", () => {
    const t = create({});
    expect(t.objectives).toBeUndefined();
    expect(t.solution).toBeUndefined();
  });
});
