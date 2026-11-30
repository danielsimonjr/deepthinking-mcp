/**
 * The causal fields of a causal thought.
 *
 * CausalHandler and GenericModeHandler (in causal mode) build the same six fields. Each handler
 * spreads the result after its base fields and its revision fields. CausalHandler.validate reads
 * the graph of the input in the same way.
 */

import { ThinkingMode } from "../../types/core.js";
import type { CausalThought, ExtendedThoughtType } from "../../types/core.js";
import type { CausalGraph, Intervention } from "../../types/modes/causal.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import { toExtendedThoughtType } from "../../utils/type-guards.js";

/**
 * The six fields that a causal thought takes from the input.
 */
type CausalFields = Pick<
  CausalThought,
  | "mode"
  | "causalGraph"
  | "interventions"
  | "mechanisms"
  | "confounders"
  | "observations"
  | "explanations"
> & { thoughtType: ExtendedThoughtType };

/**
 * Read the causal graph of the input.
 *
 * The graph is `input.causalGraph` when that is set. Otherwise it is built from `input.nodes` and
 * `input.edges`, each of which defaults to an empty list. A graph that is set stays as it is, and
 * a list that is set is not copied.
 */
export function readCausalGraph(input: ThinkingToolInput): CausalGraph {
  const { nodes, edges } = input as {
    nodes?: CausalGraph["nodes"];
    edges?: CausalGraph["edges"];
  };
  return (
    input.causalGraph || {
      nodes: nodes || [],
      edges: edges || [],
    }
  );
}

/**
 * Read the interventions of the input.
 *
 * The tool schema declares an intervention as `{ node, value, effect }`. The thought type, the
 * exporters and `validate()` read `nodeId`, `action` and `expectedEffects`. An intervention
 * that is an object keeps its own members, and gains `nodeId` (from `node`), `action` (from
 * `value`) and `expectedEffects` (empty) when it has none. A list with no such object, and a
 * value that is not a list, stay as they are, and the list is not copied.
 */
export function readInterventions(input: ThinkingToolInput): Intervention[] {
  const list = input.interventions as unknown;
  if (!Array.isArray(list)) return (list || []) as Intervention[];
  const isObject = (entry: unknown): entry is Record<string, unknown> =>
    typeof entry === "object" && entry !== null;
  if (!list.some(isObject)) return list as Intervention[];
  return list.map((entry) =>
    isObject(entry)
      ? ({
          ...entry,
          nodeId: entry.nodeId ?? entry.node,
          action: entry.action ?? entry.value ?? "",
          expectedEffects: entry.expectedEffects ?? [],
        } as Intervention)
      : entry,
  ) as Intervention[];
}

/**
 * Build the six causal fields of a thought, in this order: `mode`, `thoughtType`, `causalGraph`,
 * `interventions`, `mechanisms` and `confounders`. It adds `observations` and `explanations` only when the input sets them.
 *
 * The mode is always causal. A `thoughtType` that is not a thought type becomes
 * `problem_definition`. The graph comes from `readCausalGraph`. The three other fields default to
 * an empty list. A value that is set stays as it is, and no list is copied.
 */
export function createCausalFields(input: ThinkingToolInput): CausalFields {
  const sent = input as { explanations?: CausalThought["explanations"] };
  return {
    mode: ThinkingMode.CAUSAL,
    thoughtType: toExtendedThoughtType(input.thoughtType, "problem_definition"),
    causalGraph: readCausalGraph(input),
    interventions: readInterventions(input),
    mechanisms: input.mechanisms || [],
    confounders: input.confounders || [],
    ...(input.observations !== undefined && {
      observations: input.observations,
    }),
    ...(sent.explanations !== undefined && {
      explanations: sent.explanations,
    }),
  } as CausalFields;
}
