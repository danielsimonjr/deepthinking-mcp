/**
 * OptimizationHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Optimization reasoning mode with:
 * - Problem formulation validation
 * - Constraint satisfaction checking
 * - Objective function analysis
 * - Solution quality assessment
 */

import { randomUUID } from "crypto";
import { ThinkingMode } from "../../types/core.js";
import type {
  OptimizationThought,
  OptimizationProblem,
  DecisionVariable,
  Constraint,
  Objective,
  Solution,
  SensitivityAnalysis,
} from "../../types/modes/optimization.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  checkThoughtBasics,
  checkThoughtType,
  createThoughtBase,
  validationSuccess,
  validationFailure,
  createValidationWarning,
  resolveThoughtType,
} from "./ModeHandler.js";

/**
 * Valid optimization thought types
 */
const VALID_THOUGHT_TYPES = [
  "problem_formulation",
  "variable_definition",
  "constraint_identification",
  "objective_setting",
  "solution_search",
  "sensitivity_analysis",
] as const;

type OptimizationThoughtType = (typeof VALID_THOUGHT_TYPES)[number];

/**
 * Valid problem types
 */
const VALID_PROBLEM_TYPES = [
  "linear",
  "nonlinear",
  "integer",
  "mixed_integer",
  "constraint_satisfaction",
  "multi_objective",
] as const;

/**
 * Valid solution types
 */
const VALID_SOLUTION_TYPES = [
  "optimal",
  "feasible",
  "infeasible",
  "unbounded",
  "approximate",
] as const;

/**
 * OptimizationHandler - Specialized handler for optimization reasoning
 *
 * Provides:
 * - Problem structure validation
 * - Constraint consistency checking
 * - Solution quality assessment
 * - Sensitivity analysis support
 */
export class OptimizationHandler implements ModeHandler {
  readonly mode = ThinkingMode.OPTIMIZATION;
  readonly modeName = "Optimization Analysis";
  readonly description =
    "Constraint optimization, objective functions, and solution search";

  /**
   * Supported thought types for optimization mode
   */
  readonly supportedThoughtTypes = [...VALID_THOUGHT_TYPES];

  /**
   * Create an optimization thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): OptimizationThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      VALID_THOUGHT_TYPES,
      "problem_formulation",
    );

    // Process problem
    const problem = inputAny.problem
      ? this.normalizeProblem(inputAny.problem)
      : undefined;

    // Process variables
    const variables = inputAny.variables
      ? inputAny.variables.map((v: any) => this.normalizeVariable(v))
      : undefined;

    // Process constraints
    const optimizationConstraints =
      inputAny.optimizationConstraints || inputAny.constraints
        ? (inputAny.optimizationConstraints || inputAny.constraints).map(
            (c: any) => this.normalizeConstraint(c),
          )
        : undefined;

    // Process objectives
    // `objectiveFunction` of the tool schema is the formula of one objective.
    // An explicit `objectives` list wins.
    const objectives = inputAny.objectives
      ? inputAny.objectives.map((o: any) => this.normalizeObjective(o))
      : inputAny.objectiveFunction
        ? [this.normalizeObjective({ formula: inputAny.objectiveFunction })]
        : undefined;

    // Process solution. `optimizationMethod` of the tool schema is the method of the solution.
    const solution = inputAny.solution
      ? this.normalizeSolution(
          {
            ...inputAny.solution,
            method: inputAny.solution.method ?? inputAny.optimizationMethod,
          },
          optimizationConstraints,
        )
      : undefined;

    // Process analysis
    const analysis = inputAny.analysis
      ? this.normalizeAnalysis(inputAny.analysis)
      : undefined;

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.OPTIMIZATION,

      // Core optimization fields
      thoughtType,
      problem,
      variables,
      optimizationConstraints,
      objectives,
      solution,
      analysis,

      // Revision tracking
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
    };
  }

  /**
   * Validate optimization-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors: { field: string; message: string; code: string }[] = [];
    const warnings: ReturnType<typeof createValidationWarning>[] = [];
    const inputAny = input as any;

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Validate thought type
    const thoughtTypeWarning = checkThoughtType(input, VALID_THOUGHT_TYPES);
    if (thoughtTypeWarning) warnings.push(thoughtTypeWarning);

    // Validate problem type
    if (
      inputAny.problem?.type &&
      !VALID_PROBLEM_TYPES.includes(inputAny.problem.type)
    ) {
      warnings.push(
        createValidationWarning(
          "problem.type",
          `Unknown problem type: ${inputAny.problem.type}`,
          `Valid types: ${VALID_PROBLEM_TYPES.join(", ")}`,
        ),
      );
    }

    // Validate solution type
    if (
      inputAny.solution?.type &&
      !VALID_SOLUTION_TYPES.includes(inputAny.solution.type)
    ) {
      warnings.push(
        createValidationWarning(
          "solution.type",
          `Unknown solution type: ${inputAny.solution.type}`,
          `Valid types: ${VALID_SOLUTION_TYPES.join(", ")}`,
        ),
      );
    }

    // Validate constraints
    const constraints =
      inputAny.optimizationConstraints || inputAny.constraints;
    if (constraints) {
      for (let i = 0; i < constraints.length; i++) {
        const c = constraints[i];
        if (!c.formula) {
          warnings.push(
            createValidationWarning(
              `constraints[${i}].formula`,
              "Constraint lacks formula",
              "Specify the mathematical constraint expression",
            ),
          );
        }
      }
    }

    // Validate objectives
    if (inputAny.objectives) {
      let totalWeight = 0;
      for (let i = 0; i < inputAny.objectives.length; i++) {
        const o = inputAny.objectives[i];
        if (!o.formula) {
          warnings.push(
            createValidationWarning(
              `objectives[${i}].formula`,
              "Objective lacks formula",
              "Specify the objective function",
            ),
          );
        }
        if (o.weight !== undefined) {
          totalWeight += o.weight;
        }
      }

      if (
        inputAny.objectives.length > 1 &&
        Math.abs(totalWeight - 1) > 0.01 &&
        totalWeight > 0
      ) {
        warnings.push(
          createValidationWarning(
            "objectives",
            `Objective weights sum to ${totalWeight.toFixed(2)}, should be 1.0`,
            "Normalize weights for multi-objective optimization",
          ),
        );
      }
    }

    // Suggest missing components
    if (!inputAny.variables && inputAny.thoughtType !== "problem_formulation") {
      warnings.push(
        createValidationWarning(
          "variables",
          "No decision variables defined",
          "Define the variables to be optimized",
        ),
      );
    }

    if (!inputAny.objectives && inputAny.thoughtType === "solution_search") {
      warnings.push(
        createValidationWarning(
          "objectives",
          "Solution search without objectives",
          "Define objective functions to optimize",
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
    return this.supportedThoughtTypes.includes(
      thoughtType as OptimizationThoughtType,
    );
  }

  /**
   * Normalize problem
   */
  private normalizeProblem(problem: any): OptimizationProblem {
    return {
      id: problem.id || randomUUID(),
      name: problem.name || "",
      description: problem.description || "",
      type: VALID_PROBLEM_TYPES.includes(problem.type)
        ? problem.type
        : "linear",
      approach: problem.approach,
      complexity: problem.complexity,
    };
  }

