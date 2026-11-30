/**
 * The add_thought flow reports the `validate()` findings of the temporal handler.
 *
 * The registry records each `validate()` finding of the temporal mode as one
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
    mode: "temporal",
    thought: "order the events",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("temporal: validate() findings reach inputWarnings", () => {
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

  const events = [
    { id: "a", name: "A", description: "A", timestamp: 1, type: "instant" },
    { id: "b", name: "B", description: "B", timestamp: 2, type: "instant" },
  ];
  const rel = (from: string, to: string, relationType = "precedes") => ({
    id: `${from}-${to}`,
    from,
    to,
    relationType,
    strength: 1,
  });

  it("reports a request with no events", () => {
    const thought = create();
    expect(thought.mode).toBe("temporal");
    expect(reported(thought, "events: No events defined")).toBe(true);
  });

  it("reports a relation that names an unknown event", () => {
    const thought = create({ events, relations: [rel("a", "zzz")] });
    expect(
      reported(thought, "relations: Relation references unknown event: zzz"),
    ).toBe(true);
  });

  it("reports two relations that contradict each other", () => {
    const thought = create({
      events,
      relations: [rel("a", "b"), rel("b", "a")],
    });
    expect(
      reported(
        thought,
        "relations: Potential temporal inconsistency: a precedes b and b precedes a",
      ),
    ).toBe(true);
  });

  it("does not report a consistent timeline", () => {
    const thought = create({ events, relations: [rel("a", "b")] });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("does not let a null entry make validate() fail", () => {
    const withNullRelation = create({ events, relations: [null] });
    const withNullEvent = create({
      events: [null],
      relations: [rel("a", "b")],
    });
    for (const thought of [withNullRelation, withNullEvent]) {
      expect(thought.mode).toBe("temporal");
      expect(reported(thought, "validate() failed")).toBe(false);
    }
  });
});
