/**
 * Ignored malformed fields are reported
 *
 * A newly declared optional field of the academic and computability modes drops
 * a malformed value and the call goes on. The reply names the dropped fields,
 * so the client learns that the value was not stored.
 */

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import { server } from "../../src/index.js";

let client: Client;

beforeAll(async () => {
  const [clientTransport, serverTransport] =
    InMemoryTransport.createLinkedPair();
  client = new Client(
    { name: "ignored-fields-test", version: "1.0.0" },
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

const BASE = {
  thought: "A thought",
  thoughtNumber: 1,
  totalThoughts: 2,
  nextThoughtNeeded: true,
};

async function call(name: string, args: Record<string, unknown>) {
  const result: any = await client.callTool({
    name,
    arguments: { ...BASE, ...args },
  });
  expect(result.isError, result.content?.[0]?.text).toBeFalsy();
  return result.content[0].text as string;
}

describe("ignored malformed field warning", () => {
  it("names a field whose value is malformed", async () => {
    const text = await call("deepthinking_academic", {
      mode: "synthesis",
      findings: "one finding",
    });
    expect(text).toContain("Ignored malformed field(s): findings");
  });

  it("names every ignored field, in schema order, for the computability mode", async () => {
    const text = await call("deepthinking_mathematics", {
      mode: "computability",
      currentProblem: "HALT",
      machines: "M",
    });
    expect(text).toContain(
      "Ignored malformed field(s): machines, currentProblem",
    );
  });

  it("names a field that one bad nested item invalidates", async () => {
    const text = await call("deepthinking_academic", {
      mode: "synthesis",
      findings: [{ id: "a" }, { evidenceStrength: "bogus" }],
    });
    expect(text).toContain("Ignored malformed field(s): findings");
  });

  it("names a null value", async () => {
    const text = await call("deepthinking_academic", {
      mode: "argumentation",
      currentArgument: null,
    });
    expect(text).toContain("Ignored malformed field(s): currentArgument");
  });

  it("adds no warning for a well-formed value", async () => {
    const text = await call("deepthinking_academic", {
      mode: "synthesis",
      findings: [{ id: "a", statement: "S", evidenceStrength: "strong" }],
    });
    expect(text).not.toContain("Ignored malformed");
    expect(() => JSON.parse(text)).not.toThrow();
  });

  it("adds no warning for an absent field", async () => {
    const text = await call("deepthinking_mathematics", {
      mode: "computability",
    });
    expect(text).not.toContain("Ignored malformed");
  });

  it("does not report a field that was declared before", async () => {
    // `sources` and `themes` were declared before; a malformed value still fails the call.
    const result: any = await client
      .callTool({
        name: "deepthinking_academic",
        arguments: { ...BASE, mode: "synthesis", sources: "none" },
      })
      .catch((error) => ({
        isError: true,
        content: [{ text: String(error) }],
      }));
    expect(result.isError).toBe(true);
    expect(result.content[0].text).not.toContain("Ignored malformed");
  });

  it("does not report a field of another tool that shares a name", async () => {
    const text = await call("deepthinking_core", {
      mode: "deductive",
      keyInsight: 12345,
    });
    expect(text).not.toContain("Ignored malformed");
  });
});
