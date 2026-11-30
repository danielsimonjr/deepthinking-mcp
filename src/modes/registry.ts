/**
 * ModeHandlerRegistry - Phase 10 Sprint 1 (v8.0.0)
 *
 * Central registry for mode handlers. Manages registration, lookup,
 * and delegation to appropriate handlers.
 *
 * Part of the Strategy Pattern implementation to replace the
 * monolithic ThoughtFactory switch statement.
 */

import { ThinkingMode, Thought, isFullyImplemented } from "../types/core.js";
import type { ThinkingToolInput } from "../tools/thinking.js";
import {
  ModeHandler,
  ModeStatus,
  ValidationResult,
  validationFailure,
  createValidationError,
} from "./handlers/ModeHandler.js";
import { GenericModeHandler } from "./handlers/GenericModeHandler.js";
import {
  unrecognisedValueWarning,
  validationSentences,
} from "./handlers/input-warnings.js";

/**
 * Registry statistics
 */
export interface RegistryStats {
  /** Total number of registered handlers */
  totalHandlers: number;
  /** Number of specialized (non-generic) handlers */
  specializedHandlers: number;
  /** List of modes with specialized handlers */
  modesWithHandlers: ThinkingMode[];
  /** List of modes using generic handler */
  modesWithGenericHandler: ThinkingMode[];
}

/**
 * Base thought fields that every tool accepts and `BaseThought` declares.
 *
 * Each handler builds its thought by hand and most copy only some of these, so
 * the rest were accepted at the tool boundary and dropped without an error.
 */
const CARRIED_BASE_FIELDS = [
  "revisionReason",
  "branchFrom",
  "branchId",
  "uncertainty",
  "dependencies",
  "assumptions",
] as const;

/**
 * Copy the base fields the caller sent onto a thought whose handler left them
 * unset. A value the handler computed itself is kept.
 */
function carryBaseFields(thought: Thought, input: ThinkingToolInput): Thought {
  const carried: Partial<
    Record<(typeof CARRIED_BASE_FIELDS)[number], unknown>
  > = {};
  for (const field of CARRIED_BASE_FIELDS) {
    if (thought[field] === undefined && input[field] !== undefined) {
      carried[field] = input[field];
    }
  }
  return Object.keys(carried).length > 0
    ? ({ ...thought, ...carried } as Thought)
    : thought;
}

/**
 * Tell the client when the handler replaced the `thoughtType` it sent.
 *
 * A handler maps a thought type outside its list to its default. The live
 * add_thought flow does not call `validate`, so this sentence in
 * `inputWarnings` is the only trace of the change. A handler that keeps no
 * list, or that already recorded a thought type sentence, is left alone.
 *
 * @param thought - The thought the handler built
 * @param input - The request the handler read
 * @param supported - The thought types the handler keeps, if it keeps a list
 * @returns The thought, with one more sentence when the type was replaced
 */
function withThoughtTypeWarning(
  thought: Thought,
  input: ThinkingToolInput,
  supported: readonly string[] | undefined,
): Thought {
  const sent = (input as { thoughtType?: unknown }).thoughtType;
  const stored = (thought as { thoughtType?: unknown }).thoughtType;
  if (
    supported === undefined ||
    typeof stored !== "string" ||
    sent === stored
  ) {
    return thought;
  }
  const existing = thought.inputWarnings ?? [];
  if (existing.some((s) => s.startsWith("Unknown thoughtType "))) {
    return thought;
  }
  const sentence = unrecognisedValueWarning(
    "thoughtType",
    sent,
    supported,
    stored,
  );
  return sentence === undefined
    ? thought
    : ({ ...thought, inputWarnings: [...existing, sentence] } as Thought);
}

/**
 * The modes whose handler `validate()` findings reach the client.
 *
 * The add_thought flow calls `createThought` and never `validate`. For a mode
 * in this set the registry records each `validate()` finding as an
 * `inputWarnings` sentence. An error of `validate()` is reported the same way:
 * nothing is rejected in any case. `GenericModeHandler` is a fallback that no
 * mode reaches, so it stays out. The abductive handler records its own findings
 * in `createThought`.
 */
