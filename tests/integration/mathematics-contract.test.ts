/**
 * Mathematics tool: the contract the mathematics and physics handlers read
 *
 * MathematicsHandler stores `theorems`, `logicalForm` and `references` as
 * sent, and PhysicsHandler stores `fieldTheoryContext`. The Zod schema of
 * deepthinking_mathematics did not declare them, so Zod stripped each one. The
 * schema now declares each one, bounded, and the tool advertises each one.
 *
 * The four analysis outputs (decomposition, consistencyReport, gapAnalysis,
 * assumptionAnalysis) and the computability fields are not declared here.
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
    { name: "mathematics-contract", version: "1.0.0" },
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
    await call("deepthinking_mathematics", {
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

const reference = {
  type: "book",
  citation: "Rudin, Principles of Mathematical Analysis",
  relevance: "the theorem",
};

describe("deepthinking_mathematics mathematics contract", () => {
  it("stores theorems, logicalForm and references", async () => {
    const theorem = {
      name: "T1",
      statement: "Every bounded monotone sequence converges",
      hypotheses: ["the sequence is bounded", "the sequence is monotone"],
      conclusion: "the sequence converges",
      proof: "Take the supremum. The terms approach it. So it is the limit.",
      references: [reference],
    };
    const logicalForm = {
      premises: ["p", "p implies q"],
      conclusion: "q",
      inferenceRule: "modus ponens",
      rules: ["modus ponens"],
    };
    const t = await stored("mathematics", {
      theorems: [theorem],
      logicalForm,
      references: [reference],
    });
    expect(t.theorems).toEqual([theorem]);
    expect(t.logicalForm).toEqual(logicalForm);
    expect(t.references).toEqual([reference]);
  });

  it("keeps empty lists when nothing is sent", async () => {
    const t = await stored("mathematics", {});
    expect(t.theorems).toEqual([]);
    expect(t.references).toEqual([]);
  });

  it("rejects a reference type outside the list", async () => {
    const result: any = await client.callTool({
      name: "deepthinking_mathematics",
      arguments: {
        mode: "mathematics",
        thought: "bounds",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        references: [{ type: "blog", citation: "x" }],
      },
    });
    expect(result.isError).toBe(true);
  });
});

describe("deepthinking_mathematics physics contract", () => {
  it("stores fieldTheoryContext", async () => {
    const fieldTheoryContext = {
      fields: ["electron", "photon"],
      interactions: ["QED vertex"],
      symmetryGroup: "U(1)",
      gaugeSymmetries: ["U(1)"],
    };
    const t = await stored("physics", { fieldTheoryContext });
    expect(t.fieldTheoryContext).toEqual(fieldTheoryContext);
  });
});

describe("deepthinking_mathematics advertisement", () => {
  it("advertises the four added fields and not the analysis outputs", async () => {
    const { tools } = await client.listTools();
    const tool: any = tools.find((t) => t.name === "deepthinking_mathematics");
    const keys = Object.keys(tool.inputSchema.properties);
    expect(keys).toEqual(
      expect.arrayContaining([
        "theorems",
        "logicalForm",
        "references",
        "fieldTheoryContext",
      ]),
    );
    for (const output of [
      "decomposition",
      "consistencyReport",
      "gapAnalysis",
      "assumptionAnalysis",
    ]) {
      expect(keys).not.toContain(output);
    }
  });
});
