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
