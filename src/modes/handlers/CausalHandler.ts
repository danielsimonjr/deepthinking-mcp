/**
 * CausalHandler - Phase 12 Sprint 6 Enhanced (v8.3.0)
 *
 * Specialized handler for Causal reasoning mode with:
 * - Semantic validation of causal graph structure
 * - Cycle detection in causal graphs
 * - Intervention propagation analysis
 * - Confounder identification suggestions
 */

import { ThinkingMode, CausalThought } from "../../types/core.js";
import type { CausalGraph, Intervention } from "../../types/modes/causal.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  checkThoughtBasics,
  createThoughtBase,
  validationSuccess,
  validationFailure,
  createValidationError,
  createValidationWarning,
} from "./ModeHandler.js";
import {
  createCausalFields,
  readCausalGraph,
  readInterventions,
} from "./causal-fields.js";

/**
 * CausalHandler - Specialized handler for causal reasoning
 *
 * Provides semantic validation beyond schema validation:
 * - Validates that all edge references point to existing nodes
 * - Detects cycles in causal graphs (which may indicate feedback loops)
 * - Validates intervention targets exist in the graph
 * - Suggests potential confounders based on graph structure
 */
export class CausalHandler implements ModeHandler {
  readonly mode = ThinkingMode.CAUSAL;
  readonly modeName = "Causal Analysis";
  readonly description =
    "Causal graph analysis with intervention reasoning and cycle detection";

  /**
   * Supported thought types for causal mode
   */
  readonly supportedThoughtTypes = [
    "problem_definition",
    "causal_graph_construction",
    "intervention_analysis",
    "counterfactual_analysis",
    "confounder_identification",
    "mechanism_discovery",
  ];

  /**
   * Create a causal thought from input
   */
  createThought(input: ThinkingToolInput, sessionId: string): CausalThought {
    return {
      ...createThoughtBase(input, sessionId),
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
      ...createCausalFields(input),
    } as CausalThought;
  }

  /**
   * Validate causal-specific input
   *
   * Performs semantic validation:
   * 1. Basic input validation
   * 2. Causal graph structure validation
   * 3. Cycle detection (warns, doesn't fail - cycles may be intentional feedback loops)
   * 4. Intervention target validation
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors = [];
    const warnings = [];

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Build causal graph from input
    const causalGraph: CausalGraph = readCausalGraph(input);

    // Validate graph structure if provided
    if (causalGraph.nodes.length > 0 || causalGraph.edges.length > 0) {
      const graphValidation = this.validateCausalGraph(causalGraph);
      errors.push(...graphValidation.errors);
      warnings.push(...graphValidation.warnings);
    }

    // Validate interventions reference existing nodes
    const interventions = readInterventions(input);
    if (interventions.length > 0) {
      const interventionValidation = this.validateInterventions(
        interventions,
        causalGraph,
      );
      errors.push(...interventionValidation.errors);
      warnings.push(...interventionValidation.warnings);
    }

    // Check for cycles (warn, don't fail - might be intentional feedback loops)
    if (causalGraph.edges.length > 0) {
      const cycles = this.detectCycles(causalGraph);
      if (cycles.length > 0) {
        warnings.push(
          createValidationWarning(
            "causalGraph",
            `Detected ${cycles.length} cycle(s) in causal graph: ${cycles.map((c) => c.join(" -> ")).join("; ")}`,
            "Cycles may indicate feedback loops. Verify this is intentional.",
          ),
        );
      }
    }

    // Suggest confounders if not provided
    if (
      (!input.confounders || input.confounders.length === 0) &&
      causalGraph.nodes.length >= 3
    ) {
      warnings.push(
        createValidationWarning(
          "confounders",
          "No confounders specified in the causal model",
          "Consider identifying potential confounders that might affect multiple nodes",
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
    return this.supportedThoughtTypes.includes(thoughtType);
  }

  /**
   * Validate causal graph structure
   */
  private validateCausalGraph(graph: CausalGraph): ValidationResult {
    const errors = [];
    const warnings = [];
    const nodeIds = new Set(graph.nodes.map((n) => n?.id));

    // Check for duplicate node IDs
    if (nodeIds.size !== graph.nodes.length) {
      errors.push(
        createValidationError(
          "causalGraph.nodes",
          "Duplicate node IDs detected in causal graph",
          "DUPLICATE_NODE_IDS",
        ),
      );
    }

    // Validate each edge references existing nodes
    for (const edge of graph.edges) {
      if (!edge) continue;
      if (!nodeIds.has(edge.from)) {
        errors.push(
          createValidationError(
            "causalGraph.edges",
            `Edge references non-existent source node: ${edge.from}`,
            "INVALID_EDGE_SOURCE",
          ),
        );
      }

      if (!nodeIds.has(edge.to)) {
        errors.push(
          createValidationError(
            "causalGraph.edges",
            `Edge references non-existent target node: ${edge.to}`,
            "INVALID_EDGE_TARGET",
          ),
        );
      }

      // Validate edge strength and confidence
      if (
        edge.strength !== undefined &&
        (edge.strength < -1 || edge.strength > 1)
      ) {
        warnings.push(
          createValidationWarning(
            "causalGraph.edges",
            `Edge strength ${edge.strength} is outside [-1, 1] range`,
            "Normalize edge strength to [-1, 1] where negative indicates inhibitory effects",
          ),
        );
      }

      if (
        edge.confidence !== undefined &&
        (edge.confidence < 0 || edge.confidence > 1)
      ) {
        warnings.push(
          createValidationWarning(
            "causalGraph.edges",
            `Edge confidence ${edge.confidence} is outside [0, 1] range`,
            "Confidence should be a probability between 0 and 1",
          ),
        );
      }
    }

    // Check for self-loops
    const selfLoops = graph.edges.filter((e) => e && e.from === e.to);
    if (selfLoops.length > 0) {
      warnings.push(
        createValidationWarning(
          "causalGraph.edges",
          `${selfLoops.length} self-loop(s) detected: ${selfLoops.map((e) => e.from).join(", ")}`,
          "Self-loops may indicate self-reinforcing effects. Verify this is intentional.",
        ),
      );
    }

    if (errors.length > 0) {
      return validationFailure(errors, warnings);
    }

    return validationSuccess(warnings);
  }

