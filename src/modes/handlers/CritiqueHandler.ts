/**
 * CritiqueHandler - Phase 10 Sprint 2B (v8.2.0)
 *
 * Specialized handler for Critique reasoning mode with:
 * - Balanced critique tracking (strengths vs weaknesses)
 * - Methodology evaluation validation
 * - Argument structure analysis
 */

import { randomUUID } from "crypto";
import { ThinkingMode, CritiqueThought } from "../../types/core.js";
import type {
  CritiqueThoughtType,
  CritiquedWork,
  CritiquePoint,
  MethodologyEvaluation,
  ArgumentCritique,
  CritiqueVerdict,
} from "../../types/modes/critique.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  HandlerValidationError,
  ValidationWarning,
  checkThoughtBasics,
  createThoughtBase,
  validationSuccess,
  validationFailure,
  createValidationWarning,
  resolveThoughtType,
} from "./ModeHandler.js";

/**
 * CritiqueHandler - Specialized handler for critical analysis
 *
 * Provides semantic validation beyond schema validation:
 * - Validates critique balance (strengths vs weaknesses)
 * - Validates methodology evaluation ratings
 * - Checks argument structure for completeness
 */
export class CritiqueHandler implements ModeHandler {
  readonly mode = ThinkingMode.CRITIQUE;
  readonly modeName = "Critical Analysis";
  readonly description =
    "Scholarly critique with balanced evaluation and methodology assessment";

  /**
   * Supported thought types for critique mode
   */
  readonly supportedThoughtTypes: CritiqueThoughtType[] = [
    "work_characterization",
    "methodology_evaluation",
    "argument_analysis",
    "evidence_assessment",
    "contribution_evaluation",
    "limitation_identification",
    "strength_recognition",
    "improvement_suggestion",
  ];

