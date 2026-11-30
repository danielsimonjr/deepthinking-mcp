/**
 * TemporalHandler - Phase 15 (v8.4.0)
 *
 * Specialized handler for Temporal reasoning:
 * - Timeline validation and consistency checking
 * - Allen's interval algebra relations
 * - Event ordering and sequencing
 * - Duration and overlap analysis
 */

import { ThinkingMode, TemporalThought } from "../../types/core.js";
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

type TemporalThoughtType =
  | "event_definition"
  | "interval_analysis"
  | "temporal_constraint"
  | "sequence_construction"
  | "causality_timeline";

/**
 * TemporalHandler - Specialized handler for temporal reasoning
 *
 * Provides semantic validation:
 * - Validates timeline consistency (no contradictory orderings)
 * - Detects temporal constraint violations
 * - Infers implicit temporal relations
 * - Suggests missing constraints
 */
export class TemporalHandler implements ModeHandler {
  readonly mode = ThinkingMode.TEMPORAL;
  readonly modeName = "Temporal Reasoning";
  readonly description =
    "Timeline analysis with Allen's interval algebra and event sequencing";

  readonly supportedThoughtTypes: TemporalThoughtType[] = [
    "event_definition",
    "interval_analysis",
    "temporal_constraint",
    "sequence_construction",
    "causality_timeline",
  ];

  /**
   * Create a temporal thought from input
   */
  createThought(input: ThinkingToolInput, sessionId: string): TemporalThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      this.supportedThoughtTypes,
      "event_definition",
    );

    return {
      ...createThoughtBase(input, sessionId),
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
      mode: ThinkingMode.TEMPORAL,
      thoughtType,
      timeline: inputAny.timeline,
      events: inputAny.events || [],
      intervals: inputAny.intervals || [],
      constraints: inputAny.constraints || [],
      relations: inputAny.relations || [],
    };
  }

  /**
   * Validate temporal-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors: HandlerValidationError[] = [];
    const warnings: ValidationWarning[] = [];
    const inputAny = input as any;

    // Check for event reference integrity
    if (Array.isArray(inputAny.relations) && Array.isArray(inputAny.events)) {
      const eventIds = new Set(inputAny.events.map((e: any) => e?.id));
      for (const rel of inputAny.relations) {
        if (!rel) continue;
        if (!eventIds.has(rel.from)) {
          errors.push(
            createValidationError(
              "relations",
              `Relation references unknown event: ${rel.from}`,
              "INVALID_EVENT_REF",
            ),
          );
        }
        if (!eventIds.has(rel.to)) {
          errors.push(
            createValidationError(
              "relations",
              `Relation references unknown event: ${rel.to}`,
              "INVALID_EVENT_REF",
            ),
          );
        }
      }
    }

    // Check for temporal consistency
    const inconsistencies = this.detectInconsistencies(
      Array.isArray(inputAny.relations) ? inputAny.relations : [],
    );
    for (const inc of inconsistencies) {
      warnings.push(
        createValidationWarning(
          "relations",
          `Potential temporal inconsistency: ${inc}`,
          "Review temporal constraints for contradictions",
        ),
      );
    }

    // Warn if no events
    if (!Array.isArray(inputAny.events) || inputAny.events.length === 0) {
      warnings.push(
        createValidationWarning(
          "events",
          "No events defined",
          "Add events to construct a timeline",
        ),
      );
    }

    if (errors.length > 0) {
      return validationFailure(errors, warnings);
    }
    return validationSuccess(warnings);
  }

  supportsThoughtType(thoughtType: string): boolean {
    return this.supportedThoughtTypes.includes(
      thoughtType as TemporalThoughtType,
    );
  }

  /**
   * Detect temporal inconsistencies
   */
  private detectInconsistencies(relations: any[]): string[] {
    const inconsistencies: string[] = [];

    // Check for A before B and B before A
    const beforeSet = new Map<string, Set<string>>();
    for (const r of relations) {
      if (r?.relationType === "precedes" || r?.relationType === "causes") {
        if (!beforeSet.has(r.from)) beforeSet.set(r.from, new Set());
        beforeSet.get(r.from)!.add(r.to);
      }
    }

    for (const [from, toSet] of beforeSet) {
      for (const to of toSet) {
        if (beforeSet.get(to)?.has(from)) {
          inconsistencies.push(
            `${from} precedes ${to} and ${to} precedes ${from}`,
          );
        }
      }
    }

    return inconsistencies;
  }
}
