/**
 * deepthinking_scientific declares `hypothesis`, `predictions` and `experiments` for the
 * scientificmethod mode. The handler stores each one when the request sends it.
 */
import { describe, it, expect } from "vitest";
import { ScientificMethodHandler } from "../../../../src/modes/handlers/ScientificMethodHandler.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

const SESSION = "00000000-0000-4000-8000-000000000000";

function create(extra: Record<string, unknown>) {
  const input = {
    mode: "scientificmethod",
    thought: "Test",
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    ...extra,
  } as unknown as ThinkingToolInput;
  return new ScientificMethodHandler().createThought(input, SESSION) as any;
}

describe("scientificmethod simple fields", () => {
  it("stores hypothesis, predictions and experiments", () => {
    const experiments = [
      { id: "e1", description: "Drop two masses", result: "Both land together" },
      { id: "e2", description: "Repeat in a vacuum" },
    ];
    const t = create({
      hypothesis: "Fall time does not depend on mass",
      predictions: ["p1", "p2"],
      experiments,
    });
    expect(t.hypothesis).toBe("Fall time does not depend on mass");
    expect(t.predictions).toEqual(["p1", "p2"]);
    expect(t.experiments).toEqual(experiments);
  });

  it("adds no key when the request sends none (control)", () => {
    const t = create({});
    for (const k of ["hypothesis", "predictions", "experiments"]) {
      expect(k in t).toBe(false);
    }
  });
});
