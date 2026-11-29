/**
 * Standard tool: the contract the sequential, shannon and hybrid handlers read
 *
 * The three handlers read fields that the Zod schema of deepthinking_standard
 * did not declare, so Zod stripped them and the handlers stored a default or
 * nothing. A read proxy on createThought lists 16 such fields. The schema now
 * declares each one, bounded, and the tool advertises each one.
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
    { name: "standard-contract", version: "1.0.0" },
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
    await call("deepthinking_standard", {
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

const ADDED = [
  "buildUpon",
  "branchFromThought",
  "recheckStep",
  "confidenceFactors",
  "alternativeApproaches",
  "knownLimitations",
  "thoughtType",
  "problemCharacteristics",
  "modeContributions",
  "convergenceStatus",
  "synthesisStrategy",
  "overallConfidence",
  "secondaryFeatures",
  "switchReason",
  "mathematicalModel",
  "tensorProperties",
  "physicalInterpretation",
];

describe("deepthinking_standard sequential contract", () => {
  it("stores buildUpon and branchFromThought", async () => {
    const t = await stored("sequential", {
      buildUpon: ["t-1", "t-2"],
      branchFromThought: 1,
    });
    expect(t.buildUpon).toEqual(["t-1", "t-2"]);
    expect(t.branchFromThought).toBe(1);
  });
});

describe("deepthinking_standard shannon contract", () => {
  it("stores the recheck step, factors, approaches and limitations", async () => {
    const t = await stored("shannon", {
      stage: "model",
      recheckStep: { stepToRecheck: "s1", reason: "new data" },
      confidenceFactors: {
        dataQuality: 0.9,
        methodologyRobustness: 0.8,
        assumptionValidity: 0.7,
      },
      alternativeApproaches: ["simulate"],
      knownLimitations: ["small sample"],
    });
    expect(t.recheckStep).toEqual({ stepToRecheck: "s1", reason: "new data" });
    expect(t.confidenceFactors).toEqual({
      dataQuality: 0.9,
      methodologyRobustness: 0.8,
      assumptionValidity: 0.7,
    });
    expect(t.alternativeApproaches).toEqual(["simulate"]);
    expect(t.knownLimitations).toEqual(["small sample"]);
  });

  it("keeps empty lists when nothing is sent", async () => {
    const t = await stored("shannon", { stage: "model" });
    expect(t.alternativeApproaches).toEqual([]);
    expect(t.knownLimitations).toEqual([]);
  });
});

describe("deepthinking_standard hybrid contract", () => {
  it("stores the hybrid fields the client sent", async () => {
    const t = await stored("hybrid", {
      thoughtType: "synthesis",
      activeModes: ["sequential", "shannon"],
      modeContributions: [
        {
          mode: "shannon",
          confidence: 0.9,
          insights: ["i"],
          evidence: ["e"],
          agreementWithOthers: 0.8,
        },
      ],
      convergenceStatus: { currentConfidence: 0.6, modesAgreeing: 2 },
      synthesisStrategy: "weighted",
      overallConfidence: 0.75,
      secondaryFeatures: ["proof"],
      switchReason: "needs a model",
      problemCharacteristics: { domain: "physics", complexity: "high" },
      mathematicalModel: { latex: "E=mc^2", symbolic: "E = m*c^2" },
      physicalInterpretation: {
        quantity: "energy",
        units: "J",
        conservationLaws: ["energy"],
      },
    });
    expect(t.thoughtType).toBe("synthesis");
    expect(t.modeContributions).toEqual([
      {
        mode: "shannon",
        confidence: 0.9,
        insights: ["i"],
        evidence: ["e"],
        agreementWithOthers: 0.8,
      },
    ]);
    expect(t.convergenceStatus.currentConfidence).toBe(0.6);
    expect(t.convergenceStatus.modesAgreeing).toBe(2);
    expect(t.synthesisStrategy).toBe("weighted");
    expect(t.overallConfidence).toBe(0.75);
    expect(t.secondaryFeatures).toEqual(["proof"]);
    expect(t.switchReason).toBe("needs a model");
    expect(t.problemCharacteristics.domain).toBe("physics");
    expect(t.problemCharacteristics.complexity).toBe("high");
    expect(t.mathematicalModel).toEqual({
      latex: "E=mc^2",
      symbolic: "E = m*c^2",
    });
    expect(t.physicalInterpretation.units).toBe("J");
  });

  it("keeps the parallel strategy when none is sent", async () => {
    const t = await stored("hybrid", {});
    expect(t.synthesisStrategy).toBe("parallel");
  });

  it("rejects an overall confidence above 1", async () => {
    const result: any = await client.callTool({
      name: "deepthinking_standard",
      arguments: {
        mode: "hybrid",
        thought: "bounds",
        thoughtNumber: 1,
        totalThoughts: 1,
        nextThoughtNeeded: false,
        overallConfidence: 2,
      },
    });
    expect(result.isError).toBe(true);
  });
});

describe("deepthinking_standard advertisement", () => {
  it("advertises every added field", async () => {
    const { tools } = await client.listTools();
    const tool: any = tools.find((t) => t.name === "deepthinking_standard");
    expect(Object.keys(tool.inputSchema.properties)).toEqual(
      expect.arrayContaining(ADDED),
    );
  });
});
