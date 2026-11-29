/**
 * StochasticHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Stochastic reasoning mode with:
 * - Markov chain analysis
 * - Random process modeling
 * - Probabilistic state transitions
 * - Monte Carlo methods support
 */

import {
  inputWarningsField,
  unrecognisedValueWarning,
} from "./input-warnings.js";
import { randomUUID } from "crypto";
import { ThinkingMode } from "../../types/core.js";
import type { StochasticThought } from "../../types/modes/stochastic.js";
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
import { analyticMoments } from "../stochastic/models/moments.js";
import {
  equalTailedInterval,
  mean as sampleMean,
  variance as sampleVariance,
} from "../stochastic/analysis/statistics.js";

// Re-export for backwards compatibility
export type { StochasticThought };

/**
 * State in a stochastic process
 */
interface StochasticState {
  id: string;
  name: string;
  description?: string;
  probability?: number; // Current probability of being in this state
  isAbsorbing?: boolean;
  isTransient?: boolean;
}

/**
 * Transition between states
 */
interface StateTransition {
  id: string;
  fromState: string;
  toState: string;
  probability: number;
  condition?: string;
}

/**
 * Random variable definition
 */
interface RandomVariable {
  id: string;
  name: string;
  distribution: string; // e.g., 'uniform', 'normal', 'exponential', 'poisson'
  parameters: Record<string, number>;
  /**
   * Observed draws, when the client has them. Carried through deliberately:
   * this field exists on the public `RandomVariable` in
   * `types/modes/stochastic.ts`, but was missing here, so any samples a client
   * sent were silently discarded and the moments fell back to the analytic
   * form of the declared distribution.
   */
  samples?: number[];
  expectedValue?: number;
  variance?: number;
}

/**
 * Simulation result
 */
interface SimulationResult {
  id: string;
  iterations: number;
  mean: number;
  variance: number;
  confidenceInterval?: [number, number];
  samples?: number[];
}

/**
 * Internal Markov chain representation for handler processing
 */
interface HandlerMarkovChain {
  id: string;
  name: string;
  states: StochasticState[];
  transitions: StateTransition[];
  initialDistribution: Record<string, number>;
  isErgodic?: boolean;
  isIrreducible?: boolean;
  period?: number;
}

/**
 * Valid thought types for stochastic mode
 */
const VALID_THOUGHT_TYPES = [
  "process_definition",
  "transition_analysis",
  "steady_state_analysis",
  "random_variable_definition",
  "monte_carlo_simulation",
  "convergence_analysis",
  "hitting_time_analysis",
] as const;

type StochasticThoughtType = (typeof VALID_THOUGHT_TYPES)[number];

/**
 * Valid process types
 */
const VALID_PROCESS_TYPES = [
  "discrete_time",
  "continuous_time",
  "random_walk",
  "birth_death",
  "queueing",
] as const;

type ProcessType = (typeof VALID_PROCESS_TYPES)[number];

/**
 * StochasticHandler - Specialized handler for stochastic reasoning
 *
 * Provides:
 * - Markov chain construction and analysis
 * - Random process modeling
 * - Monte Carlo simulation support
 * - Steady state and convergence analysis
 */
export class StochasticHandler implements ModeHandler {
  readonly mode = ThinkingMode.STOCHASTIC;
  readonly modeName = "Stochastic Reasoning";
  readonly description =
    "Markov chains, random processes, probabilistic state transitions, and Monte Carlo methods";

  /**
   * Supported thought types for stochastic mode
   */
  readonly supportedThoughtTypes = [...VALID_THOUGHT_TYPES];

