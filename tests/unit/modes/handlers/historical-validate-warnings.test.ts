/**
 * The add_thought flow reports the `validate()` findings of the historical handler.
 *
 * The registry records each `validate()` finding of the historical mode as one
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
    mode: "historical",
    thought: "date the treaty",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("historical: validate() findings reach inputWarnings", () => {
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

  const event = (id: string, extra: Record<string, unknown> = {}) => ({
    id,
    name: id,
    timestamp: "1900",
    type: "political",
    significance: "major",
    ...extra,
  });
  const source = (id: string, reliability = 0.9) => ({
    id,
    title: id,
    type: "primary",
    reliability,
  });
  const chain = (links: Array<{ cause: string; effect: string }>) => ({
    id: "c1",
    name: "chain",
    links,
  });

  it("reports an event that names an unknown cause", () => {
    const thought = create({
      historicalEvents: [event("e1", { causes: ["zzz"] })],
      historicalSources: [source("s1")],
    });
    expect(thought.mode).toBe("historical");
    expect(
      reported(thought, "events: Event e1 references unknown cause: zzz"),
    ).toBe(true);
  });

  it("reports an event that names an unknown source or actor", () => {
    const thought = create({
      historicalEvents: [event("e1", { sources: ["nope"], actors: ["who"] })],
      historicalSources: [source("s1")],
    });
    expect(
      reported(thought, "events: Event e1 references unknown source: nope"),
    ).toBe(true);
    expect(
      reported(thought, "events: Event e1 references unknown actor: who"),
    ).toBe(true);
  });

  it("reports events with no sources", () => {
    const thought = create({ historicalEvents: [event("e1")] });
    expect(reported(thought, "sources: No sources defined")).toBe(true);
  });

  it("reports a source of low reliability", () => {
    const thought = create({
      historicalEvents: [event("e1")],
      historicalSources: [source("s1", 0.2)],
    });
    expect(reported(thought, "sources: 1 source(s) have low reliability")).toBe(
      true,
    );
  });

  it("reports a causal chain with a gap and an unknown event", () => {
    const thought = create({
      historicalEvents: [event("e1"), event("e2")],
      historicalSources: [source("s1")],
      causalChains: [
        chain([
          { cause: "e1", effect: "e2" },
          { cause: "e9", effect: "e2" },
        ]),
      ],
    });
    expect(
      reported(
        thought,
        "causalChains: Chain c1 has discontinuity between links 0 and 1",
      ),
    ).toBe(true);
    expect(
      reported(
        thought,
        "causalChains: Chain c1 references unknown cause event: e9",
      ),
    ).toBe(true);
  });

  it("reports nothing for a consistent request", () => {
    const thought = create({
      historicalEvents: [event("e1"), event("e2", { causes: ["e1"] })],
      historicalSources: [source("s1")],
      causalChains: [chain([{ cause: "e1", effect: "e2" }])],
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("reports nothing for a plain thought", () => {
    expect(create().inputWarnings).toBeUndefined();
  });
});
