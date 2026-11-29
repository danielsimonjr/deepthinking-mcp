/**
 * Causal tool: the contract the causal and counterfactual handlers read
 *
 * CausalHandler stores `thoughtType`, `mechanisms` and `confounders`.
 * CounterfactualHandler stores `actual` (or a scenario built from
 * `actualConditions` and `actualOutcomes`), `counterfactuals`, `comparison`,
 * `interventionPoint` and `causalChains`. The Zod schema of
 * deepthinking_causal did not declare them, so Zod stripped each one and the
 * handler stored a default. The schema now declares each one, bounded, and the
 * tool advertises each one.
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
    { name: "causal-contract", version: "1.0.0" },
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
    await call("deepthinking_causal", {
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

const scenario = {
  id: "s1",
  name: "No rain",
  description: "the day stays dry",
  conditions: [{ factor: "rain", value: "none", isIntervention: true }],
  outcomes: [{ description: "dry lawn", impact: "neutral", magnitude: 0.4 }],
  likelihood: 0.3,
};

describe("deepthinking_causal causal contract", () => {
  it("stores thoughtType, mechanisms and confounders", async () => {
    const mechanisms = [
      { from: "a", to: "b", description: "a drives b", type: "direct" },
    ];
    const confounders = [
      { nodeId: "c", affects: ["a", "b"], description: "season" },
    ];
    const t = await stored("causal", {
      thoughtType: "decomposition",
      mechanisms,
      confounders,
    });
    expect(t.thoughtType).toBe("decomposition");
    expect(t.mechanisms).toEqual(mechanisms);
    expect(t.confounders).toEqual(confounders);
  });

  it("keeps the defaults when nothing is sent", async () => {
    const t = await stored("causal", {});
    expect(t.thoughtType).toBe("problem_definition");
    expect(t.mechanisms).toEqual([]);
    expect(t.confounders).toEqual([]);
  });
});

describe("deepthinking_causal counterfactual contract", () => {
  it("stores the scenarios, comparison, intervention point and chains", async () => {
    const comparison = {
      differences: [{ aspect: "lawn", actual: "wet", counterfactual: "dry" }],
      insights: ["rain wets the lawn"],
      lessons: ["check the forecast"],
    };
    const interventionPoint = {
      description: "cover the lawn",
      timing: "before noon",
      feasibility: 0.8,
      expectedImpact: 0.6,
    };
    const causalChains = [
      {
        id: "c1",
        events: ["clouds", "rain"],
        branchingPoint: "clouds",
        divergence: "no rain",
      },
    ];
    const t = await stored("counterfactual", {
      actual: scenario,
      counterfactuals: [scenario],
      comparison,
      interventionPoint,
      causalChains,
    });
    expect(t.actual).toEqual(scenario);
    expect(t.counterfactuals).toEqual([scenario]);
    expect(t.comparison).toEqual(comparison);
    expect(t.interventionPoint).toEqual(interventionPoint);
    expect(t.causalChains).toEqual(causalChains);
  });

  it("builds the actual scenario from actualConditions and actualOutcomes", async () => {
    const t = await stored("counterfactual", {
      actualConditions: scenario.conditions,
      actualOutcomes: scenario.outcomes,
    });
    expect(t.actual.conditions).toEqual(scenario.conditions);
    expect(t.actual.outcomes).toEqual(scenario.outcomes);
  });

  it("rejects a feasibility above 1", async () => {
    const result: any = await client.callTool({
      name: "deepthinking_causal",
      arguments: {
        mode: "counterfactual",
        thought: "bounds",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        interventionPoint: { feasibility: 2 },
      },
    });
    expect(result.isError).toBe(true);
  });
});

describe("deepthinking_causal advertisement", () => {
  it("advertises every added field", async () => {
    const { tools } = await client.listTools();
    const tool: any = tools.find((t) => t.name === "deepthinking_causal");
    expect(Object.keys(tool.inputSchema.properties)).toEqual(
      expect.arrayContaining([
        "thoughtType",
        "mechanisms",
        "confounders",
        "actual",
        "actualConditions",
        "actualOutcomes",
        "counterfactuals",
        "comparison",
        "interventionPoint",
        "causalChains",
      ]),
    );
  });
});
