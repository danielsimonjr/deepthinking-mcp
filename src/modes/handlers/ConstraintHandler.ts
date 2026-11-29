/**
 * ConstraintHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Constraint reasoning mode with:
 * - Constraint Satisfaction Problem (CSP) formulation
 * - Variable domain tracking
 * - Constraint propagation support
 * - Feasibility analysis
 */

import {
  inputWarningsField,
  unrecognisedValueWarning,
} from "./input-warnings.js";
import { randomUUID } from "crypto";
import { ThinkingMode } from "../../types/core.js";
import type {
  ConstraintThought,
  CSPVariable,
  CSPConstraint,
  Arc,
} from "../../types/modes/constraint.js";

/**
 * Assignment history entry (local type for handler)
 */
interface Assignment {
  variableId: string;
  value: string | number;
  step: number;
  backtracked: boolean;
}
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  ValidationWarning,
  checkThoughtBasics,
  checkThoughtType,
  createThoughtBase,
  validationSuccess,
  validationFailure,
  createValidationWarning,
  resolveThoughtType,
} from "./ModeHandler.js";

// Re-export for backwards compatibility
export type { ConstraintThought };

/**
 * Valid thought types for constraint mode
 */
const VALID_THOUGHT_TYPES = [
  "problem_formulation",
  "variable_definition",
  "constraint_definition",
  "domain_reduction",
  "arc_consistency",
  "propagation",
  "solution_search",
  "backtracking",
  "feasibility_check",
] as const;

type ConstraintThoughtType = (typeof VALID_THOUGHT_TYPES)[number];

/**
 * Valid constraint types
 */
const VALID_CONSTRAINT_TYPES = ["unary", "binary", "n_ary", "global"] as const;

/**
 * Valid constraint priorities
 */
const VALID_PRIORITIES = ["required", "soft", "preference"] as const;

/**
 * Valid solution statuses
 */
const VALID_SOLUTION_STATUSES = [
  "searching",
  "found",
  "infeasible",
  "timeout",
] as const;

/**
 * ConstraintHandler - Specialized handler for constraint reasoning
 *
 * Provides:
 * - CSP problem formulation
 * - Domain tracking and reduction
 * - Constraint propagation support
 * - Solution search with backtracking
 */
export class ConstraintHandler implements ModeHandler {
  readonly mode = ThinkingMode.CONSTRAINT;
  readonly modeName = "Constraint Reasoning";
  readonly description =
    "Constraint satisfaction, domain reduction, propagation, and feasibility analysis";

  /**
   * Supported thought types for constraint mode
   */
  readonly supportedThoughtTypes = [...VALID_THOUGHT_TYPES];

