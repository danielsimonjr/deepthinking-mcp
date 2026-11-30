/**
 * Probabilistic evidence: the object form (row 3433, row 3464)
 *
 * BayesianHandler reads `evidence[].likelihoodGivenHypothesis` and
 * `likelihoodGivenNotHypothesis` (Bayes factor) and EvidentialHandler reads
 * `evidence[].reliability`, but the tool schema accepted only a list of ids.
 * The schema now also accepts an object with a required `id`. The text form
 * stays valid.
 */
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { toolSchemas } from "../../../../src/tools/definitions.js";
import {
  ModeHandlerRegistry,
  registerAllHandlers,
} from "../../../../src/modes/index.js";

const SESSION = "00000000-0000-4000-8000-000000000000";

function request(mode: string, evidence: unknown): Record<string, unknown> {
  return {
    sessionId: SESSION,
    mode,
    thought: "weigh the evidence",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    evidence,
  };
}

const schema = (toolSchemas as any).deepthinking_probabilistic;

describe("probabilistic evidence object form", () => {
  let registry: ModeHandlerRegistry;
  beforeEach(() => {
    ModeHandlerRegistry.resetInstance();
    registerAllHandlers();
    registry = ModeHandlerRegistry.getInstance();
  });
  afterEach(() => ModeHandlerRegistry.resetInstance());

  const bayes = {
    id: "e1",
    description: "test result",
    likelihoodGivenHypothesis: 0.9,
    likelihoodGivenNotHypothesis: 0.3,
  };
  const dempster = {
    id: "e2",
    description: "witness",
    source: "w1",
    reliability: 0.8,
    timestamp: 1700000000,
    supports: ["h1"],
    contradicts: ["h2"],
  };

  it("keeps the members of an evidence object", () => {
    const parsed = schema.parse(request("bayesian", [bayes, dempster]));
    expect(parsed.evidence[0]).toEqual(bayes);
    expect(parsed.evidence[1]).toEqual(dempster);
  });

  it("still accepts a list of ids", () => {
    const parsed = schema.parse(request("bayesian", ["e1", "e2"]));
    expect(parsed.evidence).toEqual(["e1", "e2"]);
  });

  it("rejects an evidence object with no id", () => {
    expect(() =>
      schema.parse(request("bayesian", [{ description: "x" }])),
    ).toThrow();
  });

  it("rejects a likelihood or reliability outside 0 to 1", () => {
    expect(() =>
      schema.parse(
        request("bayesian", [{ ...bayes, likelihoodGivenHypothesis: 2 }]),
      ),
    ).toThrow();
    expect(() =>
      schema.parse(request("evidential", [{ ...dempster, reliability: -1 }])),
    ).toThrow();
  });

  it("a client-sent object reaches calculateBayesFactor", () => {
    const parsed = schema.parse(request("bayesian", [bayes]));
    const thought = registry.createThought(parsed, SESSION) as any;
    expect(thought.bayesFactor).toBeCloseTo(3, 5);
    expect(thought.evidence[0].id).toBe("e1");
  });

  it("a client-sent object reaches the evidential thought", () => {
    const parsed = schema.parse(request("evidential", [dempster]));
    const thought = registry.createThought(parsed, SESSION) as any;
    expect(thought.evidence[0].reliability).toBe(0.8);
  });
});