const VALIDATE_WARNING_MODES: ReadonlySet<ThinkingMode> = new Set([
  ThinkingMode.ANALOGICAL,
  ThinkingMode.FIRSTPRINCIPLES,
  ThinkingMode.FORMALLOGIC,
  ThinkingMode.SCIENTIFICMETHOD,
  ThinkingMode.SEQUENTIAL,
  ThinkingMode.CONSTRAINT,
  ThinkingMode.CUSTOM,
  ThinkingMode.DEDUCTIVE,
  ThinkingMode.ENGINEERING,
  ThinkingMode.HYBRID,
  ThinkingMode.METAREASONING,
  ThinkingMode.MODAL,
  ThinkingMode.OPTIMIZATION,
  ThinkingMode.RECURSIVE,
  ThinkingMode.STOCHASTIC,
  ThinkingMode.CRYPTANALYTIC,
  ThinkingMode.ALGORITHMIC,
  ThinkingMode.MATHEMATICS,
  ThinkingMode.INDUCTIVE,
  ThinkingMode.SHANNON,
  ThinkingMode.PHYSICS,
  ThinkingMode.HISTORICAL,
  ThinkingMode.TEMPORAL,
  ThinkingMode.CAUSAL,
  ThinkingMode.COUNTERFACTUAL,
  ThinkingMode.EVIDENTIAL,
  ThinkingMode.BAYESIAN,
  ThinkingMode.GAMETHEORY,
]);

/**
 * Add the `validate()` findings of the handler to `inputWarnings`.
 *
 * @param thought - The thought the handler built
 * @param input - The request the handler read
 * @param handler - The handler of the mode
 * @returns The thought, with one more sentence for each finding it does not already carry,
 *   or one sentence when `validate()` throws. The call never throws.
 */
function withValidateWarnings(
  thought: Thought,
  input: ThinkingToolInput,
  handler: ModeHandler,
): Thought {
  if (!VALIDATE_WARNING_MODES.has(handler.mode)) return thought;
  const existing = thought.inputWarnings ?? [];
  let added: string[];
  try {
    added = validationSentences(handler.validate(input), existing);
  } catch (error) {
    // validate() reads the request without a shape check, so an odd-shaped value
    // can make it throw where createThought succeeds. The thought is kept.
    const reason = error instanceof Error ? error.message : String(error);
    added = [`validate() failed: ${reason}. Its findings are not reported.`];
  }
  return added.length === 0
    ? thought
    : ({ ...thought, inputWarnings: [...existing, ...added] } as Thought);
}

/**
 * ModeHandlerRegistry
 *
 * Singleton registry that manages mode handlers. Provides:
 * - Handler registration and lookup
 * - Fallback to GenericModeHandler for unregistered modes
 * - Validation delegation
 * - Statistics and introspection
 *
 * @example
 * ```typescript
 * const registry = ModeHandlerRegistry.getInstance();
 *
 * // Register a specialized handler
 * registry.register(new CausalHandler());
 *
 * // Create a thought (delegates to appropriate handler)
 * const thought = registry.createThought(input, sessionId);
 *
 * // Check if mode has specialized handler
 * if (registry.hasSpecializedHandler(ThinkingMode.CAUSAL)) {
 *   // Use specialized features
 * }
 * ```
 */
export class ModeHandlerRegistry {
  private static instance: ModeHandlerRegistry | null = null;
  private handlers: Map<ThinkingMode, ModeHandler> = new Map();

  private constructor() {
    // Singleton constructor - handlers are registered externally
  }

  /**
   * Get the singleton instance
   */
  static getInstance(): ModeHandlerRegistry {
    if (!ModeHandlerRegistry.instance) {
      ModeHandlerRegistry.instance = new ModeHandlerRegistry();
    }
    return ModeHandlerRegistry.instance;
  }

  /**
   * Reset the singleton (for testing)
   */
  static resetInstance(): void {
    ModeHandlerRegistry.instance = null;
  }

  /**
   * Register a mode handler
   *
   * @param handler - The handler to register
   * @throws Error if handler for mode is already registered
   */
  register(handler: ModeHandler): void {
    if (this.handlers.has(handler.mode)) {
      throw new Error(
        `Handler for mode '${handler.mode}' is already registered. ` +
          "Use replace() to override an existing handler.",
      );
    }
    this.handlers.set(handler.mode, handler);
  }

  /**
   * Replace an existing handler or register a new one
   *
   * @param handler - The handler to register/replace
   */
  replace(handler: ModeHandler): void {
    this.handlers.set(handler.mode, handler);
  }

  /**
   * Unregister a handler
   *
   * @param mode - The mode to unregister
   * @returns true if handler was removed, false if not found
   */
  unregister(mode: ThinkingMode): boolean {
    return this.handlers.delete(mode);
  }

  /**
   * Get handler for a mode
   *
   * Returns the specialized handler if registered,
   * otherwise returns the generic handler.
   *
   * @param mode - The thinking mode
   * @returns The handler for the mode
   */
  getHandler(mode: ThinkingMode): ModeHandler {
    return this.handlers.get(mode) || this.createGenericHandlerForMode(mode);
  }

