/**
 * CryptanalyticHandler - Phase 10 Sprint 3 (v8.4.0)
 *
 * Specialized handler for Cryptanalytic reasoning with:
 * - Turing's deciban evidence system
 * - Bayesian hypothesis evaluation
 * - Frequency analysis support
 * - Key space elimination tracking
 */

import { randomUUID } from "crypto";
import { ThinkingMode } from "../../types/core.js";
import type {
  CryptanalyticThought,
  CryptanalyticThoughtType,
  DecibanEvidence,
  EvidenceChain,
  CryptographicHypothesis,
  CipherType,
} from "../../types/modes/cryptanalytic.js";
import {
  toDecibans,
  fromDecibans,
  decibansToProbability,
} from "../../types/modes/cryptanalytic.js";
import type { ThinkingToolInput } from "../../tools/thinking.js";
import {
  ModeHandler,
  ValidationResult,
  checkThoughtBasics,
  checkThoughtType,
  checkUncertaintyRange,
  createThoughtBase,
  createThoughtTail,
  validationSuccess,
  validationFailure,
  createValidationWarning,
  resolveThoughtType,
} from "./ModeHandler.js";

/**
 * Valid cryptanalytic thought types
 */
const VALID_THOUGHT_TYPES: CryptanalyticThoughtType[] = [
  "hypothesis_formation",
  "evidence_accumulation",
  "frequency_analysis",
  "key_elimination",
  "banburismus",
  "crib_analysis",
  "isomorphism_detection",
];

/**
 * Valid cipher types
 */
const VALID_CIPHER_TYPES: CipherType[] = [
  "substitution_simple",
  "substitution_polyalphabetic",
  "substitution_polygraphic",
  "transposition",
  "rotor",
  "stream",
  "block",
  "unknown",
];

/**
 * Turing's thresholds for certainty
 * 20 decibans = 100:1 odds (considered sufficient for certainty)
 */
const CONFIRMATION_THRESHOLD = 20;
const REFUTATION_THRESHOLD = -20;

/**
 * CryptanalyticHandler - Specialized handler for cryptanalytic reasoning
 *
 * Provides:
 * - Deciban evidence accumulation
 * - Hypothesis probability tracking
 * - Key space analysis
 * - Frequency analysis support
 */
export class CryptanalyticHandler implements ModeHandler {
  readonly mode = ThinkingMode.CRYPTANALYTIC;
  readonly modeName = "Cryptanalytic Reasoning";
  readonly description =
    "Bayesian cryptanalysis with Turing's deciban evidence system";

  /**
   * Supported thought types for cryptanalytic mode
   */
  readonly supportedThoughtTypes = [
    "hypothesis_formation",
    "evidence_accumulation",
    "frequency_analysis",
    "key_elimination",
    "banburismus",
    "crib_analysis",
    "isomorphism_detection",
  ];

  /**
   * Create a cryptanalytic thought from input
   */
  createThought(
    input: ThinkingToolInput,
    sessionId: string,
  ): CryptanalyticThought {
    const inputAny = input as any;

    // Resolve thought type
    const thoughtType = resolveThoughtType(
      inputAny.thoughtType,
      VALID_THOUGHT_TYPES,
      "hypothesis_formation",
    );

    // Process hypotheses
    const hypotheses = inputAny.hypotheses
      ? inputAny.hypotheses.map((h: any) => this.normalizeHypothesis(h))
      : undefined;

    // Process evidence chains
    const evidenceChains = inputAny.evidenceChains
      ? inputAny.evidenceChains.map((e: any) => this.normalizeEvidenceChain(e))
      : undefined;

    // Determine current hypothesis
    const currentHypothesis = inputAny.currentHypothesis
      ? this.normalizeHypothesis(inputAny.currentHypothesis)
      : hypotheses?.[0];

    return {
      ...createThoughtBase(input, sessionId),
      mode: ThinkingMode.CRYPTANALYTIC,

      // Core cryptanalytic fields
      thoughtType,
      ciphertext: inputAny.ciphertext,
      plaintext: inputAny.plaintext,
      hypotheses,
      currentHypothesis,
      evidenceChains,
      keySpaceAnalysis: inputAny.keySpaceAnalysis,
      frequencyAnalysis: inputAny.frequencyAnalysis,
      banburismusAnalysis: inputAny.banburismusAnalysis,
      cribAnalysis: inputAny.cribAnalysis,
      patterns: inputAny.patterns,
      cipherType: inputAny.cipherType,
      keyInsight: inputAny.keyInsight,

      // Dependencies, assumptions, uncertainty and revision tracking
      ...createThoughtTail(input),
    };
  }