  /**
   * Create a constraint thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): ConstraintThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      VALID_THOUGHT_TYPES,
      "problem_formulation",
    );

    // Process variables
    const variables = (inputAny.variables || []).map((v: any) =>
      this.normalizeVariable(v),
    );

    // Process constraints
    const rawConstraints = this.constraintInputs(inputAny);
    const constraints = rawConstraints.map((c: any) =>
      this.normalizeConstraint(c),
    );
    const notes: Array<string | undefined> = [];
    rawConstraints.forEach((c: any, i: number) => {
      notes.push(
        unrecognisedValueWarning(
          `constraints[${i}].type`,
          c.type,
          VALID_CONSTRAINT_TYPES,
          constraints[i]!.type,
        ),
        unrecognisedValueWarning(
          `constraints[${i}].priority`,
          c.priority,
          VALID_PRIORITIES,
          constraints[i]!.priority,
        ),
      );
    });

    // Process arcs
    const arcs = inputAny.arcs
      ? inputAny.arcs.map((a: any) => this.normalizeArc(a))
      : this.generateArcs(variables, constraints);

    // Process assignments
    const currentAssignments = inputAny.currentAssignments || {};
    const assignmentHistory = (inputAny.assignmentHistory || []).map((a: any) =>
      this.normalizeAssignment(a),
    );

    // Check arc consistency
    const isArcConsistent =
      inputAny.isArcConsistent ??
      this.checkArcConsistency(variables, constraints);

    // Determine solution status
    const solutionStatus = this.determineSolutionStatus(
      inputAny.solutionStatus,
      variables,
      constraints,
      currentAssignments,
    );

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.CONSTRAINT,

      // Core constraint fields
      thoughtType,
      variables,
      constraints,
      currentAssignments,
      assignmentHistory,
      searchStep: inputAny.searchStep ?? assignmentHistory.length,
      backtracks:
        inputAny.backtracks ??
        assignmentHistory.filter((a: Assignment) => a.backtracked).length,
      arcs,
      isArcConsistent,
      solutionStatus,
      solutionCount: inputAny.solutionCount ?? 0,
      ...inputWarningsField([
        ...notes,
        unrecognisedValueWarning(
          "solutionStatus",
          inputAny.solutionStatus,
          VALID_SOLUTION_STATUSES,
          solutionStatus,
        ),
      ]),

      // Revision tracking
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
    };
  }

  /**
   * Validate constraint-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors: { field: string; message: string; code: string }[] = [];
    const warnings: ValidationWarning[] = [];
    const inputAny = input as any;

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Validate thought type
    const thoughtTypeWarning = checkThoughtType(input, VALID_THOUGHT_TYPES);
    if (thoughtTypeWarning) warnings.push(thoughtTypeWarning);

    // Validate variables have domains
    if (inputAny.variables) {
      for (let i = 0; i < inputAny.variables.length; i++) {
        const v = inputAny.variables[i];
        if (!v.domain || v.domain.length === 0) {
          warnings.push(
            createValidationWarning(
              `variables[${i}].domain`,
              `Variable "${v.name || v.id}" has empty domain`,
              "Empty domains indicate infeasibility",
            ),
          );
        }
      }
    }

    // Validate constraints reference valid variables
    const varIds = new Set(
      (inputAny.variables || []).map((v: any) => v.id || v.name),
    );
    const cspConstraints = this.constraintInputs(inputAny);

    for (let i = 0; i < cspConstraints.length; i++) {
      const c = cspConstraints[i];
      if (c.variables) {
        for (const varRef of c.variables) {
          if (!varIds.has(varRef)) {
            warnings.push(
              createValidationWarning(
                `constraints[${i}].variables`,
                `Constraint references unknown variable: ${varRef}`,
                "Ensure all constraint variables are defined",
              ),
            );
          }
        }
      }

      // Validate constraint type
      if (c.type && !VALID_CONSTRAINT_TYPES.includes(c.type)) {
        warnings.push(
          createValidationWarning(
            `constraints[${i}].type`,
            `Unknown constraint type: ${c.type}`,
            `Valid types: ${VALID_CONSTRAINT_TYPES.join(", ")}`,
          ),
        );
      }

      // Validate priority
      if (c.priority && !VALID_PRIORITIES.includes(c.priority)) {
        warnings.push(
          createValidationWarning(
            `constraints[${i}].priority`,
            `Unknown priority: ${c.priority}`,
            `Valid priorities: ${VALID_PRIORITIES.join(", ")}`,
          ),
        );
      }

      // Warn about missing expression
      if (!c.expression) {
        warnings.push(
          createValidationWarning(
            `constraints[${i}].expression`,
            "Constraint lacks expression",
            "Define the constraint condition",
          ),
        );
      }
    }

    // Check for conflicting assignments
    if (inputAny.currentAssignments && inputAny.variables) {
      for (const [varId, value] of Object.entries(
        inputAny.currentAssignments,
      )) {
        const variable = inputAny.variables.find(
          (v: any) => (v.id || v.name) === varId,
        );
        if (variable && variable.domain && !variable.domain.includes(value)) {
          warnings.push(
            createValidationWarning(
              `currentAssignments[${varId}]`,
              `Assigned value ${value} not in domain`,
              "Assignment violates domain constraint",
            ),
          );
        }
      }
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
      thoughtType as ConstraintThoughtType,
    );
  }

  /**
   * Normalize variable
   */
  private normalizeVariable(variable: any): CSPVariable {
    return {
      id: variable.id || randomUUID(),
      name: variable.name || "",
      domain: variable.domain || [],
      currentValue: variable.currentValue,
      domainReduced: variable.domainReduced ?? false,
      assignedAt: variable.assignedAt,
    };
  }

