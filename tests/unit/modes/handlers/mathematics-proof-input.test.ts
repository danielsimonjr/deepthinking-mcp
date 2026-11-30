/**
 * deepthinking_mathematics declares `proofSteps`, `theorem` and `hypotheses`.
 * The handler stores them, and the proof advisory reads `proofSteps` as proof content.
 */
import { describe, it, expect } from "vitest";
import { MathematicsHandler } from "../../../../src/modes/handlers/MathematicsHandler.js";
import { analyzeProofAdvisory } from "../../../../src/proof/advisory.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

const SESSION = "00000000-0000-4000-8000-000000000000";

const PROOF_STEPS = [
  { stepNumber: 1, statement: "Assume that sqrt(2) is rational." },
  {
    stepNumber: 2,
    statement: "Then sqrt(2) = a/b with a and b coprime.",
    justification: "definition of rational",
    referencesSteps: [1],
  },
  {
    stepNumber: 3,
    statement: "Therefore a^2 = 2 b^2.",
    justification: "squaring both sides",
    latex: "a^2 = 2b^2",
    referencesSteps: [2],
  },
];

function create(extra: Record<string, unknown>) {
  const input = {
    mode: "mathematics",
    thought: "Prove",
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    ...extra,
  } as unknown as ThinkingToolInput;
  return new MathematicsHandler().createThought(input, SESSION) as any;
}

describe("mathematics proof input", () => {
  it("stores proofSteps, theorem and hypotheses", () => {
    const t = create({
      proofSteps: PROOF_STEPS,
      theorem: "sqrt(2) is irrational",
      hypotheses: ["h1", "h2"],
    });
    expect(t.proofSteps).toEqual(PROOF_STEPS);
    expect(t.theorem).toBe("sqrt(2) is irrational");
    expect(t.hypotheses).toEqual(["h1", "h2"]);
  });

  it("adds none of the three keys when the request has none (control)", () => {
    const t = create({});
    for (const key of ["proofSteps", "theorem", "hypotheses"]) {
      expect(key in t).toBe(false);
    }
  });

  it("feeds proofSteps and theorem to the proof advisory", () => {
    const thought = create({
      thoughtType: "algebraic_manipulation",
      proofSteps: PROOF_STEPS,
      theorem: "sqrt(2) is irrational",
    });
    const result = analyzeProofAdvisory({
      ...thought,
      content: "one sentence only",
    });
    expect(result?.available).toBe(true);
    expect(result?.source).toBe("proofSteps");
    expect(result?.theorem).toBe("sqrt(2) is irrational");
    expect(result?.stepsAnalyzed).toBe(3);
  });

  it("skips the advisory when proofSteps holds fewer than two steps (control)", () => {
    const thought = create({
      thoughtType: "algebraic_manipulation",
      proofSteps: PROOF_STEPS.slice(0, 1),
    });
    expect(
      analyzeProofAdvisory({ ...thought, content: "one sentence only" }),
    ).toBeUndefined();
  });
});
