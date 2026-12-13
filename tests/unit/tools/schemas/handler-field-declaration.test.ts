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

  it("rejects a wrong type on a newly declared field", () => {
    expect(
      parse("deepthinking_academic", {
        mode: "critique",
        verdict: { recommendation: "maybe" },
      }).success,
    ).toBe(false);
    expect(
      parse("deepthinking_academic", {
        mode: "analysis",
        totalSegments: "many",
      }).success,
    ).toBe(false);
    expect(
      parse("deepthinking_academic", {
        mode: "synthesis",
        concepts: "not a list",
      }).success,
    ).toBe(false);
  });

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

  it("rejects a wrong type on a newly declared field", () => {
    expect(
      parse("deepthinking_mathematics", {
        mode: "computability",
        machines: [
          {
            transitions: [
              {
                fromState: "a",
                readSymbol: "0",
                toState: "b",
                writeSymbol: "1",
                direction: "up",
              },
            ],
          },
        ],
      }).success,
    ).toBe(false);
    expect(
      parse("deepthinking_mathematics", {
        mode: "computability",
        classicProblems: ["not_a_problem"],
      }).success,
    ).toBe(false);
    expect(
      parse("deepthinking_mathematics", {
        mode: "computability",
        reductions: "R",
      }).success,
    ).toBe(false);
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