  /**
   * Create a stochastic thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): StochasticThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      VALID_THOUGHT_TYPES,
      "process_definition",
    );

    // Process Markov chain
    const markovChain = inputAny.markovChain
      ? this.normalizeMarkovChain(inputAny.markovChain)
      : undefined;

    // Process random variables
    const randomVariables = inputAny.randomVariables
      ? inputAny.randomVariables.map((rv: any) =>
          this.normalizeRandomVariable(rv),
        )
      : undefined;

    // Process simulation results
    const simulations =
      inputAny.simulations || inputAny.simulationResults
        ? (inputAny.simulations || inputAny.simulationResults).map((sr: any) =>
            this.normalizeSimulationResult(sr),
          )
        : undefined;

    // Resolve process type
    const processType = this.resolveProcessType(inputAny.processType);

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.STOCHASTIC,

      // Core stochastic fields
      thoughtType,
      markovChain: markovChain as any, // Handler's MarkovChain has different shape than types file
      processType,
      randomVariables,
      currentState: inputAny.currentState,
      stateHistory: inputAny.stateHistory,
      stepCount: inputAny.stepCount ?? 0,
      simulations,
      ...inputWarningsField([
        unrecognisedValueWarning(
          "processType",
          inputAny.processType,
          VALID_PROCESS_TYPES,
          processType,
        ),
      ]),

      // Revision tracking
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,
    };
  }

  /**
   * Validate stochastic-specific input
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

    // Validate process type
    if (
      inputAny.processType &&
      !VALID_PROCESS_TYPES.includes(inputAny.processType)
    ) {
      warnings.push(
        createValidationWarning(
          "processType",
          `Unknown process type: ${inputAny.processType}`,
          `Valid types: ${VALID_PROCESS_TYPES.join(", ")}`,
        ),
      );
    }

    // Validate Markov chain transitions sum to 1
    if (inputAny.markovChain) {
      const mc = inputAny.markovChain;
      if (mc.states && mc.transitions) {
        const transitionSums = new Map<string, number>();

        for (const t of mc.transitions) {
          const current = transitionSums.get(t.fromState) || 0;
          transitionSums.set(t.fromState, current + (t.probability || 0));
        }

        for (const [state, sum] of transitionSums) {
          if (Math.abs(sum - 1) > 0.01) {
            warnings.push(
              createValidationWarning(
                `markovChain.transitions[${state}]`,
                `Transition probabilities from state "${state}" sum to ${sum.toFixed(3)}, should be 1.0`,
                "Ensure outgoing transition probabilities sum to 1",
              ),
            );
          }
        }
      }

      // Validate initial distribution sums to 1
      if (mc.initialDistribution) {
        const sum = Object.values(
          mc.initialDistribution as Record<string, number>,
        ).reduce((a: number, b: number) => a + b, 0);
        if (Math.abs(sum - 1) > 0.01) {
          warnings.push(
            createValidationWarning(
              "markovChain.initialDistribution",
              `Initial distribution sums to ${sum.toFixed(3)}, should be 1.0`,
              "Normalize initial state probabilities",
            ),
          );
        }
      }
    }

    // Validate random variable parameters
    if (inputAny.randomVariables) {
      for (let i = 0; i < inputAny.randomVariables.length; i++) {
        const rv = inputAny.randomVariables[i];
        const issues = this.validateDistributionParameters(
          rv.distribution,
          rv.parameters,
        );
        for (const issue of issues) {
          warnings.push(
            createValidationWarning(
              `randomVariables[${i}]`,
              issue,
              "Check distribution parameters",
            ),
          );
        }
      }
    }

    // Validate simulation results
    if (inputAny.simulationResults) {
      for (let i = 0; i < inputAny.simulationResults.length; i++) {
        const sr = inputAny.simulationResults[i];
        if (sr.iterations !== undefined && sr.iterations < 100) {
          warnings.push(
            createValidationWarning(
              `simulationResults[${i}].iterations`,
              `Low iteration count (${sr.iterations})`,
              "Use at least 1000 iterations for reliable Monte Carlo estimates",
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
      thoughtType as StochasticThoughtType,
    );
  }

  /**
   * Resolve process type from input
   */
  private resolveProcessType(inputType: string | undefined): ProcessType {
    if (inputType && VALID_PROCESS_TYPES.includes(inputType as ProcessType)) {
      return inputType as ProcessType;
    }
    return "discrete_time";
  }

