/**
 * The tool schema declares `observations` and `explanations` for deepthinking_causal.
 * The causal handler must keep both.
 */
import { describe, it, expect } from "vitest";
import { CausalHandler } from "../../../../src/modes/handlers/CausalHandler.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

const SESSION = "00000000-0000-4000-8000-000000000000";

function create(extra: Record<string, unknown>) {
  const input = {
    mode: "causal",
    thought: "Explain the outage",
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    ...extra,
  } as unknown as ThinkingToolInput;
  return new CausalHandler().createThought(input, SESSION) as any;
}

describe("causal observations and explanations", () => {
  it("stores observations", () => {
    expect(
      create({ observations: ["latency rose", "errors rose"] }).observations,
    ).toEqual(["latency rose", "errors rose"]);
  });

  it("stores explanations with hypothesis and plausibility", () => {
    const explanations = [
      { hypothesis: "cache cold", plausibility: 0.7 },
      { hypothesis: "bad deploy" },
    ];
    expect(create({ explanations }).explanations).toEqual(explanations);
  });

  it("adds neither key when the request has neither (control)", () => {
    const t = create({});
    expect("observations" in t).toBe(false);
    expect("explanations" in t).toBe(false);
  });
});
