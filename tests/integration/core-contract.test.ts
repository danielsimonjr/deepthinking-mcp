/**
 * Core tool: the contract the abductive handler reads
 *
 * AbductiveHandler reads `evidence` and `evaluationCriteria` from the request.
 * The Zod schema of deepthinking_core declares both, bounded, and the tool
 * advertises both, so a value the client sends reaches the stored thought.
 * Before, Zod stripped both keys and the handler always stored an empty
 * evidence list and the default criteria.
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
    { name: "core-contract", version: "1.0.0" },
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

/** Add one abductive thought and return the stored thought from the JSON export. */
async function storedAbductive(extra: Record<string, unknown>): Promise<any> {
  const answer = JSON.parse(
    await call("deepthinking_core", {
      mode: "abductive",
      thought: "why is the lawn wet",
      thoughtNumber: 1,
      totalThoughts: 1,
      nextThoughtNeeded: false,
      observations: ["the lawn is wet"],
      hypotheses: [{ id: "h1", explanation: "it rained" }],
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

describe("deepthinking_core abductive contract", () => {
  it("stores the evidence the client sent", async () => {
    const t = await storedAbductive({
      evidence: [
        {
          hypothesisId: "h1",
          type: "supporting",
          description: "the street is wet too",
          strength: 0.8,
        },
      ],
    });
    expect(t.evidence).toEqual([
      {
        hypothesisId: "h1",
        type: "supporting",
        description: "the street is wet too",
        strength: 0.8,
      },
    ]);
  });

  it("stores the evaluation criteria the client sent", async () => {
    const t = await storedAbductive({
      evaluationCriteria: {
        parsimony: 0.9,
        explanatoryPower: 0.7,
        plausibility: 0.6,
        testability: false,
      },
    });
    expect(t.evaluationCriteria).toEqual({
      parsimony: 0.9,
      explanatoryPower: 0.7,
      plausibility: 0.6,
      testability: false,
    });
  });

  it("keeps the defaults when neither field is sent", async () => {
    const t = await storedAbductive({});
    expect(t.evidence).toEqual([]);
    expect(t.evaluationCriteria).toEqual({
      parsimony: 0.5,
      explanatoryPower: 0.5,
      plausibility: 0.5,
      testability: true,
    });
  });

  it("rejects an evidence strength outside 0 to 1", async () => {
    const result: any = await client.callTool({
      name: "deepthinking_core",
      arguments: {
        mode: "abductive",
        thought: "bounds",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        evidence: [{ hypothesisId: "h1", strength: 2 }],
      },
    });
    expect(result.isError).toBe(true);
  });

  it("advertises both fields", async () => {
    const { tools } = await client.listTools();
    const core: any = tools.find((t) => t.name === "deepthinking_core");
    expect(Object.keys(core.inputSchema.properties)).toEqual(
      expect.arrayContaining(["evidence", "evaluationCriteria"]),
    );
  });
});
