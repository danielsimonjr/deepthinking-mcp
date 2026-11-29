/**
 * SystemsThinkingHandler - Phase 10 Sprint 2B (v8.2.0)
 *
 * Specialized handler for Systems Thinking mode with:
 * - Feedback loop analysis
 * - Leverage point identification
 */

import { ThinkingMode, SystemsThinkingThought } from "../../types/core.js";
import type {
  SystemDefinition,
  SystemComponent,
  FeedbackLoop,
  LeveragePoint,
} from "../../types/modes/systemsthinking.js";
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
 * Thought types specific to systems thinking mode
 */
type SystemsThinkingThoughtType =
  | "system_definition"
  | "component_analysis"
  | "feedback_identification"
  | "leverage_analysis"
  | "behavior_prediction";

/**
 * SystemsThinkingHandler - Specialized handler for systems thinking
 *
 * Provides semantic validation beyond schema validation:
 * - Validates component references in feedback loops
 * - Identifies leverage points
 */
export class SystemsThinkingHandler implements ModeHandler {
  readonly mode = ThinkingMode.SYSTEMSTHINKING;
  readonly modeName = "Systems Thinking";
  readonly description =
    "Systems analysis with feedback loops and leverage point identification";

  /**
   * Supported thought types for systems thinking mode
   */
  readonly supportedThoughtTypes: SystemsThinkingThoughtType[] = [
    "system_definition",
    "component_analysis",
    "feedback_identification",
    "leverage_analysis",
    "behavior_prediction",
  ];

