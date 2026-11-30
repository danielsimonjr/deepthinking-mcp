/**
 * MathematicsHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Mathematics reasoning mode with:
 * - Proof strategy validation and tracking
 * - Mathematical model validation
 * - Proof decomposition support
 * - Consistency checking
 */

import { ThinkingMode, MathematicsThought } from "../../types/core.js";
import type {
  MathematicsThoughtType,
  MathematicalModel,
  ProofStrategy,
} from "../../types/modes/mathematics.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  checkThoughtBasics,
  checkThoughtType,
  checkUncertaintyRange,
  createThoughtBase,
  validationSuccess,
  validationFailure,
  createValidationError,
  createValidationWarning,
  resolveThoughtType,
} from "./ModeHandler.js";

/**
 * Valid mathematics thought types
 */
const VALID_THOUGHT_TYPES: MathematicsThoughtType[] = [
  "axiom_definition",
  "theorem_statement",
  "proof_construction",
  "lemma_derivation",
  "corollary",
  "counterexample",
  "algebraic_manipulation",
  "symbolic_computation",
  "numerical_analysis",
  "proof_decomposition",
  "dependency_analysis",
  "consistency_check",
  "gap_identification",
  "assumption_trace",
];

/**
 * Valid proof strategy types
 */
const VALID_PROOF_TYPES = [
  "direct",
  "contradiction",
  "induction",
  "construction",
  "contrapositive",
];

/**
 * MathematicsHandler - Specialized handler for mathematical reasoning
 *
 * Provides:
 * - Formal proof construction and validation
 * - Mathematical model checking
 * - Proof decomposition analysis
 * - Dependency tracking
 */
export class MathematicsHandler implements ModeHandler {
  readonly mode = ThinkingMode.MATHEMATICS;
  readonly modeName = "Mathematical Reasoning";
  readonly description =
    "Formal mathematical proofs, theorems, and symbolic computation";

  /**
   * Create a mathematics thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): MathematicsThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      VALID_THOUGHT_TYPES,
      "axiom_definition",
    );

    // Validate and normalize mathematical model
    const mathematicalModel = this.normalizeModel(input.mathematicalModel);

    // Validate proof strategy
    const proofStrategy = this.normalizeProofStrategy(input.proofStrategy);

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.MATHEMATICS,

      // Core mathematics fields
      thoughtType,
      mathematicalModel,
      proofStrategy,
      dependencies: input.dependencies || [],
      assumptions: input.assumptions || [],
      uncertainty: input.uncertainty ?? 0.5,

      // Extended fields
      theorems: inputAny.theorems || [],
      logicalForm: inputAny.logicalForm,
      references: inputAny.references || [],

      // Proof analysis fields (populated by external engine)
      decomposition: inputAny.decomposition,
      consistencyReport: inputAny.consistencyReport,
      gapAnalysis: inputAny.gapAnalysis,
      assumptionAnalysis: inputAny.assumptionAnalysis,

      // Proof input of the tool schema, present only when the request sends it
      ...(inputAny.proofSteps !== undefined && {
        proofSteps: inputAny.proofSteps,
      }),
      ...(inputAny.theorem !== undefined && { theorem: inputAny.theorem }),
      // Proof analysis flags: an absent flag keeps the full analysis
      ...(inputAny.analysisDepth !== undefined && {
        analysisDepth: inputAny.analysisDepth,
      }),
      ...(inputAny.includeConsistencyCheck !== undefined && {
        includeConsistencyCheck: inputAny.includeConsistencyCheck,
      }),
      ...(inputAny.traceAssumptions !== undefined && {
        traceAssumptions: inputAny.traceAssumptions,
      }),
      ...(inputAny.hypotheses !== undefined && {
        hypotheses: inputAny.hypotheses,
      }),

      // Revision tracking
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
    };
  }

  /**
   * Validate mathematics-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors = [];
    const warnings = [];
    const inputAny = input as any;

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Validate thought type
    const thoughtTypeWarning = checkThoughtType(input, VALID_THOUGHT_TYPES);
    if (thoughtTypeWarning) warnings.push(thoughtTypeWarning);

    // Validate uncertainty
    const uncertaintyError = checkUncertaintyRange(input);
    if (uncertaintyError) errors.push(uncertaintyError);

    // Validate mathematical model
    if (input.mathematicalModel) {
      const modelValidation = this.validateModel(input.mathematicalModel);
      errors.push(...modelValidation.errors);
      warnings.push(...modelValidation.warnings);
    }

    // Validate proof strategy
    if (input.proofStrategy) {
      const strategyValidation = this.validateProofStrategy(
        input.proofStrategy,
      );
      errors.push(...strategyValidation.errors);
      warnings.push(...strategyValidation.warnings);
    }

    // Suggest assumptions for theorem statements
    if (
      inputAny.thoughtType === "theorem_statement" &&
      (!input.assumptions || input.assumptions.length === 0)
    ) {
      warnings.push(
        createValidationWarning(
          "assumptions",
          "Theorem stated without explicit assumptions",
          "Document assumptions to ensure the theorem is well-defined",
        ),
      );
    }

    // Suggest proof strategy for proof construction
    if (inputAny.thoughtType === "proof_construction" && !input.proofStrategy) {
      warnings.push(
        createValidationWarning(
          "proofStrategy",
          "Proof construction without explicit strategy",
          "Specify the proof approach (direct, contradiction, induction, etc.)",
        ),
      );
    }

    if (errors.length > 0) {
      return validationFailure(errors, warnings);
    }

    return validationSuccess(warnings);
  }

  /** The thought types this handler accepts. */
  readonly supportedThoughtTypes: readonly string[] = VALID_THOUGHT_TYPES;

