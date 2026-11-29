/**
 * HybridHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Hybrid reasoning mode with:
 * - Multi-mode combination based on recommendation engine
 * - Convergent validation across reasoning approaches
 * - 97% confidence target through multi-modal synthesis
 * - Dynamic mode switching based on problem evolution
 */

import { ThinkingMode } from "../../types/core.js";
import type { HybridThought as BaseHybridThought } from "../../types/modes/hybrid.js";
import {
  ModeRecommender,
  ProblemCharacteristics,
  ModeRecommendation,
} from "../../types/modes/recommendations.js";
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
} from "./ModeHandler.js";
import { inputWarningsField } from "./input-warnings.js";
import { resolveMode, unknownModeWarnings } from "./resolve-mode.js";

/**
 * Mode contribution tracking
 */
interface ModeContribution {
  mode: ThinkingMode;
  confidence: number;
  insights: string[];
  evidence: string[];
  agreementWithOthers: number; // 0-1 correlation with other modes
}

/**
 * Convergence status for multi-modal synthesis
 */
interface ConvergenceStatus {
  achieved: boolean;
  targetConfidence: number;
  currentConfidence: number;
  modesAgreeing: number;
  totalModes: number;
  convergenceScore: number; // 0-1 measure of agreement
}

/**
 * Extended Hybrid thought with recommendation engine integration
 */
export interface HybridThought extends BaseHybridThought {
  // Multi-mode combination
  activeModes: ThinkingMode[];
  modeContributions: ModeContribution[];
  convergenceStatus: ConvergenceStatus;

  // Recommendation-based selection
  problemCharacteristics?: ProblemCharacteristics;
  selectedRecommendations?: ModeRecommendation[];

  // Synthesis tracking
  synthesisStrategy: "parallel" | "sequential" | "weighted";
  overallConfidence: number;
}

/**
 * Valid thought types for hybrid mode
 */
const VALID_THOUGHT_TYPES = [
  "mode_selection",
  "parallel_analysis",
  "sequential_analysis",
  "convergence_check",
  "synthesis",
  "confidence_assessment",
  "mode_switching",
] as const;

type HybridThoughtType = (typeof VALID_THOUGHT_TYPES)[number];

/**
 * Valid synthesis strategies
 */
const VALID_STRATEGIES = ["parallel", "sequential", "weighted"] as const;

/**
 * Target confidence for hybrid mode
 */
const TARGET_CONFIDENCE = 0.97;

/**
 * HybridHandler - Specialized handler for hybrid multi-mode reasoning
 *
 * Combines multiple reasoning modes based on the recommendation engine
 * to achieve high confidence through convergent validation. The hybrid
 * mode synthesizes insights from the top 3 recommended modes.
 *
 * Key features:
 * - Uses ModeRecommender to select optimal mode combinations
 * - Tracks confidence contributions from each active mode
 * - Monitors convergence across different reasoning approaches
 * - Targets 97% confidence through multi-modal synthesis
 */
export class HybridHandler implements ModeHandler {
  readonly mode = ThinkingMode.HYBRID;
  readonly modeName = "Hybrid Multi-Mode Reasoning";
  readonly description =
    "Combines top 3 recommended modes for 97% confidence through multi-modal synthesis";

  private recommender: ModeRecommender;

  /**
   * Supported thought types for hybrid mode
   */
  readonly supportedThoughtTypes = [...VALID_THOUGHT_TYPES];

  constructor() {
    this.recommender = new ModeRecommender();
  }

