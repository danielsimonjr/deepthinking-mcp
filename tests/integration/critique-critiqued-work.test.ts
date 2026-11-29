/**
 * Critique: the declared `critiquedWork` reaches the stored work
 *
 * deepthinking_academic declares and advertises `critiquedWork`, and
 * CritiqueHandler used to read only `work`, which the tool does not declare.
 * Zod passed `critiquedWork` through and the handler stored "Untitled Work".
 * The handler now reads `work` first and `critiquedWork` second.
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
    { name: "critique-critiqued-work", version: "1.0.0" },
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

/** Add one critique thought and return the stored thought from the JSON export. */
async function storedCritique(extra: Record<string, unknown>): Promise<any> {
  const answer = JSON.parse(
    await call("deepthinking_academic", {
      mode: "critique",
      thought: "critique the paper",
      thoughtNumber: 1,
      totalThoughts: 1,
      nextThoughtNeeded: false,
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

describe("critique critiquedWork", () => {
  it("stores the critiquedWork the client sent", async () => {
    const critiquedWork = {
      id: "w1",
      title: "A study of sleep",
      authors: ["A. Author"],
      year: 2020,
      type: "empirical_study",
      field: "psychology",
    };
    const t = await storedCritique({ critiquedWork });
    expect(t.work).toEqual(critiquedWork);
  });

  it("keeps the default work when none is sent", async () => {
    const t = await storedCritique({});
    expect(t.work.title).toBe("Untitled Work");
  });
});
