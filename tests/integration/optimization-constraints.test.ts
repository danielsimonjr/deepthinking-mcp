/**
 * Optimization: a string constraint keeps its text
 *
 * `deepthinking_strategic` declares `constraints` as a list of strings, but
 * OptimizationHandler normalized each entry as an object, so a string became a
 * default constraint with an empty description. The handler now stores the
 * string as the constraint description.
 */

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import { server } from "../../src/index.js";

let client: Client;

beforeAll(async () => {
  const [clientTransport, serverTransport] =
    InMemoryTransport.createLinkedPair();
  client = new Client(
    { name: "optimization-constraints", version: "1.0.0" },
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

describe("optimization string constraints", () => {
  it("stores the text of each string constraint", async () => {
    const answer = JSON.parse(
      await call("deepthinking_strategic", {
        mode: "optimization",
        thought: "plan the budget",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        constraints: ["cost <= 100", "time <= 5"],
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
    const stored = thoughts[thoughts.length - 1].optimizationConstraints;
    expect(stored.map((c: any) => c.description)).toEqual([
      "cost <= 100",
      "time <= 5",
    ]);
    expect(stored[0].type).toBe("hard");
  });
});
