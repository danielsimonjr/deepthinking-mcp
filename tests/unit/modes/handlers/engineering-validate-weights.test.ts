/**
 * The weight-sum finding of `EngineeringHandler.validate()` and its add_thought reach.
 *
 * A string criterion has no weight, so `validate()` must not report a weight sum
 * for it (it summed the missing weights to 0 and said they "should be 1.0").
 * Numeric weights that do not sum to 1 still give the finding. The registry
 * records the `validate()` findings of the engineering mode in `inputWarnings`.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  ModeHandlerRegistry,
  registerAllHandlers,
} from "../../../../src/modes/index.js";
import { EngineeringHandler } from "../../../../src/modes/handlers/EngineeringHandler.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

function inputFor(extra: Record<string, unknown>): ThinkingToolInput {
  return {
    action: "add_thought",
    mode: "engineering",
    thought: "choose a bearing",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    designChallenge: "choose a bearing",
    ...extra,
  } as unknown as ThinkingToolInput;
}

function weightFindings(input: ThinkingToolInput): string[] {
  return new EngineeringHandler()
    .validate(input)
    .warnings.filter((w) => w.message.startsWith("Criteria weights sum"))
    .map((w) => w.message);
}

describe("EngineeringHandler.validate() weight sum", () => {
  it("gives no weight-sum finding for string criteria", () => {
    expect(
      weightFindings(inputFor({ tradeStudy: { criteria: ["cost", "life"] } })),
    ).toEqual([]);
  });

  it("still reports numeric weights that do not sum to 1", () => {
    expect(
      weightFindings(
        inputFor({
          tradeStudy: {
            criteria: [
              { id: "cost", weight: 0.2 },
              { id: "life", weight: 0.3 },
            ],
          },
        }),
      ),
    ).toEqual(["Criteria weights sum to 0.50, should be 1.0"]);
  });

  it("gives no finding for numeric weights that sum to 1", () => {
    expect(
      weightFindings(
        inputFor({
          tradeStudy: {
            criteria: [
              { id: "cost", weight: 0.4 },
              { id: "life", weight: 0.6 },
            ],
          },
        }),
      ),
    ).toEqual([]);
  });
});

describe("the registry reports the validate() findings of engineering", () => {
  let registry: ModeHandlerRegistry;

  beforeEach(() => {
    ModeHandlerRegistry.resetInstance();
    registerAllHandlers();
    registry = ModeHandlerRegistry.getInstance();
  });

  afterEach(() => {
    ModeHandlerRegistry.resetInstance();
  });

  it("records a validate() finding as an inputWarnings sentence", () => {
    const thought = registry.createThought(
      inputFor({ designChallenge: "" }),
      "s1",
    ) as unknown as { inputWarnings?: string[] };
    expect(
      (thought.inputWarnings ?? []).some((s) =>
        s.startsWith("designChallenge: No design challenge specified"),
      ),
    ).toBe(true);
  });

  it("says nothing about a weight sum for string criteria", () => {
    const thought = registry.createThought(
      inputFor({ tradeStudy: { criteria: ["cost", "life"] } }),
      "s1",
    ) as unknown as { inputWarnings?: string[] };
    const sentences = thought.inputWarnings ?? [];
    expect(sentences.some((s) => /weights sum/i.test(s))).toBe(false);
    expect(
      sentences.filter((s) => s.startsWith("tradeStudy.criteria:")),
    ).toHaveLength(1);
  });
});

describe("EngineeringHandler.validate() missing scores", () => {
  const alternatives = [{ id: "a" }, { id: "b" }];

  function scoreFindings(input: ThinkingToolInput): string[] {
    return new EngineeringHandler()
      .validate(input)
      .warnings.filter((w) => w.field === "tradeStudy.scores")
      .map((w) => w.message);
  }

  it("gives no missing-score finding for string criteria", () => {
    expect(
      scoreFindings(
        inputFor({ tradeStudy: { alternatives, criteria: ["cost", "life"] } }),
      ),
    ).toEqual([]);
  });

  it("still counts the missing pairs of criteria that carry an id", () => {
    expect(
      scoreFindings(
        inputFor({
          tradeStudy: {
            alternatives,
            criteria: [
              { id: "cost", weight: 0.5 },
              { id: "life", weight: 0.5 },
            ],
            scores: [{ alternativeId: "a", criteriaId: "cost", score: 3 }],
          },
        }),
      ),
    ).toEqual(["3 score(s) missing"]);
  });

  it("counts only the id-carrying criteria of a mixed list", () => {
    expect(
      scoreFindings(
        inputFor({
          tradeStudy: {
            alternatives,
            criteria: ["cost", { id: "life", weight: 0.5 }],
            scores: [],
          },
        }),
      ),
    ).toEqual(["2 score(s) missing"]);
  });
});

describe("EngineeringHandler.validate() alternatives without an id", () => {
  function scoreFindings(input: ThinkingToolInput): string[] {
    return new EngineeringHandler()
      .validate(input)
      .warnings.filter((w) => w.field === "tradeStudy.scores")
      .map((w) => w.message);
  }

  const criteria = [
    { id: "cost", weight: 0.5 },
    { id: "life", weight: 0.5 },
  ];

  it("gives no missing-score finding for string alternatives", () => {
    expect(
      scoreFindings(
        inputFor({
          tradeStudy: { alternatives: ["ball", "roller"], criteria },
        }),
      ),
    ).toEqual([]);
  });

  it("gives no missing-score finding for alternatives that carry no id", () => {
    expect(
      scoreFindings(
        inputFor({
          tradeStudy: { alternatives: [{ name: "ball" }, {}], criteria },
        }),
      ),
    ).toEqual([]);
  });

  it("counts only the id-carrying alternatives of a mixed list", () => {
    expect(
      scoreFindings(
        inputFor({
          tradeStudy: { alternatives: ["ball", { id: "roller" }], criteria },
        }),
      ),
    ).toEqual(["2 score(s) missing"]);
  });

  it("does not throw on an empty entry of a list", () => {
    const handler = new EngineeringHandler();
    expect(() =>
      handler.validate(
        inputFor({
          tradeStudy: {
            alternatives: [null],
            criteria: [null],
            scores: [null],
          },
          fmea: { failureModes: [null] },
        }),
      ),
    ).not.toThrow();
  });
});
