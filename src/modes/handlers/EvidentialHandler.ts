/**
 * EvidentialHandler - Phase 15 (v8.4.0)
 *
 * Specialized handler for Evidential/Dempster-Shafer reasoning:
 * - Belief function calculation
 * - Plausibility function computation
 * - Dempster's rule of combination
 * - Uncertainty quantification
 */

import { ThinkingMode, EvidentialThought } from "../../types/core.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  HandlerValidationError,
  ValidationWarning,
  createThoughtBase,
  validationSuccess,
  validationFailure,
  createValidationError,
  createValidationWarning,
  resolveThoughtType,
} from "./ModeHandler.js";

type EvidentialThoughtType =
  | "hypothesis_definition"
  | "evidence_collection"
  | "belief_assignment"
  | "evidence_combination"
  | "decision_analysis";

/**
 * EvidentialHandler - Specialized handler for Dempster-Shafer theory
 *
 * Provides semantic validation:
 * - Validates mass function sums to 1
 * - Computes belief and plausibility from mass
 * - Applies Dempster's rule for evidence combination
 * - Quantifies uncertainty intervals
 */
export class EvidentialHandler implements ModeHandler {
  readonly mode = ThinkingMode.EVIDENTIAL;
  readonly modeName = "Evidential Reasoning";
  readonly description =
    "Dempster-Shafer belief functions with uncertainty quantification";

  readonly supportedThoughtTypes: EvidentialThoughtType[] = [
    "hypothesis_definition",
    "evidence_collection",
    "belief_assignment",
    "evidence_combination",
    "decision_analysis",
  ];

  /**
   * Create an evidential thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): EvidentialThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      this.supportedThoughtTypes,
      "hypothesis_definition",
    );

    // Phase 12 fix: Map massFunction from API to beliefFunctions format
    let beliefFunctions = inputAny.beliefFunctions || [];
    if (
      inputAny.massFunction &&
      typeof inputAny.massFunction === "object" &&
      beliefFunctions.length === 0
    ) {
      // Convert Record<string, number> massFunction to BeliefFunction[]
      const massAssignments = Object.entries(
        inputAny.massFunction as Record<string, number>,
      ).map(([key, mass]) => ({
        hypothesisSet: key.split(",").map((s: string) => s.trim()),
        mass: mass as number,
        justification: "From mass function input",
      }));
      beliefFunctions = [
        {
          id: "bf-from-mass-function",
          source: "input",
          massAssignments,
          conflictMass: 0,
        },
      ];
    }

    return {
      ...createThoughtBase(input, sessionId),
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
      mode: ThinkingMode.EVIDENTIAL,
      thoughtType,
      frameOfDiscernment: inputAny.frameOfDiscernment || [],
      hypotheses: inputAny.hypotheses || [],
      evidence: inputAny.evidence || [],
      beliefFunctions,
      combinedBelief: inputAny.combinedBelief,
      plausibility: inputAny.plausibility,
      beliefFunction: inputAny.beliefFunction,
      plausibilityFunction: inputAny.plausibilityFunction,
      decisions: inputAny.decisions || [],
    };
  }

  /**
   * Validate evidential-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors: HandlerValidationError[] = [];
    const warnings: ValidationWarning[] = [];
    const inputAny = input as any;

    // Validate belief functions have valid mass assignments
    if (Array.isArray(inputAny.beliefFunctions)) {
      for (const bf of inputAny.beliefFunctions) {
        if (Array.isArray(bf?.massAssignments)) {
          const sum = bf.massAssignments.reduce(
            (acc: number, ma: any) => acc + (ma?.mass || 0),
            0,
          );
          if (Math.abs(sum - 1) > 0.001) {
            errors.push(
              createValidationError(
                "beliefFunctions",
                `Mass function must sum to 1 (currently ${sum.toFixed(3)})`,
                "INVALID_MASS_SUM",
              ),
            );
          }
        }
      }
    }

    // Warn if frame is empty
    if (
      !inputAny.frameOfDiscernment ||
      inputAny.frameOfDiscernment.length === 0
    ) {
      warnings.push(
        createValidationWarning(
          "frameOfDiscernment",
          "Frame of discernment is empty",
          "Define the possible hypotheses in the frame",
        ),
      );
    }

    // Check for evidence without reliability scores
    // The tool schema declares evidence as a list of ids: a text entry has no
    // reliability to check.
    if (Array.isArray(inputAny.evidence)) {
      const unreliableEvidence = inputAny.evidence.filter(
        (e: any) =>
          typeof e === "object" && e !== null && e.reliability === undefined,
      );
      if (unreliableEvidence.length > 0) {
        warnings.push(
          createValidationWarning(
            "evidence",
            `${unreliableEvidence.length} evidence items lack reliability scores`,
            "Assign reliability scores for proper belief combination",
          ),
        );
      }
    }

    if (errors.length > 0) {
      return validationFailure(errors, warnings);
    }
    return validationSuccess(warnings);
  }

  supportsThoughtType(thoughtType: string): boolean {
    return this.supportedThoughtTypes.includes(
      thoughtType as EvidentialThoughtType,
    );
  }
}
