/**
 * InductiveHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Inductive reasoning mode with:
 * - Pattern recognition from observations
 * - Generalization strength assessment
 * - Counterexample tracking
 * - Sample size and confidence correlation
 */

import { ThinkingMode, InductiveThought } from "../../types/core.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  checkThoughtBasics,
  createThoughtBase,
  validationSuccess,
  validationFailure,
  createValidationError,
  createValidationWarning,
} from "./ModeHandler.js";

/**
 * InductiveHandler - Specialized handler for inductive reasoning
 *
 * Provides:
 * - Reasoning from specific observations to general principles
 * - Pattern identification and validation
 * - Confidence assessment based on sample size
 * - Counterexample management
 */
export class InductiveHandler implements ModeHandler {
  readonly mode = ThinkingMode.INDUCTIVE;
  readonly modeName = "Inductive Reasoning";
  readonly description =
    "Reasoning from specific observations to general principles with confidence tracking";

  /**
   * Supported thought types for inductive mode
   */
  readonly supportedThoughtTypes = [
    "observation",
    "pattern_identification",
    "generalization",
    "counterexample_analysis",
    "confidence_assessment",
    "refinement",
  ];

  /**
   * Create an inductive thought from input
   */
  createThought(input: ThinkingToolInput, sessionId: string): InductiveThought {
    const inputAny = input as any;

    // Calculate confidence if not provided
    const confidence = this.calculateConfidence(inputAny);

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.INDUCTIVE,

      // Core inductive fields
      observations: inputAny.observations || [],
      pattern: inputAny.pattern,
      generalization: inputAny.generalization || "",
      confidence,
      counterexamples: inputAny.counterexamples || [],
      sampleSize: inputAny.sampleSize,

      // Revision tracking
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
    };
  }

  /**
   * Validate inductive-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors = [];
    const warnings = [];
    const inputAny = input as any;

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Validate confidence
    if (inputAny.confidence !== undefined) {
      if (inputAny.confidence < 0 || inputAny.confidence > 1) {
        errors.push(
          createValidationError(
            "confidence",
            `Confidence (${inputAny.confidence}) must be between 0 and 1`,
            "CONFIDENCE_OUT_OF_RANGE",
          ),
        );
      }
    }

    // Validate observations
    if (!inputAny.observations || inputAny.observations.length === 0) {
      warnings.push(
        createValidationWarning(
          "observations",
          "No observations provided for inductive reasoning",
          "Add specific observations to form the basis of generalization",
        ),
      );
    } else if (inputAny.observations.length < 3) {
      warnings.push(
        createValidationWarning(
          "observations",
          `Only ${inputAny.observations.length} observation(s) provided`,
          "More observations typically lead to stronger generalizations",
        ),
      );
    }

    // Check for generalization without observations
    if (
      inputAny.generalization &&
      (!inputAny.observations || inputAny.observations.length === 0)
    ) {
      warnings.push(
        createValidationWarning(
          "generalization",
          "Generalization stated without supporting observations",
          "Ensure observations support the generalization",
        ),
      );
    }

    // Validate sample size consistency
    if (inputAny.sampleSize !== undefined && inputAny.observations) {
      if (inputAny.sampleSize !== inputAny.observations.length) {
        warnings.push(
          createValidationWarning(
            "sampleSize",
            `Sample size (${inputAny.sampleSize}) differs from observation count (${inputAny.observations.length})`,
            "Ensure sample size accurately reflects your observations",
          ),
        );
      }
    }

    // High confidence with counterexamples warning
    if (
      inputAny.confidence > 0.8 &&
      inputAny.counterexamples &&
      inputAny.counterexamples.length > 0
    ) {
      warnings.push(
        createValidationWarning(
          "confidence",
          "High confidence despite known counterexamples",
          "Consider whether counterexamples require adjusting confidence",
        ),
      );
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
   * Calculate confidence based on observations and counterexamples
   */
  private calculateConfidence(input: any): number {
    if (input.confidence !== undefined) {
      return Math.max(0, Math.min(1, input.confidence));
    }

    const obsCount = input.observations?.length || 0;
    const counterCount = input.counterexamples?.length || 0;

    if (obsCount === 0) return 0.3;

    // Base confidence on observation count (diminishing returns)
    let baseConfidence = Math.min(0.9, 0.4 + obsCount * 0.05);

    // Reduce for counterexamples
    baseConfidence -= counterCount * 0.15;

    return Math.max(0.1, Math.min(0.95, baseConfidence));
  }
}
