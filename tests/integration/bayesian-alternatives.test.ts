/**
 * Bayesian: hypothesis.alternatives is a list of strings
 *
 * `BayesianHypothesis.alternatives` is `string[]`, the schema declares a string
 * list, and the visual exporters join it with ", ". When no hypothesis was sent,
 * BayesianHandler built the alternatives from `hypotheses[]` as objects, so the
 * HTML export printed "[object Object]". The handler now stores the id of each
 * alternative, or its text when it has no id.
 */

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import { server } from "../../src/index.js";

let client: Client;

beforeAll(async () => {
  const [clientTransport, serverTransport] =
    InMemoryTransport.createLinkedPair();
  client = new Client(
    { name: "bayesian-alternatives", version: "1.0.0" },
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

async function addBayesian(): Promise<string> {
  const answer = JSON.parse(
    await call("deepthinking_probabilistic", {
      mode: "bayesian",
      thought: "which cause",
      thoughtNumber: 1,
      totalThoughts: 1,
      nextThoughtNeeded: false,
      hypotheses: [
        { id: "h1", description: "rain" },
        { id: "h2", description: "sprinkler" },
      ],
    }),
  );
  return answer.sessionId;
}

describe("bayesian hypothesis.alternatives", () => {
  it("stores the alternatives as strings", async () => {
    const sessionId = await addBayesian();
    const exported = JSON.parse(
      await call("deepthinking_session", {
        action: "export",
        sessionId,
        exportFormat: "json",
      }),
    );
    const thoughts = exported.thoughts ?? exported.session?.thoughts;
    expect(thoughts[thoughts.length - 1].hypothesis.alternatives).toEqual([
      "h1",
      "h2",
    ]);
  });

  it("prints the alternatives in the HTML export", async () => {
    const sessionId = await addBayesian();
    const html = await call("deepthinking_session", {
      action: "export",
      sessionId,
      exportFormat: "html",
    });
    expect(html).not.toContain("[object Object]");
  });
});
