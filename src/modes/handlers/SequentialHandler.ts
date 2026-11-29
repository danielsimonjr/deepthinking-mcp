/**
 * SequentialHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Sequential reasoning mode with:
 * - Iterative thinking with revision tracking
 * - Branching support for alternative reasoning paths
 * - Dependency tracking between thoughts
 */

import { ThinkingMode, SequentialThought } from "../../types/core.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  checkThoughtBasics,
  createThoughtBase,
  validationSuccess,
  createValidationWarning,
} from "./ModeHandler.js";

/**
 * SequentialHandler - Specialized handler for iterative reasoning
 *
 * Provides:
 * - Step-by-step logical progression
 * - Revision tracking with reasons
 * - Branching for alternative paths
 * - Dependency tracking between thoughts
 */
export class SequentialHandler implements ModeHandler {
  readonly mode = ThinkingMode.SEQUENTIAL;
  readonly modeName = "Sequential Thinking";
  readonly description =
    "Step-by-step logical reasoning with revision and branching support";

  /**
   * Supported thought types for sequential mode
   */
  readonly supportedThoughtTypes = [
    "initial",
    "continuation",
    "revision",
    "branch",
    "conclusion",
  ];

  /**
   * Create a sequential thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): SequentialThought {
    const inputAny = input as any;

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.SEQUENTIAL,

      // Revision tracking
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
      revisionReason: input.revisionReason,

      // Dependency tracking
      dependencies: input.dependencies || [],
      buildUpon: inputAny.buildUpon || [],

      // Branching support
      branchFrom: input.branchFrom,
      branchId: input.branchId,
      branchFromThought: inputAny.branchFromThought,

      // Iteration control
      needsMoreThoughts: input.nextThoughtNeeded,
    };
  }

  /**
   * Validate sequential-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const warnings = [];

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Validate revision consistency
    if (input.isRevision && !input.revisesThought) {
      warnings.push(
        createValidationWarning(
          "revisesThought",
          "Revision marked but no thought ID specified to revise",
          "Specify which thought this revises using revisesThought field",
        ),
      );
    }

    if (input.revisesThought && !input.isRevision) {
      warnings.push(
        createValidationWarning(
          "isRevision",
          "revisesThought specified but isRevision is not set",
          "Set isRevision: true when revising a previous thought",
        ),
      );
    }

    // Validate branching consistency
    if (input.branchFrom && !input.branchId) {
      warnings.push(
        createValidationWarning(
          "branchId",
          "Branching from a thought but no branch ID specified",
          "Provide a branchId to identify this reasoning branch",
        ),
      );
    }

    // Suggest revision reason if revising
    if (input.isRevision && !input.revisionReason) {
      warnings.push(
        createValidationWarning(
          "revisionReason",
          "Revision without a stated reason",
          "Explain why this revision is being made for better tracking",
        ),
      );
    }

    return validationSuccess(warnings);
  }

  /**
   * Check if this handler supports a specific thought type
   */
  supportsThoughtType(thoughtType: string): boolean {
    return this.supportedThoughtTypes.includes(thoughtType);
  }
}
