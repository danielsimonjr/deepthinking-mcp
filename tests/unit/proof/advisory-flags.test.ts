/**
 * deepthinking_mathematics declares `includeConsistencyCheck`, `traceAssumptions`
 * and `analysisDepth`. A flag that is absent keeps the full analysis. Only an
 * explicit false (or "shallow") leaves a part out.
 */
import { describe, it, expect } from "vitest";
import { analyzeProofAdvisory } from "../../../src/proof/advisory.js";
import { MathematicsHandler } from "../../../src/modes/handlers/MathematicsHandler.js";
import { ThinkingMode } from "../../../src/types/index.js";
import type { ThinkingToolInput } from "../../../src/tools/thinking.js";

const PROOF = [
  "Assume that sqrt(2) is rational.",
  "Then sqrt(2) = a/b where a and b are integers with no common factor.",
  "Squaring both sides, we have 2 = a^2/b^2.",
  "Therefore a^2 = 2 b^2.",
  "Since a^2 is even, a is even.",
  "Let a = 2k for some integer k.",
  "By substitution, we get 4k^2 = 2b^2.",
  "This implies b^2 = 2k^2.",
  "Therefore a and b share the common factor 2.",
].join("\n");

function thought(flags: Record<string, unknown> = {}) {
  return {
    id: "m1",
    sessionId: "s1",
    mode: ThinkingMode.MATHEMATICS,
    thoughtType: "proof_construction",
    content: PROOF,
    thoughtNumber: 1,
    totalThoughts: 1,
    nextThoughtNeeded: false,
    timestamp: new Date(0).toISOString(),
    ...flags,
  } as never;
}

/** Replace each random UUID, which differs between two runs of the same analysis. */
function stable(value: unknown) {
  return JSON.parse(
    JSON.stringify(value).replace(
      /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g,
      "<uuid>",
    ),
  );
}

function run(flags: Record<string, unknown> = {}) {
  const r = analyzeProofAdvisory(thought(flags)) as any;
  expect(r?.available).toBe(true);
  return r;
}

describe("proof analysis flags", () => {
  it("includeConsistencyCheck false leaves out the inconsistencies", () => {
    const r = run({ includeConsistencyCheck: false });
    expect("inconsistencies" in r).toBe(false);
    expect("inconsistencies" in r.totals).toBe(false);
    expect("inconsistencies" in r.truncated).toBe(false);
    expect(r.gaps).toBeDefined();
  });

  it("traceAssumptions false leaves out the implicit assumptions", () => {
    const r = run({ traceAssumptions: false });
    expect("implicitAssumptions" in r).toBe(false);
    expect("implicitAssumptions" in r.totals).toBe(false);
    expect("implicitAssumptions" in r.truncated).toBe(false);
    expect(r.extended && "assumptions" in r.extended).toBe(false);
    expect(r.extended?.verification).toBeDefined();
  });

  it("analysisDepth shallow leaves out the extended engines", () => {
    const r = run({ analysisDepth: "shallow" });
    expect(r.extended).toBeUndefined();
    expect(r.atoms).toBeDefined();
  });

  it("an absent flag keeps today's output (control)", () => {
    const base = run();
    expect(Array.isArray(base.inconsistencies)).toBe(true);
    expect(Array.isArray(base.implicitAssumptions)).toBe(true);
    expect(base.extended?.assumptions).toBeDefined();
    expect(typeof base.totals.inconsistencies).toBe("number");
  });

  it("explicit true, standard and deep equal the absent flag (control)", () => {
    const base = run();
    expect(
      stable(
        run({
          includeConsistencyCheck: true,
          traceAssumptions: true,
          analysisDepth: "standard",
        }),
      ),
    ).toEqual(stable(base));
    expect(stable(run({ analysisDepth: "deep" }))).toEqual(stable(base));
  });

  it("the handler stores each flag only when sent", () => {
    const create = (extra: Record<string, unknown>) =>
      new MathematicsHandler().createThought(
        {
          mode: "mathematics",
          thought: "p",
          thoughtNumber: 1,
          totalThoughts: 1,
          nextThoughtNeeded: false,
          ...extra,
        } as unknown as ThinkingToolInput,
        "00000000-0000-4000-8000-000000000000",
      ) as any;
    const sent = create({
      analysisDepth: "shallow",
      includeConsistencyCheck: false,
      traceAssumptions: false,
    });
    expect(sent.analysisDepth).toBe("shallow");
    expect(sent.includeConsistencyCheck).toBe(false);
    expect(sent.traceAssumptions).toBe(false);
    const none = create({});
    for (const k of [
      "analysisDepth",
      "includeConsistencyCheck",
      "traceAssumptions",
    ]) {
      expect(k in none).toBe(false);
    }
  });
});