  /**
   * Normalize Markov chain
   */
  private normalizeMarkovChain(mc: any): HandlerMarkovChain {
    const states = (mc.states || []).map((s: any) => this.normalizeState(s));
    const transitions = (mc.transitions || []).map((t: any) =>
      this.normalizeTransition(t),
    );

    // Determine chain properties
    const isIrreducible =
      mc.isIrreducible ?? this.checkIrreducibility(states, transitions);
    const period = mc.period ?? 1;
    const isErgodic = mc.isErgodic ?? (isIrreducible && period === 1);

    return {
      id: mc.id || randomUUID(),
      name: mc.name || "",
      states,
      transitions,
      initialDistribution: mc.initialDistribution || {},
      isErgodic,
      isIrreducible,
      period,
    };
  }

  /**
   * Normalize state
   */
  private normalizeState(state: any): StochasticState {
    return {
      id: state.id || randomUUID(),
      name: state.name || "",
      description: state.description,
      probability: state.probability,
      isAbsorbing: state.isAbsorbing ?? false,
      isTransient: state.isTransient,
    };
  }

  /**
   * Normalize transition
   */
  private normalizeTransition(transition: any): StateTransition {
    return {
      id: transition.id || randomUUID(),
      fromState: transition.fromState || "",
      toState: transition.toState || "",
      probability: Math.max(0, Math.min(1, transition.probability ?? 0)),
      condition: transition.condition,
    };
  }

  /**
   * Normalize random variable
   */
  private normalizeRandomVariable(rv: any): RandomVariable {
    const samples = Array.isArray(rv.samples) ? rv.samples : undefined;

    const normalized: RandomVariable = {
      id: rv.id || randomUUID(),
      name: rv.name || "",
      distribution: rv.distribution || "uniform",
      parameters: rv.parameters || {},
      samples,
      expectedValue: rv.expectedValue,
      variance: rv.variance,
    };

    // Fill in whichever moments the client did not state.
    //
    // Observed samples win over the declared distribution: they describe what
    // actually happened, and a declared distribution can be wrong or stale.
    // Only when there are no samples do we fall back to the closed form.
    if (
      normalized.expectedValue === undefined ||
      normalized.variance === undefined
    ) {
      const stats =
        samples && samples.length > 0
          ? {
              mean: sampleMean(samples),
              // Unbiased (n-1) -- estimating the variable's variance from a
              // sample, not describing the sample itself.
              variance:
                samples.length > 1 ? sampleVariance(samples) : undefined,
            }
          : analyticMoments(normalized.distribution, normalized.parameters);

      if (normalized.expectedValue === undefined)
        normalized.expectedValue = stats.mean;
      if (normalized.variance === undefined)
        normalized.variance = stats.variance;
    }

    return normalized;
  }

  /**
   * Normalize simulation result
   */
  private normalizeSimulationResult(sr: any): SimulationResult {
    const samples: number[] | undefined = Array.isArray(sr.samples)
      ? sr.samples
      : undefined;
    const hasSamples = samples !== undefined && samples.length > 0;

    // Compare against undefined, not truthiness: a simulation whose mean is
    // genuinely 0 is not a missing mean, and `sr.mean || 0` also meant a
    // client who sent samples WITHOUT a mean got a confident 0 back.
    let mean = sr.mean !== undefined ? sr.mean : undefined;
    let variance = sr.variance !== undefined ? sr.variance : undefined;
    let confidenceInterval = sr.confidenceInterval;

    if (hasSamples) {
      if (mean === undefined) mean = sampleMean(samples!);
      if (variance === undefined && samples!.length > 1) {
        variance = sampleVariance(samples!);
      }
      if (confidenceInterval === undefined) {
        const interval = equalTailedInterval(samples!, 0.95);
        confidenceInterval = [interval.lower, interval.upper];
      }
    }

    return {
      id: sr.id || randomUUID(),
      iterations: sr.iterations || 0,
      // With no samples and no client value there is nothing to compute; keep
      // the historical 0 rather than emitting undefined into a numeric field.
      mean: mean ?? 0,
      variance: variance ?? 0,
      confidenceInterval,
      samples: sr.samples,
    };
  }

