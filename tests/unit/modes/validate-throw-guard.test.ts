/**
 * A throwing `validate()` cannot fail add_thought.
 *
 * The registry records the `validate()` findings of some handlers in
 * `inputWarnings`. A handler's `validate()` reads the request without a shape
 * check, so an odd-shaped value (a `conclusion` that is an object, a null list
 * entry) can make it throw where `createThought` succeeds. The registry turns
 * the throw into one sentence and keeps the thought.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  ModeHandlerRegistry,
  registerAllHandlers,
} from "../../../src/modes/index.js";
import { ThinkingMode } from "../../../src/types/core.js";
import type { ThinkingToolInput } from "../../../src/tools/thinking.js";

function inputFor(
  mode: string,
  extra: Record<string, unknown> = {},
): ThinkingToolInput {
  return {
    action: "add_thought",
    mode,
    thought: "guard check",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("a throwing validate() cannot fail add_thought", () => {
  let registry: ModeHandlerRegistry;

  beforeEach(() => {
    ModeHandlerRegistry.resetInstance();
    registerAllHandlers();
    registry = ModeHandlerRegistry.getInstance();
  });

  afterEach(() => {
    ModeHandlerRegistry.resetInstance();
  });

  // Each request makes the handler's validate() throw while createThought succeeds.
  it.each([
    ["deductive", { conclusion: {} }],
    ["engineering", { designChallenge: {} }],
    ["firstprinciples", { principles: [null] }],
    ["formallogic", { logicalInferences: [null] }],
    ["scientificmethod", { scientificHypotheses: [null] }],
  ] as Array<[string, Record<string, unknown>]>)(
    "%s keeps the thought and says validate() failed",
    (mode, extra) => {
      const handler = registry.getHandler(mode as ThinkingMode);
      const input = inputFor(mode, extra);
      expect(() => handler.validate(input)).toThrow();
      expect(() => handler.createThought(input, "s1")).not.toThrow();
      const thought = registry.createThought(input, "s1") as unknown as Stored;
      expect(thought.mode).toBe(mode);
      expect(
        (thought.inputWarnings ?? []).filter((s) =>
          s.startsWith("validate() failed:"),
        ),
      ).toHaveLength(1);
    },
  );

  it("keeps the thought when a handler's validate() throws a value that is not an Error", () => {
    const handler = registry.getHandler(ThinkingMode.SEQUENTIAL);
    handler.validate = () => {
      throw "plain text";
    };
    const thought = registry.createThought(
      inputFor("sequential"),
      "s1",
    ) as unknown as Stored;
    expect(thought.inputWarnings).toEqual([
      "validate() failed: plain text. Its findings are not reported.",
    ]);
  });

  it("adds no sentence when validate() does not throw", () => {
    const thought = registry.createThought(
      inputFor("sequential"),
      "s1",
    ) as unknown as Stored;
    expect(thought.inputWarnings).toBeUndefined();
  });
});