  /**
   * Check if this handler supports a specific thought type
   */
  supportsThoughtType(thoughtType: string): boolean {
    return VALID_THOUGHT_TYPES.includes(thoughtType as MathematicsThoughtType);
  }

  /**
   * Normalize mathematical model
   */
  private normalizeModel(
    model: MathematicalModel | undefined,
  ): MathematicalModel | undefined {
    if (!model) return undefined;

    return {
      latex: model.latex || "",
      symbolic: model.symbolic || "",
      ascii: model.ascii,
      tensorRank: model.tensorRank,
      dimensions: model.dimensions,
      invariants: model.invariants || [],
      symmetries: model.symmetries || [],
      complexity: model.complexity,
      stabilityNotes: model.stabilityNotes,
      validated: model.validated ?? false,
      validationMethod: model.validationMethod,
    };
  }

  /**
   * Normalize proof strategy
   */
  private normalizeProofStrategy(
    strategy: Partial<ProofStrategy> | undefined,
  ): ProofStrategy | undefined {
    if (!strategy || !strategy.type) return undefined;

    return {
      type: VALID_PROOF_TYPES.includes(strategy.type)
        ? strategy.type
        : "direct",
      steps: strategy.steps || [],
      baseCase: strategy.baseCase,
      inductiveStep: strategy.inductiveStep,
      completeness: strategy.completeness ?? 0,
    };
  }

  /**
   * Validate mathematical model
   */
  private validateModel(model: MathematicalModel): ValidationResult {
    const warnings = [];

    if (!model.latex && !model.symbolic) {
      warnings.push(
        createValidationWarning(
          "mathematicalModel",
          "Model has no LaTeX or symbolic representation",
          "Provide at least one formal representation",
        ),
      );
    }

    return validationSuccess(warnings);
  }

  /**
   * Validate proof strategy
   */
  private validateProofStrategy(
    strategy: Partial<ProofStrategy> & { type: string; steps?: string[] },
  ): ValidationResult {
    const errors: ReturnType<typeof createValidationError>[] = [];
    const warnings: ReturnType<typeof createValidationWarning>[] = [];

    if (!VALID_PROOF_TYPES.includes(strategy.type)) {
      errors.push(
        createValidationError(
          "proofStrategy.type",
          `Invalid proof type: ${strategy.type}. Valid types: ${VALID_PROOF_TYPES.join(", ")}`,
          "INVALID_PROOF_TYPE",
        ),
      );
    }

    if (strategy.type === "induction") {
      if (!strategy.baseCase) {
        warnings.push(
          createValidationWarning(
            "proofStrategy.baseCase",
            "Induction proof should specify base case",
            "Add baseCase field for clarity",
          ),
        );
      }
      if (!strategy.inductiveStep) {
        warnings.push(
          createValidationWarning(
            "proofStrategy.inductiveStep",
            "Induction proof should specify inductive step",
            "Add inductiveStep field for clarity",
          ),
        );
      }
    }

    if (
      strategy.completeness !== undefined &&
      (strategy.completeness < 0 || strategy.completeness > 1)
    ) {
      warnings.push(
        createValidationWarning(
          "proofStrategy.completeness",
          `Completeness (${strategy.completeness}) should be between 0 and 1`,
          "Normalize completeness to [0, 1] range",
        ),
      );
    }

    if (errors.length > 0) {
      return validationFailure(errors, warnings);
    }

    return validationSuccess(warnings);
  }
}
