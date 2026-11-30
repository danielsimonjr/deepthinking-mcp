/**
 * The add_thought flow reports the `validate()` findings of the gametheory handler.
 *
 * The registry records each `validate()` finding of the gametheory mode as one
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
    mode: "gametheory",
    thought: "solve the game",
    thoughtNumber: 1,
    totalThoughts: 2,
    nextThoughtNeeded: true,
    ...extra,
  } as unknown as ThinkingToolInput;
}

type Stored = Record<string, unknown> & { inputWarnings?: string[] };

describe("gametheory: validate() findings reach inputWarnings", () => {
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

  const player = (id: string, extra: Record<string, unknown> = {}) => ({
    id,
    name: id,
    isRational: true,
    availableStrategies: [`${id}-s`],
    ...extra,
  });
  const strategy = (id: string, playerId: string, extra = {}) => ({
    id,
    playerId,
    name: id,
    description: id,
    isPure: true,
    ...extra,
  });
  const game = { id: "g", name: "g", type: "normal_form" };

  it("suggests players when there are none", () => {
    const thought = create();
    expect(thought.mode).toBe("gametheory");
    expect(
      reported(thought, "players: No players or payoff matrix defined"),
    ).toBe(true);
  });

  it("suggests a game definition for players without one", () => {
    const thought = create({ players: [player("p1")] });
    expect(reported(thought, "game: No formal game definition provided")).toBe(
      true,
    );
  });

  it("reports a duplicate player and a player with no strategies", () => {
    const thought = create({
      game,
      players: [player("p1"), player("p1", { availableStrategies: [] })],
    });
    expect(reported(thought, "players: Duplicate player ID: p1")).toBe(true);
    expect(
      reported(thought, "players.p1: Player p1 has no available strategies"),
    ).toBe(true);
  });

  it("reports a strategy for an unknown player and a player strategy that does not exist", () => {
    const thought = create({
      game,
      players: [player("p1")],
      strategies: [strategy("x", "nobody")],
    });
    expect(
      reported(
        thought,
        "strategies.x: Strategy references non-existent player: nobody",
      ),
    ).toBe(true);
    expect(
      reported(
        thought,
        "players.p1.availableStrategies: Player references non-existent strategy: p1-s",
      ),
    ).toBe(true);
  });

  it("reports mixed strategies whose probabilities do not sum to 1", () => {
    const thought = create({
      game,
      players: [player("p1", { availableStrategies: ["a", "b"] })],
      strategies: [
        strategy("a", "p1", { isPure: false, probability: 0.3 }),
        strategy("b", "p1", { isPure: false, probability: 0.3 }),
      ],
    });
    expect(
      reported(
        thought,
        "strategies: Mixed strategy probabilities for player p1 sum to 0.600",
      ),
    ).toBe(true);
  });

  it("reports a payoff matrix whose size does not match its dimensions", () => {
    const thought = create({
      game,
      players: [player("p1")],
      payoffMatrix: { players: ["p1", "p2"], dimensions: [2], payoffs: [] },
    });
    expect(reported(thought, "payoffMatrix:")).toBe(true);
  });

  it("reports nothing for a consistent game", () => {
    const thought = create({
      game,
      players: [player("p1")],
      strategies: [strategy("p1-s", "p1")],
    });
    expect(thought.inputWarnings).toBeUndefined();
  });

  it("does not let a null or odd entry make validate() fail", () => {
    const thoughts = [
      create({ players: [null] }),
      create({ strategies: [null], players: [player("p1")] }),
      create({ payoffMatrix: { players: ["p1"] } }),
    ];
    for (const thought of thoughts) {
      expect(thought.mode).toBe("gametheory");
      expect(reported(thought, "validate() failed")).toBe(false);
    }
  });
});
