/**
 * GenericModeHandler - Phase 10 Sprint 1 (v8.0.0)
 *
 * Fallback handler that replicates current ThoughtFactory behavior
 * for modes that don't have specialized handlers yet.
 *
 * This handler:
 * - Provides a default implementation for any mode
 * - Delegates to the original ThoughtFactory logic
 * - Serves as a base class for specialized handlers
 */

import {
  ThinkingMode,
  Thought,
  ShannonStage,
  SequentialThought,
  ShannonThought,
  MathematicsThought,
  PhysicsThought,
  HybridThought,
  InductiveThought,
  DeductiveThought,
  AbductiveThought,
  CausalThought,
  isFullyImplemented,
} from "../../types/core.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  ModeStatus,
  checkThoughtBasics,
  createThoughtBase,
  validationSuccess,
  createValidationWarning,
} from "./ModeHandler.js";
import { toExtendedThoughtType } from "../../utils/type-guards.js";
import { createCausalFields } from "./causal-fields.js";

/**
 * GenericModeHandler - Default implementation for all modes
 *
 * This handler provides the baseline thought creation logic that was
 * previously in ThoughtFactory's switch statement. It can be used:
 *
 * 1. As a fallback for modes without specialized handlers
 * 2. As a base class for specialized handlers to extend
 * 3. During incremental migration from ThoughtFactory
 *
 * @example
 * ```typescript
 * // Use directly for fallback
 * const handler = new GenericModeHandler(ThinkingMode.HYBRID);
 * const thought = handler.createThought(input, sessionId);
 *
 * // Extend for specialized behavior
 * class CausalHandler extends GenericModeHandler {
 *   constructor() {
 *     super(ThinkingMode.CAUSAL);
 *   }
 *
 *   validate(input: ThinkingToolInput): ValidationResult {
 *     // Add specialized validation
 *   }
 * }
 * ```
 */
export class GenericModeHandler implements ModeHandler {
  readonly mode: ThinkingMode;
  readonly modeName: string;
  readonly description: string;

  constructor(mode: ThinkingMode, modeName?: string, description?: string) {
    this.mode = mode;
    this.modeName = modeName || mode;
    this.description = description || `Generic handler for the ${mode} mode`;
  }

  /**
   * Create a thought object from input
   *
   * This replicates the logic from ThoughtFactory.createThought()
   * for the mode this handler is configured for.
   */
  createThought(input: ThinkingToolInput, sessionId: string): Thought {
    const baseThought = this.createBaseThought(input, sessionId);
    return this.createModeSpecificThought(input, baseThought);
  }

  /**
   * Create the base thought structure common to all modes
   */
  protected createBaseThought(input: ThinkingToolInput, sessionId: string) {
    return {
      ...createThoughtBase(input, sessionId),
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
    };
  }

