/**
 * Causal Mode Schemas (v4.1.0)
 * Sprint 5 Task 5.3: Causal, Counterfactual, Abductive modes
 * v6.1.2: Added nodes/edges for causal graph support
 */

import { z } from "zod";
import { BaseThoughtSchema } from "../base.js";
import {
  IdSchema,
  NameSchema,
  TextSchema,
  IdArraySchema,
  TextArraySchema,
} from "../shared.js";
import { MAX_LENGTHS } from "../../../utils/sanitization.js";

/**
 * Causal node schema
 */
const CausalNodeSchema = z.object({
  id: IdSchema,
  name: NameSchema,
  description: TextSchema.optional(),
  type: z.enum(["cause", "effect", "mediator", "confounder"]).optional(),
});

/**
 * Causal edge schema
 */
const CausalEdgeSchema = z.object({
  from: IdSchema,
  to: IdSchema,
  type: IdSchema.optional(),
  strength: z.number().min(0).max(1).optional(),
  confidence: z.number().min(0).max(1).optional(),
});

/**
 * Counterfactual scenario schema
 */
const CounterfactualSchema = z.object({
  actual: TextSchema.optional(),
  hypothetical: TextSchema.optional(),
  consequence: TextSchema.optional(),
});

/** A condition of a scenario (counterfactual). */
const ConditionSchema = z.object({
  factor: TextSchema.optional(),
  value: TextSchema.optional(),
  isIntervention: z.boolean().optional(),
});

/** An outcome of a scenario (counterfactual). */
const OutcomeSchema = z.object({
  description: TextSchema.optional(),
  impact: z.enum(["positive", "negative", "neutral"]).optional(),
  magnitude: z.number().min(0).max(1).optional(),
});

/** An actual or counterfactual scenario. */
const ScenarioSchema = z.object({
  id: IdSchema.optional(),
  name: NameSchema.optional(),
  description: TextSchema.optional(),
  conditions: z
    .array(ConditionSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  outcomes: z
    .array(OutcomeSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  likelihood: z.number().min(0).max(1).optional(),
});

/**
 * Intervention schema
 */
const InterventionSchema = z.object({
  node: IdSchema,
  value: IdSchema.optional(),
  effect: TextSchema.optional(),
});

export const CausalSchema = BaseThoughtSchema.extend({
  // "abductive" migrated to deepthinking_core; this tool advertises only these two.
  mode: z.enum(["causal", "counterfactual"]),
  // Causal graph properties (top-level for JSON schema compatibility)
  nodes: z
    .array(CausalNodeSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  edges: z
    .array(CausalEdgeSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  // Nested causalGraph for backwards compatibility
  causalGraph: z
    .object({
      nodes: z.array(CausalNodeSchema).max(MAX_LENGTHS.NESTED_ARRAY_ITEMS),
      edges: z.array(CausalEdgeSchema).max(MAX_LENGTHS.NESTED_ARRAY_ITEMS),
    })
    .optional(),
  // Counterfactual properties
  counterfactual: CounterfactualSchema.optional(),
  // Intervention properties
  interventions: z
    .array(InterventionSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  // Observations for abductive reasoning
  observations: IdArraySchema.optional(),
  explanations: z
    .array(
      z.object({
        hypothesis: TextSchema,
        plausibility: z.number().min(0).max(1).optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  // Causal fields the handler stores as sent
  thoughtType: IdSchema.optional(),
  mechanisms: z
    .array(
      z.object({
        from: IdSchema.optional(),
        to: IdSchema.optional(),
        description: TextSchema.optional(),
        type: z.enum(["direct", "indirect", "feedback"]).optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  confounders: z
    .array(
      z.object({
        nodeId: IdSchema.optional(),
        affects: IdArraySchema.optional(),
        description: TextSchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),

  // Counterfactual fields the handler stores as sent
  actual: ScenarioSchema.optional(),
  actualConditions: z
    .array(ConditionSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  actualOutcomes: z
    .array(OutcomeSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  counterfactuals: z
    .array(ScenarioSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  comparison: z
    .object({
      differences: z
        .array(
          z.object({
            aspect: TextSchema.optional(),
            actual: TextSchema.optional(),
            counterfactual: TextSchema.optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
      insights: TextArraySchema.optional(),
      lessons: TextArraySchema.optional(),
    })
    .optional(),
  interventionPoint: z
    .object({
      description: TextSchema.optional(),
      timing: TextSchema.optional(),
      feasibility: z.number().min(0).max(1).optional(),
      expectedImpact: z.number().min(0).max(1).optional(),
    })
    .optional(),
  causalChains: z
    .array(
      z.object({
        id: IdSchema.optional(),
        events: TextArraySchema.optional(),
        branchingPoint: TextSchema.optional(),
        divergence: TextSchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
});

/**
 * The type of a validated causal input.
 * TypeScript infers it from CausalSchema.
 */
export type CausalInput = z.infer<typeof CausalSchema>;