  /**
   * Normalize variable
   */
  private normalizeVariable(variable: any): DecisionVariable {
    return {
      id: variable.id || randomUUID(),
      name: variable.name || "",
      description: variable.description || "",
      type: variable.type || "continuous",
      domain: variable.domain || {
        type: "continuous",
        lowerBound: 0,
        upperBound: Infinity,
      },
      unit: variable.unit,
      semantics: variable.semantics || "",
    };
  }

  /**
   * Normalize constraint
   */
  private normalizeConstraint(constraint: any): Constraint {
    // The schema declares constraints as strings: keep the text as the description
    if (typeof constraint === "string") {
      constraint = { description: constraint };
    }
    return {
      id: constraint.id || randomUUID(),
      name: constraint.name || "",
      description: constraint.description || "",
      type: constraint.type || "hard",
      formula: constraint.formula || "",
      latex: constraint.latex,
      variables: constraint.variables || [],
      penalty: constraint.penalty,
      rationale: constraint.rationale || "",
      priority: constraint.priority,
    };
  }

  /**
   * Normalize objective
   */
  private normalizeObjective(objective: any): Objective {
    return {
      id: objective.id || randomUUID(),
      name: objective.name || "",
      description: objective.description || "",
      type: objective.type || "minimize",
      formula: objective.formula || "",
      latex: objective.latex,
      variables: objective.variables || [],
      weight: objective.weight,
      units: objective.units,
      idealValue: objective.idealValue,
      acceptableRange: objective.acceptableRange,
    };
  }

  /**
   * Normalize solution
   */
  private normalizeSolution(
    solution: any,
    constraints?: Constraint[],
  ): Solution {
    // Calculate constraint satisfaction if not provided
    let constraintSatisfaction = solution.constraintSatisfaction;
    if (!constraintSatisfaction && constraints) {
      constraintSatisfaction = constraints.map((c) => ({
        constraintId: c.id,
        satisfied: true, // Default assumption
        violation: undefined,
      }));
    }

    return {
      id: solution.id || randomUUID(),
      type: VALID_SOLUTION_TYPES.includes(solution.type)
        ? solution.type
        : "feasible",
      // `variables` of the tool schema is the same map as `variableValues`.
      variableValues: solution.variableValues || solution.variables || {},
      ...(solution.value !== undefined && { value: solution.value }),
      objectiveValues: solution.objectiveValues || {},
      constraintSatisfaction: constraintSatisfaction || [],
      quality: Math.max(0, Math.min(1, solution.quality ?? 0.5)),
      computationTime: solution.computationTime,
      iterations: solution.iterations,
      method: solution.method,
      guarantees: solution.guarantees,
    };
  }

  /**
   * Normalize analysis
   */
  private normalizeAnalysis(analysis: any): SensitivityAnalysis {
    return {
      id: analysis.id || randomUUID(),
      parameters: analysis.parameters || [],
      robustness: Math.max(0, Math.min(1, analysis.robustness ?? 0.5)),
      criticalConstraints: analysis.criticalConstraints || [],
      shadowPrices: analysis.shadowPrices,
      recommendations: analysis.recommendations || [],
    };
  }
}
