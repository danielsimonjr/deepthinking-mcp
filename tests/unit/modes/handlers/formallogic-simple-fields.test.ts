/**
 * deepthinking_scientific declares `premises` and `inference` for the formallogic mode.
 * The handler stores each one when the request sends it.
 */
import { describe, it, expect } from "vitest";
import { FormalLogicHandler } from "../../../../src/modes/handlers/FormalLogicHandler.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

const SESSION = "00000000-0000-4000-8000-000000000000";

function create(extra: Record<string, unknown>) {
  const input = {
    mode: "formallogic",
    thought: "Test",
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    ...extra,
  } as unknown as ThinkingToolInput;
  return new FormalLogicHandler().createThought(input, SESSION) as any;
}

describe("formallogic simple fields", () => {
  it("stores premises and inference", () => {
    const t = create({ premises: ["p1", "p2"], inference: "modus ponens" });
    expect(t.premises).toEqual(["p1", "p2"]);
    expect(t.inference).toBe("modus ponens");
  });

  it("adds no key when the request sends none (control)", () => {
    const t = create({});
    expect("premises" in t).toBe(false);
    expect("inference" in t).toBe(false);
  });
});
