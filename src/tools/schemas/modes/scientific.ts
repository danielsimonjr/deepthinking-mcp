/**
 * Scientific Mode Schemas (v8.4.0)
 * Sprint 5: Scientific Method, Systems Thinking, Formal Logic
 * Phase 15: Aligned with JSON schema for complete validation
 * v9.3.4: Added modal mode (was unreachable through any MCP tool)
 */

import { z } from "zod";
import { BaseThoughtSchema } from "../base.js";
import {
  IdSchema,
  NameSchema,
  TextSchema,
  IdArraySchema,
  TextArraySchema,
  boundedRecord,
} from "../shared.js";
import { MAX_LENGTHS } from "../../../utils/sanitization.js";

/**
 * Experiment schema for scientific method
 */
const ExperimentSchema = z.object({
  id: IdSchema,
  description: TextSchema,
  result: TextSchema.optional(),
});

/**
 * System component schema for systems thinking
 */
const SystemComponentSchema = z.object({
  id: IdSchema,
  name: NameSchema,
  role: TextSchema.optional(),
});

/**
 * Interaction schema for systems thinking
 */
const InteractionSchema = z.object({
  from: IdSchema,
  to: IdSchema,
  type: IdSchema,
});

/**
 * Feedback loop schema for systems thinking
 */
const FeedbackLoopSchema = z.object({
  type: z.enum(["positive", "negative", "neutral"]).optional(),
  components: IdArraySchema.optional(),
});

// ============================================================
// MODAL LOGIC (v9.3.4)
// ============================================================
//
// `modal` had a full handler (ModalHandler), a registered validator and a place
// in FULLY_IMPLEMENTED_MODES, but no tool accepted the value, so no MCP client
// could ever select it. It belongs here because modal logic IS formal logic
// extended with necessity/possibility operators -- `formallogic` already sits on
// this tool, and ModalHandler's premise/conclusion/validity machinery is the
// same family as FormalLogicHandler's, one Kripke frame deeper.
//
// No collision with the existing surface: `inference` (singular string, the
// formal-logic inference rule) is untouched; modal inferences arrive as
// `inferences` (plural array).
//
// Vocabulary fields (`thoughtType`, `modalLogicType`, `modalDomain`, relation
// `type`, proposition `operator`) are bounded strings, NOT enums: ModalHandler
// warns on or silently defaults an unrecognised value. A Zod enum would turn
// that into a hard rejection.

/** A possible world in the Kripke model. */
const PossibleWorldSchema = z.object({
  id: IdSchema.optional(),
  name: NameSchema.optional(),
  description: TextSchema.optional(),
  /** Truth assignment in this world, keyed by proposition content. */
  propositions: boundedRecord(IdSchema, z.boolean()).optional(),
  isActual: z.boolean().optional(),
  accessibility: IdArraySchema.optional(),
});

/** A proposition evaluated under a modal operator. */
const ModalPropositionSchema = z.object({
  id: IdSchema.optional(),
  content: TextSchema.optional(),
  operator: IdSchema.optional(),
  truthValue: z.boolean().optional(),
  worldsTrue: IdArraySchema.optional(),
  worldsFalse: IdArraySchema.optional(),
});

/** An accessibility relation between two worlds. */
const AccessibilityRelationSchema = z.object({
  id: IdSchema.optional(),
  fromWorld: IdSchema.optional(),
  toWorld: IdSchema.optional(),
  type: IdSchema.optional(),
  modalType: IdSchema.optional(),
});

/** A modal inference: premises, a rule, and its validity. */
const ModalInferenceSchema = z.object({
  id: IdSchema.optional(),
  premises: IdArraySchema.optional(),
  conclusion: TextSchema.optional(),
  rule: IdSchema.optional(),
  valid: z.boolean().optional(),
  justification: TextSchema.optional(),
});

/**
 * Scientific reasoning schema (+ Modal logic)
 */
