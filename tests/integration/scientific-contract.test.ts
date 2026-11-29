/**
 * Scientific tool: the contract the scientific-method, systems-thinking and
 * formal-logic handlers read
 *
 * The three handlers store 13 fields as sent that the Zod schema of
 * deepthinking_scientific did not declare, so Zod stripped each one and the
 * handler stored nothing or an empty list. The schema now declares each one,
 * bounded, and the tool advertises each one.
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
    { name: "scientific-contract", version: "1.0.0" },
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
    await call("deepthinking_scientific", {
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

/** Send the fields, then check that each one is stored as sent. */
async function expectStored(mode: string, fields: Record<string, unknown>) {
  const t = await stored(mode, fields);
  for (const [key, value] of Object.entries(fields)) {
    expect(t[key], key).toEqual(value);
  }
}

describe("deepthinking_scientific scientificmethod contract", () => {
  it("stores the research fields the client sent", async () => {
    await expectStored("scientificmethod", {
      researchQuestion: {
        id: "rq1",
        question: "does light speed growth",
        variables: { independent: ["light"], dependent: ["growth"] },
      },
      scientificHypotheses: [
        {
          id: "h1",
          type: "directional",
          statement: "more light, more growth",
          testable: true,
          falsifiable: true,
        },
      ],
      experiment: {
        id: "e1",
        type: "experimental",
        design: "randomized",
        independentVariables: [
          { id: "v1", name: "light", measurementScale: "ratio", unit: "lux" },
        ],
        sampleSize: 40,
        randomization: true,
        blinding: "single",
      },
      data: {
        id: "d1",
        measurements: [{ variableId: "v2", values: [1.2, 1.5] }],
        dataQuality: { completeness: 0.9, reliability: 0.8, validity: 0.7 },
      },
      analysis: {
        id: "a1",
        tests: [
          {
            id: "t1",
            name: "t-test",
            hypothesisTested: "h1",
            testStatistic: 2.5,
            pValue: 0.02,
            alpha: 0.05,
            result: "reject_null",
          },
        ],
        summary: "light helps",
      },
    });
  });

  it("keeps an empty hypothesis list when none is sent", async () => {
    const t = await stored("scientificmethod", {});
    expect(t.scientificHypotheses).toEqual([]);
  });
});

describe("deepthinking_scientific systemsthinking contract", () => {
  it("stores the system fields the client sent", async () => {
    await expectStored("systemsthinking", {
      system: { id: "s1", name: "lake", boundary: "the basin", purpose: "fish" },
      components: [
        { id: "c1", name: "fish", type: "stock", initialValue: 100 },
      ],
      leveragePoints: [
        {
          id: "l1",
          name: "quota",
          location: "c1",
          effectiveness: 0.7,
          difficulty: 0.4,
          type: "parameter",
        },
      ],
      behaviors: [
        { id: "b1", name: "boom", pattern: "overshoot_collapse", causes: ["c1"] },
      ],
    });
  });

  it("rejects a leverage effectiveness above 1", async () => {
    const result: any = await client.callTool({
      name: "deepthinking_scientific",
      arguments: {
        mode: "systemsthinking",
        thought: "bounds",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        leveragePoints: [{ id: "l1", effectiveness: 2 }],
      },
    });
    expect(result.isError).toBe(true);
  });
});

describe("deepthinking_scientific formallogic contract", () => {
  it("stores the logic fields the client sent", async () => {
    await expectStored("formallogic", {
      logicalInferences: [
        {
          id: "i1",
          rule: "modus_ponens",
          premises: ["p", "p->q"],
          conclusion: "q",
          valid: true,
        },
      ],
      proof: {
        id: "pr1",
        theorem: "q",
        technique: "direct",
        steps: [{ stepNumber: 1, statement: "p", justification: "premise" }],
        conclusion: "q",
        valid: true,
        completeness: 1,
      },
      truthTable: {
        id: "tt1",
        propositions: ["p"],
        rows: [{ rowNumber: 1, assignments: { p: true }, result: true }],
        isTautology: false,
      },
      satisfiability: {
        id: "sat1",
        formula: "p",
        satisfiable: true,
        model: { p: true },
        method: "dpll",
      },
    });
  });
});

describe("deepthinking_scientific advertisement", () => {
  it("advertises every added field", async () => {
    const { tools } = await client.listTools();
    const tool: any = tools.find((t) => t.name === "deepthinking_scientific");
    expect(Object.keys(tool.inputSchema.properties)).toEqual(
      expect.arrayContaining([
        "researchQuestion",
        "scientificHypotheses",
        "experiment",
        "data",
        "analysis",
        "system",
        "components",
        "leveragePoints",
        "behaviors",
        "logicalInferences",
        "proof",
        "truthTable",
        "satisfiability",
      ]),
    );
  });
});