  /**
   * Create a hybrid thought from input
   */
  createThought(input: ThinkingToolInput, sessionId: string): HybridThought {
    const inputAny = input as any;

    // Get problem characteristics
    const problemCharacteristics = inputAny.problemCharacteristics
      ? this.normalizeProblemCharacteristics(inputAny.problemCharacteristics)
      : this.inferCharacteristics(input);

    // Get mode recommendations
    const recommendations = this.recommender.recommendModes(
      problemCharacteristics,
    );
    const topModes = recommendations.slice(0, 3);

    // Determine active modes
    const activeModes = inputAny.activeModes
      ? inputAny.activeModes.map((m: string) => resolveMode(m))
      : topModes.map((r) => r.mode);

    // Process mode contributions
    const modeContributions = inputAny.modeContributions
      ? inputAny.modeContributions.map((c: any) =>
          this.normalizeContribution(c),
        )
      : this.initializeContributions(activeModes);

    // Calculate convergence status
    const convergenceStatus = this.calculateConvergence(
      modeContributions,
      inputAny.convergenceStatus,
    );

    // Determine synthesis strategy
    const synthesisStrategy = this.resolveSynthesisStrategy(
      inputAny.synthesisStrategy,
    );

    // Calculate overall confidence
    const overallConfidence = this.calculateOverallConfidence(
      modeContributions,
      convergenceStatus,
      inputAny.overallConfidence,
    );

    // Resolve primary mode (highest contribution)
    const primaryMode = this.resolvePrimaryMode(modeContributions, activeModes);

    // Extract secondary features
    const secondaryFeatures =
      inputAny.secondaryFeatures ||
      activeModes
        .filter((m: ThinkingMode) => m !== primaryMode)
        .map((m: ThinkingMode) => `${m} reasoning`);

    // Sentences for the mode names replaced above; validateCommon() reports
    // each one in the `validation` field of the answer.
    const inputWarnings = inputWarningsField([
      ...unknownModeWarnings("activeModes", inputAny.activeModes),
      ...unknownModeWarnings(
        "modeContributions[].mode",
        inputAny.modeContributions?.map(
          (c: { mode?: string }) => c.mode || "sequential",
        ),
      ),
    ]);

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.HYBRID,

      // Base hybrid fields
      primaryMode: this.mapToPrimaryMode(primaryMode),
      secondaryFeatures,
      switchReason: inputAny.switchReason,
      thoughtType: inputAny.thoughtType,
      stage: inputAny.stage,
      uncertainty: inputAny.uncertainty ?? 1 - overallConfidence,
      dependencies: inputAny.dependencies,
      assumptions: inputAny.assumptions,
      mathematicalModel: inputAny.mathematicalModel,
      tensorProperties: inputAny.tensorProperties,
      physicalInterpretation: inputAny.physicalInterpretation,

      // Extended hybrid fields
      activeModes,
      modeContributions,
      convergenceStatus,
      problemCharacteristics,
      selectedRecommendations: topModes,
      synthesisStrategy,
      overallConfidence,

      // Revision tracking
      isRevision: input.isRevision,
      revisesThought: input.revisesThought,

      ...inputWarnings,
    };
  }

  /**
   * Validate hybrid-specific input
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

    // Validate synthesis strategy
    if (
      inputAny.synthesisStrategy &&
      !VALID_STRATEGIES.includes(inputAny.synthesisStrategy)
    ) {
      warnings.push(
        createValidationWarning(
          "synthesisStrategy",
          `Unknown strategy: ${inputAny.synthesisStrategy}`,
          `Valid strategies: ${VALID_STRATEGIES.join(", ")}`,
        ),
      );
    }

    // Validate active modes
    if (inputAny.activeModes) {
      if (inputAny.activeModes.length < 2) {
        warnings.push(
          createValidationWarning(
            "activeModes",
            "Hybrid mode typically uses 2+ modes",
            "Add more modes for multi-modal synthesis",
          ),
        );
      }
      if (inputAny.activeModes.length > 5) {
        warnings.push(
          createValidationWarning(
            "activeModes",
            `Many active modes (${inputAny.activeModes.length})`,
            "Consider focusing on 3-4 most relevant modes",
          ),
        );
      }
    }

    // Validate mode contributions
    if (inputAny.modeContributions) {
      for (let i = 0; i < inputAny.modeContributions.length; i++) {
        const c = inputAny.modeContributions[i];
        if (
          c.confidence !== undefined &&
          (c.confidence < 0 || c.confidence > 1)
        ) {
          warnings.push(
            createValidationWarning(
              `modeContributions[${i}].confidence`,
              `Confidence ${c.confidence} out of range`,
              "Confidence should be between 0 and 1",
            ),
          );
        }
      }
    }

    // Check for convergence
    if (inputAny.convergenceStatus) {
      if (
        inputAny.convergenceStatus.currentConfidence < TARGET_CONFIDENCE &&
        inputAny.convergenceStatus.modesAgreeing < 2
      ) {
        warnings.push(
          createValidationWarning(
            "convergenceStatus",
            "Low convergence - modes are not agreeing",
            "Review insights from each mode for consistency",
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
    return this.supportedThoughtTypes.includes(
      thoughtType as HybridThoughtType,
    );
  }

  /**
   * Normalize problem characteristics
   */
  private normalizeProblemCharacteristics(chars: any): ProblemCharacteristics {
    return {
      domain: chars.domain || "general",
      complexity: chars.complexity || "medium",
      uncertainty: chars.uncertainty || "medium",
      timeDependent: chars.timeDependent ?? false,
      multiAgent: chars.multiAgent ?? false,
      requiresProof: chars.requiresProof ?? false,
      requiresQuantification: chars.requiresQuantification ?? false,
      hasIncompleteInfo: chars.hasIncompleteInfo ?? false,
      requiresExplanation: chars.requiresExplanation ?? true,
      hasAlternatives: chars.hasAlternatives ?? true,
    };
  }

  /**
   * Infer problem characteristics from input
   */
  private inferCharacteristics(
    input: ThinkingToolInput,
  ): ProblemCharacteristics {
    const content = input.thought.toLowerCase();

    return {
      domain: "general",
      complexity: input.totalThoughts > 5 ? "high" : "medium",
      uncertainty: "medium",
      timeDependent: content.includes("time") || content.includes("sequence"),
      multiAgent: content.includes("agent") || content.includes("player"),
      requiresProof: content.includes("proof") || content.includes("prove"),
      requiresQuantification:
        content.includes("number") || content.includes("calculate"),
      hasIncompleteInfo:
        content.includes("unknown") || content.includes("unclear"),
      requiresExplanation: true,
      hasAlternatives: true,
    };
  }

  /**
   * Normalize mode contribution
   */
  private normalizeContribution(contrib: any): ModeContribution {
    return {
      mode: resolveMode(contrib.mode || "sequential"),
      confidence: Math.max(0, Math.min(1, contrib.confidence ?? 0.5)),
      insights: contrib.insights || [],
      evidence: contrib.evidence || [],
      agreementWithOthers: Math.max(
        0,
        Math.min(1, contrib.agreementWithOthers ?? 0.5),
      ),
    };
  }

  /**
   * Initialize contributions for active modes
   */
  private initializeContributions(
    activeModes: ThinkingMode[],
  ): ModeContribution[] {
    return activeModes.map((mode) => ({
      mode,
      confidence: 0.5,
      insights: [],
      evidence: [],
      agreementWithOthers: 0.5,
    }));
  }

  /**
   * Calculate convergence status
   */
  private calculateConvergence(
    contributions: ModeContribution[],
    explicit?: Partial<ConvergenceStatus>,
  ): ConvergenceStatus {
    // Calculate agreement between modes
    const agreementScores = contributions.map((c) => c.agreementWithOthers);
    const avgAgreement =
      agreementScores.length > 0
        ? agreementScores.reduce((a, b) => a + b, 0) / agreementScores.length
        : 0;

    // Count modes with high agreement
    const modesAgreeing = contributions.filter(
      (c) => c.agreementWithOthers > 0.7,
    ).length;

    // Calculate current confidence from convergence
    const confidenceFromAgreement = Math.min(
      avgAgreement * 0.5 + (modesAgreeing / contributions.length) * 0.5,
      1,
    );

    // Combine with individual mode confidences
    const avgConfidence =
      contributions.length > 0
        ? contributions.reduce((a, b) => a + b.confidence, 0) /
          contributions.length
        : 0;

    const currentConfidence =
      explicit?.currentConfidence ??
      Math.min(confidenceFromAgreement * 0.6 + avgConfidence * 0.4, 1);

    return {
      achieved: currentConfidence >= TARGET_CONFIDENCE,
      targetConfidence: TARGET_CONFIDENCE,
      currentConfidence,
      modesAgreeing: explicit?.modesAgreeing ?? modesAgreeing,
      totalModes: contributions.length,
      convergenceScore: explicit?.convergenceScore ?? avgAgreement,
    };
  }

  /**
   * Calculate overall confidence from contributions and convergence
   */
  private calculateOverallConfidence(
    contributions: ModeContribution[],
    convergence: ConvergenceStatus,
    explicit?: number,
  ): number {
    if (explicit !== undefined) {
      return Math.max(0, Math.min(1, explicit));
    }

    // Base confidence from individual modes (weighted by agreement)
    let weightedSum = 0;
    let weightTotal = 0;

    for (const contrib of contributions) {
      const weight = 0.5 + contrib.agreementWithOthers * 0.5;
      weightedSum += contrib.confidence * weight;
      weightTotal += weight;
    }

    const baseConfidence = weightTotal > 0 ? weightedSum / weightTotal : 0.5;

    // Boost for convergence
    const convergenceBoost = convergence.convergenceScore * 0.2;

    // Multi-mode bonus (diminishing returns)
    const modeBonus = Math.min(0.1, (contributions.length - 1) * 0.03);

    return Math.min(1, baseConfidence + convergenceBoost + modeBonus);
  }

  /**
   * Resolve primary mode from contributions
   */
  private resolvePrimaryMode(
    contributions: ModeContribution[],
    activeModes: ThinkingMode[],
  ): ThinkingMode {
    if (contributions.length === 0) {
      return activeModes[0] || ThinkingMode.SEQUENTIAL;
    }

    // Find mode with highest weighted score
    let bestMode = contributions[0].mode;
    let bestScore = 0;

    for (const contrib of contributions) {
      const score =
        contrib.confidence * (0.5 + contrib.agreementWithOthers * 0.5);
      if (score > bestScore) {
        bestScore = score;
        bestMode = contrib.mode;
      }
    }

    return bestMode;
  }

  /**
   * Map to base hybrid primary mode type
   */
  private mapToPrimaryMode(
    mode: ThinkingMode,
  ): "sequential" | "shannon" | "mathematics" | "physics" {
    switch (mode) {
      case ThinkingMode.SHANNON:
        return "shannon";
      case ThinkingMode.MATHEMATICS:
        return "mathematics";
      case ThinkingMode.PHYSICS:
        return "physics";
      default:
        return "sequential";
    }
  }

  /**
   * Resolve synthesis strategy
   */
  private resolveSynthesisStrategy(
    strategy: string | undefined,
  ): "parallel" | "sequential" | "weighted" {
    if (strategy && VALID_STRATEGIES.includes(strategy as any)) {
      return strategy as "parallel" | "sequential" | "weighted";
    }
    return "parallel";
  }
}
