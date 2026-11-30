/**
 * An unknown vocabulary value keeps its default and tells the client.
 *
 * The live add_thought flow calls `createThought` and never the handler's
 * `validate`. A handler that replaces an unknown `thoughtType`, `processType`,
 * `solutionStatus`, `modalLogicType`, `modalDomain` or constraint `type` or
 * `priority` with a default must record one `inputWarnings` sentence, which
 * `validateCommon` reports in the `validation` field of the answer.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  ModeHandlerRegistry,
  registerAllHandlers,
} from "../../../src/modes/index.js";
import { ThinkingMode } from "../../../src/types/core.js";
import type { ThinkingToolInput } from "../../../src/tools/thinking.js";

const ALL_MODES = Object.values(ThinkingMode) as ThinkingMode[];

function inputFor(
  mode: ThinkingMode,
  extra: Record<string, unknown> = {},
): ThinkingToolInput {
  return {
    action: "add_thought",
    mode,
    thought: "vocabulary check",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("unknown vocabulary values", () => {
  let registry: ModeHandlerRegistry;

  beforeEach(() => {
    ModeHandlerRegistry.resetInstance();
    registerAllHandlers();
    registry = ModeHandlerRegistry.getInstance();
  });

  afterEach(() => {
    ModeHandlerRegistry.resetInstance();
  });

  const create = (mode: ThinkingMode, extra: Record<string, unknown>) =>
    registry.createThought(inputFor(mode, extra), "s-1") as unknown as Stored;

  const thoughtTypeWarnings = (t: Stored) =>
    (t.inputWarnings ?? []).filter((s) => s.startsWith("Unknown thoughtType"));

  const modesWithList = () =>
    ALL_MODES.filter(
      (m) => registry.getHandler(m).supportedThoughtTypes !== undefined,
    );

  it("warns for most modes that store a thought type", () => {
    const warned = modesWithList().filter(
      (m) =>
        thoughtTypeWarnings(create(m, { thoughtType: "no_such_type" }))
          .length === 1,
    );
    expect(warned.length).toBeGreaterThan(20);
  });

  it.each(ALL_MODES)(
    "%s: an unknown thoughtType gives one warning when the stored type differs",
    (mode) => {
      const t = create(mode, { thoughtType: "no_such_type" });
      const warnings = thoughtTypeWarnings(t);
      const handler = registry.getHandler(mode);
      if (
        handler.supportedThoughtTypes === undefined ||
        typeof t.thoughtType !== "string" ||
        t.thoughtType === "no_such_type"
      ) {
        expect(warnings).toEqual([]);
        return;
      }
      expect(warnings).toHaveLength(1);
      expect(warnings[0]).toContain('"no_such_type"');
      expect(warnings[0]).toContain(
        `using the default ${JSON.stringify(t.thoughtType)}`,
      );
    },
  );

  it.each(ALL_MODES)("%s: a known thoughtType gives no warning", (mode) => {
    const list = registry.getHandler(mode).supportedThoughtTypes;
    if (!list || list.length === 0) return;
    const t = create(mode, { thoughtType: list[list.length - 1] });
    expect(thoughtTypeWarnings(t)).toEqual([]);
  });

  it("stochastic: an unknown processType keeps discrete_time and warns", () => {
    const t = create(ThinkingMode.STOCHASTIC, { processType: "brownian" });
    expect(t.processType).toBe("discrete_time");
    expect(
      (t.inputWarnings ?? []).some((s) =>
        s.startsWith(
          'Unknown processType "brownian"; using the default "discrete_time". Recognised values: discrete_time, continuous_time,',
        ),
      ),
    ).toBe(true);
  });

  it("modal: unknown modalLogicType and modalDomain keep K and alethic and warn", () => {
    const t = create(ThinkingMode.MODAL, {
      modalLogicType: "S9",
      modalDomain: "musical",
    });
    expect(t.modalLogicType).toBe("K");
    expect(t.modalDomain).toBe("alethic");
    const w = t.inputWarnings ?? [];
    expect(
      w.some((s) =>
        s.startsWith('Unknown modalLogicType "S9"; using the default "K".'),
      ),
    ).toBe(true);
    expect(
      w.some((s) =>
        s.startsWith(
          'Unknown modalDomain "musical"; using the default "alethic".',
        ),
      ),
    ).toBe(true);
  });

  it("modal: known values give no warning", () => {
    const t = create(ThinkingMode.MODAL, {
      modalLogicType: "S5",
      modalDomain: "epistemic",
    });
    expect(t.inputWarnings).toBeUndefined();
  });

  it("constraint: unknown solutionStatus, constraint type and priority keep defaults and warn", () => {
    const t = create(ThinkingMode.CONSTRAINT, {
      solutionStatus: "solved",
      cspConstraints: [
        {
          name: "c1",
          variables: ["x", "y"],
          expression: "x<y",
          type: "ternary",
          priority: "urgent",
        },
      ],
    });
    const constraints = t.constraints as Array<Record<string, unknown>>;
    expect(constraints[0]!.type).toBe("binary");
    expect(constraints[0]!.priority).toBe("required");
    const w = t.inputWarnings ?? [];
    expect(
      w.some((s) =>
        s.startsWith(
          'Unknown constraints[0].type "ternary"; using the default "binary".',
        ),
      ),
    ).toBe(true);
    expect(
      w.some((s) =>
        s.startsWith(
          'Unknown constraints[0].priority "urgent"; using the default "required".',
        ),
      ),
    ).toBe(true);
    expect(
      w.some((s) =>
        s.startsWith(
          `Unknown solutionStatus "solved"; using the default ${JSON.stringify(t.solutionStatus)}.`,
        ),
      ),
    ).toBe(true);
  });

  it("constraint: known values give no warning", () => {
    const t = create(ThinkingMode.CONSTRAINT, {
      solutionStatus: "found",
      variables: [{ id: "x", name: "x", domain: [1, 2] }],
      cspConstraints: [
        {
          name: "c1",
          variables: ["x"],
          expression: "x>0",
          type: "unary",
          priority: "soft",
        },
      ],
    });
    expect(t.inputWarnings).toBeUndefined();
  });
});
