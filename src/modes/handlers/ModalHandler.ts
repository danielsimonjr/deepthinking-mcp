/**
 * ModalHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Modal reasoning mode with:
 * - Possible worlds semantics
 * - Necessity and possibility operators
 * - Accessibility relations
 * - Multi-modal logic support (epistemic, deontic, alethic, temporal)
 */

import {
  inputWarningsField,
  unrecognisedValueWarning,
} from "./input-warnings.js";
import { randomUUID } from "crypto";
import { ThinkingMode } from "../../types/core.js";
import type {
  ModalThought,
  PossibleWorld,
  ModalProposition,
  AccessibilityRelation,
  ModalInference,
} from "../../types/modes/modal.js";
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
export type { ModalThought };

/**
 * Valid thought types for modal mode
 */
const VALID_THOUGHT_TYPES = [
  "world_definition",
  "proposition_analysis",
  "accessibility_analysis",
  "necessity_proof",
  "possibility_proof",
  "modal_inference",
  "countermodel",
] as const;

type ModalThoughtType = (typeof VALID_THOUGHT_TYPES)[number];

/**
 * Valid modal logic systems
 */
const VALID_LOGIC_SYSTEMS = ["K", "T", "S4", "S5", "D", "B", "custom"] as const;

/**
 * Valid modal domains
 */
const VALID_MODAL_DOMAINS = [
  "alethic",
  "epistemic",
  "deontic",
  "temporal",
] as const;

/**
 * ModalHandler - Specialized handler for modal reasoning
 *
 * Provides:
 * - Possible worlds model construction
 * - Necessity and possibility evaluation
 * - Modal inference validation
 * - Multi-modal logic support
 */
export class ModalHandler implements ModeHandler {
  readonly mode = ThinkingMode.MODAL;
  readonly modeName = "Modal Reasoning";
  readonly description =
    "Reasoning about necessity, possibility, and possible worlds semantics";

  /**
   * Supported thought types for modal mode
   */
  readonly supportedThoughtTypes = [...VALID_THOUGHT_TYPES];

