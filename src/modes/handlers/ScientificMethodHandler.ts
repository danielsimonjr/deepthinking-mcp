/**
 * ScientificMethodHandler - Phase 15 (v8.4.0)
 *
 * Specialized handler for Scientific Method reasoning:
 * - Hypothesis formulation validation
 * - Experiment design checking
 * - Falsifiability assessment
 * - Result interpretation analysis
 */

import { ThinkingMode, ScientificMethodThought } from "../../types/core.js";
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
 * Convert the declared text form of `conclusion` to a conclusion object.
 *
 * The scientific tool declares `conclusion` as text, because formal logic shares
 * the name. A text value becomes the statement; an object passes unchanged.
 *
 * @param value - The `conclusion` the client sent
 * @returns The conclusion object, or `undefined` when none was sent
 */
function toConclusion(value: unknown): ScientificMethodThought["conclusion"] {
  if (typeof value !== "string") {
    return value as ScientificMethodThought["conclusion"];
  }
  return {
    id: "conclusion",
    statement: value,
    supportedHypotheses: [],
    rejectedHypotheses: [],
    limitations: [],
    futureDirections: [],
    replicationConsiderations: [],
  } as unknown as ScientificMethodThought["conclusion"];
}

type ScientificMethodThoughtType =
  | "question_formulation"
  | "hypothesis_generation"
  | "experiment_design"
  | "data_collection"
  | "analysis"
  | "conclusion";

/**
 * ScientificMethodHandler - Specialized handler for scientific method reasoning
 *
 * Provides semantic validation:
 * - Validates hypothesis falsifiability
 * - Checks experiment design quality
 * - Analyzes prediction specificity
 * - Suggests control variables
 */
export class ScientificMethodHandler implements ModeHandler {
  readonly mode = ThinkingMode.SCIENTIFICMETHOD;
  readonly modeName = "Scientific Method";
  readonly description =
    "Hypothesis testing with experimental design and falsifiability analysis";

  readonly supportedThoughtTypes: ScientificMethodThoughtType[] = [
    "question_formulation",
    "hypothesis_generation",
    "experiment_design",
    "data_collection",
    "analysis",
    "conclusion",
  ];

  /**
   * Create a scientific method thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): ScientificMethodThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      this.supportedThoughtTypes,
      "question_formulation",
    );

    return {
      ...createThoughtBase(input, sessionId),
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
      mode: ThinkingMode.SCIENTIFICMETHOD,
      thoughtType,
      researchQuestion: inputAny.researchQuestion,
      scientificHypotheses: inputAny.scientificHypotheses || [],
      experiment: inputAny.experiment,
      data: inputAny.data,
      analysis: inputAny.analysis,
      conclusion: toConclusion(inputAny.conclusion),
      ...(inputAny.hypothesis !== undefined && {
        hypothesis: inputAny.hypothesis,
      }),
      ...(inputAny.predictions !== undefined && {
        predictions: inputAny.predictions,
      }),
      ...(inputAny.experiments !== undefined && {
        experiments: inputAny.experiments,
      }),
    };
  }

  /**
   * Validate scientific method-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const warnings: ValidationWarning[] = [];
    const inputAny = input as any;

    // Check for research question
    if (!inputAny.researchQuestion) {
      warnings.push(
        createValidationWarning(
          "researchQuestion",
          "No research question defined",
          "Formulate a clear research question",
        ),
      );
    }

    // Check hypothesis formulation
    if (
      inputAny.scientificHypotheses &&
      inputAny.scientificHypotheses.length > 0
    ) {
      for (const hyp of inputAny.scientificHypotheses) {
        if (!hyp.testable) {
          warnings.push(
            createValidationWarning(
              "scientificHypotheses",
              `Hypothesis "${hyp.statement?.slice(0, 30)}..." may not be testable`,
              "Ensure hypotheses are empirically testable",
            ),
          );
        }
        if (!hyp.falsifiable) {
          warnings.push(
            createValidationWarning(
              "scientificHypotheses",
              `Hypothesis "${hyp.statement?.slice(0, 30)}..." may not be falsifiable`,
              "Ensure hypotheses can be proven false",
            ),
          );
        }
      }
    } else {
      warnings.push(
        createValidationWarning(
          "scientificHypotheses",
          "No hypotheses defined",
          "Formulate testable hypotheses based on your research question",
        ),
      );
    }

    // Check experiment design
    if (inputAny.experiment) {
      if (
        !inputAny.experiment.controls ||
        inputAny.experiment.controls.length === 0
      ) {
        warnings.push(
          createValidationWarning(
            "experiment.controls",
            "No control conditions specified",
            "Define control conditions for valid comparison",
          ),
        );
      }
      if (
        !inputAny.experiment.sampleSize ||
        inputAny.experiment.sampleSize < 10
      ) {
        warnings.push(
          createValidationWarning(
            "experiment.sampleSize",
            "Sample size may be insufficient",
            "Consider power analysis for adequate sample size",
          ),
        );
      }
    }

    return validationSuccess(warnings);
  }

  supportsThoughtType(thoughtType: string): boolean {
    return this.supportedThoughtTypes.includes(
      thoughtType as ScientificMethodThoughtType,
    );
  }
}
