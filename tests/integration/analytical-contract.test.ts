/**
 * Analytical tool: the contract the four analytical handlers read
 *
 * The analogical, first-principles, meta-reasoning and cryptanalytic handlers
 * read 29 fields that the Zod schema of deepthinking_analytical did not
 * declare, so Zod stripped each one and the handler stored a default or
 * nothing. The schema now declares each one, bounded, and the tool advertises
 * each one. The handler aliases of declared fields (sourceDomain, targetDomain,
 * mapping, inferredProperties) are not declared.
 *
 * Every assertion goes through the real server over an in-memory transport and
 * reads the thought from the JSON export of the session.
 */

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import { server } from "../../src/index.js";

let client: Client;

beforeAll(async () => {
  const [clientTransport, serverTransport] =
    InMemoryTransport.createLinkedPair();
  client = new Client(
    { name: "analytical-contract", version: "1.0.0" },
    { capabilities: {} },
  );
  await Promise.all([
    client.connect(clientTransport),
    server.connect(serverTransport),
  ]);
});

afterAll(async () => {
  await client.close();
});

async function call(name: string, args: Record<string, unknown>): Promise<any> {
  const result: any = await client.callTool({ name, arguments: args });
  expect(
    result.isError,
    `${name} errored: ${result.content?.[0]?.text}`,
  ).toBeFalsy();
  return result.content[0].text;
}

/** Add one thought of the mode and return the stored thought from the JSON export. */
async function stored(
  mode: string,
  extra: Record<string, unknown>,
): Promise<any> {
  const answer = JSON.parse(
    await call("deepthinking_analytical", {
      mode,
      thought: "probe the contract",
      thoughtNumber: 1,
      totalThoughts: 2,
      nextThoughtNeeded: true,
      ...extra,
    }),
  );
  const exported = JSON.parse(
    await call("deepthinking_session", {
      action: "export",
      sessionId: answer.sessionId,
      exportFormat: "json",
    }),
  );
  const thoughts = exported.thoughts ?? exported.session?.thoughts;
  return thoughts[thoughts.length - 1];
}

describe("deepthinking_analytical analogical contract", () => {
  it("stores insights, inferences, limitations and strength", async () => {
    const insights = [
      {
        description: "flow is like current",
        sourceEvidence: "pipes",
        targetApplication: "wires",
        novelty: 0.7,
      },
    ];
    const inferences = [
      {
        sourcePattern: "pressure drives flow",
        targetPrediction: "voltage drives current",
        confidence: 0.8,
        needsVerification: true,
      },
    ];
    const t = await stored("analogical", {
      insights,
      inferences,
      limitations: ["no inertia"],
      analogyStrength: 0.6,
    });
    expect(t.insights).toEqual(insights);
    expect(t.inferences).toEqual(inferences);
    expect(t.limitations).toEqual(["no inertia"]);
    expect(t.analogyStrength).toBe(0.6);
  });
});

describe("deepthinking_analytical firstprinciples contract", () => {
  it("stores the question, principles, steps and conclusion", async () => {
    const principles = [
      {
        id: "p1",
        type: "axiom",
        statement: "energy is conserved",
        justification: "physics",
      },
    ];
    const derivationSteps = [
      { stepNumber: 1, principle: "p1", inference: "no free energy", confidence: 0.9 },
    ];
    const conclusion = {
      statement: "perpetual motion fails",
      derivationChain: [1],
      certainty: 0.95,
    };
    const t = await stored("firstprinciples", {
      question: "can it run forever",
      principles,
      derivationSteps,
      conclusion,
      alternativeInterpretations: ["friction only"],
    });
    expect(t.question).toBe("can it run forever");
    expect(t.principles).toEqual(principles);
    expect(t.derivationSteps).toEqual(derivationSteps);
    expect(t.conclusion).toEqual(conclusion);
    expect(t.alternativeInterpretations).toEqual(["friction only"]);
  });

  it("keeps the defaults when nothing is sent", async () => {
    const t = await stored("firstprinciples", {});
    expect(t.question).toBe("");
    expect(t.principles).toEqual([]);
  });
});

