/**
 * Strategic tool: the contract the game-theory and optimization handlers read
 *
 * GameTheoryHandler stores `game`, `nashEquilibria`, `dominantStrategies`,
 * `gameTree`, `minimaxAnalysis`, `cooperativeGame` and `coalitionAnalysis`.
 * OptimizationHandler normalizes `problem`, `objectives` and `analysis`. The
 * Zod schema of deepthinking_strategic did not declare them, so Zod stripped
 * each one. The schema now declares each one, bounded, and the tool
 * advertises each one.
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
    { name: "strategic-contract", version: "1.0.0" },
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
    await call("deepthinking_strategic", {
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

describe("deepthinking_strategic gametheory contract", () => {
  it("stores the game-theory fields the client sent", async () => {
    const fields = {
      game: {
        id: "g1",
        name: "Prisoner's dilemma",
        description: "two prisoners",
        type: "normal_form",
        numPlayers: 2,
        isZeroSum: false,
        isPerfectInformation: false,
      },
      nashEquilibria: [
        {
          id: "ne1",
          strategyProfile: ["d", "d"],
          payoffs: [1, 1],
          type: "pure",
          isStrict: true,
          stability: 0.9,
        },
      ],
      dominantStrategies: [
        {
          playerId: "p1",
          strategyId: "d",
          type: "strictly_dominant",
          dominatesStrategies: ["c"],
          justification: "defect pays more",
        },
      ],
      gameTree: {
        rootNode: "n0",
        nodes: [
          { id: "n0", type: "decision", playerId: "p1", childNodes: ["n1"] },
          { id: "n1", type: "terminal", childNodes: [], payoffs: [1, 1] },
        ],
      },
      minimaxAnalysis: {
        gameValue: 0,
        maximin: 0,
        minimax: 0,
        hasSaddlePoint: true,
        saddlePoint: [0, 0],
        optimalRowStrategy: [1, 0],
        optimalColumnStrategy: [1, 0],
        solutionMethod: "analytical",
        securityLevels: { rowPlayer: 0, columnPlayer: 0 },
      },
      cooperativeGame: {
        id: "cg1",
        players: ["p1", "p2"],
        characteristicFunction: [{ coalition: ["p1", "p2"], value: 3 }],
        isSuperadditive: true,
        shapleyValues: { p1: 1.5, p2: 1.5 },
      },
      coalitionAnalysis: {
        grandCoalition: { players: ["p1", "p2"], value: 3 },
        coalitions: [{ coalition: ["p1"], value: 1 }],
        vetoPlayers: ["p1"],
      },
    };
    const t = await stored("gametheory", fields);
    for (const [key, value] of Object.entries(fields)) {
      expect(t[key], key).toEqual(value);
    }
  });

  it("stores no equilibria when neither they nor a matrix are sent", async () => {
    const t = await stored("gametheory", {});
    expect(t.nashEquilibria).toBeUndefined();
    expect(t.game).toBeUndefined();
  });
});

describe("deepthinking_strategic optimization contract", () => {
  it("stores the normalized problem, objectives and analysis", async () => {
    const t = await stored("optimization", {
      problem: {
        id: "pr1",
        name: "diet",
        description: "cheapest diet",
        type: "integer",
        approach: "exact",
      },
      objectives: [
        {
          id: "o1",
          name: "cost",
          description: "total cost",
          type: "maximize",
          formula: "sum(c*x)",
          variables: ["x"],
          weight: 0.5,
        },
      ],
      analysis: {
        id: "a1",
        robustness: 0.8,
        criticalConstraints: ["c1"],
        shadowPrices: { c1: 2 },
        recommendations: ["relax c1"],
      },
    });
    expect(t.problem.type).toBe("integer");
    expect(t.problem.approach).toBe("exact");
    expect(t.objectives[0].type).toBe("maximize");
    expect(t.objectives[0].weight).toBe(0.5);
    expect(t.analysis.robustness).toBe(0.8);
    expect(t.analysis.shadowPrices).toEqual({ c1: 2 });
    expect(t.analysis.recommendations).toEqual(["relax c1"]);
  });

  it("rejects a robustness above 1", async () => {
    const result: any = await client.callTool({
      name: "deepthinking_strategic",
      arguments: {
        mode: "optimization",
        thought: "bounds",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        analysis: { robustness: 2 },
      },
    });
    expect(result.isError).toBe(true);
  });
});

describe("deepthinking_strategic advertisement", () => {
  it("advertises every added field", async () => {
    const { tools } = await client.listTools();
    const tool: any = tools.find((t) => t.name === "deepthinking_strategic");
    expect(Object.keys(tool.inputSchema.properties)).toEqual(
      expect.arrayContaining([
        "game",
        "nashEquilibria",
        "dominantStrategies",
        "gameTree",
        "minimaxAnalysis",
        "cooperativeGame",
        "coalitionAnalysis",
        "problem",
        "objectives",
        "analysis",
      ]),
    );
  });
});
