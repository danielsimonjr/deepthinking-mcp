/**
 * The add_thought flow reports the `validate()` findings of the causal handler.
 *
 * The registry records each `validate()` finding of the causal mode as one
 * `inputWarnings` sentence. An error of `validate()` is reported the same way:
 * nothing is rejected, and the thought is still created.
 */
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  ModeHandlerRegistry,
  registerAllHandlers,
} from "../../../../src/modes/index.js";
import { toolSchemas } from "../../../../src/tools/definitions.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

function inputFor(extra: Record<string, unknown> = {}): ThinkingToolInput {
  return {
    action: "add_thought",
    mode: "causal",
    thought: "map the causes",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("causal: validate() findings reach inputWarnings", () => {
  let registry: ModeHandlerRegistry;

  beforeEach(() => {
    ModeHandlerRegistry.resetInstance();
    registerAllHandlers();
    registry = ModeHandlerRegistry.getInstance();
  });

  afterEach(() => {
    ModeHandlerRegistry.resetInstance();
  });

  function create(extra: Record<string, unknown> = {}): Stored {
    return registry.createThought(inputFor(extra), "s1") as unknown as Stored;
  }

  function reported(thought: Stored, start: string): boolean {
    return (thought.inputWarnings ?? []).some((s) => s.startsWith(start));
  }

  const node = (id: string) => ({ id, name: id });
  const edge = (from: string, to: string, extra = {}) => ({
    from,
    to,
    ...extra,
  });

  it("does not flag a valid {node, value, effect} intervention", () => {
    const thought = create({
      nodes: [node("a"), node("b")],
      edges: [edge("a", "b")],
      interventions: [{ node: "a", value: "high", effect: "b rises" }],
    });
    expect(thought.mode).toBe("causal");
    expect(reported(thought, "interventions:")).toBe(false);
    expect((thought.inputWarnings ?? []).some((w) => w.includes("undefined"))).toBe(false);
  });

  it("stores the intervention under the names the exporters read", () => {
    const thought = create({
      nodes: [node("a")],
      interventions: [{ node: "a", value: "high", effect: "b rises" }],
    }) as Record<string, any>;
    expect(thought.interventions[0]).toMatchObject({
      nodeId: "a",
      action: "high",
      expectedEffects: [],
      node: "a",
      value: "high",
      effect: "b rises",
    });
  });

  it("reports an intervention on a node the graph does not have", () => {
    const thought = create({
      nodes: [node("a")],
      interventions: [{ node: "zzz" }],
    });
    expect(
      reported(
        thought,
        "interventions: Intervention targets non-existent node: zzz",
      ),
    ).toBe(true);
  });

  it("reports an edge to an unknown node, a duplicate node and a self-loop", () => {
    const thought = create({
      nodes: [node("a"), node("a")],
      edges: [edge("a", "q"), edge("a", "a")],
    });
    expect(reported(thought, "causalGraph.nodes: Duplicate node IDs")).toBe(
      true,
    );
    expect(
      reported(
        thought,
        "causalGraph.edges: Edge references non-existent target node: q",
      ),
    ).toBe(true);
    expect(
      reported(thought, "causalGraph.edges: 1 self-loop(s) detected: a"),
    ).toBe(true);
  });

  it("reports a cycle", () => {
    const thought = create({
      nodes: [node("a"), node("b")],
      edges: [edge("a", "b"), edge("b", "a")],
    });
    expect(reported(thought, "causalGraph: Detected 1 cycle(s)")).toBe(true);
  });

  it("suggests confounders for a graph of three nodes", () => {
    const thought = create({
      nodes: [node("a"), node("b"), node("c")],
      edges: [edge("a", "b")],
    });
    expect(reported(thought, "confounders: No confounders specified")).toBe(
      true,
    );
  });

  it("reports nothing for a consistent graph", () => {
    const thought = create({
      nodes: [node("a"), node("b")],
      edges: [edge("a", "b", { strength: 0.5, confidence: 0.8 })],
      interventions: [{ node: "a" }],
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("reports nothing for a plain thought", () => {
    expect(create().inputWarnings).toBeUndefined();
  });

  it("does not let a null entry make validate() fail", () => {
    const thoughts = [
      create({ nodes: [null] }),
      create({ nodes: [node("a")], edges: [null] }),
      create({ nodes: [node("a")], interventions: [null] }),
    ];
    for (const thought of thoughts) {
      expect(thought.mode).toBe("causal");
      expect(reported(thought, "validate() failed")).toBe(false);
    }
  });

  it("the tool schema keeps edges[].confidence (row 3433)", () => {
    const schema = (toolSchemas as any).deepthinking_causal;
    const base = {
      sessionId: "00000000-0000-4000-8000-000000000000",
      mode: "causal",
      thought: "t",
      thoughtNumber: 1,
      totalThoughts: 1,
      nextThoughtNeeded: false,
    };
    const e = { from: "a", to: "b", confidence: 0.7 };
    const flat = schema.parse({
      ...base,
      nodes: [node("a"), node("b")],
      edges: [e],
    });
    expect(flat.edges[0].confidence).toBe(0.7);
    const nested = schema.parse({
      ...base,
      causalGraph: { nodes: [node("a"), node("b")], edges: [e] },
    });
    expect(nested.causalGraph.edges[0].confidence).toBe(0.7);
    expect(() =>
      schema.parse({
        ...base,
        nodes: [node("a")],
        edges: [{ ...e, confidence: 2 }],
      }),
    ).toThrow();
  });
});