  /**
   * Normalize constraint
   */
  /**
   * Collect the raw constraint entries from both input lists.
   *
   * `deepthinking_strategic` types `cspConstraints` as objects and
   * `constraints` as strings (the optimization mode uses the strings). The
   * `cspConstraints` entries come first. A string in `constraints` becomes a
   * constraint whose name and expression are the string, so it is not stored
   * blank. Other non-object entries are dropped.
   */
  private constraintInputs(inputAny: any): any[] {
    const isObject = (c: unknown): boolean =>
      typeof c === "object" && c !== null;
    const csp: any[] = Array.isArray(inputAny.cspConstraints)
      ? inputAny.cspConstraints.filter(isObject)
      : [];
    const plain: any[] = Array.isArray(inputAny.constraints)
      ? inputAny.constraints
          .map((c: unknown) =>
            typeof c === "string" ? { name: c, expression: c } : c,
          )
          .filter(isObject)
      : [];
    return [...csp, ...plain];
  }

  private normalizeConstraint(constraint: any): CSPConstraint {
    // Determine constraint type from arity if not specified
    let type = constraint.type;
    if (!type && constraint.variables) {
      const arity = constraint.variables.length;
      if (arity === 1) type = "unary";
      else if (arity === 2) type = "binary";
      else type = "n_ary";
    }

    return {
      id: constraint.id || randomUUID(),
      name: constraint.name || "",
      type: VALID_CONSTRAINT_TYPES.includes(type) ? type : "binary",
      variables: constraint.variables || [],
      expression: constraint.expression || "",
      satisfied: constraint.satisfied,
      priority: VALID_PRIORITIES.includes(constraint.priority)
        ? constraint.priority
        : "required",
      weight: constraint.weight,
    };
  }

  /**
   * Normalize arc
   */
  private normalizeArc(arc: any): Arc {
    return {
      from: arc.from || "",
      to: arc.to || "",
      constraintId: arc.constraintId || "",
    };
  }

  /**
   * Normalize assignment
   */
  private normalizeAssignment(assignment: any): Assignment {
    return {
      variableId: assignment.variableId || "",
      value: assignment.value,
      step: assignment.step || 0,
      backtracked: assignment.backtracked ?? false,
    };
  }

  /**
   * Generate arcs from binary constraints
   */
  private generateArcs(
    _variables: CSPVariable[],
    constraints: CSPConstraint[],
  ): Arc[] {
    const arcs: Arc[] = [];

    for (const constraint of constraints) {
      if (constraint.type === "binary" && constraint.variables.length === 2) {
        const [v1, v2] = constraint.variables;
        arcs.push({ from: v1, to: v2, constraintId: constraint.id });
        arcs.push({ from: v2, to: v1, constraintId: constraint.id });
      }
    }

    return arcs;
  }

  /**
   * Check basic arc consistency (simplified)
   */
  private checkArcConsistency(
    variables: CSPVariable[],
    constraints: CSPConstraint[],
  ): boolean {
    // Simplified check - if any variable has empty domain, not consistent
    for (const v of variables) {
      if (v.domain.length === 0) {
        return false;
      }
    }

    // Check if any constraint is definitely unsatisfied
    for (const c of constraints) {
      if (c.satisfied === false && c.priority === "required") {
        return false;
      }
    }

    return true;
  }

  /**
   * Determine solution status
   */
  private determineSolutionStatus(
    explicit: string | undefined,
    variables: CSPVariable[],
    constraints: CSPConstraint[],
    assignments: Record<string, string | number>,
  ): ConstraintThought["solutionStatus"] {
    // Use explicit status if provided and valid
    if (explicit && VALID_SOLUTION_STATUSES.includes(explicit as any)) {
      return explicit as ConstraintThought["solutionStatus"];
    }

    // Check for empty domains (infeasible)
    if (variables.some((v) => v.domain.length === 0)) {
      return "infeasible";
    }

    // Check if all variables are assigned
    const allAssigned = variables.every(
      (v) =>
        assignments[v.id] !== undefined || assignments[v.name] !== undefined,
    );
    if (allAssigned && variables.length > 0) {
      // Check if all required constraints are satisfied
      const allSatisfied = constraints
        .filter((c) => c.priority === "required")
        .every((c) => c.satisfied !== false);
      if (allSatisfied) {
        return "found";
      }
    }

    return "searching";
  }
}