  /**
   * Create a modal thought from input
   */
  createThought(input: ThinkingToolInput, sessionId: string): ModalThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      VALID_THOUGHT_TYPES,
      "proposition_analysis",
    );

    // Process worlds
    const worlds = (inputAny.worlds || []).map((w: any) =>
      this.normalizeWorld(w),
    );

    // Ensure at least one world exists
    if (worlds.length === 0) {
      worlds.push(this.createDefaultWorld());
    }

    // Determine actual world
    const actualWorld =
      inputAny.actualWorld ||
      worlds.find((w: PossibleWorld) => w.isActual)?.id ||
      worlds[0].id;

    // Process propositions
    const propositions = (inputAny.propositions || []).map((p: any) =>
      this.normalizeProposition(p, worlds),
    );

    // Process accessibility relations
    const accessibilityRelations = (inputAny.accessibilityRelations || []).map(
      (r: any) =>
        this.normalizeAccessibilityRelation(
          r,
          inputAny.modalDomain || "alethic",
        ),
    );

    // Process inferences
    const inferences = inputAny.inferences
      ? inputAny.inferences.map((i: any) => this.normalizeInference(i))
      : undefined;

    // Resolve modal logic type and domain
    const modalLogicType = this.resolveLogicSystem(inputAny.modalLogicType);
    const modalDomain = this.resolveModalDomain(inputAny.modalDomain);

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.MODAL,

      // Core modal fields
      thoughtType,
      worlds,
      actualWorld,
      propositions,
      accessibilityRelations,
      modalLogicType,
      modalDomain,
      inferences,
      ...inputWarningsField([
        unrecognisedValueWarning(
          "modalLogicType",
          inputAny.modalLogicType,
          VALID_LOGIC_SYSTEMS,
          modalLogicType,
        ),
        unrecognisedValueWarning(
          "modalDomain",
          inputAny.modalDomain,
          VALID_MODAL_DOMAINS,
          modalDomain,
        ),
      ]),

      // Revision tracking
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
    };
  }

  /**
   * Validate modal-specific input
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

    // Validate logic system
    if (
      inputAny.modalLogicType &&
      !VALID_LOGIC_SYSTEMS.includes(inputAny.modalLogicType)
    ) {
      warnings.push(
        createValidationWarning(
          "modalLogicType",
          `Unknown logic system: ${inputAny.modalLogicType}`,
          `Valid systems: ${VALID_LOGIC_SYSTEMS.join(", ")}`,
        ),
      );
    }

    // Validate modal domain
    if (
      inputAny.modalDomain &&
      !VALID_MODAL_DOMAINS.includes(inputAny.modalDomain)
    ) {
      warnings.push(
        createValidationWarning(
          "modalDomain",
          `Unknown modal domain: ${inputAny.modalDomain}`,
          `Valid domains: ${VALID_MODAL_DOMAINS.join(", ")}`,
        ),
      );
    }

    // Check for worlds in proof types
    if (
      (inputAny.thoughtType === "necessity_proof" ||
        inputAny.thoughtType === "possibility_proof") &&
      (!inputAny.worlds || inputAny.worlds.length === 0)
    ) {
      warnings.push(
        createValidationWarning(
          "worlds",
          "Modal proof without defined worlds",
          "Define possible worlds for modal evaluation",
        ),
      );
    }

    // Validate accessibility relation consistency
    if (inputAny.accessibilityRelations) {
      const worldIds = new Set((inputAny.worlds || []).map((w: any) => w.id));
      for (const rel of inputAny.accessibilityRelations) {
        if (rel.fromWorld && !worldIds.has(rel.fromWorld)) {
          warnings.push(
            createValidationWarning(
              "accessibilityRelations",
              `Relation references unknown world: ${rel.fromWorld}`,
              "Ensure all relation endpoints reference defined worlds",
            ),
          );
        }
        if (rel.toWorld && !worldIds.has(rel.toWorld)) {
          warnings.push(
            createValidationWarning(
              "accessibilityRelations",
              `Relation references unknown world: ${rel.toWorld}`,
              "Ensure all relation endpoints reference defined worlds",
            ),
          );
        }
      }
    }

    // Validate S5 requires all worlds to be mutually accessible
    if (
      inputAny.modalLogicType === "S5" &&
      inputAny.worlds &&
      inputAny.worlds.length > 1
    ) {
      if (
        !inputAny.accessibilityRelations ||
        inputAny.accessibilityRelations.length === 0
      ) {
        warnings.push(
          createValidationWarning(
            "accessibilityRelations",
            "S5 logic requires universal accessibility",
            "All worlds should be mutually accessible in S5",
          ),
        );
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
    return this.supportedThoughtTypes.includes(thoughtType as ModalThoughtType);
  }

  /**
   * Resolve logic system
   */
  private resolveLogicSystem(
    system: string | undefined,
  ): ModalThought["modalLogicType"] {
    if (system && VALID_LOGIC_SYSTEMS.includes(system as any)) {
      return system as ModalThought["modalLogicType"];
    }
    return "K";
  }

  /**
   * Resolve modal domain
   */
  private resolveModalDomain(
    domain: string | undefined,
  ): ModalThought["modalDomain"] {
    if (domain && VALID_MODAL_DOMAINS.includes(domain as any)) {
      return domain as ModalThought["modalDomain"];
    }
    return "alethic";
  }

  /**
   * Create a default world
   */
  private createDefaultWorld(): PossibleWorld {
    return {
      id: randomUUID(),
      name: "w0",
      description: "Actual world",
      propositions: {},
      isActual: true,
      accessibility: [],
    };
  }

  /**
   * Normalize world
   */
  private normalizeWorld(world: any): PossibleWorld {
    return {
      id: world.id || randomUUID(),
      name: world.name || "",
      description: world.description || "",
      propositions: world.propositions || {},
      isActual: world.isActual ?? false,
      accessibility: world.accessibility || [],
    };
  }

  /**
   * Normalize proposition
   */
  private normalizeProposition(
    prop: any,
    worlds: PossibleWorld[],
  ): ModalProposition {
    // Determine which worlds the proposition is true/false in
    const worldsTrue: string[] = [];
    const worldsFalse: string[] = [];

    for (const world of worlds) {
      if (world.propositions?.[prop.content] === true) {
        worldsTrue.push(world.id);
      } else if (world.propositions?.[prop.content] === false) {
        worldsFalse.push(world.id);
      }
    }

    return {
      id: prop.id || randomUUID(),
      content: prop.content || "",
      operator: prop.operator || "contingent",
      truthValue: prop.truthValue,
      worldsTrue: prop.worldsTrue || worldsTrue,
      worldsFalse: prop.worldsFalse || worldsFalse,
    };
  }

  /**
   * Normalize accessibility relation
   */
  private normalizeAccessibilityRelation(
    rel: any,
    defaultModalType: string,
  ): AccessibilityRelation {
    return {
      id: rel.id || randomUUID(),
      fromWorld: rel.fromWorld || "",
      toWorld: rel.toWorld || "",
      type: rel.type || "reflexive",
      modalType: rel.modalType || defaultModalType,
    };
  }

  /**
   * Normalize inference
   */
  private normalizeInference(inf: any): ModalInference {
    return {
      id: inf.id || randomUUID(),
      premises: inf.premises || [],
      conclusion: inf.conclusion || "",
      rule: inf.rule || "",
      valid: inf.valid ?? false,
      justification: inf.justification || "",
    };
  }
}
