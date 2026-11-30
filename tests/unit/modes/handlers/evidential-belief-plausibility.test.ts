/**
 * The tool schema declares `beliefFunction` and `plausibilityFunction` as
 * records of hypothesis to value. The evidential handler must keep both.
 */
import { describe, it, expect } from "vitest";
import { EvidentialHandler } from "../../../../src/modes/handlers/EvidentialHandler.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

const SESSION = "00000000-0000-4000-8000-000000000000";

function create(extra: Record<string, unknown>) {
  const input = {
    mode: "evidential",
    thought: "Assign belief",
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    ...extra,
  } as unknown as ThinkingToolInput;
  return new EvidentialHandler().createThought(input, SESSION) as any;
}

describe("evidential beliefFunction and plausibilityFunction", () => {
  it("stores beliefFunction", () => {
    const t = create({ beliefFunction: { intruder: 0.4, animal: 0.3 } });
    expect(t.beliefFunction).toEqual({ intruder: 0.4, animal: 0.3 });
  });

  it("stores plausibilityFunction", () => {
    const t = create({ plausibilityFunction: { intruder: 0.6, animal: 0.5 } });
    expect(t.plausibilityFunction).toEqual({ intruder: 0.6, animal: 0.5 });
  });

  it("leaves both absent when the request has neither (control)", () => {
    const t = create({});
    expect(t.beliefFunction).toBeUndefined();
    expect(t.plausibilityFunction).toBeUndefined();
  });
});
