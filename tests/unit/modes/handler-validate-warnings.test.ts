/**
 * The add_thought flow reports the findings of a handler's `validate()`.
 *
 * The live flow calls `createThought` and never `validate`, so a problem that
 * only `validate` knows (no observations, a single hypothesis) was never shown
 * to the client. A handler that opts in records each finding as one
 * `inputWarnings` sentence. The thought is still created and nothing is rejected.
 */

import { describe, it, expect } from "vitest";
import { AbductiveHandler } from "../../../src/modes/handlers/AbductiveHandler.js";
import { ThinkingMode } from "../../../src/types/core.js";
import type { ThinkingToolInput } from "../../../src/tools/thinking.js";

function abductive(extra: Record<string, unknown> = {}): ThinkingToolInput {
  return {
    action: "add_thought",
    mode: ThinkingMode.ABDUCTIVE,
    thought: "why is the grass wet",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

describe("AbductiveHandler reports validate() findings in inputWarnings", () => {
  const handler = new AbductiveHandler();

  it("warns when no observation is given, and still creates the thought", () => {
    const thought = handler.createThought(abductive(), "s1");
    expect(thought.mode).toBe(ThinkingMode.ABDUCTIVE);
    expect(thought.inputWarnings).toBeDefined();
    expect(thought.inputWarnings!.join("\n")).toContain("observations");
    expect(thought.inputWarnings!.join("\n")).toContain(
      "No observations provided",
    );
  });

  it("warns when only one hypothesis is given", () => {
    const thought = handler.createThought(
      abductive({
        observations: ["the grass is wet"],
        hypotheses: [{ id: "h1", explanation: "rain" }],
      }),
      "s1",
    );
    expect(thought.inputWarnings!.join("\n")).toContain(
      "Only one hypothesis provided",
    );
  });

  it("adds no field when validate() finds nothing", () => {
    const thought = handler.createThought(
      abductive({
        observations: ["the grass is wet"],
        hypotheses: [
          { id: "h1", explanation: "rain" },
          { id: "h2", explanation: "sprinkler" },
        ],
      }),
      "s1",
    );
    expect(thought.inputWarnings).toBeUndefined();
  });
});