export const ScientificSchema = BaseThoughtSchema.extend({
  mode: z.enum(["scientificmethod", "systemsthinking", "formallogic", "modal"]),

  /** Mode-specific step label; every handler here resolves it leniently. */
  thoughtType: IdSchema.optional(),

  // Scientific method
  hypothesis: TextSchema.optional(),
  predictions: IdArraySchema.optional(),
  experiments: z
    .array(ExperimentSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),

  // Systems thinking
  systemComponents: z
    .array(SystemComponentSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  interactions: z
    .array(InteractionSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  feedbackLoops: z
    .array(FeedbackLoopSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),

  // Formal logic
  premises: IdArraySchema.optional(),
  conclusion: TextSchema.optional(),
  inference: TextSchema.optional(),

  // Modal logic
  worlds: z
    .array(PossibleWorldSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  actualWorld: IdSchema.optional(),
  propositions: z
    .array(ModalPropositionSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  accessibilityRelations: z
    .array(AccessibilityRelationSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  inferences: z
    .array(ModalInferenceSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  modalLogicType: IdSchema.optional(),
  modalDomain: IdSchema.optional(),

  // Fields the scientific-method, systems-thinking and formal-logic handlers store as sent
  researchQuestion: z
    .object({
      id: IdSchema.optional(),
      question: TextSchema.optional(),
      background: TextSchema.optional(),
      rationale: TextSchema.optional(),
      significance: TextSchema.optional(),
      variables: z
        .object({
          independent: TextArraySchema.optional(),
          dependent: TextArraySchema.optional(),
          control: TextArraySchema.optional(),
        })
        .optional(),
    })
    .optional(),
  scientificHypotheses: z
    .array(
      z.object({
        id: IdSchema.optional(),
        type: z
          .enum(["null", "alternative", "directional", "non_directional"])
          .optional(),
        statement: TextSchema.optional(),
        prediction: TextSchema.optional(),
        rationale: TextSchema.optional(),
        testable: z.boolean().optional(),
        falsifiable: z.boolean().optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  experiment: z
    .object({
      id: IdSchema.optional(),
      type: z
        .enum([
          "experimental",
          "quasi_experimental",
          "observational",
          "correlational",
        ])
        .optional(),
      design: TextSchema.optional(),
      independentVariables: z
        .array(
          z.object({
            id: IdSchema.optional(),
            name: TextSchema.optional(),
            description: TextSchema.optional(),
            measurementScale: z
              .enum(["nominal", "ordinal", "interval", "ratio"])
              .optional(),
            unit: IdSchema.optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
      dependentVariables: z
        .array(
          z.object({
            id: IdSchema.optional(),
            name: TextSchema.optional(),
            description: TextSchema.optional(),
            measurementScale: z
              .enum(["nominal", "ordinal", "interval", "ratio"])
              .optional(),
            unit: IdSchema.optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
      sampleSize: z.number().int().min(0).optional(),
      randomization: z.boolean().optional(),
      blinding: z.enum(["none", "single", "double", "triple"]).optional(),
      controls: TextArraySchema.optional(),
      procedure: TextArraySchema.optional(),
    })
    .optional(),
  data: z
    .object({
      id: IdSchema.optional(),
      method: TextArraySchema.optional(),
      instruments: TextArraySchema.optional(),
      measurements: z
        .array(
          z.object({
            variableId: IdSchema.optional(),
            values: z.array(z.number()).max(MAX_LENGTHS.ARRAY_ITEMS).optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
      dataQuality: z
        .object({
          completeness: z.number().min(0).max(1).optional(),
          reliability: z.number().min(0).max(1).optional(),
          validity: z.number().min(0).max(1).optional(),
        })
        .optional(),
      limitations: TextArraySchema.optional(),
    })
    .optional(),
  analysis: z
    .object({
      id: IdSchema.optional(),
      tests: z
        .array(
          z.object({
            id: IdSchema.optional(),
            name: TextSchema.optional(),
            hypothesisTested: IdSchema.optional(),
            testStatistic: z.number().optional(),
            pValue: z.number().min(0).max(1).optional(),
            alpha: z.number().min(0).max(1).optional(),
            result: z.enum(["reject_null", "fail_to_reject_null"]).optional(),
            interpretation: TextSchema.optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
      summary: TextSchema.optional(),
      effectSize: z
        .object({
          type: IdSchema.optional(),
          value: z.number().optional(),
          interpretation: TextSchema.optional(),
        })
        .optional(),
    })
    .optional(),
  system: z
    .object({
      id: IdSchema.optional(),
      name: TextSchema.optional(),
      description: TextSchema.optional(),
      boundary: TextSchema.optional(),
      purpose: TextSchema.optional(),
      timeHorizon: IdSchema.optional(),
    })
    .optional(),
  components: z
    .array(
      z.object({
        id: IdSchema.optional(),
        name: TextSchema.optional(),
        type: z
          .enum(["stock", "flow", "variable", "parameter", "delay"])
          .optional(),
        description: TextSchema.optional(),
        unit: IdSchema.optional(),
        initialValue: z.number().optional(),
        influencedBy: IdArraySchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  leveragePoints: z
    .array(
      z.object({
        id: IdSchema.optional(),
        name: TextSchema.optional(),
        location: IdSchema.optional(),
        description: TextSchema.optional(),
        effectiveness: z.number().min(0).max(1).optional(),
        difficulty: z.number().min(0).max(1).optional(),
        type: z
          .enum(["parameter", "feedback", "structure", "goal", "paradigm"])
          .optional(),
        interventionExamples: TextArraySchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  behaviors: z
    .array(
      z.object({
        id: IdSchema.optional(),
        name: TextSchema.optional(),
        description: TextSchema.optional(),
        pattern: IdSchema.optional(),
        causes: IdArraySchema.optional(),
        timeframe: IdSchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  logicalInferences: z
    .array(
      z.object({
        id: IdSchema.optional(),
        rule: IdSchema.optional(),
        premises: IdArraySchema.optional(),
        conclusion: IdSchema.optional(),
        justification: TextSchema.optional(),
        valid: z.boolean().optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  proof: z
    .object({
      id: IdSchema.optional(),
      theorem: TextSchema.optional(),
      technique: IdSchema.optional(),
      steps: z
        .array(
          z.object({
            stepNumber: z.number().int().min(0).optional(),
            statement: TextSchema.optional(),
            justification: TextSchema.optional(),
            rule: IdSchema.optional(),
            referencesSteps: z
              .array(z.number().int().min(0))
              .max(MAX_LENGTHS.ARRAY_ITEMS)
              .optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
      conclusion: TextSchema.optional(),
      valid: z.boolean().optional(),
      completeness: z.number().min(0).max(1).optional(),
    })
    .optional(),
  truthTable: z
    .object({
      id: IdSchema.optional(),
      propositions: IdArraySchema.optional(),
      formula: TextSchema.optional(),
      rows: z
        .array(
          z.object({
            rowNumber: z.number().int().min(0).optional(),
            assignments: boundedRecord(IdSchema, z.boolean()).optional(),
            result: z.boolean().optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
      isTautology: z.boolean().optional(),
      isContradiction: z.boolean().optional(),
      isContingent: z.boolean().optional(),
    })
    .optional(),
  satisfiability: z
    .object({
      id: IdSchema.optional(),
      formula: TextSchema.optional(),
      satisfiable: z.boolean().optional(),
      model: boundedRecord(IdSchema, z.boolean()).optional(),
      method: z
        .enum(["dpll", "cdcl", "resolution", "truth_table", "other"])
        .optional(),
      explanation: TextSchema.optional(),
    })
    .optional(),
});

/**
 * The type of a validated scientific input.
 * TypeScript infers it from ScientificSchema.
 */
export type ScientificInput = z.infer<typeof ScientificSchema>;