  /**
   * Check if a specialized handler is registered for a mode
   *
   * @param mode - The thinking mode
   * @returns true if a specialized handler exists
   */
  hasSpecializedHandler(mode: ThinkingMode): boolean {
    return this.handlers.has(mode);
  }

  /**
   * Get all registered modes
   *
   * @returns Array of modes with specialized handlers
   */
  getRegisteredModes(): ThinkingMode[] {
    return Array.from(this.handlers.keys());
  }

  /**
   * Create a thought using the appropriate handler
   *
   * This is the main entry point for thought creation.
   * Delegates to specialized handler if registered,
   * otherwise uses generic handler.
   *
   * @param input - The tool input
   * @param sessionId - The session ID
   * @returns Created thought
   */
  createThought(input: ThinkingToolInput, sessionId: string): Thought {
    const mode = (input.mode as ThinkingMode) || ThinkingMode.HYBRID;
    const handler = this.getHandler(mode);
    const thought = carryBaseFields(
      handler.createThought(input, sessionId),
      input,
    );
    return withValidateWarnings(
      withThoughtTypeWarning(thought, input, handler.supportedThoughtTypes),
      input,
      handler,
    );
  }

  /**
   * Validate input using the appropriate handler
   *
   * @param input - The tool input
   * @returns Validation result
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const mode = (input.mode as ThinkingMode) || ThinkingMode.HYBRID;

    // Basic validation first
    if (!input.thought || input.thought.trim().length === 0) {
      return validationFailure([
        createValidationError(
          "thought",
          "Thought content is required",
          "EMPTY_THOUGHT",
        ),
      ]);
    }

    const handler = this.getHandler(mode);
    return handler.validate(input);
  }

  /**
   * Get mode status information
   *
   * @param mode - The thinking mode
   * @returns Mode status for API response
   */
  getModeStatus(mode: ThinkingMode): ModeStatus {
    const hasSpecialized = this.hasSpecializedHandler(mode);
    const handler = this.getHandler(mode);

    return {
      mode,
      isFullyImplemented: isFullyImplemented(mode),
      hasSpecializedHandler: hasSpecialized,
      note: this.getModeNote(mode, hasSpecialized),
      supportedThoughtTypes: this.getSupportedThoughtTypes(handler),
    };
  }

  /**
   * Get registry statistics
   *
   * @returns Statistics about registered handlers
   */
  getStats(): RegistryStats {
    const allModes = Object.values(ThinkingMode).filter(
      (v) => typeof v === "string",
    ) as ThinkingMode[];

    const modesWithHandlers = this.getRegisteredModes();
    const modesWithGenericHandler = allModes.filter(
      (mode) => !this.handlers.has(mode),
    );

    return {
      totalHandlers: this.handlers.size,
      specializedHandlers: this.handlers.size,
      modesWithHandlers,
      modesWithGenericHandler,
    };
  }

  /**
   * Create a generic handler configured for a specific mode
   */
  private createGenericHandlerForMode(mode: ThinkingMode): GenericModeHandler {
    return new GenericModeHandler(mode);
  }

  /**
   * Get appropriate note for mode status
   */
  private getModeNote(
    mode: ThinkingMode,
    hasSpecialized: boolean,
  ): string | undefined {
    if (!isFullyImplemented(mode)) {
      return "This mode is experimental with limited runtime implementation";
    }
    if (!hasSpecialized) {
      return "Using generic handler - specialized validation not available";
    }
    return undefined;
  }

  /**
   * Get the thought types that the handler of a mode declares.
   *
   * @returns A copy of the handler's list, or undefined when the handler
   *   keeps no list (it accepts any thought type, or has none)
   */
  private getSupportedThoughtTypes(handler: ModeHandler): string[] | undefined {
    return handler.supportedThoughtTypes
      ? [...handler.supportedThoughtTypes]
      : undefined;
  }

  /**
   * Clear all registered handlers (for testing)
   */
  clear(): void {
    this.handlers.clear();
  }
}

/**
 * Get the global registry instance
 */
export function getRegistry(): ModeHandlerRegistry {
  return ModeHandlerRegistry.getInstance();
}

/**
 * Register a handler with the global registry
 */
export function registerHandler(handler: ModeHandler): void {
  getRegistry().register(handler);
}

/**
 * Create a thought using the global registry
 */
export function createThought(
  input: ThinkingToolInput,
  sessionId: string,
): Thought {
  return getRegistry().createThought(input, sessionId);
}
