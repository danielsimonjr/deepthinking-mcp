/**
 * Handler fields reach the handler
 *
 * Zod removes a property that the schema does not declare, so a handler never
 * sees it. The academic and computability handlers read fields that the schemas
 * once left out. This test pins that each of those fields passes the Zod schema
 * of its tool, reaches the stored thought, is checked by type, and that an input
 * that was valid before is still valid. The size cap limits what `tools/list`
 * advertises; `advertised-omissions.ts` pins what stays unlisted.
 */

import { describe, it, expect } from "vitest";
import { toolSchemas } from "../../../../src/tools/definitions.js";
import { ThoughtFactory } from "../../../../src/services/ThoughtFactory.js";

const BASE = {
  thought: "A thought",
  thoughtNumber: 1,
  totalThoughts: 2,
  nextThoughtNeeded: true,
};
const SESSION_ID = "00000000-0000-4000-8000-000000000000";

/** One valid sample value per field, as a client sends it (members left out are allowed). */
const ACADEMIC: Record<string, Record<string, unknown>> = {
  synthesis: {
    concepts: [{ id: "c1", term: "Term", frequency: 2 }],
    findings: [{ id: "f1", statement: "S", evidenceStrength: "strong" }],
    patterns: [{ id: "p1", name: "P", type: "trend" }],
    relations: [{ id: "r1", fromId: "c1", toId: "c2", type: "supports" }],
    contradictions: [{ id: "x1", description: "D" }],
    framework: { id: "fw", name: "F", coreConstructs: [{ id: "c1" }] },
    conclusions: [{ statement: "S", confidence: 0.7 }],
    reviewMetadata: { searchStrategy: ["q"], sourcesIncluded: 3 },
  },
  argumentation: {
    currentClaim: { id: "cl", statement: "S", type: "fact" },
    backings: [{ id: "b1", content: "C", warrantId: "w1" }],
    qualifiers: [{ id: "q1", term: "probably", certainty: 0.8 }],
    arguments: [{ id: "a1", claim: { id: "cl" } }],
    currentArgument: { id: "a1", claim: { id: "cl" } },
    argumentChain: { id: "ch", arguments: [{ id: "a1" }] },
    dialectic: { id: "d", topic: "T", thesis: { id: "t", role: "thesis" } },
    rhetoricalStrategies: [{ id: "rs", appeal: "logos", effectiveness: 0.5 }],
    audienceConsideration: { targetAudience: "Peers" },
    fallacies: [{ id: "fa", name: "Ad hominem", severity: "minor" }],
  },
  critique: {
    critiquePoints: [{ id: "cp", type: "weakness", severity: "major" }],
    methodologyEvaluation: { id: "m", design: { designType: "RCT" } },
    argumentCritique: { id: "ac", rating: 3 },
    evidenceCritique: { id: "ev", cherryPicking: false },
    contributionEvaluation: { id: "co", clarity: 4 },
    improvements: [{ id: "i", area: "A", priority: "essential" }],
    verdict: { recommendation: "major_revision", confidence: 0.6 },
  },
  analysis: {
    dataSegments: [{ id: "s1", sourceId: "d1", text: "T" }],
    totalSegments: 12,
    codebook: { id: "cb", codes: [{ id: "k1", label: "L" }] },
    currentCodes: [{ id: "k1", label: "L", type: "initial" }],
    thematicMap: { id: "tm", themes: [{ id: "th", level: "initial" }] },
    gtCategories: [{ id: "g", isCore: true }],
    theoreticalSampling: [{ id: "ts", samplingDecision: "D" }],
    discoursePatterns: [{ id: "dp", type: "rhetorical_device" }],
    rigorAssessment: { credibility: { rating: 4 } },
  },
};

const COMPUTABILITY: Record<string, unknown> = {
  machines: [
    {
      name: "M",
      states: ["q0"],
      transitions: [
        {
          fromState: "q0",
          readSymbol: "0",
          toState: "q0",
          writeSymbol: "0",
          direction: "R",
        },
      ],
    },
  ],
  computationTrace: { machine: "m1", input: "01", result: "accept" },
  problems: [{ id: "p", name: "HALT", decidabilityStatus: "undecidable" }],
  currentProblem: { id: "p", name: "HALT" },
  reductions: [{ id: "r", fromProblem: "A", toProblem: "B", type: "many_one" }],
  reductionChain: ["r"],
  decidabilityProof: {
    problem: "HALT",
    conclusion: "undecidable",
    method: "diagonalization",
    diagonalization: { pattern: "turing" },
  },
  diagonalization: { pattern: "cantor" },
  complexityAnalysis: { problem: "SAT", complexityClass: "NP" },
  oracleAnalysis: { baseClass: "P", oracle: "SAT", resultingClass: "P^SAT" },
  classicProblems: ["halting_problem"],
  keyInsight: "Insight",
};

const factory = new ThoughtFactory();

function parse(tool: string, input: Record<string, unknown>) {
  return (toolSchemas as Record<string, any>)[tool].safeParse({
    ...BASE,
    ...input,
  });
}

function store(tool: string, input: Record<string, unknown>): any {
  const parsed = parse(tool, input);
  expect(parsed.success, JSON.stringify(parsed.error?.issues)).toBe(true);
  return factory.createThought(
    { ...parsed.data, action: "add_thought" } as never,
    SESSION_ID,
  );
}

