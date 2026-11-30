/**
 * The add_thought flow reports the `validate()` findings of the cryptanalytic handler.
 *
 * The live flow calls `createThought` and never `validate`. The registry records
 * each `validate()` finding of the cryptanalytic mode as one `inputWarnings`
 * sentence. An out-of-range `uncertainty` is an error of `validate()` and is
 * reported the same way: nothing is rejected, and the thought is still created.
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
    mode: "cryptanalytic",
    thought: "frequency analysis of the ciphertext",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ciphertext: "WKLV LV D WHVW",
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("cryptanalytic: validate() findings reach inputWarnings", () => {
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

  it("reports a missing ciphertext", () => {
    const thought = create({ ciphertext: undefined });
    expect(thought.mode).toBe("cryptanalytic");
    expect(reported(thought, "ciphertext: No ciphertext provided")).toBe(true);
  });

  it("does not ask for a ciphertext when the thought forms a hypothesis", () => {
    const thought = create({
      ciphertext: undefined,
      thoughtType: "hypothesis_formation",
    });
    expect(reported(thought, "ciphertext:")).toBe(false);
  });

  it("reports an unknown cipher type", () => {
    const thought = create({ cipherType: "no_such_cipher" });
    expect(reported(thought, "cipherType: Unknown cipher type")).toBe(true);
  });

  it("reports an out-of-range uncertainty and keeps the thought", () => {
    const thought = create({ uncertainty: 1.5 });
    expect(thought.uncertainty).toBe(1.5);
    expect(
      reported(
        thought,
        "uncertainty: Uncertainty (1.5) must be between 0 and 1",
      ),
    ).toBe(true);
  });

  it("reports a hypothesis without a description", () => {
    const thought = create({ hypotheses: [{ id: "h1" }] });
    expect(
      reported(
        thought,
        "hypotheses[0].description: Hypothesis lacks description",
      ),
    ).toBe(true);
  });

  it("reports an evidence chain without observations", () => {
    const thought = create({
      evidenceChains: [{ id: "c1", hypothesis: "h1" }],
    });
    expect(
      reported(
        thought,
        "evidenceChains[0].observations: Evidence chain has no observations",
      ),
    ).toBe(true);
  });

  it("adds nothing for a complete request", () => {
    const thought = create({
      cipherType: "transposition",
      hypotheses: [{ id: "h1", description: "a columnar transposition" }],
      evidenceChains: [
        { id: "c1", hypothesis: "h1", observations: ["even letter spread"] },
      ],
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("adds nothing for a plain thought with a ciphertext", () => {
    expect(create().inputWarnings).toBeUndefined();
  });
});
