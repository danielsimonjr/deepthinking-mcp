/**
 * ShannonHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Shannon methodology mode with:
 * - 5-stage problem-solving process validation
 * - Stage progression tracking
 * - Uncertainty and confidence assessment
 */

import {
  ThinkingMode,
  ShannonStage,
  ShannonThought,
} from "../../types/core.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  checkThoughtBasics,
  checkUncertaintyRange,
  createThoughtBase,
  validationSuccess,
  validationFailure,
  createValidationError,
  createValidationWarning,
} from "./ModeHandler.js";

/**
 * Stage order for validation and progression tracking
 */
const STAGE_ORDER: ShannonStage[] = [
  ShannonStage.PROBLEM_DEFINITION,
  ShannonStage.CONSTRAINTS,
  ShannonStage.MODEL,
  ShannonStage.PROOF,
  ShannonStage.IMPLEMENTATION,
];

/**
 * ShannonHandler - Specialized handler for Shannon's problem-solving methodology
 *
 * Implements Claude Shannon's systematic approach:
 * 1. Problem Definition - Clearly state the problem
 * 2. Constraints - Identify all constraints and boundaries
 * 3. Model - Create a formal model of the solution
 * 4. Proof - Prove the model is correct
 * 5. Implementation - Translate to practical implementation
 */
export class ShannonHandler implements ModeHandler {
  readonly mode = ThinkingMode.SHANNON;
  readonly modeName = "Shannon Problem-Solving";
  readonly description =
    "Claude Shannon's 5-stage systematic problem-solving methodology";

  /**
   * Supported thought types for Shannon mode
   */
  readonly supportedThoughtTypes = [
    "problem_definition",
    "constraint_identification",
    "model_construction",
    "proof_development",
    "implementation_planning",
    "recheck",
    "refinement",
  ];

  /**
   * Create a Shannon thought from input
   */
  createThought(input: ThinkingToolInput, sessionId: string): ShannonThought {
    const inputAny = input as any;

    // Resolve stage
    const stage = this.resolveStage(input.stage);

    // Calculate confidence if factors provided
    const confidenceFactors =
      inputAny.confidenceFactors || this.calculateConfidenceFactors(inputAny);

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.SHANNON,

      // Core Shannon fields
      stage,
      uncertainty: input.uncertainty ?? 0.5,
      dependencies: input.dependencies || [],
      assumptions: input.assumptions || [],

      // Revision tracking
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,

      // Extended Shannon fields
      recheckStep: inputAny.recheckStep,
      confidenceFactors,
      alternativeApproaches: inputAny.alternativeApproaches || [],
      knownLimitations: inputAny.knownLimitations || [],
    };
  }

  /**
   * Validate Shannon-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors = [];
    const warnings = [];
    const inputAny = input as any;

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Validate stage
    if (input.stage) {
      if (!STAGE_ORDER.includes(input.stage as ShannonStage)) {
        errors.push(
          createValidationError(
            "stage",
            `Invalid Shannon stage: ${input.stage}. Valid stages: ${STAGE_ORDER.join(", ")}`,
            "INVALID_SHANNON_STAGE",
          ),
        );
      }
    } else {
      warnings.push(
        createValidationWarning(
          "stage",
          "No stage specified - defaulting to problem_definition",
          "Specify a stage to track methodology progression",
        ),
      );
    }

    // Validate uncertainty
    const uncertaintyError = checkUncertaintyRange(input);
    if (uncertaintyError) errors.push(uncertaintyError);

    // Validate confidence factors if provided
    if (inputAny.confidenceFactors) {
      const cf = inputAny.confidenceFactors;
      const cfFields = [
        "dataQuality",
        "methodologyRobustness",
        "assumptionValidity",
      ];
      for (const field of cfFields) {
        if (cf[field] !== undefined && (cf[field] < 0 || cf[field] > 1)) {
          warnings.push(
            createValidationWarning(
              `confidenceFactors.${field}`,
              `${field} (${cf[field]}) should be between 0 and 1`,
              "Normalize confidence factors to [0, 1] range",
            ),
          );
        }
      }
    }

    // Suggest assumptions for early stages
    if (!input.assumptions || input.assumptions.length === 0) {
      const stage = input.stage as ShannonStage;
      if (
        stage === ShannonStage.PROBLEM_DEFINITION ||
        stage === ShannonStage.CONSTRAINTS
      ) {
        warnings.push(
          createValidationWarning(
            "assumptions",
            "No assumptions stated in early stage",
            "Document assumptions early to improve clarity and validation",
          ),
        );
      }
    }

    // Validate recheck step if provided
    if (inputAny.recheckStep) {
      if (!inputAny.recheckStep.stepToRecheck || !inputAny.recheckStep.reason) {
        warnings.push(
          createValidationWarning(
            "recheckStep",
            "Recheck step missing required fields",
            "Include stepToRecheck and reason for proper tracking",
          ),
        );
      }
    }

    if (errors.length > 0) {
      return validationFailure(errors, warnings);
    }

    return validationSuccess(warnings);
  }

  /**
   * Check if this handler supports a specific thought type
   */
  supportsThoughtType(thoughtType: string): boolean {
    return this.supportedThoughtTypes.includes(thoughtType);
  }

  /**
   * Resolve stage from input
   */
  private resolveStage(stage: string | undefined): ShannonStage {
    if (!stage) {
      return ShannonStage.PROBLEM_DEFINITION;
    }

    const stageMap: Record<string, ShannonStage> = {
      problem_definition: ShannonStage.PROBLEM_DEFINITION,
      constraints: ShannonStage.CONSTRAINTS,
      model: ShannonStage.MODEL,
      proof: ShannonStage.PROOF,
      implementation: ShannonStage.IMPLEMENTATION,
    };

    return stageMap[stage.toLowerCase()] || ShannonStage.PROBLEM_DEFINITION;
  }

  /**
   * Calculate confidence factors from input if not provided
   */
  private calculateConfidenceFactors(input: any):
    | {
        dataQuality: number;
        methodologyRobustness: number;
        assumptionValidity: number;
      }
    | undefined {
    // Only calculate if we have relevant data
    if (!input.assumptions && !input.dependencies) {
      return undefined;
    }

    // Heuristic calculation
    const assumptionCount = input.assumptions?.length || 0;
    const dependencyCount = input.dependencies?.length || 0;

    return {
      dataQuality: Math.max(0.3, 1 - (input.uncertainty || 0.5)),
      methodologyRobustness: Math.min(0.9, 0.5 + dependencyCount * 0.1),
      assumptionValidity: assumptionCount > 0 ? 0.7 : 0.5,
    };
  }
}
