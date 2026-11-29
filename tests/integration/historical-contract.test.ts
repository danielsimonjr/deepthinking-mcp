/**
 * Temporal tool: the contract the historical handler reads
 *
 * HistoricalHandler reads `patterns`, `interpretations` and `methodology` and
 * stores them as sent. The Zod schema of deepthinking_temporal now declares all
 * three, bounded, and the tool advertises them. Before, Zod stripped them, so
 * a client's patterns were replaced by the auto-detected ones and its
 * interpretations and methodology were lost.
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
    { name: "historical-contract", version: "1.0.0" },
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
  return result;
}

const base = {
  mode: "historical",
  thought: "why did the empire fall",
  thoughtNumber: 1,
  totalThoughts: 1,
  nextThoughtNeeded: false,
};

async function stored(extra: Record<string, unknown>): Promise<any> {
  const added = await call("deepthinking_temporal", { ...base, ...extra });
  expect(added.isError, added.content?.[0]?.text).toBeFalsy();
  const answer = JSON.parse(added.content[0].text);
  const exported = await call("deepthinking_session", {
    action: "export",
    sessionId: answer.sessionId,
    exportFormat: "json",
  });
  const data = JSON.parse(exported.content[0].text);
  const thoughts = data.thoughts ?? data.session?.thoughts;
  return thoughts[thoughts.length - 1];
}

const pattern = {
  id: "p1",
  name: "overextension",
  type: "cyclical",
  instances: ["e1", "e2"],
  description: "frontiers grew faster than revenue",
  confidence: 0.7,
  counterexamples: ["e3"],
};
const interpretation = {
  id: "i1",
  claim: "fiscal collapse came first",
  school: "annales",
  evidence: ["s1"],
  counterarguments: ["military defeat came first"],
  confidence: 0.6,
  methodology: "quantitative",
};
const methodology = {
  approach: "annales",
  techniques: ["longue duree"],
  limitations: ["sparse records"],
  strengths: ["structural view"],
};

describe("deepthinking_temporal historical contract", () => {
  it("stores the patterns the client sent", async () => {
    const t = await stored({ patterns: [pattern] });
    expect(t.patterns).toEqual([pattern]);
  });

  it("stores the interpretations the client sent", async () => {
    const t = await stored({ interpretations: [interpretation] });
    expect(t.interpretations).toEqual([interpretation]);
  });

  it("stores the methodology the client sent", async () => {
    const t = await stored({ methodology });
    expect(t.methodology).toEqual(methodology);
  });

  it("rejects a pattern confidence outside 0 to 1", async () => {
    const r = await call("deepthinking_temporal", {
      ...base,
      patterns: [{ ...pattern, confidence: 3 }],
    });
    expect(r.isError).toBe(true);
  });

  it("rejects an unknown methodology approach", async () => {
    const r = await call("deepthinking_temporal", {
      ...base,
      methodology: { ...methodology, approach: "astrology" },
    });
    expect(r.isError).toBe(true);
  });

  it("advertises the three fields", async () => {
    const { tools } = await client.listTools();
    const tool: any = tools.find((t) => t.name === "deepthinking_temporal");
    expect(Object.keys(tool.inputSchema.properties)).toEqual(
      expect.arrayContaining(["patterns", "interpretations", "methodology"]),
    );
  });
});
