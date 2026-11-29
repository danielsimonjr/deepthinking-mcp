/**
 * Analytical Mode Schemas (v8.4.0)
 * Sprint 5 Task 5.3: Analogical, First Principles modes
 * Phase 6: Added Meta-Reasoning mode
 * Phase 15: Aligned with JSON schema for complete validation
 */

import { z } from "zod";
import { BaseThoughtSchema } from "../base.js";
import {
  ConfidenceSchema,
  IdSchema,
  IdArraySchema,
  TextSchema,
  TextArraySchema,
} from "../shared.js";
import { MAX_LENGTHS } from "../../../utils/sanitization.js";

/**
 * Domain schema for analogical reasoning
 */
const DomainSchema = z.object({
  domain: IdSchema.optional(),
  elements: IdArraySchema.optional(),
  relations: IdArraySchema.optional(),
});

/**
 * Mapping schema for analogical reasoning
 */
const MappingSchema = z.object({
  source: IdSchema,
  target: IdSchema,
  confidence: ConfidenceSchema.optional(),
});

/**
 * Analytical reasoning schema
 */
export const AnalyticalSchema = BaseThoughtSchema.extend({
  mode: z.enum([
    "analogical",
    "firstprinciples",
    "metareasoning",
    "cryptanalytic",
  ]),

  // Analogical reasoning
  sourceAnalogy: DomainSchema.optional(),
  targetAnalogy: DomainSchema.optional(),
  mappings: z
    .array(MappingSchema)
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),

  // First principles reasoning
  fundamentals: IdArraySchema.optional(),
  derivedInsights: IdArraySchema.optional(),

  // analogical fields the handler reads
  insights: z
    .array(
      z.object({
        description: TextSchema.optional(),
        sourceEvidence: TextSchema.optional(),
        targetApplication: TextSchema.optional(),
        novelty: ConfidenceSchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  inferences: z
    .array(
      z.object({
        sourcePattern: TextSchema.optional(),
        targetPrediction: TextSchema.optional(),
        confidence: ConfidenceSchema.optional(),
        needsVerification: z.boolean().optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  limitations: TextArraySchema.optional(),
  analogyStrength: ConfidenceSchema.optional(),

  // firstprinciples fields the handler reads
  question: TextSchema.optional(),
  principles: z
    .array(
      z.object({
        id: IdSchema.optional(),
        type: z
          .enum([
            "axiom",
            "definition",
            "observation",
            "logical_inference",
            "assumption",
          ])
          .optional(),
        statement: TextSchema.optional(),
        justification: TextSchema.optional(),
        dependsOn: IdArraySchema.optional(),
        confidence: ConfidenceSchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  derivationSteps: z
    .array(
      z.object({
        stepNumber: z.number().int().min(0).optional(),
        principle: IdSchema.optional(),
        inference: TextSchema.optional(),
        logicalForm: TextSchema.optional(),
        confidence: ConfidenceSchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  conclusion: z
    .object({
      statement: TextSchema.optional(),
      derivationChain: z
        .array(z.number().int().min(0))
        .max(MAX_LENGTHS.ARRAY_ITEMS)
        .optional(),
      certainty: ConfidenceSchema.optional(),
      limitations: TextArraySchema.optional(),
    })
    .optional(),
  alternativeInterpretations: TextArraySchema.optional(),

  // metareasoning fields the handler reads
  currentStrategy: z
    .object({
      mode: IdSchema.optional(),
      approach: TextSchema.optional(),
      thoughtsSpent: z.number().int().min(0).optional(),
      progressIndicators: TextArraySchema.optional(),
    })
    .optional(),
  strategyEvaluation: z
    .object({
      effectiveness: ConfidenceSchema.optional(),
      efficiency: ConfidenceSchema.optional(),
      confidence: ConfidenceSchema.optional(),
      progressRate: z.number().optional(),
      qualityScore: ConfidenceSchema.optional(),
      issues: TextArraySchema.optional(),
      strengths: TextArraySchema.optional(),
    })
    .optional(),
  alternativeStrategies: z
    .array(
      z.object({
        mode: IdSchema.optional(),
        reasoning: TextSchema.optional(),
        expectedBenefit: TextSchema.optional(),
        switchingCost: ConfidenceSchema.optional(),
        recommendationScore: ConfidenceSchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  recommendation: z
    .object({
      action: z.enum(["CONTINUE", "SWITCH", "REFINE", "COMBINE"]).optional(),
      targetMode: IdSchema.optional(),
      justification: TextSchema.optional(),
      confidence: ConfidenceSchema.optional(),
      expectedImprovement: TextSchema.optional(),
    })
    .optional(),
  resourceAllocation: z
    .object({
      timeSpent: z.number().optional(),
      thoughtsRemaining: z.number().int().min(0).optional(),
      complexityLevel: z.enum(["low", "medium", "high"]).optional(),
      urgency: z.enum(["low", "medium", "high"]).optional(),
      recommendation: TextSchema.optional(),
    })
    .optional(),
  qualityMetrics: z
    .object({
      logicalConsistency: ConfidenceSchema.optional(),
      evidenceQuality: ConfidenceSchema.optional(),
      completeness: ConfidenceSchema.optional(),
      originality: ConfidenceSchema.optional(),
      clarity: ConfidenceSchema.optional(),
      overallQuality: ConfidenceSchema.optional(),
    })
    .optional(),
  sessionContext: z
    .object({
      sessionId: IdSchema.optional(),
      totalThoughts: z.number().int().min(0).optional(),
      modesUsed: IdArraySchema.optional(),
      modeSwitches: z.number().int().min(0).optional(),
      problemType: IdSchema.optional(),
      historicalEffectiveness: ConfidenceSchema.optional(),
    })
    .optional(),

  // cryptanalytic fields the handler reads
  thoughtType: IdSchema.optional(),
  ciphertext: TextSchema.optional(),
  plaintext: TextSchema.optional(),
  cipherType: z
    .enum([
      "substitution_simple",
      "substitution_polyalphabetic",
      "substitution_polygraphic",
      "transposition",
      "rotor",
      "stream",
      "block",
      "unknown",
    ])
    .optional(),
  hypotheses: z
    .array(
      z.object({
        id: IdSchema.optional(),
        description: TextSchema.optional(),
        cipherType: z
          .enum([
            "substitution_simple",
            "substitution_polyalphabetic",
            "substitution_polygraphic",
            "transposition",
            "rotor",
            "stream",
            "block",
            "unknown",
          ])
          .optional(),
        priorProbability: ConfidenceSchema.optional(),
        evidence: z
          .array(
            z.object({
              observation: TextSchema.optional(),
              decibans: z.number().optional(),
              likelihoodRatio: z.number().optional(),
              source: z
                .enum([
                  "frequency",
                  "pattern",
                  "crib",
                  "statistical",
                  "structural",
                ])
                .optional(),
              confidence: ConfidenceSchema.optional(),
              explanation: TextSchema.optional(),
            }),
          )
          .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
          .optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  currentHypothesis: z
    .object({
      id: IdSchema.optional(),
      description: TextSchema.optional(),
      cipherType: z
        .enum([
          "substitution_simple",
          "substitution_polyalphabetic",
          "substitution_polygraphic",
          "transposition",
          "rotor",
          "stream",
          "block",
          "unknown",
        ])
        .optional(),
      priorProbability: ConfidenceSchema.optional(),
      evidence: z
        .array(
          z.object({
            observation: TextSchema.optional(),
            decibans: z.number().optional(),
            likelihoodRatio: z.number().optional(),
            source: z
              .enum([
                "frequency",
                "pattern",
                "crib",
                "statistical",
                "structural",
              ])
              .optional(),
            confidence: ConfidenceSchema.optional(),
            explanation: TextSchema.optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
    })
    .optional(),
  evidenceChains: z
    .array(
      z.object({
        hypothesis: IdSchema.optional(),
        observations: z
          .array(
            z.object({
              observation: TextSchema.optional(),
              decibans: z.number().optional(),
              likelihoodRatio: z.number().optional(),
              source: z
                .enum([
                  "frequency",
                  "pattern",
                  "crib",
                  "statistical",
                  "structural",
                ])
                .optional(),
              confidence: ConfidenceSchema.optional(),
              explanation: TextSchema.optional(),
            }),
          )
          .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
          .optional(),
        confirmationThreshold: z.number().optional(),
        refutationThreshold: z.number().optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  keySpaceAnalysis: z
    .object({
      totalKeys: z.number().optional(),
      eliminatedKeys: z.number().optional(),
      remainingKeys: z.number().optional(),
      reductionFactor: z.number().optional(),
      eliminationMethods: z
        .array(
          z.object({
            method: TextSchema.optional(),
            keysEliminated: z.number().optional(),
            explanation: TextSchema.optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
      estimatedWorkRemaining: TextSchema.optional(),
    })
    .optional(),
  frequencyAnalysis: z
    .object({
      chiSquared: z.number().optional(),
      degreesOfFreedom: z.number().int().min(0).optional(),
      pValue: ConfidenceSchema.optional(),
      significantDeviations: z
        .array(
          z.object({
            character: IdSchema.optional(),
            observed: z.number().optional(),
            expected: z.number().optional(),
            deviation: z.number().optional(),
            isSignificant: z.boolean().optional(),
          }),
        )
        .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
        .optional(),
      indexOfCoincidence: z.number().optional(),
    })
    .optional(),
  banburismusAnalysis: z
    .array(
      z.object({
        messageA: TextSchema.optional(),
        messageB: TextSchema.optional(),
        offset: z.number().int().min(0).optional(),
        coincidences: z.number().int().min(0).optional(),
        expectedCoincidences: z.number().optional(),
        decibanScore: z.number().optional(),
        isSignificant: z.boolean().optional(),
        inference: TextSchema.optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  cribAnalysis: z
    .array(
      z.object({
        crib: TextSchema.optional(),
        position: z.number().int().min(0).optional(),
        ciphertext: TextSchema.optional(),
        contradictions: TextArraySchema.optional(),
        score: z.number().optional(),
        isViable: z.boolean().optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  patterns: z
    .array(
      z.object({
        pattern: TextSchema.optional(),
        positions: z
          .array(z.number().int().min(0))
          .max(MAX_LENGTHS.ARRAY_ITEMS)
          .optional(),
        suggestion: TextSchema.optional(),
        decibanContribution: z.number().optional(),
      }),
    )
    .max(MAX_LENGTHS.NESTED_ARRAY_ITEMS)
    .optional(),
  keyInsight: TextSchema.optional(),
});

/**
 * The type of a validated analytical input.
 * TypeScript infers it from AnalyticalSchema.
 */
export type AnalyticalInput = z.infer<typeof AnalyticalSchema>;