  /**
   * Check if chain is irreducible (simplified check)
   */
  private checkIrreducibility(
    states: StochasticState[],
    transitions: StateTransition[],
  ): boolean {
    if (states.length === 0) return true;
    if (states.length === 1) return true;

    // Build adjacency map
    const adj = new Map<string, Set<string>>();
    for (const s of states) {
      adj.set(s.id, new Set());
    }
    for (const t of transitions) {
      if (t.probability > 0 && adj.has(t.fromState)) {
        adj.get(t.fromState)!.add(t.toState);
      }
    }

    // Check if all states reachable from first state
    const visited = new Set<string>();
    const queue = [states[0].id];
    visited.add(states[0].id);

    while (queue.length > 0) {
      const current = queue.shift()!;
      for (const next of adj.get(current) || []) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }

    return visited.size === states.length;
  }

  /**
   * Validate distribution parameters
   */
  private validateDistributionParameters(
    distribution: string,
    params: Record<string, number>,
  ): string[] {
    const issues: string[] = [];

    switch (distribution) {
      case "normal":
      case "gaussian":
        if (params.variance !== undefined && params.variance < 0) {
          issues.push("Normal distribution variance must be non-negative");
        }
        break;
      case "exponential":
        if (params.lambda !== undefined && params.lambda <= 0) {
          issues.push("Exponential distribution lambda must be positive");
        }
        break;
      case "poisson":
        if (params.lambda !== undefined && params.lambda < 0) {
          issues.push("Poisson distribution lambda must be non-negative");
        }
        break;
      case "uniform":
        if (
          params.a !== undefined &&
          params.b !== undefined &&
          params.a >= params.b
        ) {
          issues.push("Uniform distribution requires a < b");
        }
        break;
      case "binomial":
        if (params.n !== undefined && params.n < 0) {
          issues.push("Binomial n must be non-negative");
        }
        if (params.p !== undefined && (params.p < 0 || params.p > 1)) {
          issues.push("Binomial p must be in [0, 1]");
        }
        break;
      case "bernoulli":
        if (params.p !== undefined && (params.p < 0 || params.p > 1)) {
          issues.push("Bernoulli p must be in [0, 1]");
        }
        break;
      case "geometric":
        if (params.p !== undefined && (params.p <= 0 || params.p > 1)) {
          issues.push("Geometric p must be in (0, 1]");
        }
        break;
      case "beta": {
        const alpha = params.alpha ?? params.a;
        const beta = params.beta ?? params.b;
        if (alpha !== undefined && alpha <= 0) {
          issues.push("Beta alpha must be positive");
        }
        if (beta !== undefined && beta <= 0) {
          issues.push("Beta beta must be positive");
        }
        break;
      }
      case "gamma": {
        const shape = params.shape ?? params.k ?? params.alpha;
        const scale = params.scale ?? params.theta;
        if (shape !== undefined && shape <= 0) {
          issues.push("Gamma shape must be positive");
        }
        if (scale !== undefined && scale <= 0) {
          issues.push("Gamma scale must be positive");
        }
        break;
      }
      case "lognormal": {
        const sigma = params.sigma ?? params.stdDev;
        if (sigma !== undefined && sigma <= 0) {
          issues.push("Lognormal sigma must be positive");
        }
        break;
      }
      case "triangular": {
        const min = params.min ?? params.a;
        const mode = params.mode ?? params.c;
        const max = params.max ?? params.b;
        if (min !== undefined && max !== undefined && min >= max) {
          issues.push("Triangular distribution requires min < max");
        }
        if (
          mode !== undefined &&
          min !== undefined &&
          max !== undefined &&
          (mode < min || mode > max)
        ) {
          issues.push("Triangular mode must lie between min and max");
        }
        break;
      }
    }

    return issues;
  }
}
