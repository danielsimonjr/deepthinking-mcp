/**
 * The tool schema declares `fundamentals` and `derivedInsights` as lists of
 * text for the first-principles mode. The handler must keep both.
 */
import { describe, it, expect } from "vitest";
import { FirstPrinciplesHandler } from "../../../../src/modes/handlers/FirstPrinciplesHandler.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

const SESSION = "00000000-0000-4000-8000-000000000000";

function create(extra: Record<string, unknown>) {
  const input = {
    mode: "firstprinciples",
    thought: "Decompose",
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    ...extra,
  } as unknown as ThinkingToolInput;
  return new FirstPrinciplesHandler().createThought(input, SESSION) as any;
}

describe("first-principles fundamentals and derivedInsights", () => {
  it("stores fundamentals", () => {
    expect(
      create({ fundamentals: ["Axiom 1", "Axiom 2"] }).fundamentals,
    ).toEqual(["Axiom 1", "Axiom 2"]);
  });

  it("stores derivedInsights", () => {
    expect(create({ derivedInsights: ["Insight"] }).derivedInsights).toEqual([
      "Insight",
    ]);
  });

  it("leaves both absent when the request has neither (control)", () => {
    const t = create({});
    expect(t.fundamentals).toBeUndefined();
    expect(t.derivedInsights).toBeUndefined();
  });
});
