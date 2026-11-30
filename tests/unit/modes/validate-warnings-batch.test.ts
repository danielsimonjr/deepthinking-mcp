/**
 * The add_thought flow reports the `validate()` findings of 15 handlers.
 *
 * The live flow calls `createThought` and never `validate`. For the handlers
 * whose `validate()` cannot return an error, the registry now records each
 * finding as one `inputWarnings` sentence. Each case below sends a request that
 * the handler's `validate()` warns about, and expects the sentence. The thought
 * is still created, and nothing is rejected.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  ModeHandlerRegistry,
  registerAllHandlers,
} from "../../../src/modes/index.js";
import { ThinkingMode } from "../../../src/types/core.js";
import type { ThinkingToolInput } from "../../../src/tools/thinking.js";
import { validationSentences } from "../../../src/modes/handlers/input-warnings.js";
import { validationSuccess } from "../../../src/modes/handlers/ModeHandler.js";

function inputFor(
  mode: string,
  extra: Record<string, unknown> = {},
): ThinkingToolInput {
  return {
    action: "add_thought",
    mode,
    thought: "validate check",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

/** One request per handler that its `validate()` warns about, and the sentence start. */
const CASES: ReadonlyArray<[string, Record<string, unknown>, string]> = [
  ["analogical", {}, "mapping: No explicit mappings provided"],
  ["firstprinciples", {}, "question: No question specified"],
  ["formallogic", {}, "propositions: No propositions defined"],
  ["scientificmethod", {}, "researchQuestion: No research question defined"],
  ["sequential", { isRevision: true }, "revisesThought: Revision marked"],
  [
    "constraint",
    { variables: [{ id: "x", domain: [] }] },
    "variables[0].domain:",
  ],
  ["custom", {}, "customModeName: No custom mode name provided"],
  ["deductive", {}, "premises: No premises provided"],
  ["hybrid", { activeModes: ["sequential"] }, "activeModes: Hybrid mode"],
  ["metareasoning", {}, "currentStrategy: No current strategy specified"],
  [
    "modal",
    { thoughtType: "necessity_proof" },
    "worlds: Modal proof without defined worlds",
  ],
  ["optimization", {}, "variables: No decision variables defined"],
  [
    "recursive",
    { currentDepth: 5, maxDepth: 3 },
    "currentDepth: Current depth (5) exceeds max depth (3)",
  ],
  [
    "stochastic",
    { markovChain: { initialDistribution: { a: 0.5 } } },
    "markovChain.initialDistribution:",
  ],
];

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("validate() findings reach inputWarnings", () => {
  let registry: ModeHandlerRegistry;

  beforeEach(() => {
    ModeHandlerRegistry.resetInstance();
    registerAllHandlers();
    registry = ModeHandlerRegistry.getInstance();
  });

  afterEach(() => {
    ModeHandlerRegistry.resetInstance();
  });

  it.each(CASES)(
    "%s records the validate() finding and keeps the thought",
    (mode, extra, expected) => {
      const thought = registry.createThought(
        inputFor(mode, extra),
        "s1",
      ) as unknown as Stored;
      expect(thought.mode).toBe(mode);
      const sentences = thought.inputWarnings ?? [];
      expect(sentences.some((s) => s.startsWith(expected))).toBe(true);
    },
  );

  it("adds nothing when validate() finds nothing", () => {
    const thought = registry.createThought(
      inputFor("sequential"),
      "s1",
    ) as unknown as Stored;
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("does not repeat an unknown thoughtType that the thought already reports", () => {
    const thought = registry.createThought(
      inputFor("constraint", { thoughtType: "no_such_type" }),
      "s1",
    ) as unknown as Stored;
    const sentences = thought.inputWarnings ?? [];
    expect(
      sentences.filter((s) => s.startsWith("Unknown thoughtType ")),
    ).toHaveLength(1);
    expect(sentences.some((s) => s.startsWith("thoughtType:"))).toBe(false);
  });

  it("does not repeat a sentence that the handler already wrote", () => {
    const thought = registry.createThought(
      inputFor("optimization"),
      "s1",
    ) as unknown as Stored;
    const sentences = thought.inputWarnings ?? [];
    expect(new Set(sentences).size).toBe(sentences.length);
  });

  it("leaves GenericModeHandler out: its fallback mode adds no validate() sentence", () => {
    const generic = registry.getHandler(ThinkingMode.CUSTOM);
    expect(generic.mode).toBe(ThinkingMode.CUSTOM);
    const thought = registry.createThought(
      inputFor("not_a_mode"),
      "s1",
    ) as unknown as Stored;
    expect(
      (thought.inputWarnings ?? []).some((s) => s.startsWith("thought:")),
    ).toBe(false);
  });
});

describe("validationSentences", () => {
  it("skips a sentence that is already present and a repeat in the same result", () => {
    const warning = { field: "a", message: "m", suggestion: "s" };
    const result = validationSuccess([warning, warning]);
    expect(validationSentences(result)).toEqual(["a: m. s."]);
    expect(validationSentences(result, ["a: m. s."])).toEqual([]);
  });

  it("skips a thoughtType finding when the thoughtType is already reported", () => {
    const result = validationSuccess([
      { field: "thoughtType", message: "Unknown thought type: x" },
    ]);
    expect(
      validationSentences(result, [
        'Unknown thoughtType "x"; using the default',
      ]),
    ).toEqual([]);
  });
});
