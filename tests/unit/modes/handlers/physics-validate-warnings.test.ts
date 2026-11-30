/**
 * The add_thought flow reports the `validate()` findings of the physics handler.
 *
 * The registry records each `validate()` finding of the physics mode as one
 * `inputWarnings` sentence. An error of `validate()` is reported the same way:
 * nothing is rejected, and the thought is still created.
 */
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  ModeHandlerRegistry,
  registerAllHandlers,
} from "../../../../src/modes/index.js";
import type { ThinkingToolInput } from "../../../../src/tools/thinking.js";

function inputFor(extra: Record<string, unknown> = {}): ThinkingToolInput {
  return {
    action: "add_thought",
    mode: "physics",
    thought: "conservation of energy in a field",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("physics: validate() findings reach inputWarnings", () => {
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

  it("reports a tensor rank that is not a tuple", () => {
    const thought = create({
      tensorProperties: {
        rank: [1],
        components: "T",
        latex: "T",
        transformation: "covariant",
      },
    });
    expect(thought.mode).toBe("physics");
    expect(
      reported(thought, "tensorProperties.rank: Tensor rank must be a tuple"),
    ).toBe(true);
  });

  it("reports a negative tensor rank index", () => {
    const thought = create({
      tensorProperties: {
        rank: [-1, 1],
        components: "T",
        latex: "T",
        transformation: "covariant",
      },
    });
    expect(
      reported(
        thought,
        "tensorProperties.rank: Tensor rank indices must be non-negative",
      ),
    ).toBe(true);
  });

  it("reports a tensor with no LaTeX and an unknown transformation", () => {
    const thought = create({
      tensorProperties: {
        rank: [1, 1],
        components: "T",
        transformation: "sideways",
      },
    });
    expect(reported(thought, "tensorProperties.latex: No LaTeX")).toBe(true);
    expect(
      reported(
        thought,
        "tensorProperties.transformation: Unknown transformation type: sideways",
      ),
    ).toBe(true);
  });

  it("reports a physical interpretation with no quantity, units or conservation laws", () => {
    const thought = create({ physicalInterpretation: {} });
    expect(
      reported(
        thought,
        "physicalInterpretation.quantity: No physical quantity",
      ),
    ).toBe(true);
    expect(reported(thought, "physicalInterpretation.units: No units")).toBe(
      true,
    );
    expect(
      reported(
        thought,
        "physicalInterpretation.conservationLaws: No conservation laws",
      ),
    ).toBe(true);
  });

  it("reports a field theory context with no fields or symmetry group", () => {
    const thought = create({ fieldTheoryContext: {} });
    expect(reported(thought, "fieldTheoryContext.fields: No fields")).toBe(
      true,
    );
    expect(
      reported(thought, "fieldTheoryContext.symmetryGroup: No symmetry group"),
    ).toBe(true);
  });

  it("suggests tensor properties for a tensor formulation", () => {
    const thought = create({ thoughtType: "tensor_formulation" });
    expect(
      reported(thought, "tensorProperties: tensor_formulation typically"),
    ).toBe(true);
  });

  it("reports nothing for a complete request", () => {
    const thought = create({
      tensorProperties: {
        rank: [1, 1],
        components: "T",
        latex: "T",
        transformation: "covariant",
      },
      physicalInterpretation: {
        quantity: "energy",
        units: "J",
        conservationLaws: ["energy"],
      },
      fieldTheoryContext: { fields: ["phi"], symmetryGroup: "U(1)" },
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("reports nothing for a plain thought", () => {
    expect(create().inputWarnings).toBeUndefined();
  });

  it("reports an out-of-range uncertainty and keeps the thought", () => {
    const thought = create({ uncertainty: 1.5 });
    expect(thought.uncertainty).toBe(1.5);
    expect(
      reported(
        thought,
        "uncertainty: Uncertainty (1.5) must be between 0 and 1",
      ),
    ).toBe(true);
  });
});
