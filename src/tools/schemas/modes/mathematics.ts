/**
 * Mathematics Mode Schemas (v7.0.0)
 * Sprint 5 Task 5.3: Mathematics, Physics modes
 * Sprint 7 Task 7.5: Use shared enums
 * Phase 8 Sprint 4: Proof decomposition fields
 */

import { z } from "zod";
import { BaseThoughtSchema } from "../base.js";
import {
  ProofTypeEnum,
  TransformationEnum,
  IdSchema,
  TextSchema,
  IdArraySchema,
  NameSchema,
  TextArraySchema,
} from "../shared.js";
import { MAX_LENGTHS } from "../../../utils/sanitization.js";
import { computabilityFields } from "./computability.js";

const ProofStrategySchema = z.object({
  type: ProofTypeEnum,
  steps: IdArraySchema,
  baseCase: TextSchema.optional(),
  inductiveStep: TextSchema.optional(),
  completeness: z.number().min(0).max(1).optional(),
});

export const MathematicalModelSchema = z.object({
  latex: TextSchema,
  symbolic: TextSchema,
  ascii: TextSchema.optional(),
});

export const TensorPropertiesSchema = z.object({
  rank: z.tuple([z.number(), z.number()]),
  components: TextSchema,
  latex: TextSchema,
  symmetries: IdArraySchema.optional(),
  invariants: IdArraySchema.optional(),
  transformation: TransformationEnum,
});

export const PhysicalInterpretationSchema = z.object({
  quantity: IdSchema,
  units: IdSchema,
  conservationLaws: IdArraySchema,
});

/**
 * A cited source of a theorem or a proof.
 */
const ReferenceSchema = z.object({
  type: z.enum(["paper", "book", "arxiv", "url", "theorem"]).optional(),
  citation: TextSchema.optional(),
  relevance: TextSchema.optional(),
  url: IdSchema.optional(),
});

/**
 * Phase 8: Proof step input for decomposition
 */
const ProofStepInputSchema = z.object({
  stepNumber: z.number().int().positive(),
  statement: TextSchema,
  justification: TextSchema.optional(),
  latex: TextSchema.optional(),
  referencesSteps: z.array(z.number()).max(MAX_LENGTHS.ARRAY_ITEMS).optional(),
});

export const MathSchema = BaseThoughtSchema.extend({
  mode: z.enum(["mathematics", "physics", "computability"]),
  thoughtType: IdSchema.optional(),
  proofStrategy: ProofStrategySchema.optional(),
  mathematicalModel: MathematicalModelSchema.optional(),
  tensorProperties: TensorPropertiesSchema.optional(),
  physicalInterpretation: PhysicalInterpretationSchema.optional(),

  // Phase 8: Proof decomposition fields
  proofSteps: z
    .array(ProofStepInputSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  theorem: TextSchema.optional(),
  hypotheses: IdArraySchema.optional(),
  analysisDepth: z.enum(["shallow", "standard", "deep"]).optional(),
  includeConsistencyCheck: z.boolean().optional(),
  traceAssumptions: z.boolean().optional(),

  // Fields the mathematics and physics handlers store as sent
  theorems: z
    .array(
      z.object({
        name: NameSchema.optional(),
        statement: TextSchema.optional(),
        hypotheses: TextArraySchema.optional(),
        conclusion: TextSchema.optional(),
        proof: TextSchema.optional(),
        references: z
          .array(ReferenceSchema)
          .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
          .optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  logicalForm: z
    .object({
      premises: TextArraySchema.optional(),
      conclusion: TextSchema.optional(),
      inferenceRule: IdSchema.optional(),
      rules: IdArraySchema.optional(),
    })
    .optional(),
  references: z
    .array(ReferenceSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  fieldTheoryContext: z
    .object({
      fields: IdArraySchema.optional(),
      interactions: IdArraySchema.optional(),
      symmetryGroup: IdSchema.optional(),
      gaugeSymmetries: IdArraySchema.optional(),
    })
    .optional(),

  // Fields the computability handler reads
  ...computabilityFields,
});

/**
 * The type of a validated mathematics input.
 * TypeScript infers it from MathSchema.
 */
export type MathInput = z.infer<typeof MathSchema>;
