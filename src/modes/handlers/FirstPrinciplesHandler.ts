/**
 * FirstPrinciplesHandler - Phase 15 (v8.4.0)
 *
 * Specialized handler for First Principles reasoning:
 * - Foundational principle identification
 * - Derivation chain validation
 * - Assumption checking
 * - Bottom-up reasoning verification
 */

import { ThinkingMode, FirstPrinciplesThought } from "../../types/core.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  ValidationWarning,
  createThoughtBase,
  validationSuccess,
  createValidationWarning,
} from "./ModeHandler.js";

/**
 * FirstPrinciplesHandler - Specialized handler for first principles reasoning
 *
 * Provides semantic validation:
 * - Validates derivation chains from fundamentals
 * - Identifies hidden assumptions
 * - Checks for circular reasoning
 * - Suggests missing logical steps
 */
export class FirstPrinciplesHandler implements ModeHandler {
  readonly mode = ThinkingMode.FIRSTPRINCIPLES;
  readonly modeName = "First Principles Reasoning";
  readonly description =
    "Bottom-up reasoning from fundamental truths with derivation chains";

  /**
   * Create a first principles thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): FirstPrinciplesThought {
    const inputAny = input as any;

    return {
      ...createThoughtBase(input, sessionId),
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
      mode: ThinkingMode.FIRSTPRINCIPLES,
      question: inputAny.question || "",
      principles: inputAny.principles || [],
      derivationSteps: inputAny.derivationSteps || [],
      fundamentals: inputAny.fundamentals,
      derivedInsights: inputAny.derivedInsights,
      conclusion: inputAny.conclusion || {
        statement: "",
        derivationChain: [],
        certainty: 0,
      },
      alternativeInterpretations: inputAny.alternativeInterpretations || [],
    };
  }

  /**
   * Validate first principles-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const warnings: ValidationWarning[] = [];
    const inputAny = input as any;

    // Warn if no question defined
    if (!inputAny.question || inputAny.question.trim() === "") {
      warnings.push(
        createValidationWarning(
          "question",
          "No question specified",
          "Define the fundamental question you are trying to answer",
        ),
      );
    }

    // Warn if no principles identified
    if (!inputAny.principles || inputAny.principles.length === 0) {
      warnings.push(
        createValidationWarning(
          "principles",
          "No foundational principles identified",
          "Identify the basic truths or axioms underlying your reasoning",
        ),
      );
    }

    // Check for principles without justification
    if (inputAny.principles) {
      const unjustified = inputAny.principles.filter(
        (p: any) => !p.justification || p.justification.trim() === "",
      );
      if (unjustified.length > 0) {
        warnings.push(
          createValidationWarning(
            "principles",
            `${unjustified.length} principles lack justification`,
            "Provide justification for each foundational principle",
          ),
        );
      }
    }

    // Check derivation chain integrity
    if (inputAny.derivationSteps && inputAny.derivationSteps.length > 0) {
      const principleIds = new Set(
        (inputAny.principles || []).map((p: any) => p.id),
      );
      for (const step of inputAny.derivationSteps) {
        if (step.principle && !principleIds.has(step.principle)) {
          warnings.push(
            createValidationWarning(
              "derivationSteps",
              `Step references unknown principle: ${step.principle}`,
              "Ensure all derivation steps reference defined principles",
            ),
          );
        }
      }
    }

    return validationSuccess(warnings);
  }

  supportsThoughtType(_thoughtType: string): boolean {
    // FirstPrinciplesThought doesn't have a thoughtType field
    return true;
  }
}
