/**
 * Probabilistic tool: the contract the bayesian and evidential handlers read
 *
 * BayesianHandler stores `hypothesis`, `priorJustification`,
 * `likelihoodDescription` and `sensitivity`. EvidentialHandler stores
 * `beliefFunctions`, `combinedBelief`, `plausibility` and `decisions`. The Zod
 * schema of deepthinking_probabilistic did not declare them, so Zod stripped
 * each one and the handler stored a default or nothing. The schema now
 * declares each one, bounded, and the tool advertises each one.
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
    { name: "probabilistic-contract", version: "1.0.0" },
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
    await call("deepthinking_probabilistic", {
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

const belief = {
  id: "bf1",
  source: "e1",
  massAssignments: [
    { hypothesisSet: ["h1"], mass: 0.6, justification: "witness" },
  ],
  conflictMass: 0.1,
};

describe("deepthinking_probabilistic bayesian contract", () => {
  it("stores the hypothesis, justifications and sensitivity", async () => {
    const t = await stored("bayesian", {
      hypothesis: { id: "h1", statement: "it rained", alternatives: ["h2"] },
      priorJustification: "base rate",
      likelihoodDescription: "wet given rain",
      sensitivity: { priorRange: [0.2, 0.8], posteriorRange: [0.3, 0.9] },
    });
    expect(t.hypothesis).toEqual({
      id: "h1",
      statement: "it rained",
      alternatives: ["h2"],
    });
    expect(t.prior.justification).toBe("base rate");
    expect(t.likelihood.description).toBe("wet given rain");
    expect(t.sensitivity).toEqual({
      priorRange: [0.2, 0.8],
      posteriorRange: [0.3, 0.9],
    });
  });

  it("keeps the defaults when nothing is sent", async () => {
    const t = await stored("bayesian", {});
    expect(t.hypothesis.statement).toBe("probe the contract");
    expect(t.prior.justification).toBe("Default prior");
    expect(t.likelihood.description).toBe("Default likelihood");
  });
});

describe("deepthinking_probabilistic evidential contract", () => {
  it("stores beliefs, plausibility and decisions", async () => {
    const plausibility = {
      id: "p1",
      assignments: [
        {
          hypothesisSet: ["h1"],
          plausibility: 0.9,
          belief: 0.6,
          uncertaintyInterval: [0.6, 0.9],
        },
      ],
    };
    const decision = {
      id: "d1",
      name: "act",
      selectedHypothesis: ["h1"],
      confidence: 0.7,
      reasoning: "highest belief",
      alternatives: [{ hypothesis: ["h2"], expectedUtility: 1, risk: 0.2 }],
    };
    const t = await stored("evidential", {
      beliefFunctions: [belief],
      combinedBelief: belief,
      plausibility,
      decisions: [decision],
    });
    expect(t.beliefFunctions).toEqual([belief]);
    expect(t.combinedBelief).toEqual(belief);
    expect(t.plausibility).toEqual(plausibility);
    expect(t.decisions).toEqual([decision]);
  });

  it("rejects a mass above 1", async () => {
    const result: any = await client.callTool({
      name: "deepthinking_probabilistic",
      arguments: {
        mode: "evidential",
        thought: "bounds",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        beliefFunctions: [
          { id: "bf", massAssignments: [{ hypothesisSet: ["h"], mass: 2 }] },
        ],
      },
    });
    expect(result.isError).toBe(true);
  });
});

describe("deepthinking_probabilistic advertisement", () => {
  it("advertises every added field", async () => {
    const { tools } = await client.listTools();
    const tool: any = tools.find(
      (t) => t.name === "deepthinking_probabilistic",
    );
    expect(Object.keys(tool.inputSchema.properties)).toEqual(
      expect.arrayContaining([
        "hypothesis",
        "priorJustification",
        "likelihoodDescription",
        "sensitivity",
        "beliefFunctions",
        "combinedBelief",
        "plausibility",
        "decisions",
      ]),
    );
  });
});