  /**
   * Create mode-specific thought structure
   *
   * Override this method in specialized handlers to add
   * mode-specific logic and validation.
   */
  protected createModeSpecificThought(
    input: ThinkingToolInput,
    baseThought: ReturnType<typeof this.createBaseThought>,
  ): Thought {
    const mode = (input.mode as ThinkingMode) || this.mode;

    switch (mode) {
      case ThinkingMode.SEQUENTIAL:
        return {
          ...baseThought,
          mode: ThinkingMode.SEQUENTIAL,
          revisionReason: input.revisionReason,
          branchFrom: input.branchFrom,
          branchId: input.branchId,
        } as SequentialThought;

      case ThinkingMode.SHANNON:
        return {
          ...baseThought,
          mode: ThinkingMode.SHANNON,
          stage:
            (input.stage as ShannonStage) || ShannonStage.PROBLEM_DEFINITION,
          uncertainty: input.uncertainty || 0.5,
          dependencies: input.dependencies || [],
          assumptions: input.assumptions || [],
        } as ShannonThought;

      case ThinkingMode.MATHEMATICS:
        return {
          ...baseThought,
          mode: ThinkingMode.MATHEMATICS,
          thoughtType: toExtendedThoughtType(input.thoughtType, "model"),
          mathematicalModel: input.mathematicalModel,
          proofStrategy: input.proofStrategy,
          dependencies: input.dependencies || [],
          assumptions: input.assumptions || [],
          uncertainty: input.uncertainty || 0.5,
        } as MathematicsThought;

      case ThinkingMode.PHYSICS:
        return {
          ...baseThought,
          mode: ThinkingMode.PHYSICS,
          thoughtType: toExtendedThoughtType(input.thoughtType, "model"),
          tensorProperties: input.tensorProperties,
          physicalInterpretation: input.physicalInterpretation,
          dependencies: input.dependencies || [],
          assumptions: input.assumptions || [],
          uncertainty: input.uncertainty || 0.5,
        } as PhysicsThought;

      case ThinkingMode.INDUCTIVE:
        return {
          ...baseThought,
          mode: ThinkingMode.INDUCTIVE,
          observations: (input.observations as string[]) || [],
          pattern: input.pattern,
          generalization: input.generalization || "",
          confidence: input.confidence ?? 0.5,
          counterexamples: input.counterexamples || [],
          sampleSize: input.sampleSize,
        } as InductiveThought;

      case ThinkingMode.DEDUCTIVE:
        return {
          ...baseThought,
          mode: ThinkingMode.DEDUCTIVE,
          premises: input.premises || [],
          conclusion: (input.conclusion as string) || "",
          logicForm: input.logicForm,
          validityCheck: input.validityCheck ?? false,
          soundnessCheck: input.soundnessCheck,
        } as DeductiveThought;

      case ThinkingMode.ABDUCTIVE:
        return {
          ...baseThought,
          mode: ThinkingMode.ABDUCTIVE,
          thoughtType: toExtendedThoughtType(
            input.thoughtType,
            "problem_definition",
          ),
          observations: (input.observations as any[]) || [],
          hypotheses: input.hypotheses || [],
          evaluationCriteria: input.evaluationCriteria,
          evidence: input.evidence || [],
          bestExplanation: input.bestExplanation,
        } as AbductiveThought;

      case ThinkingMode.CAUSAL:
        return this.createCausalThought(input, baseThought);

      case ThinkingMode.HYBRID:
      default:
        return this.createHybridThought(input, baseThought);
    }
  }

  /**
   * Create a causal thought with graph handling
   */
  protected createCausalThought(
    input: ThinkingToolInput,
    baseThought: ReturnType<typeof this.createBaseThought>,
  ): CausalThought {
    return {
      ...baseThought,
      ...createCausalFields(input),
    } as CausalThought;
  }

  /**
   * Create a hybrid thought (default fallback)
   */
  protected createHybridThought(
    input: ThinkingToolInput,
    baseThought: ReturnType<typeof this.createBaseThought>,
  ): HybridThought {
    return {
      ...baseThought,
      mode: ThinkingMode.HYBRID,
      thoughtType: toExtendedThoughtType(input.thoughtType, "synthesis"),
      stage: input.stage as ShannonStage,
      uncertainty: input.uncertainty,
      dependencies: input.dependencies,
      assumptions: input.assumptions,
      mathematicalModel: input.mathematicalModel,
      tensorProperties: input.tensorProperties,
      physicalInterpretation: input.physicalInterpretation,
      primaryMode: (input.mode || ThinkingMode.HYBRID) as any,
      secondaryFeatures: [],
    } as HybridThought;
  }

  /**
   * Validate mode-specific input
   *
   * The generic handler performs basic validation.
   * Specialized handlers should override for deeper validation.
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const warnings = [];

    // Basic validation - check thought content
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Warn about experimental modes
    const mode = (input.mode as ThinkingMode) || ThinkingMode.HYBRID;
    if (!isFullyImplemented(mode)) {
      warnings.push(
        createValidationWarning(
          "mode",
          `Mode '${mode}' is experimental with limited runtime implementation`,
          "Consider using a fully implemented mode for production use",
        ),
      );
    }

    return validationSuccess(warnings);
  }

  /**
   * Get mode status information
   */
  getModeStatus(): ModeStatus {
    return {
      mode: this.mode,
      isFullyImplemented: isFullyImplemented(this.mode),
      hasSpecializedHandler: false, // GenericHandler is not specialized
      note: isFullyImplemented(this.mode)
        ? undefined
        : "This mode is experimental with limited runtime implementation",
    };
  }
}
