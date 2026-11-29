/**
 * Causal: the handler stores the thought type the client sent
 *
 * CausalHandler supports six thought types. The stored-type check
 * (`toExtendedThoughtType`) accepted only `problem_definition` of them, so
 * the other five fell back to `problem_definition`.
 */

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import { server } from "../../src/index.js";

let client: Client;

beforeAll(async () => {
  const [clientTransport, serverTransport] =
    InMemoryTransport.createLinkedPair();
  client = new Client(
    { name: "causal-thought-types", version: "1.0.0" },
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

const TYPES = [
  "causal_graph_construction",
  "intervention_analysis",
  "counterfactual_analysis",
  "confounder_identification",
  "mechanism_discovery",
];

describe("causal thought types", () => {
  it.each(TYPES)("stores %s", async (thoughtType) => {
    const answer = JSON.parse(
      await call("deepthinking_causal", {
        mode: "causal",
        thought: "rain wets the grass",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        thoughtType,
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
    expect(thoughts[thoughts.length - 1].thoughtType).toBe(thoughtType);
  });

  it("keeps the default for an unknown type", async () => {
    const answer = JSON.parse(
      await call("deepthinking_causal", {
        mode: "causal",
        thought: "x",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        thoughtType: "not_a_type",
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
    expect(thoughts[thoughts.length - 1].thoughtType).toBe("problem_definition");
  });
});
