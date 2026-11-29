/**
 * Core Mode Schemas (v5.0.0)
 * Phase 5 Sprint 2: Renamed to reflect restructuring
 * - StandardSchema: Sequential, Shannon, Hybrid modes (was CoreSchema)
 * - CoreModeSchema: Inductive, Deductive, Abductive modes (NEW)
 */

import { z } from "zod";
import { BaseThoughtSchema } from "../base.js";
import {
  ShannonStageEnum,
  IdSchema,
  TextSchema,
  IdArraySchema,
  TextArraySchema,
  LevelEnum,
} from "../shared.js";
import {
  MathematicalModelSchema,
  TensorPropertiesSchema,
  PhysicalInterpretationSchema,
} from "./mathematics.js";
import { MAX_LENGTHS } from "../../../utils/sanitization.js";

/**
 * Standard workflow modes (sequential, shannon, hybrid)
 * Renamed from CoreSchema in v5.0.0
 */
export const StandardSchema = BaseThoughtSchema.extend({
  mode: z.enum(["sequential", "shannon", "hybrid"]),
  stage: ShannonStageEnum.optional(),
  activeModes: IdArraySchema.optional(),
  // Sequential
  buildUpon: IdArraySchema.optional(),
  branchFromThought: z.number().int().min(1).optional(),
  // Shannon
  recheckStep: z
    .object({
      stepToRecheck: IdSchema.optional(),
      reason: TextSchema.optional(),
      newInformation: TextSchema.optional(),
    })
    .optional(),
  confidenceFactors: z
    .object({
      dataQuality: z.number().min(0).max(1).optional(),
      methodologyRobustness: z.number().min(0).max(1).optional(),
      assumptionValidity: z.number().min(0).max(1).optional(),
    })
    .optional(),
  alternativeApproaches: TextArraySchema.optional(),
  knownLimitations: TextArraySchema.optional(),
  // Hybrid
  thoughtType: IdSchema.optional(),
  problemCharacteristics: z
    .object({
      domain: IdSchema.optional(),
      complexity: LevelEnum.optional(),
      uncertainty: LevelEnum.optional(),
      timeDependent: z.boolean().optional(),
      multiAgent: z.boolean().optional(),
      requiresProof: z.boolean().optional(),
      requiresQuantification: z.boolean().optional(),
      hasIncompleteInfo: z.boolean().optional(),
      requiresExplanation: z.boolean().optional(),
      hasAlternatives: z.boolean().optional(),
    })
    .optional(),
  modeContributions: z
    .array(
      z.object({
        mode: IdSchema.optional(),
        confidence: z.number().min(0).max(1).optional(),
        insights: TextArraySchema.optional(),
        evidence: TextArraySchema.optional(),
        agreementWithOthers: z.number().min(0).max(1).optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  convergenceStatus: z
    .object({
      currentConfidence: z.number().min(0).max(1).optional(),
      modesAgreeing: z.number().int().min(0).optional(),
      convergenceScore: z.number().min(0).max(1).optional(),
    })
    .optional(),
  synthesisStrategy: z.enum(["parallel", "sequential", "weighted"]).optional(),
  overallConfidence: z.number().min(0).max(1).optional(),
  secondaryFeatures: IdArraySchema.optional(),
  switchReason: TextSchema.optional(),
  mathematicalModel: MathematicalModelSchema.optional(),
  tensorProperties: TensorPropertiesSchema.optional(),
  physicalInterpretation: PhysicalInterpretationSchema.optional(),
});

/**
 * Core reasoning modes (inductive, deductive, abductive)
 * NEW in v5.0.0
 */
export const CoreModeSchema = BaseThoughtSchema.extend({
  mode: z.enum(["inductive", "deductive", "abductive"]),
  // Inductive properties
  observations: TextArraySchema.optional(),
  pattern: TextSchema.optional(),
  generalization: TextSchema.optional(),
  confidence: z.number().min(0).max(1).optional(),
  counterexamples: TextArraySchema.optional(),
  sampleSize: z.number().int().min(1).optional(),
  // Deductive properties
  premises: TextArraySchema.optional(),
  conclusion: TextSchema.optional(),
  logicForm: TextSchema.optional(),
  validityCheck: z.boolean().optional(),
  soundnessCheck: z.boolean().optional(),
  // Abductive properties
  hypotheses: z
    .array(
      z.object({
        id: IdSchema,
        explanation: TextSchema,
        score: z.number().optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  bestExplanation: z
    .object({
      id: IdSchema,
      explanation: TextSchema,
      score: z.number().optional(),
    })
    .optional(),
  evidence: z
    .array(
      z.object({
        hypothesisId: IdSchema.optional(),
        type: z.enum(["supporting", "contradicting", "neutral"]).optional(),
        description: TextSchema.optional(),
        strength: z.number().min(0).max(1).optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  evaluationCriteria: z
    .object({
      parsimony: z.number().min(0).max(1).optional(),
      explanatoryPower: z.number().min(0).max(1).optional(),
      plausibility: z.number().min(0).max(1).optional(),
      testability: z.boolean().optional(),
    })
    .optional(),
});

// Backward compatibility export
export const CoreSchema = StandardSchema;

/**
 * The type of a validated standard input.
 * TypeScript infers it from StandardSchema.
 */
export type StandardInput = z.infer<typeof StandardSchema>;
/**
 * The type of a validated core mode input.
 * TypeScript infers it from CoreModeSchema.
 */
export type CoreModeInput = z.infer<typeof CoreModeSchema>;
/**
 * The type of a validated core input.
 * TypeScript infers it from CoreSchema.
 */
export type CoreInput = z.infer<typeof CoreSchema>;