  /**
   * Create a systems thinking thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): SystemsThinkingThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      this.supportedThoughtTypes,
      "system_definition",
    );

    return {
      ...createThoughtBase(input, sessionId),
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
      mode: ThinkingMode.SYSTEMSTHINKING,
      thoughtType,
      system: inputAny.system,
      components: inputAny.components || [],
      feedbackLoops: inputAny.feedbackLoops || [],
      leveragePoints: inputAny.leveragePoints || [],
      behaviors: inputAny.behaviors || [],
    } as SystemsThinkingThought;
  }

  /**
   * Validate systems thinking-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors = [];
    const warnings = [];
    const inputAny = input as any;

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Collect component IDs for validation
    const componentIds = new Set<string>();
    if (inputAny.components && Array.isArray(inputAny.components)) {
      for (const component of inputAny.components as SystemComponent[]) {
        if (component.id) componentIds.add(component.id);
      }

      // Validate components
      for (let i = 0; i < inputAny.components.length; i++) {
        const component = inputAny.components[i] as SystemComponent;
        const compValidation = this.validateComponent(
          component,
          i,
          componentIds,
        );
        errors.push(...compValidation.errors);
        warnings.push(...compValidation.warnings);
      }
    }

    // Validate feedback loops
    if (inputAny.feedbackLoops && Array.isArray(inputAny.feedbackLoops)) {
      for (let i = 0; i < inputAny.feedbackLoops.length; i++) {
        const loop = inputAny.feedbackLoops[i] as FeedbackLoop;
        const loopValidation = this.validateFeedbackLoop(loop, i, componentIds);
        errors.push(...loopValidation.errors);
        warnings.push(...loopValidation.warnings);
      }
    }

    // Validate leverage points
    if (inputAny.leveragePoints && Array.isArray(inputAny.leveragePoints)) {
      for (let i = 0; i < inputAny.leveragePoints.length; i++) {
        const lp = inputAny.leveragePoints[i] as LeveragePoint;
        const lpValidation = this.validateLeveragePoint(lp, i, componentIds);
        errors.push(...lpValidation.errors);
        warnings.push(...lpValidation.warnings);
      }
    }

    // Validate system definition
    if (inputAny.system) {
      const sysValidation = this.validateSystem(inputAny.system);
      warnings.push(...sysValidation.warnings);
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
      thoughtType as SystemsThinkingThoughtType,
    );
  }

  /**
   * Validate a system component
   */
  private validateComponent(
    component: SystemComponent,
    index: number,
    existingIds: Set<string>,
  ): ValidationResult {
    const errors: HandlerValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    if (!component.id || component.id.trim().length === 0) {
      warnings.push(
        createValidationWarning(
          `components[${index}].id`,
          "Component has no ID",
          "Add an ID to reference this component in loops",
        ),
      );
    }

    if (!component.name || component.name.trim().length === 0) {
      warnings.push(
        createValidationWarning(
          `components[${index}].name`,
          "Component has no name",
          "Add a descriptive name",
        ),
      );
    }

    // Validate influencedBy references
    if (component.influencedBy) {
      for (const refId of component.influencedBy) {
        if (!existingIds.has(refId)) {
          warnings.push(
            createValidationWarning(
              `components[${index}].influencedBy`,
              `References non-existent component: ${refId}`,
              "Ensure all component references exist",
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
   * Validate a feedback loop
   */
  private validateFeedbackLoop(
    loop: FeedbackLoop,
    index: number,
    componentIds: Set<string>,
  ): ValidationResult {
    const errors: HandlerValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    if (!loop.id || loop.id.trim().length === 0) {
      warnings.push(
        createValidationWarning(
          `feedbackLoops[${index}].id`,
          "Feedback loop has no ID",
          "Add an ID to track this loop",
        ),
      );
    }

    // Validate component references
    if (loop.components && loop.components.length > 0) {
      for (const compId of loop.components) {
        if (!componentIds.has(compId)) {
          warnings.push(
            createValidationWarning(
              `feedbackLoops[${index}].components`,
              `Loop references non-existent component: ${compId}`,
              "Ensure all components in the loop exist",
            ),
          );
        }
      }

      // Check for minimum loop size
      if (loop.components.length < 2) {
        warnings.push(
          createValidationWarning(
            `feedbackLoops[${index}].components`,
            "Feedback loop has fewer than 2 components",
            "A feedback loop needs at least 2 components to form a cycle",
          ),
        );
      }
    } else {
      warnings.push(
        createValidationWarning(
          `feedbackLoops[${index}].components`,
          "Feedback loop has no components",
          "Add components that form the feedback loop",
        ),
      );
    }

    // Validate strength
    if (
      loop.strength !== undefined &&
      (loop.strength < 0 || loop.strength > 1)
    ) {
      warnings.push(
        createValidationWarning(
          `feedbackLoops[${index}].strength`,
          `Loop strength (${loop.strength}) is outside [0, 1] range`,
          "Strength should be normalized to [0, 1]",
        ),
      );
    }

    return errors.length > 0
      ? validationFailure(errors, warnings)
      : validationSuccess(warnings);
  }

  /**
   * Validate a leverage point
   */
  private validateLeveragePoint(
    lp: LeveragePoint,
    index: number,
    componentIds: Set<string>,
  ): ValidationResult {
    const warnings = [];

    if (!lp.location || lp.location.trim().length === 0) {
      warnings.push(
        createValidationWarning(
          `leveragePoints[${index}].location`,
          "Leverage point has no location",
          "Specify which component or loop this leverage point targets",
        ),
      );
    } else if (!componentIds.has(lp.location)) {
      // Location might reference a loop ID, so just warn
      warnings.push(
        createValidationWarning(
          `leveragePoints[${index}].location`,
          `Leverage point location "${lp.location}" not found in components`,
          "Ensure the location references an existing component or loop",
        ),
      );
    }

    // Validate effectiveness and difficulty
    if (
      lp.effectiveness !== undefined &&
      (lp.effectiveness < 0 || lp.effectiveness > 1)
    ) {
      warnings.push(
        createValidationWarning(
          `leveragePoints[${index}].effectiveness`,
          `Effectiveness (${lp.effectiveness}) is outside [0, 1] range`,
          "Effectiveness should be normalized to [0, 1]",
        ),
      );
    }

    if (
      lp.difficulty !== undefined &&
      (lp.difficulty < 0 || lp.difficulty > 1)
    ) {
      warnings.push(
        createValidationWarning(
          `leveragePoints[${index}].difficulty`,
          `Difficulty (${lp.difficulty}) is outside [0, 1] range`,
          "Difficulty should be normalized to [0, 1]",
        ),
      );
    }

    return validationSuccess(warnings);
  }

  /**
   * Validate system definition
   */
  private validateSystem(system: SystemDefinition): ValidationResult {
    const warnings = [];

    if (!system.boundary || system.boundary.trim().length === 0) {
      warnings.push(
        createValidationWarning(
          "system.boundary",
          "System has no boundary defined",
          "Define what is inside and outside the system",
        ),
      );
    }

    if (!system.purpose || system.purpose.trim().length === 0) {
      warnings.push(
        createValidationWarning(
          "system.purpose",
          "System has no purpose defined",
          "Define what the system is designed to achieve",
        ),
      );
    }

    return validationSuccess(warnings);
  }
}