  /**
   * Validate cryptanalytic-specific input
   */
  validate(input: ThinkingToolInput): ValidationResult {
    const errors = [];
    const warnings = [];
    const inputAny = input as any;

    // Basic validation
    const basicFailure = checkThoughtBasics(input);
    if (basicFailure) return basicFailure;

    // Validate thought type
    const thoughtTypeWarning = checkThoughtType(input, VALID_THOUGHT_TYPES);
    if (thoughtTypeWarning) warnings.push(thoughtTypeWarning);

    // Validate cipher type
    if (
      inputAny.cipherType &&
      !VALID_CIPHER_TYPES.includes(inputAny.cipherType)
    ) {
      warnings.push(
        createValidationWarning(
          "cipherType",
          `Unknown cipher type: ${inputAny.cipherType}`,
          `Valid types: ${VALID_CIPHER_TYPES.join(", ")}`,
        ),
      );
    }

    // Validate uncertainty
    const uncertaintyError = checkUncertaintyRange(input);
    if (uncertaintyError) errors.push(uncertaintyError);

    // Validate hypotheses
    if (inputAny.hypotheses) {
      for (let i = 0; i < inputAny.hypotheses.length; i++) {
        const hypWarnings = this.validateHypothesis(inputAny.hypotheses[i], i);
        warnings.push(...hypWarnings);
      }
    }

    // Validate evidence chains
    if (inputAny.evidenceChains) {
      for (let i = 0; i < inputAny.evidenceChains.length; i++) {
        const chainWarnings = this.validateEvidenceChain(
          inputAny.evidenceChains[i],
          i,
        );
        warnings.push(...chainWarnings);
      }
    }

    // Suggest ciphertext for analysis
    if (
      !inputAny.ciphertext &&
      inputAny.thoughtType !== "hypothesis_formation"
    ) {
      warnings.push(
        createValidationWarning(
          "ciphertext",
          "No ciphertext provided",
          "Include ciphertext for cryptanalysis",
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
   * Normalize hypothesis
   */
  private normalizeHypothesis(h: any): CryptographicHypothesis {
    const evidence: DecibanEvidence[] = (h.evidence || []).map((e: any) =>
      this.normalizeEvidence(e),
    );
    const totalDecibans = evidence.reduce((sum, e) => sum + e.decibans, 0);
    const posteriorProbability = decibansToProbability(
      totalDecibans,
      h.priorProbability || 0.5,
    );

    return {
      id: h.id || randomUUID(),
      description: h.description || "",
      cipherType: h.cipherType,
      parameters: h.parameters,
      priorProbability: h.priorProbability ?? 0.5,
      posteriorProbability,
      decibanScore: totalDecibans,
      evidence,
      status: this.determineHypothesisStatus(totalDecibans),
    };
  }

  /**
   * Normalize evidence
   */
  private normalizeEvidence(e: any): DecibanEvidence {
    const likelihoodRatio =
      e.likelihoodRatio ?? (e.decibans ? fromDecibans(e.decibans) : 1);
    const decibans = e.decibans ?? toDecibans(likelihoodRatio);

    return {
      observation: e.observation || "",
      decibans,
      likelihoodRatio,
      source: e.source || "statistical",
      confidence: e.confidence ?? 1.0,
      explanation: e.explanation,
    };
  }

  /**
   * Normalize evidence chain
   */
  private normalizeEvidenceChain(chain: any): EvidenceChain {
    const observations: DecibanEvidence[] = (chain.observations || []).map(
      (o: any) => this.normalizeEvidence(o),
    );
    const totalDecibans = observations.reduce((sum, o) => sum + o.decibans, 0);
    const confirmationThreshold =
      chain.confirmationThreshold ?? CONFIRMATION_THRESHOLD;
    const refutationThreshold =
      chain.refutationThreshold ?? REFUTATION_THRESHOLD;

    let conclusion: "confirmed" | "refuted" | "inconclusive";
    if (totalDecibans >= confirmationThreshold) {
      conclusion = "confirmed";
    } else if (totalDecibans <= refutationThreshold) {
      conclusion = "refuted";
    } else {
      conclusion = "inconclusive";
    }

    return {
      hypothesis: chain.hypothesis || "",
      observations,
      totalDecibans,
      oddsRatio: fromDecibans(totalDecibans),
      conclusion,
      confirmationThreshold,
      refutationThreshold,
    };
  }

  /**
   * Determine hypothesis status based on deciban score
   */
  private determineHypothesisStatus(
    decibans: number,
  ): "active" | "confirmed" | "refuted" | "superseded" {
    if (decibans >= CONFIRMATION_THRESHOLD) {
      return "confirmed";
    } else if (decibans <= REFUTATION_THRESHOLD) {
      return "refuted";
    }
    return "active";
  }

  /**
   * Validate hypothesis
   */
  private validateHypothesis(h: any, index: number): any[] {
    const warnings = [];

    if (!h.description) {
      warnings.push(
        createValidationWarning(
          `hypotheses[${index}].description`,
          "Hypothesis lacks description",
          "Describe what the hypothesis proposes",
        ),
      );
    }

    if (
      h.priorProbability !== undefined &&
      (h.priorProbability < 0 || h.priorProbability > 1)
    ) {
      warnings.push(
        createValidationWarning(
          `hypotheses[${index}].priorProbability`,
          `Prior probability (${h.priorProbability}) out of range`,
          "Prior probability must be between 0 and 1",
        ),
      );
    }

    return warnings;
  }

  /**
   * Validate evidence chain
   */
  private validateEvidenceChain(chain: any, index: number): any[] {
    const warnings = [];

    if (!chain.hypothesis) {
      warnings.push(
        createValidationWarning(
          `evidenceChains[${index}].hypothesis`,
          "Evidence chain lacks hypothesis reference",
          "Link evidence chain to a hypothesis",
        ),
      );
    }

    if (!chain.observations || chain.observations.length === 0) {
      warnings.push(
        createValidationWarning(
          `evidenceChains[${index}].observations`,
          "Evidence chain has no observations",
          "Add deciban evidence observations",
        ),
      );
    }

    return warnings;
  }
}