describe("academic handler fields", () => {
  for (const [mode, fields] of Object.entries(ACADEMIC)) {
    describe(mode, () => {
      it.each(Object.keys(fields))(
        "keeps %s through Zod and the handler",
        (field) => {
          const thought = store("deepthinking_academic", {
            mode,
            [field]: fields[field],
          });
          expect(thought[field], field).toBeDefined();
        },
      );

      it("accepts every field of the mode at once", () => {
        const thought = store("deepthinking_academic", { mode, ...fields });
        for (const field of Object.keys(fields))
          expect(thought[field], field).toBeDefined();
      });
    });
  }

  it("still accepts an input that was valid before", () => {
    const parsed = parse("deepthinking_academic", {
      mode: "synthesis",
      sources: [{ id: "s", title: "T" }],
      themes: [{ id: "t", name: "N" }],
      keyInsight: "K",
    });
    expect(parsed.success).toBe(true);
    expect(Object.keys(parsed.data).sort()).toEqual(
      [
        "keyInsight",
        "mode",
        "nextThoughtNeeded",
        "sources",
        "thought",
        "thoughtNumber",
        "themes",
        "totalThoughts",
      ].sort(),
    );
  });
});

describe("computability handler fields", () => {
  it.each(Object.keys(COMPUTABILITY))(
    "keeps %s through Zod and the handler",
    (field) => {
      const thought = store("deepthinking_mathematics", {
        mode: "computability",
        thoughtType: "machine_definition",
        [field]: COMPUTABILITY[field],
      });
      expect(thought[field], field).toBeDefined();
    },
  );

  it("fills the members that a machine leaves out", () => {
    const thought = store("deepthinking_mathematics", {
      mode: "computability",
      machines: [{ name: "M" }],
    });
    expect(thought.machines[0].blankSymbol).toBe("_");
    expect(thought.machines[0].type).toBe("deterministic");
  });

  it("still accepts an input that was valid before", () => {
    const parsed = parse("deepthinking_mathematics", {
      mode: "mathematics",
      theorem: "T",
      proofStrategy: { type: "direct", steps: ["a"] },
    });
    expect(parsed.success).toBe(true);
    expect(Object.keys(parsed.data).sort()).toEqual(
      [
        "mode",
        "nextThoughtNeeded",
        "proofStrategy",
        "theorem",
        "thought",
        "thoughtNumber",
        "totalThoughts",
      ].sort(),
    );
  });
});

/**
 * A malformed value of a newly declared field is ignored
 *
 * Before these fields were declared, Zod removed them and the call went on. A
 * client that sent a malformed value kept a stored thought. Each newly declared
 * top-level field keeps that outcome: the field is dropped, the call succeeds,
 * and the handler sees no value. A well-formed value reaches the handler.
 */
describe("a malformed optional field of the academic and computability modes is ignored", () => {
  const PROBES: [string, string, Record<string, unknown>][] = [
    [
      "deepthinking_academic",
      "currentArgument",
      {
        mode: "argumentation",
        currentArgument: { claim: { type: "hypothesis" } },
      },
    ],
    [
      "deepthinking_academic",
      "currentArgument",
      { mode: "argumentation", currentArgument: null },
    ],
    [
      "deepthinking_academic",
      "findings",
      { mode: "synthesis", findings: "one finding" },
    ],
    [
      "deepthinking_academic",
      "codebook",
      { mode: "analysis", codebook: { codes: [{ id: "k", frequency: "3" }] } },
    ],
    [
      "deepthinking_academic",
      "reviewMetadata",
      { mode: "synthesis", reviewMetadata: { sourcesIncluded: 3.5 } },
    ],
    [
      "deepthinking_mathematics",
      "machines",
      {
        mode: "computability",
        machines: [
          {
            transitions: [
              {
                fromState: "a",
                readSymbol: "0",
                toState: "b",
                writeSymbol: "1",
                direction: "N",
              },
            ],
          },
        ],
      },
    ],
    [
      "deepthinking_mathematics",
      "currentProblem",
      { mode: "computability", currentProblem: "HALT" },
    ],
  ];

  it.each(PROBES)(
    "%s: malformed %s is dropped and the call succeeds",
    (tool, field, input) => {
      const parsed = parse(tool, input);
      expect(parsed.success, JSON.stringify(parsed.error?.issues)).toBe(true);
      expect(parsed.data[field]).toBeUndefined();
      const without = { ...input };
      delete without[field];
      expect(store(tool, input)[field]).toEqual(store(tool, without)[field]);
    },
  );

  const SAMPLES: [string, string, string, unknown][] = [
    ...Object.entries(ACADEMIC).flatMap(([mode, fields]) =>
      Object.entries(fields).map(
        ([f, v]) =>
          ["deepthinking_academic", mode, f, v] as [
            string,
            string,
            string,
            unknown,
          ],
      ),
    ),
    ...Object.entries(COMPUTABILITY).map(
      ([f, v]) =>
        ["deepthinking_mathematics", "computability", f, v] as [
          string,
          string,
          string,
          unknown,
        ],
    ),
  ];

  it.each(SAMPLES)(
    "%s %s: a wrong type for %s is dropped, a good value is kept",
    (tool, mode, field, good) => {
      const bad = typeof good === "string" ? 12345 : "not valid";
      const dropped = parse(tool, { mode, [field]: bad });
      expect(dropped.success, JSON.stringify(dropped.error?.issues)).toBe(true);
      expect(dropped.data[field]).toBeUndefined();
      const kept = parse(tool, { mode, [field]: good });
      expect(kept.success).toBe(true);
      expect(kept.data[field]).toEqual(good);
    },
  );
});