  /**
   * Validate interventions reference existing nodes
   */
  private validateInterventions(
    interventions: Intervention[],
    graph: CausalGraph,
  ): ValidationResult {
    const errors = [];
    const warnings = [];
    const nodeIds = new Set(graph.nodes.map((n) => n?.id));

    for (const entry of interventions) {
      const intervention = entry ?? ({} as Intervention);
      // Check intervention target exists
      if (!nodeIds.has(intervention.nodeId)) {
        errors.push(
          createValidationError(
            "interventions",
            `Intervention targets non-existent node: ${intervention.nodeId}`,
            "INVALID_INTERVENTION_TARGET",
          ),
        );
      }

      // Check expected effects reference existing nodes
      if (intervention.expectedEffects) {
        for (const effect of intervention.expectedEffects) {
          if (!nodeIds.has(effect.nodeId)) {
            warnings.push(
              createValidationWarning(
                "interventions.expectedEffects",
                `Expected effect references non-existent node: ${effect.nodeId}`,
                "Ensure all expected effect nodes are in the causal graph",
              ),
            );
          }

          // Validate effect confidence
          if (
            effect.confidence !== undefined &&
            (effect.confidence < 0 || effect.confidence > 1)
          ) {
            warnings.push(
              createValidationWarning(
                "interventions.expectedEffects",
                `Effect confidence ${effect.confidence} is outside [0, 1] range`,
                "Confidence should be a probability between 0 and 1",
              ),
            );
          }
        }
      }
    }

    if (errors.length > 0) {
      return validationFailure(errors, warnings);
    }

    return validationSuccess(warnings);
  }

  /**
   * Detect cycles in the causal graph using DFS
   *
   * Returns list of cycles found, where each cycle is a list of node IDs
   */
  private detectCycles(graph: CausalGraph): string[][] {
    const cycles: string[][] = [];
    const visited = new Set<string>();
    const recursionStack = new Set<string>();
    const path: string[] = [];

    // Build adjacency list
    const adjacencyList = new Map<string, string[]>();
    for (const node of graph.nodes) {
      adjacencyList.set(node?.id, []);
    }
    for (const edge of graph.edges) {
      const neighbors = adjacencyList.get(edge?.from);
      if (neighbors) {
        neighbors.push(edge.to);
      }
    }

    // DFS from each unvisited node
    const dfs = (nodeId: string): void => {
      visited.add(nodeId);
      recursionStack.add(nodeId);
      path.push(nodeId);

      const neighbors = adjacencyList.get(nodeId) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          dfs(neighbor);
        } else if (recursionStack.has(neighbor)) {
          // Found a cycle - extract it from the path
          const cycleStart = path.indexOf(neighbor);
          const cycle = path.slice(cycleStart);
          cycle.push(neighbor); // Close the cycle
          cycles.push(cycle);
        }
      }

      path.pop();
      recursionStack.delete(nodeId);
    };

    // Run DFS from all nodes
    for (const node of graph.nodes) {
      if (!visited.has(node.id)) {
        dfs(node.id);
      }
    }

    return cycles;
  }
}
