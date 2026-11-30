/**
 * Mathematics proofStrategy fields (row 3433, row 3464)
 *
 * MathematicsHandler stores proofStrategy.baseCase, .inductiveStep and
 * .completeness, and the exporters and validate() read them. The tool schema
 * must declare them, or the schema strips them before the handler runs.
 */
import { describe, it, expect } from "vitest";
import { toolSchemas } from "../../../../src/tools/definitions.js";
import { ThoughtFactory } from "../../../../src/services/ThoughtFactory.js";

const base = {
  sessionId: "00000000-0000-4000-8000-000000000000",
  mode: "mathematics",
  thought: "Prove the sum formula by induction",
  thoughtNumber: 1,
  totalThoughts: 2,
  nextThoughtNeeded: true,
  proofStrategy: {
    type: "induction",
    steps: ["base", "step"],
    baseCase: "n = 1",
    inductiveStep: "assume n = k, show n = k + 1",
    completeness: 0.5,
  },
};

describe("mathematics proofStrategy fields", () => {
  it("the tool schema keeps baseCase, inductiveStep and completeness", () => {
    const parsed = (toolSchemas as any).deepthinking_mathematics.parse(base);
    expect(parsed.proofStrategy).toMatchObject({
      baseCase: "n = 1",
      inductiveStep: "assume n = k, show n = k + 1",
      completeness: 0.5,
    });
  });

  it("the fields stay optional", () => {
    const { baseCase, inductiveStep, completeness, ...bare } =
      base.proofStrategy;
    const parsed = (toolSchemas as any).deepthinking_mathematics.parse({
      ...base,
      proofStrategy: bare,
    });
    expect(parsed.proofStrategy.type).toBe("induction");
  });

  it("the stored thought carries the declared fields", () => {
    const parsed = (toolSchemas as any).deepthinking_mathematics.parse(base);
    const thought: any = new ThoughtFactory().createThought(
      parsed,
      base.sessionId,
    );
    expect(thought.proofStrategy.baseCase).toBe("n = 1");
    expect(thought.proofStrategy.completeness).toBe(0.5);
  });
});
