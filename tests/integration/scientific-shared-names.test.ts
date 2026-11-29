/**
 * Scientific tool: the shared names `conclusion` and `propositions`
 *
 * `deepthinking_scientific` declares `conclusion` as text (the formal-logic
 * form) and `propositions` in the modal shape (`id`, `content`, `truthValue`).
 * The scientific-method handler stored the text as its conclusion object, and
 * the formal-logic handler stored modal-shape propositions as its own, so both
 * lost the text in the stored thought. Each handler now
 * converts the declared form to its own shape.
 */

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import { server } from "../../src/index.js";

let client: Client;

beforeAll(async () => {
  const [clientTransport, serverTransport] =
    InMemoryTransport.createLinkedPair();
  client = new Client(
    { name: "scientific-shared-names", version: "1.0.0" },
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

async function add(args: Record<string, unknown>): Promise<string> {
  const answer = JSON.parse(
    await call("deepthinking_scientific", {
      thought: "test the claim",
      thoughtNumber: 1,
      totalThoughts: 1,
      nextThoughtNeeded: false,
      ...args,
    }),
  );
  return answer.sessionId;
}

async function lastThought(sessionId: string): Promise<any> {
  const exported = JSON.parse(
    await call("deepthinking_session", {
      action: "export",
      sessionId,
      exportFormat: "json",
    }),
  );
  const thoughts = exported.thoughts ?? exported.session?.thoughts;
  return thoughts[thoughts.length - 1];
}


describe("scientific shared names", () => {
  it("scientificmethod stores a text conclusion as its statement", async () => {
    const id = await add({
      mode: "scientificmethod",
      conclusion: "the drug lowers blood pressure",
    });
    const t = await lastThought(id);
    expect(t.conclusion.statement).toBe("the drug lowers blood pressure");
    expect(t.conclusion.supportedHypotheses).toEqual([]);
  });

  it("formallogic stores modal-shape propositions in its own shape", async () => {
    const id = await add({
      mode: "formallogic",
      propositions: [{ id: "P", content: "it rains", truthValue: true }],
    });
    const t = await lastThought(id);
    expect(t.propositions[0]).toMatchObject({
      id: "P",
      symbol: "P",
      statement: "it rains",
      truthValue: true,
      type: "atomic",
    });
  });

  it("modal keeps its own propositions", async () => {
    const id = await add({
      mode: "modal",
      propositions: [{ id: "p1", content: "it rains" }],
    });
    const t = await lastThought(id);
    expect(t.propositions[0].content).toBe("it rains");
  });
});
