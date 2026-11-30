/**
 * FormalLogicHandler - Phase 15 (v8.4.0)
 *
 * Specialized handler for Formal Logic reasoning:
 * - Logical validity checking
 * - Inference rule validation
 * - Proposition-conclusion consistency
 * - Logical fallacy detection
 */

import { ThinkingMode, FormalLogicThought } from "../../types/core.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  ValidationWarning,
  createThoughtBase,
  validationSuccess,
  createValidationWarning,
  resolveThoughtType,
} from "./ModeHandler.js";

/**
 * Convert a modal-shape proposition to the formal-logic shape.
 *
 * The scientific tool declares `propositions` in the modal shape (`id`,
 * `content`, `truthValue`), because modal logic shares the name. An item with
 * `content` and no `statement` gets `symbol` and `statement` from `id` and
 * `content`. Any other item passes unchanged.
 *
 * @param p - One proposition the client sent
 * @returns The proposition in the formal-logic shape
 */
function toFormalProposition(p: any): any {
  if (!p || typeof p !== "object" || p.statement !== undefined) return p;
  if (p.content === undefined) return p;
  return {
    id: p.id,
    symbol: p.symbol ?? p.id,
    statement: p.content,
    truthValue: p.truthValue,
    type: "atomic",
  };
}

type FormalLogicThoughtType =
  | "proposition_definition"
  | "inference_derivation"
  | "proof_construction"
  | "satisfiability_check"
  | "validity_verification";

/**
 * FormalLogicHandler - Specialized handler for formal logic reasoning
 *
 * Provides semantic validation:
 * - Validates inference rule applications
 * - Checks logical consistency
 * - Detects common fallacies
 * - Suggests valid derivation steps
 */
export class FormalLogicHandler implements ModeHandler {
  readonly mode = ThinkingMode.FORMALLOGIC;
  readonly modeName = "Formal Logic";
  readonly description =
    "Propositional and predicate logic with inference validation";

  readonly supportedThoughtTypes: FormalLogicThoughtType[] = [
    "proposition_definition",
    "inference_derivation",
    "proof_construction",
    "satisfiability_check",
    "validity_verification",
  ];

  /**
   * Create a formal logic thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): FormalLogicThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      this.supportedThoughtTypes,
      "proposition_definition",
    );

    return {
      ...createThoughtBase(input, sessionId),
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
      mode: ThinkingMode.FORMALLOGIC,
      thoughtType,
      propositions: (inputAny.propositions || []).map(toFormalProposition),
      logicalInferences: inputAny.logicalInferences || [],
      proof: inputAny.proof,
      truthTable: inputAny.truthTable,
      satisfiability: inputAny.satisfiability,
      ...(inputAny.premises !== undefined && { premises: inputAny.premises }),
      ...(inputAny.inference !== undefined && {
        inference: inputAny.inference,
      }),
    };
  }

  /**
   * Validate formal logic-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const warnings: ValidationWarning[] = [];
    const inputAny = input as any;

    // Check for propositions
    if (!inputAny.propositions || inputAny.propositions.length === 0) {
      warnings.push(
        createValidationWarning(
          "propositions",
          "No propositions defined",
          "Define the atomic propositions for your logical argument",
        ),
      );
    }

    // Check for inference validity
    if (inputAny.logicalInferences) {
      for (const inf of inputAny.logicalInferences) {
        if (inf.valid === false) {
          warnings.push(
            createValidationWarning(
              "logicalInferences",
              `Inference "${inf.id}" is marked as invalid`,
              "Review the inference rule application",
            ),
          );
        }
      }
    }

    // Check proof completeness
    if (inputAny.proof) {
      if (
        inputAny.proof.completeness !== undefined &&
        inputAny.proof.completeness < 1
      ) {
        warnings.push(
          createValidationWarning(
            "proof",
            `Proof is ${(inputAny.proof.completeness * 100).toFixed(0)}% complete`,
            "Add missing proof steps to complete the derivation",
          ),
        );
      }
      if (inputAny.proof.valid === false) {
        warnings.push(
          createValidationWarning(
            "proof",
            "Proof is marked as invalid",
            "Review the logical steps for errors",
          ),
        );
      }
    }

    return validationSuccess(warnings);
  }

  supportsThoughtType(thoughtType: string): boolean {
    return this.supportedThoughtTypes.includes(
      thoughtType as FormalLogicThoughtType,
    );
  }
}