  /**
   * Create a critique thought from input
   */
  createThought(input: ThinkingToolInput, sessionId: string): CritiqueThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      this.supportedThoughtTypes,
      "work_characterization",
    );

    // Build work being critiqued. The tool declares `critiquedWork`; `work`
    // is the stored name and is still read first.
    const work: CritiquedWork = inputAny.work ||
      inputAny.critiquedWork || {
        id: randomUUID().slice(0, 8),
        title: "Untitled Work",
        authors: [],
        year: new Date().getFullYear(),
        type: "empirical_study",
        field: "Unknown",
        claimedContribution: "",
      };

    // Calculate balance metrics
    const critiquePoints = inputAny.critiquePoints || [];
    const strengthsIdentified = critiquePoints.filter(
      (p: CritiquePoint) => p.type === "strength",
    ).length;
    const weaknessesIdentified = critiquePoints.filter(
      (p: CritiquePoint) => p.type === "weakness" || p.type === "concern",
    ).length;
    const balanceRatio = this.calculateBalanceRatio(
      strengthsIdentified,
      weaknessesIdentified,
    );

    return {
      ...createThoughtBase(input, sessionId),
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
      mode: ThinkingMode.CRITIQUE,
      thoughtType,
      work,
      methodologyEvaluation: inputAny.methodologyEvaluation,
      argumentCritique: inputAny.argumentCritique,
      evidenceCritique: inputAny.evidenceCritique,
      contributionEvaluation: inputAny.contributionEvaluation,
      critiquePoints,
      improvements: inputAny.improvements || [],
      verdict: inputAny.verdict,
      strengthsIdentified,
      weaknessesIdentified,
      balanceRatio,
      dependencies: inputAny.dependencies || [],
      assumptions: inputAny.assumptions || [],
      uncertainty: inputAny.uncertainty ?? 0.5,
      keyInsight: inputAny.keyInsight,
    } as CritiqueThought;
  }

  /**
   * Validate critique-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors = [];
    const warnings = [];
    const inputAny = input as any;

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Validate work
    if (inputAny.work) {
      const workValidation = this.validateWork(inputAny.work);
      warnings.push(...workValidation.warnings);
    }

    // Validate methodology evaluation
    if (inputAny.methodologyEvaluation) {
      const methValidation = this.validateMethodologyEvaluation(
        inputAny.methodologyEvaluation,
      );
      errors.push(...methValidation.errors);
      warnings.push(...methValidation.warnings);
    }

    // Validate argument critique
    if (inputAny.argumentCritique) {
      const argValidation = this.validateArgumentCritique(
        inputAny.argumentCritique,
      );
      warnings.push(...argValidation.warnings);
    }

    // Validate critique points
    if (inputAny.critiquePoints && Array.isArray(inputAny.critiquePoints)) {
      for (let i = 0; i < inputAny.critiquePoints.length; i++) {
        const point = inputAny.critiquePoints[i] as CritiquePoint;
        const pointValidation = this.validateCritiquePoint(point, i);
        warnings.push(...pointValidation.warnings);
      }

      // Check balance
      const strengths = inputAny.critiquePoints.filter(
        (p: CritiquePoint) => p.type === "strength",
      ).length;
      const weaknesses = inputAny.critiquePoints.filter(
        (p: CritiquePoint) => p.type === "weakness" || p.type === "concern",
      ).length;

      if (inputAny.critiquePoints.length >= 3) {
        if (strengths === 0) {
          warnings.push(
            createValidationWarning(
              "critiquePoints",
              "No strengths identified in critique",
              "A balanced critique should acknowledge strengths as well as weaknesses",
            ),
          );
        } else if (weaknesses === 0) {
          warnings.push(
            createValidationWarning(
              "critiquePoints",
              "No weaknesses or concerns identified",
              "A thorough critique should identify areas for improvement",
            ),
          );
        }
      }
    }

    // Validate verdict
    if (inputAny.verdict) {
      const verdictValidation = this.validateVerdict(inputAny.verdict);
      warnings.push(...verdictValidation.warnings);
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
    return this.supportedThoughtTypes.includes(
      thoughtType as CritiqueThoughtType,
    );
  }

  /**
   * Calculate balance ratio (0 = all weaknesses, 1 = all strengths, 0.5 = balanced)
   */
  private calculateBalanceRatio(strengths: number, weaknesses: number): number {
    const total = strengths + weaknesses;
    if (total === 0) return 0.5;
    return strengths / total;
  }

  /**
   * Validate work being critiqued
   */
  private validateWork(work: CritiquedWork): ValidationResult {
    const warnings = [];

    if (!work.title || work.title.trim().length === 0) {
      warnings.push(
        createValidationWarning(
          "work.title",
          "Work has no title",
          "Add a title to identify the work being critiqued",
        ),
      );
    }

    if (!work.authors || work.authors.length === 0) {
      warnings.push(
        createValidationWarning(
          "work.authors",
          "No authors specified",
          "Add author information for proper attribution",
        ),
      );
    }

    if (
      !work.claimedContribution ||
      work.claimedContribution.trim().length === 0
    ) {
      warnings.push(
        createValidationWarning(
          "work.claimedContribution",
          "No claimed contribution specified",
          "Identify what contribution the work claims to make",
        ),
      );
    }

    return validationSuccess(warnings);
  }

  /**
   * Validate methodology evaluation
   */
  private validateMethodologyEvaluation(
    meth: MethodologyEvaluation,
  ): ValidationResult {
    const errors: HandlerValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    // Validate rating ranges
    if (
      meth.overallRating !== undefined &&
      (meth.overallRating < 0 || meth.overallRating > 1)
    ) {
      warnings.push(
        createValidationWarning(
          "methodologyEvaluation.overallRating",
          `overallRating (${meth.overallRating}) is outside [0, 1] range`,
          "Ratings should be normalized to [0, 1]",
        ),
      );
    }

    // Validate sub-ratings
    const subRatings = ["design.rating", "sample.rating", "analysis.rating"];
    for (const path of subRatings) {
      const [parent, child] = path.split(".");
      const parentObj = (meth as any)[parent];
      if (parentObj && parentObj[child] !== undefined) {
        const value = parentObj[child];
        if (value < 0 || value > 1) {
          warnings.push(
            createValidationWarning(
              `methodologyEvaluation.${path}`,
              `${path} (${value}) is outside [0, 1] range`,
              "Ratings should be normalized to [0, 1]",
            ),
          );
        }
      }
    }

    return errors.length > 0
      ? validationFailure(errors, warnings)
      : validationSuccess(warnings);
  }

  /**
   * Validate argument critique
   */
  private validateArgumentCritique(arg: ArgumentCritique): ValidationResult {
    const warnings = [];

    if (arg.rating !== undefined && (arg.rating < 0 || arg.rating > 1)) {
      warnings.push(
        createValidationWarning(
          "argumentCritique.rating",
          `Argument rating (${arg.rating}) is outside [0, 1] range`,
          "Rating should be normalized to [0, 1]",
        ),
      );
    }

    if (arg.logicalStructure) {
      if (arg.logicalStructure.overallCoherence !== undefined) {
        if (
          arg.logicalStructure.overallCoherence < 0 ||
          arg.logicalStructure.overallCoherence > 1
        ) {
          warnings.push(
            createValidationWarning(
              "argumentCritique.logicalStructure.overallCoherence",
              `Coherence (${arg.logicalStructure.overallCoherence}) is outside [0, 1] range`,
              "Coherence should be normalized to [0, 1]",
            ),
          );
        }
      }

      if (arg.logicalStructure.circularReasoning) {
        warnings.push(
          createValidationWarning(
            "argumentCritique.logicalStructure",
            "Circular reasoning detected in the argument",
            "This is a significant logical flaw that should be addressed",
          ),
        );
      }
    }

    return validationSuccess(warnings);
  }

  /**
   * Validate a critique point
   */
  private validateCritiquePoint(
    point: CritiquePoint,
    index: number,
  ): ValidationResult {
    const warnings = [];

    if (!point.description || point.description.trim().length === 0) {
      warnings.push(
        createValidationWarning(
          `critiquePoints[${index}].description`,
          "Critique point has no description",
          "Add a detailed description of the critique",
        ),
      );
    }

    if (point.type === "weakness" || point.type === "concern") {
      if (!point.recommendation) {
        warnings.push(
          createValidationWarning(
            `critiquePoints[${index}].recommendation`,
            "Weakness has no recommendation for improvement",
            "Consider adding a constructive suggestion",
          ),
        );
      }
    }

    return validationSuccess(warnings);
  }

  /**
   * Validate verdict
   */
  private validateVerdict(verdict: CritiqueVerdict): ValidationResult {
    const warnings = [];

    if (
      verdict.confidence !== undefined &&
      (verdict.confidence < 0 || verdict.confidence > 1)
    ) {
      warnings.push(
        createValidationWarning(
          "verdict.confidence",
          `Verdict confidence (${verdict.confidence}) is outside [0, 1] range`,
          "Confidence should be between 0 and 1",
        ),
      );
    }

    if (!verdict.summary || verdict.summary.trim().length === 0) {
      warnings.push(
        createValidationWarning(
          "verdict.summary",
          "Verdict has no summary",
          "Add a summary explaining the recommendation",
        ),
      );
    }

    return validationSuccess(warnings);
  }
}