describe("deepthinking_analytical metareasoning contract", () => {
  it("stores the normalized strategy fields", async () => {
    const t = await stored("metareasoning", {
      currentStrategy: { mode: "shannon", approach: "staged", thoughtsSpent: 3 },
      strategyEvaluation: { effectiveness: 0.9, issues: ["slow"] },
      alternativeStrategies: [{ mode: "hybrid", recommendationScore: 0.8 }],
      recommendation: { action: "SWITCH", targetMode: "hybrid", confidence: 0.7 },
      resourceAllocation: { urgency: "high", thoughtsRemaining: 2 },
      qualityMetrics: { clarity: 0.9 },
      sessionContext: { problemType: "design", modeSwitches: 1 },
    });
    expect(t.currentStrategy.approach).toBe("staged");
    expect(t.currentStrategy.thoughtsSpent).toBe(3);
    expect(t.strategyEvaluation.effectiveness).toBe(0.9);
    expect(t.strategyEvaluation.issues).toEqual(["slow"]);
    expect(t.alternativeStrategies[0].recommendationScore).toBe(0.8);
    expect(t.recommendation.action).toBe("SWITCH");
    expect(t.resourceAllocation.urgency).toBe("high");
    expect(t.qualityMetrics.clarity).toBe(0.9);
    expect(t.sessionContext.problemType).toBe("design");
  });

  it("rejects a quality score above 1", async () => {
    const result: any = await client.callTool({
      name: "deepthinking_analytical",
      arguments: {
        mode: "metareasoning",
        thought: "bounds",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        qualityMetrics: { clarity: 2 },
      },
    });
    expect(result.isError).toBe(true);
  });
});

describe("deepthinking_analytical cryptanalytic contract", () => {
  it("stores the cryptanalytic fields", async () => {
    const t = await stored("cryptanalytic", {
      thoughtType: "frequency_analysis",
      ciphertext: "KHOOR",
      plaintext: "HELLO",
      cipherType: "substitution_simple",
      hypotheses: [
        {
          id: "h1",
          description: "shift 3",
          priorProbability: 0.5,
          evidence: [{ observation: "O doubled", decibans: 10 }],
        },
      ],
      evidenceChains: [
        { hypothesis: "h1", observations: [{ observation: "x", decibans: 25 }] },
      ],
      cribAnalysis: [{ crib: "HELLO", position: 0, isViable: true }],
      patterns: [{ pattern: "ABBA", positions: [0, 4] }],
      keyInsight: "Caesar shift",
    });
    expect(t.ciphertext).toBe("KHOOR");
    expect(t.plaintext).toBe("HELLO");
    expect(t.cipherType).toBe("substitution_simple");
    expect(t.hypotheses[0].decibanScore).toBe(10);
    expect(t.evidenceChains[0].conclusion).toBe("confirmed");
    expect(t.cribAnalysis).toEqual([{ crib: "HELLO", position: 0, isViable: true }]);
    expect(t.patterns).toEqual([{ pattern: "ABBA", positions: [0, 4] }]);
    expect(t.keyInsight).toBe("Caesar shift");
  });
});

describe("deepthinking_analytical advertisement", () => {
  it("advertises the added fields and not the handler aliases", async () => {
    const { tools } = await client.listTools();
    const tool: any = tools.find((t) => t.name === "deepthinking_analytical");
    const keys = Object.keys(tool.inputSchema.properties);
    expect(keys).toEqual(
      expect.arrayContaining([
        "insights",
        "question",
        "currentStrategy",
        "ciphertext",
        "hypotheses",
        "keySpaceAnalysis",
        "frequencyAnalysis",
        "banburismusAnalysis",
      ]),
    );
    for (const alias of ["sourceDomain", "targetDomain", "mapping"]) {
      expect(keys).not.toContain(alias);
    }
  });
});
