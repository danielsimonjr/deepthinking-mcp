/**
 * Hand-Written JSON Schemas for MCP Tools (v4.4.0)
 *
 * Following the pattern used by working MCP servers (sequential-thinking-mcp, memory-mcp):
 * - JSON schemas are hand-written as plain JavaScript objects
 * - Conforming to JSON Schema draft 2020-12
 * - Zod schemas remain for runtime validation only
 */

import { EXPORT_PROFILES, listExportProfileIds } from "../export/profiles.js";

/**
 * The advertised profile list is derived from EXPORT_PROFILES rather than
 * restated, because the hand-written copy drifted: it claimed formats no
 * profile contained ("archive: all formats", "presentation: Mermaid+HTML+ASCII")
 * and a client has no way to see the real list.
 */
const exportProfileDescription = `Pre-configured export bundle. ${listExportProfileIds()
  .map((id) => `${id}: ${EXPORT_PROFILES[id].formats.join("+")}`)
  .join(", ")}`;

/**
 * Base properties shared by all thought-adding tools
 */
const baseThoughtProperties = {
  sessionId: {
    type: "string",
    description:
      "Optional session ID. If not provided, a new session will be created.",
  },
  thought: {
    type: "string",
    description: "The current thought or reasoning step",
    minLength: 1,
  },
  thoughtNumber: {
    type: "integer",
    description: "Current thought number in sequence",
    minimum: 1,
  },
  totalThoughts: {
    type: "integer",
    description: "Estimated total number of thoughts needed",
    minimum: 1,
  },
  nextThoughtNeeded: {
    type: "boolean",
    description: "Whether another thought step is needed",
  },
  isRevision: {
    type: "boolean",
    description: "Whether this thought revises previous thinking",
  },
  revisesThought: {
    type: "string",
    description: "ID of the thought being revised",
  },
  revisionReason: {
    type: "string",
    description: "Explanation for why revision is needed",
  },
  branchFrom: {
    type: "string",
    description: "ID of thought to branch from for alternative reasoning path",
  },
  branchId: {
    type: "string",
    description: "Identifier for this reasoning branch",
  },
  uncertainty: {
    type: "number",
    description:
      "Uncertainty about this thought (0-1, where 0 is certain and 1 is fully uncertain)",
    minimum: 0,
    maximum: 1,
  },
  dependencies: {
    type: "array",
    items: { type: "string" },
    description: "IDs of thoughts this one depends on",
  },
  assumptions: {
    type: "array",
    items: { type: "string" },
    description: "Key assumptions made in this thought",
  },
} as const;

const baseThoughtRequired = [
  "thought",
  "thoughtNumber",
  "totalThoughts",
  "nextThoughtNeeded",
  "mode",
] as const;

/**
 * deepthinking_core - Fundamental reasoning modes
 */
export const deepthinking_core_schema = {
  name: "deepthinking_core",
  description: "Core reasoning: inductive, deductive, abductive",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["inductive", "deductive", "abductive"],
        description: "Core reasoning mode",
      },
      // Inductive properties
      observations: {
        type: "array",
        items: { type: "string" },
        description: "Specific cases observed (inductive/abductive)",
      },
      pattern: {
        type: "string",
        description: "Identified pattern (inductive)",
      },
      generalization: {
        type: "string",
        description: "General principle formed (inductive)",
      },
      confidence: {
        type: "number",
        minimum: 0,
        maximum: 1,
        description: "Strength of inference (inductive)",
      },
      counterexamples: {
        type: "array",
        items: { type: "string" },
        description: "Known exceptions (inductive)",
      },
      sampleSize: {
        type: "integer",
        minimum: 1,
        description: "Number of observations (inductive)",
      },
      // Deductive properties
      premises: {
        type: "array",
        items: { type: "string" },
        description: "General principles (deductive)",
      },
      conclusion: {
        type: "string",
        description: "Specific conclusion (deductive)",
      },
      logicForm: {
        type: "string",
        description:
          "Logic form: modus ponens, modus tollens, etc. (deductive)",
      },
      validityCheck: {
        type: "boolean",
        description: "Is the deduction logically valid? (deductive)",
      },
      soundnessCheck: {
        type: "boolean",
        description: "Are the premises true? (deductive)",
      },
      // Abductive properties
      hypotheses: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            explanation: { type: "string" },
            score: { type: "number" },
          },
          required: ["id", "explanation"],
          additionalProperties: false,
        },
        description: "Candidate explanations (abductive)",
      },
      bestExplanation: {
        type: "object",
        properties: {
          id: { type: "string" },
          explanation: { type: "string" },
          score: { type: "number" },
        },
        required: ["id", "explanation"],
        additionalProperties: false,
        description: "Best explanation chosen (abductive)",
      },
      evidence: {
        type: "array",
        items: {
          type: "object",
          properties: {
            hypothesisId: { type: "string" },
            type: {
              type: "string",
              enum: ["supporting", "contradicting", "neutral"],
            },
            description: { type: "string" },
            strength: { type: "number", minimum: 0, maximum: 1 },
          },
          additionalProperties: false,
        },
        description: "Evidence for or against a hypothesis (abductive)",
      },
      evaluationCriteria: {
        type: "object",
        properties: {
          parsimony: { type: "number", minimum: 0, maximum: 1 },
          explanatoryPower: { type: "number", minimum: 0, maximum: 1 },
          plausibility: { type: "number", minimum: 0, maximum: 1 },
          testability: { type: "boolean" },
        },
        additionalProperties: false,
        description:
          "Scores for ranking explanations; 0.5 and true by default (abductive)",
      },
    },
    required: [...baseThoughtRequired],
    additionalProperties: false,
  },
} as const;

/**
 * A mathematical model: LaTeX and symbolic forms (mathematics, hybrid).
 */
const mathematicalModelJson = {
  type: "object",
  properties: {
    latex: { type: "string", description: "LaTeX representation" },
    symbolic: { type: "string", description: "Symbolic notation" },
    ascii: { type: "string", description: "ASCII math representation" },
  },
  required: ["latex", "symbolic"],
  additionalProperties: false,
  description: "Mathematical model representation",
} as const;

/**
 * Tensor properties (physics, hybrid).
 */
const tensorPropertiesJson = {
  type: "object",
  properties: {
    rank: {
      type: "array",
      items: { type: "integer" },
      minItems: 2,
      maxItems: 2,
      description: "Tensor rank as [contravariant, covariant]",
    },
    components: { type: "string", description: "Tensor components" },
    latex: { type: "string", description: "LaTeX representation" },
    symmetries: {
      type: "array",
      items: { type: "string" },
      description: "Symmetry properties",
    },
    invariants: {
      type: "array",
      items: { type: "string" },
      description: "Invariant quantities",
    },
    transformation: {
      type: "string",
      enum: ["covariant", "contravariant", "mixed"],
      description: "Transformation type",
    },
  },
  required: ["rank", "components", "latex", "transformation"],
  additionalProperties: false,
  description: "Tensor properties for physics calculations",
} as const;

/**
 * The physical meaning of a model (physics, hybrid).
 */
const physicalInterpretationJson = {
  type: "object",
  properties: {
    quantity: {
      type: "string",
      description: "Physical quantity being described",
    },
    units: { type: "string", description: "Units of the quantity" },
    conservationLaws: {
      type: "array",
      items: { type: "string" },
      description: "Conservation laws applicable",
    },
  },
  required: ["quantity", "units", "conservationLaws"],
  additionalProperties: false,
  description: "Physical interpretation of the model",
} as const;

/**
 * deepthinking_standard - Sequential, Shannon, Hybrid modes
 */
export const deepthinking_standard_schema = {
  name: "deepthinking_standard",
  description: "Standard workflows: sequential, shannon (5-stage), hybrid",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["sequential", "shannon", "hybrid"],
        description: "Thinking mode to use",
      },
      stage: {
        type: "string",
        enum: [
          "problem_definition",
          "constraints",
          "model",
          "proof",
          "implementation",
        ],
        description: "Shannon methodology stage (only for shannon mode)",
      },
      activeModes: {
        type: "array",
        items: { type: "string" },
        description: "Active sub-modes for hybrid mode",
      },
      buildUpon: {
        type: "array",
        items: { type: "string" },
        description: "Thought IDs this thought builds on (sequential)",
      },
      branchFromThought: {
        type: "integer",
        minimum: 1,
        description: "Thought number of the branch point (sequential)",
      },
      recheckStep: {
        type: "object",
        properties: {
          stepToRecheck: { type: "string" },
          reason: { type: "string" },
          newInformation: { type: "string" },
        },
        additionalProperties: false,
        description: "A step to check again, and why (shannon)",
      },
      confidenceFactors: {
        type: "object",
        properties: {
          dataQuality: { type: "number", minimum: 0, maximum: 1 },
          methodologyRobustness: { type: "number", minimum: 0, maximum: 1 },
          assumptionValidity: { type: "number", minimum: 0, maximum: 1 },
        },
        additionalProperties: false,
        description: "Confidence scores; derived when omitted (shannon)",
      },
      alternativeApproaches: {
        type: "array",
        items: { type: "string" },
        description: "Other approaches considered (shannon)",
      },
      knownLimitations: {
        type: "array",
        items: { type: "string" },
        description: "Known limitations (shannon)",
      },
      thoughtType: {
        type: "string",
        description: "Hybrid thought type, for example 'synthesis' (hybrid)",
      },
      problemCharacteristics: {
        type: "object",
        properties: {
          domain: { type: "string" },
          complexity: { type: "string", enum: ["low", "medium", "high"] },
          uncertainty: { type: "string", enum: ["low", "medium", "high"] },
          timeDependent: { type: "boolean" },
          multiAgent: { type: "boolean" },
          requiresProof: { type: "boolean" },
          requiresQuantification: { type: "boolean" },
          hasIncompleteInfo: { type: "boolean" },
          requiresExplanation: { type: "boolean" },
          hasAlternatives: { type: "boolean" },
        },
        additionalProperties: false,
        description:
          "Problem traits for mode choice; inferred when omitted (hybrid)",
      },
      modeContributions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            mode: { type: "string" },
            confidence: { type: "number", minimum: 0, maximum: 1 },
            insights: { type: "array", items: { type: "string" } },
            evidence: { type: "array", items: { type: "string" } },
            agreementWithOthers: { type: "number", minimum: 0, maximum: 1 },
          },
          additionalProperties: false,
        },
        description: "What each active mode contributed (hybrid)",
      },
      convergenceStatus: {
        type: "object",
        properties: {
          currentConfidence: { type: "number", minimum: 0, maximum: 1 },
          modesAgreeing: { type: "integer", minimum: 0 },
          convergenceScore: { type: "number", minimum: 0, maximum: 1 },
        },
        additionalProperties: false,
        description: "Values that replace the computed convergence (hybrid)",
      },
      synthesisStrategy: {
        type: "string",
        enum: ["parallel", "sequential", "weighted"],
        description: "How to combine the modes; parallel by default (hybrid)",
      },
      overallConfidence: {
        type: "number",
        minimum: 0,
        maximum: 1,
        description: "Replaces the computed overall confidence (hybrid)",
      },
      secondaryFeatures: {
        type: "array",
        items: { type: "string" },
        description: "Secondary features; derived when omitted (hybrid)",
      },
      switchReason: {
        type: "string",
        description: "Why the primary mode changed (hybrid)",
      },
      mathematicalModel: mathematicalModelJson,
      tensorProperties: tensorPropertiesJson,
      physicalInterpretation: physicalInterpretationJson,
    },
    required: [...baseThoughtRequired],
    additionalProperties: false,
  },
} as const;

/**
 * A cited source (mathematics `references` and `theorems[].references`).
 */
const referenceJson = {
  type: "object",
  properties: {
    type: {
      type: "string",
      enum: ["paper", "book", "arxiv", "url", "theorem"],
    },
    citation: { type: "string" },
    relevance: { type: "string" },
    url: { type: "string" },
  },
  additionalProperties: false,
} as const;

// Factories, not shared objects: withZodBounds copies bounds into the clone, and one
// shared object would take the bound of the first place it appears.
const textJson = () => ({ type: "string" }) as const;
const textListJson = () => ({ type: "array", items: textJson() }) as const;
const numberJson = () => ({ type: "number" }) as const;
const intJson = () => ({ type: "integer" }) as const;
const enumJson = (...values: string[]) =>
  ({ type: "string", enum: values }) as const;

const claimJson = () =>
  ({
    type: "object",
    properties: {
      id: textJson(),
      statement: textJson(),
      type: enumJson("fact", "value", "policy", "definition", "cause"),
      scope: enumJson("universal", "general", "particular"),
      strength: enumJson("strong", "moderate", "tentative"),
      contested: { type: "boolean" },
      latex: textJson(),
    },
    description: "Current claim (argumentation)",
  }) as const;

const conceptRelationJson = () =>
  ({
    type: "object",
    properties: {
      id: textJson(),
      fromId: textJson(),
      toId: textJson(),
      type: enumJson(
        "causes",
        "correlates",
        "contradicts",
        "supports",
        "extends",
        "refines",
        "subsumes",
      ),
      strength: numberJson(),
      evidence: textListJson(),
      description: textJson(),
    },
  }) as const;

const dataSegmentJson = () =>
  ({
    type: "object",
    properties: {
      id: textJson(),
      sourceId: textJson(),
      text: textJson(),
      startPosition: intJson(),
      endPosition: intJson(),
      context: textJson(),
      participantId: textJson(),
      codes: textListJson(),
      memos: textListJson(),
    },
  }) as const;

/**
 * Computability fields (deepthinking_mathematics). Every member is optional:
 * the handler fills the missing members of a machine, reduction and proof.
 */
const turingMachineJson = () =>
  ({
    type: "object",
    properties: {
      id: textJson(),
      name: textJson(),
      description: textJson(),
      states: textListJson(),
      inputAlphabet: textListJson(),
      tapeAlphabet: textListJson(),
      blankSymbol: textJson(),
      transitions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            fromState: textJson(),
            readSymbol: textJson(),
            toState: textJson(),
            writeSymbol: textJson(),
            direction: { type: "string", enum: ["L", "R", "S"] },
          },
          required: [
            "fromState",
            "readSymbol",
            "toState",
            "writeSymbol",
            "direction",
          ],
        },
      },
      initialState: textJson(),
      acceptStates: textListJson(),
      rejectStates: textListJson(),
      type: {
        type: "string",
        enum: ["deterministic", "nondeterministic", "multi_tape", "oracle"],
      },
      oracle: textJson(),
    },
  }) as const;

const decisionProblemJson = () =>
  ({
    type: "object",
    properties: {
      id: textJson(),
      name: textJson(),
      description: textJson(),
      inputFormat: textJson(),
      question: textJson(),
      yesInstances: textListJson(),
      noInstances: textListJson(),
      decidabilityStatus: {
        type: "string",
        enum: ["decidable", "semi_decidable", "undecidable", "unknown"],
      },
      complexityClass: textJson(),
      reducesTo: textListJson(),
      reducesFrom: textListJson(),
    },
  }) as const;

const reductionJson = () =>
  ({
    type: "object",
    properties: {
      id: textJson(),
      fromProblem: textJson(),
      toProblem: textJson(),
      type: {
        type: "string",
        enum: ["many_one", "turing", "polynomial_time", "log_space"],
      },
      reductionFunction: {
        type: "object",
        properties: {
          description: textJson(),
          inputTransformation: textJson(),
          outputInterpretation: textJson(),
          preserves: textJson(),
        },
      },
      correctnessProof: {
        type: "object",
        properties: {
          forwardDirection: textJson(),
          backwardDirection: textJson(),
        },
      },
      reductionComplexity: textJson(),
    },
  }) as const;

const diagonalizationJson = () =>
  ({
    type: "object",
    properties: {
      id: textJson(),
      enumeration: {
        type: "object",
        properties: {
          description: textJson(),
          indexSet: textJson(),
          enumeratedObjects: textJson(),
        },
      },
      diagonalConstruction: {
        type: "object",
        properties: {
          description: textJson(),
          rule: textJson(),
          resultingObject: textJson(),
        },
      },
      contradiction: {
        type: "object",
        properties: {
          assumption: textJson(),
          consequence: textJson(),
          impossibility: textJson(),
        },
      },
      pattern: {
        type: "string",
        enum: ["cantor", "turing", "godel", "rice", "custom"],
      },
      historicalNote: textJson(),
    },
  }) as const;

/**
 * deepthinking_mathematics - Mathematics, Physics, and Computability modes
 * Phase 8: Added proof decomposition fields
 * Phase 14: Added computability mode
 */
export const deepthinking_mathematics_schema = {
  name: "deepthinking_mathematics",
  description:
    "Math/physics/computability: proofs, Turing machines, decidability, tensors, LaTeX, conservation laws. Computability mode also accepts these fields, which are not listed: currentProblem, decidabilityProof.decidingMachine, decidabilityProof.reduction, decidabilityProof.diagonalization. See https://github.com/danielsimonjr/deepthinking-mcp/blob/master/docs/modes/COMPUTABILITY.md. A malformed optional field in these modes is ignored.",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["mathematics", "physics", "computability"],
        description: "Mathematical reasoning mode",
      },
      thoughtType: {
        type: "string",
        description:
          "Specific thought type for mathematics mode. Use 'proof_decomposition', 'dependency_analysis', 'consistency_check', 'gap_identification', or 'assumption_trace' for proof analysis.",
      },
      mathematicalModel: mathematicalModelJson,
      proofStrategy: {
        type: "object",
        properties: {
          type: {
            type: "string",
            enum: [
              "direct",
              "contradiction",
              "induction",
              "construction",
              "contrapositive",
            ],
            description: "Type of mathematical proof",
          },
          steps: {
            type: "array",
            items: { type: "string" },
            description: "Proof steps",
          },
          baseCase: { type: "string", description: "Base case" },
          inductiveStep: { type: "string", description: "Inductive step" },
          completeness: { type: "number", minimum: 0, maximum: 1 },
        },
        required: ["type", "steps"],
        additionalProperties: false,
        description: "Proof strategy being used",
      },
      tensorProperties: tensorPropertiesJson,
      physicalInterpretation: physicalInterpretationJson,
      // Phase 8: Proof decomposition fields
      proofSteps: {
        type: "array",
        description: "Structured proof steps for decomposition analysis",
        items: {
          type: "object",
          properties: {
            stepNumber: {
              type: "integer",
              minimum: 1,
              description: "Step number in the proof",
            },
            statement: {
              type: "string",
              description: "The statement being made",
            },
            justification: {
              type: "string",
              description: "Justification for this step",
            },
            latex: {
              type: "string",
              description: "LaTeX representation of the statement",
            },
            referencesSteps: {
              type: "array",
              items: { type: "number" },
              description: "Step numbers this step references",
            },
          },
          required: ["stepNumber", "statement"],
          additionalProperties: false,
        },
      },
      theorem: {
        type: "string",
        description: "The theorem being proved (for proof decomposition)",
      },
      hypotheses: {
        type: "array",
        items: { type: "string" },
        description: "Starting hypotheses for the proof",
      },
      analysisDepth: {
        type: "string",
        enum: ["shallow", "standard", "deep"],
        description: "Depth of proof analysis",
      },
      includeConsistencyCheck: {
        type: "boolean",
        description: "Whether to run inconsistency detection",
      },
      traceAssumptions: {
        type: "boolean",
        description: "Whether to include assumption chain analysis",
      },
      theorems: {
        type: "array",
        items: {
          type: "object",
          properties: {
            name: { type: "string" },
            statement: { type: "string" },
            hypotheses: { type: "array", items: { type: "string" } },
            conclusion: { type: "string" },
            proof: { type: "string" },
            references: { type: "array", items: referenceJson },
          },
          additionalProperties: false,
        },
        description:
          "Theorems; a proof here feeds the proof advisory (mathematics)",
      },
      logicalForm: {
        type: "object",
        properties: {
          premises: { type: "array", items: { type: "string" } },
          conclusion: { type: "string" },
          inferenceRule: { type: "string" },
          rules: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "Premises, conclusion and inference rule (mathematics)",
      },
      references: {
        type: "array",
        items: referenceJson,
        description: "Sources (mathematics)",
      },
      fieldTheoryContext: {
        type: "object",
        properties: {
          fields: { type: "array", items: { type: "string" } },
          interactions: { type: "array", items: { type: "string" } },
          symmetryGroup: { type: "string" },
          gaugeSymmetries: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "Fields, interactions and symmetry group (physics)",
      },
      // Computability fields. The Zod schema accepts more than is listed here; the
      // omitted paths are pinned in tests/unit/tools/schemas/advertised-omissions.ts.
      machines: {
        type: "array",
        items: turingMachineJson(),
        description: "Turing machines (computability)",
      },
      computationTrace: {
        type: "object",
        properties: {
          machine: textJson(),
          input: textJson(),
          steps: {
            type: "array",
            items: {
              type: "object",
              properties: {
                stepNumber: { type: "integer" },
                state: textJson(),
                tapeContents: textJson(),
                headPosition: { type: "integer" },
              },
              required: ["stepNumber", "state", "tapeContents", "headPosition"],
            },
          },
          result: {
            type: "string",
            enum: ["accept", "reject", "loop", "running"],
          },
          totalSteps: { type: "integer" },
          spaceUsed: { type: "integer" },
          isTerminating: { type: "boolean" },
          terminationReason: textJson(),
        },
        description: "Execution trace of one machine on one input",
      },
      problems: {
        type: "array",
        items: decisionProblemJson(),
      },
      reductions: {
        type: "array",
        items: reductionJson(),
      },
      reductionChain: textListJson(),
      decidabilityProof: {
        type: "object",
        properties: {
          id: textJson(),
          problem: textJson(),
          conclusion: {
            type: "string",
            enum: ["decidable", "semi_decidable", "undecidable"],
          },
          method: {
            type: "string",
            enum: [
              "direct_machine",
              "reduction",
              "diagonalization",
              "rice_theorem",
              "oracle",
            ],
          },
          knownUndecidableProblem: textJson(),
          riceApplication: {
            type: "object",
            properties: {
              property: textJson(),
              isNontrivial: { type: "boolean" },
              isSemantic: { type: "boolean" },
            },
            required: ["property", "isNontrivial", "isSemantic"],
          },
          proofSteps: textListJson(),
          keyInsights: textListJson(),
        },
      },
      diagonalization: diagonalizationJson(),
      complexityAnalysis: {
        type: "object",
        properties: {
          id: textJson(),
          problem: textJson(),
          timeComplexity: {
            type: "object",
            properties: {
              upperBound: textJson(),
              lowerBound: textJson(),
              tightBound: textJson(),
              worstCase: textJson(),
              averageCase: textJson(),
              bestCase: textJson(),
            },
            required: ["upperBound"],
          },
          spaceComplexity: {
            type: "object",
            properties: {
              upperBound: textJson(),
              lowerBound: textJson(),
              tightBound: textJson(),
            },
            required: ["upperBound"],
          },
          complexityClass: textJson(),
          classJustification: textJson(),
          hardnessResults: {
            type: "object",
            properties: {
              hardFor: textJson(),
              completeFor: textJson(),
              reductionUsed: textJson(),
            },
            required: ["hardFor"],
          },
          openQuestions: textListJson(),
        },
      },
      oracleAnalysis: {
        type: "object",
        properties: {
          id: textJson(),
          baseClass: textJson(),
          oracle: textJson(),
          resultingClass: textJson(),
          relativizedResults: {
            type: "array",
            items: {
              type: "object",
              properties: {
                statement: textJson(),
                holdsRelativeTo: textListJson(),
                failsRelativeTo: textListJson(),
              },
              required: ["statement"],
            },
          },
          separationOracles: textListJson(),
          collapseOracles: textListJson(),
        },
      },
      classicProblems: {
        type: "array",
        items: {
          type: "string",
          enum: [
            "halting_problem",
            "acceptance_problem",
            "emptiness_problem",
            "equivalence_problem",
            "regularity_problem",
            "ambiguity_problem",
            "post_correspondence",
            "hilberts_tenth",
          ],
        },
      },
      keyInsight: textJson(),
    },
    required: [...baseThoughtRequired],
    // Open on purpose: the Zod schema accepts fields that this schema does not list (see the tool description).
  },
} as const;

/**
 * deepthinking_temporal - Temporal and Historical reasoning
 * v9.1.0: Added historical mode for historical analysis
 */
export const deepthinking_temporal_schema = {
  name: "deepthinking_temporal",
  description:
    "Temporal: timelines, Allen intervals, event sequencing, historical analysis",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["temporal", "historical"],
        description: "Temporal or historical reasoning mode",
      },
      // Historical-specific properties
      thoughtType: {
        type: "string",
        enum: [
          "event_analysis",
          "source_evaluation",
          "pattern_identification",
          "causal_chain",
          "periodization",
        ],
        description: "Type of historical analysis (historical mode only)",
      },
      historicalEvents: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            date: {
              oneOf: [
                { type: "string" },
                {
                  type: "object",
                  properties: {
                    start: { type: "string" },
                    end: { type: "string" },
                    precision: {
                      type: "string",
                      enum: [
                        "exact",
                        "approximate",
                        "century",
                        "decade",
                        "year",
                        "month",
                        "day",
                      ],
                    },
                  },
                  required: ["start", "end"],
                },
              ],
            },
            location: { type: "string" },
            description: { type: "string" },
            actors: {
              type: "array",
              items: { type: "string" },
              description: "Actor IDs involved",
            },
            causes: {
              type: "array",
              items: { type: "string" },
              description: "Cause event IDs",
            },
            effects: {
              type: "array",
              items: { type: "string" },
              description: "Effect event IDs",
            },
            significance: {
              type: "string",
              enum: ["minor", "moderate", "major", "transformative"],
            },
            sources: {
              type: "array",
              items: { type: "string" },
              description: "Source IDs",
            },
            tags: { type: "array", items: { type: "string" } },
          },
          required: ["id", "name", "date", "significance"],
        },
        description: "Historical events for analysis (historical mode)",
      },
      historicalSources: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            title: { type: "string" },
            type: {
              type: "string",
              enum: ["primary", "secondary", "tertiary"],
            },
            subtype: {
              type: "string",
              enum: [
                "document",
                "artifact",
                "oral",
                "visual",
                "archaeological",
                "statistical",
              ],
            },
            author: { type: "string" },
            date: { type: "string" },
            reliability: {
              type: "number",
              minimum: 0,
              maximum: 1,
              description: "Reliability score 0-1",
            },
            bias: {
              type: "object",
              properties: {
                type: {
                  type: "string",
                  enum: [
                    "political",
                    "religious",
                    "cultural",
                    "economic",
                    "nationalistic",
                    "ideological",
                    "personal",
                  ],
                },
                direction: { type: "string" },
                severity: { type: "number", minimum: 0, maximum: 1 },
              },
              required: ["type"],
            },
            corroboratedBy: {
              type: "array",
              items: { type: "string" },
              description: "Corroborating source IDs",
            },
            contradictedBy: {
              type: "array",
              items: { type: "string" },
              description: "Contradicting source IDs",
            },
          },
          required: ["id", "title", "type", "reliability"],
        },
        description: "Historical sources for evaluation (historical mode)",
      },
      periods: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            startDate: { type: "string" },
            endDate: { type: "string" },
            characteristics: { type: "array", items: { type: "string" } },
            keyEvents: {
              type: "array",
              items: { type: "string" },
              description: "Key event IDs",
            },
            keyActors: {
              type: "array",
              items: { type: "string" },
              description: "Key actor IDs",
            },
            themes: { type: "array", items: { type: "string" } },
          },
          required: ["id", "name", "startDate", "endDate", "characteristics"],
        },
        description: "Historical periods for periodization (historical mode)",
      },
      causalChains: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            links: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  cause: { type: "string", description: "Cause event ID" },
                  effect: { type: "string", description: "Effect event ID" },
                  mechanism: { type: "string" },
                  confidence: { type: "number", minimum: 0, maximum: 1 },
                  evidence: {
                    type: "array",
                    items: { type: "string" },
                    description: "Evidence source IDs",
                  },
                },
                required: ["cause", "effect", "confidence"],
              },
            },
            confidence: {
              type: "number",
              minimum: 0,
              maximum: 1,
              description: "Aggregate chain confidence",
            },
            alternativeExplanations: {
              type: "array",
              items: { type: "string" },
            },
          },
          required: ["id", "name", "links", "confidence"],
        },
        description: "Causal chains for historical analysis (historical mode)",
      },
      actors: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            type: {
              type: "string",
              enum: [
                "individual",
                "group",
                "institution",
                "nation",
                "movement",
                "class",
              ],
            },
            period: { type: "string", description: "Period ID" },
            roles: { type: "array", items: { type: "string" } },
            motivations: { type: "array", items: { type: "string" } },
            relationships: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  actorId: { type: "string" },
                  type: {
                    type: "string",
                    enum: [
                      "ally",
                      "rival",
                      "subordinate",
                      "superior",
                      "colleague",
                      "influenced_by",
                      "mentor",
                      "successor",
                    ],
                  },
                  description: { type: "string" },
                },
                required: ["actorId", "type"],
              },
            },
            significance: {
              type: "string",
              enum: ["minor", "moderate", "major", "transformative"],
            },
          },
          required: ["id", "name", "type"],
        },
        description: "Historical actors (historical mode)",
      },
      historiographicalSchool: {
        type: "string",
        description:
          "Historiographical school of thought (e.g., Annales, Marxist, Postmodern)",
      },
      patterns: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            type: {
              type: "string",
              enum: [
                "cyclical",
                "linear",
                "dialectical",
                "contingent",
                "structural",
              ],
            },
            instances: { type: "array", items: { type: "string" } },
            description: { type: "string" },
            confidence: { type: "number", minimum: 0, maximum: 1 },
            counterexamples: { type: "array", items: { type: "string" } },
          },
          required: [
            "id",
            "name",
            "type",
            "instances",
            "description",
            "confidence",
          ],
          additionalProperties: false,
        },
        description:
          "Patterns across events; replaces auto-detection (historical mode)",
      },
      interpretations: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            claim: { type: "string" },
            school: { type: "string" },
            evidence: { type: "array", items: { type: "string" } },
            counterarguments: { type: "array", items: { type: "string" } },
            confidence: { type: "number", minimum: 0, maximum: 1 },
            methodology: { type: "string" },
          },
          required: ["id", "claim", "evidence", "confidence"],
          additionalProperties: false,
        },
        description: "Interpretations with their source IDs (historical mode)",
      },
      methodology: {
        type: "object",
        properties: {
          approach: {
            type: "string",
            enum: [
              "empiricist",
              "interpretive",
              "critical",
              "postmodern",
              "marxist",
              "annales",
              "microhistory",
              "quantitative",
            ],
          },
          techniques: { type: "array", items: { type: "string" } },
          limitations: { type: "array", items: { type: "string" } },
          strengths: { type: "array", items: { type: "string" } },
        },
        required: ["approach", "techniques", "limitations", "strengths"],
        additionalProperties: false,
        description: "Historiographical method (historical mode)",
      },
      timeline: {
        type: "object",
        properties: {
          id: { type: "string", description: "Timeline ID" },
          name: { type: "string", description: "Timeline name" },
          timeUnit: {
            type: "string",
            enum: [
              "milliseconds",
              "seconds",
              "minutes",
              "hours",
              "days",
              "months",
              "years",
            ],
            description: "Time unit",
          },
          events: {
            type: "array",
            items: { type: "string" },
            description: "Event IDs in this timeline",
          },
          startTime: {
            type: "number",
            description: "Timeline start time (optional)",
          },
          endTime: {
            type: "number",
            description: "Timeline end time (optional)",
          },
        },
        required: ["id", "name", "timeUnit", "events"],
        additionalProperties: false,
        description: "Timeline definition",
      },
      events: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            timestamp: {
              type: "number",
              description: "Event timestamp as number",
            },
            type: {
              type: "string",
              enum: ["instant", "interval"],
              description: "Event type",
            },
            duration: {
              type: "number",
              description: "Event duration (optional)",
            },
            properties: {
              type: "object",
              additionalProperties: {
                type: ["string", "number", "boolean", "null", "array"],
                items: { type: ["string", "number", "boolean", "null"] },
              },
              description:
                "Additional event properties: each value is text, a number, a boolean, null, or a list of those",
            },
          },
          required: ["id", "name", "description", "timestamp", "type"],
          additionalProperties: false,
        },
        description: "Temporal events",
      },
      constraints: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            type: {
              type: "string",
              enum: [
                "before",
                "after",
                "during",
                "overlaps",
                "meets",
                "starts",
                "finishes",
                "equals",
              ],
              description: "Constraint type",
            },
            subject: { type: "string", description: "Subject event ID" },
            object: { type: "string", description: "Object event ID" },
            confidence: {
              type: "number",
              minimum: 0,
              maximum: 1,
              description: "Confidence in constraint",
            },
          },
          required: ["id", "type", "subject", "object", "confidence"],
          additionalProperties: false,
        },
        description: "Temporal constraints",
      },
      intervals: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            start: { type: "number", description: "Interval start" },
            end: { type: "number", description: "Interval end" },
            contains: {
              type: "array",
              items: { type: "string" },
              description: "Event IDs contained in this interval",
            },
            overlaps: {
              type: "array",
              items: { type: "string" },
              description: "Interval IDs that overlap",
            },
          },
          required: ["id", "name", "start", "end"],
          additionalProperties: false,
        },
        description: "Temporal intervals",
      },
      relations: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            from: { type: "string", description: "Source event ID" },
            to: { type: "string", description: "Target event ID" },
            relationType: {
              type: "string",
              enum: [
                "before",
                "after",
                "during",
                "overlaps",
                "meets",
                "starts",
                "finishes",
                "equals",
                "causes",
              ],
              description: "Relation type (Allen's interval algebra)",
            },
            strength: {
              type: "number",
              minimum: 0,
              maximum: 1,
              description: "Relation strength",
            },
            delay: { type: "number", description: "Temporal delay (optional)" },
          },
          required: ["id", "from", "to", "relationType", "strength"],
          additionalProperties: false,
        },
        description: "Temporal relations between events",
      },
    },
    required: [...baseThoughtRequired],
    additionalProperties: false,
  },
} as const;

/**
 * A Dempster-Shafer belief function (evidential `beliefFunctions` and `combinedBelief`).
 */
const beliefFunctionJson = {
  type: "object",
  properties: {
    id: { type: "string" },
    source: { type: "string" },
    massAssignments: {
      type: "array",
      items: {
        type: "object",
        properties: {
          hypothesisSet: { type: "array", items: { type: "string" } },
          mass: { type: "number", minimum: 0, maximum: 1 },
          justification: { type: "string" },
        },
        additionalProperties: false,
      },
    },
    conflictMass: { type: "number", minimum: 0, maximum: 1 },
  },
  additionalProperties: false,
} as const;

/**
 * deepthinking_probabilistic - Bayesian and Evidential reasoning
 */
export const deepthinking_probabilistic_schema = {
  name: "deepthinking_probabilistic",
  description:
    "Probabilistic: Bayesian updates, Dempster-Shafer belief, stochastic processes (Markov chains, Monte Carlo)",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["bayesian", "evidential", "stochastic"],
        description: "Probabilistic reasoning mode",
      },
      thoughtType: {
        type: "string",
        description:
          "Step within the mode. Stochastic: 'process_definition', 'transition_analysis', 'steady_state_analysis', 'random_variable_definition', 'monte_carlo_simulation', 'convergence_analysis', 'hitting_time_analysis'. An unrecognised value is accepted with a warning.",
      },
      priorProbability: {
        type: "number",
        minimum: 0,
        maximum: 1,
        description: "Prior probability before evidence",
      },
      likelihood: {
        type: "number",
        minimum: 0,
        maximum: 1,
        description: "Likelihood of evidence given hypothesis",
      },
      posteriorProbability: {
        type: "number",
        minimum: 0,
        maximum: 1,
        description: "Posterior probability after evidence",
      },
      evidence: {
        type: "array",
        items: {
          anyOf: [
            { type: "string" },
            {
              type: "object",
              properties: {
                id: { type: "string" },
                description: { type: "string" },
                source: { type: "string" },
                likelihoodGivenHypothesis: {
                  type: "number",
                  minimum: 0,
                  maximum: 1,
                },
                likelihoodGivenNotHypothesis: {
                  type: "number",
                  minimum: 0,
                  maximum: 1,
                },
                reliability: { type: "number", minimum: 0, maximum: 1 },
                timestamp: { anyOf: [{ type: "string" }, { type: "number" }] },
                supports: { type: "array", items: { type: "string" } },
                contradicts: { type: "array", items: { type: "string" } },
              },
              required: ["id"],
              additionalProperties: false,
            },
          ],
        },
        description:
          "Evidence considered: ids, or objects with likelihoods or reliability",
      },
      hypotheses: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            description: { type: "string" },
            probability: { type: "number", minimum: 0, maximum: 1 },
          },
          required: ["id", "description"],
          additionalProperties: false,
        },
        description: "Hypotheses under consideration",
      },
      frameOfDiscernment: {
        type: "array",
        items: { type: "string" },
        description: "Frame of discernment for Dempster-Shafer theory",
      },
      massFunction: {
        type: "object",
        additionalProperties: { type: "number", minimum: 0, maximum: 1 },
        description: "Mass function assignments",
      },
      beliefFunction: {
        type: "object",
        additionalProperties: { type: "number", minimum: 0, maximum: 1 },
        description: "Belief function values",
      },
      plausibilityFunction: {
        type: "object",
        additionalProperties: { type: "number", minimum: 0, maximum: 1 },
        description: "Plausibility function values",
      },
      // --- Stochastic mode (v9.3.4) ---
      processType: {
        type: "string",
        description:
          "Kind of stochastic process: 'discrete_time', 'continuous_time', 'random_walk', 'birth_death' or 'queueing'. An unrecognised value is accepted with a warning.",
      },
      stepCount: {
        type: "integer",
        minimum: 0,
        description: "Current step index in the process",
      },
      currentState: {
        type: "string",
        description: "ID of the state the process currently occupies",
      },
      stateHistory: {
        type: "array",
        items: { type: "string" },
        description: "IDs of the states visited so far, in order",
      },
      markovChain: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          states: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                name: { type: "string" },
                description: { type: "string" },
                probability: { type: "number", minimum: 0, maximum: 1 },
                isAbsorbing: { type: "boolean" },
                isTransient: { type: "boolean" },
              },
              additionalProperties: false,
            },
            description: "States of the chain",
          },
          transitions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                fromState: { type: "string" },
                toState: { type: "string" },
                probability: { type: "number", minimum: 0, maximum: 1 },
                condition: { type: "string" },
              },
              additionalProperties: false,
            },
            description:
              "Transitions between states. Outgoing probabilities from a state should sum to 1; they are warned about, not rejected.",
          },
          initialDistribution: {
            type: "object",
            additionalProperties: { type: "number" },
            description: "Initial probability per state ID; should sum to 1",
          },
          isIrreducible: { type: "boolean" },
          isErgodic: { type: "boolean" },
          period: { type: "integer", minimum: 1 },
        },
        additionalProperties: false,
        description: "Markov chain under analysis",
      },
      randomVariables: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            distribution: {
              type: "string",
              description:
                "'uniform', 'normal', 'exponential', 'poisson', 'binomial', 'geometric', 'bernoulli' or 'custom'",
            },
            parameters: {
              type: "object",
              additionalProperties: { type: "number" },
              description: "Distribution parameters, e.g. { mu: 0, sigma: 1 }",
            },
            samples: {
              type: "array",
              items: { type: "number" },
              description:
                "Observed draws. When present these override the declared distribution for the computed moments.",
            },
            expectedValue: { type: "number" },
            variance: { type: "number" },
          },
          additionalProperties: false,
        },
        description: "Random variables in the model",
      },
      simulations: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            iterations: { type: "integer", minimum: 0 },
            mean: { type: "number" },
            variance: { type: "number" },
            confidenceInterval: {
              type: "array",
              items: { type: "number" },
              minItems: 2,
              maxItems: 2,
              description: "[lower, upper]; derived from samples if omitted",
            },
            samples: {
              type: "array",
              items: { type: "number" },
            },
          },
          additionalProperties: false,
        },
        description: "Monte Carlo simulation results",
      },
      simulationResults: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            iterations: { type: "integer", minimum: 0 },
            mean: { type: "number" },
            variance: { type: "number" },
            confidenceInterval: {
              type: "array",
              items: { type: "number" },
              minItems: 2,
              maxItems: 2,
              description: "[lower, upper]; derived from samples if omitted",
            },
            samples: {
              type: "array",
              items: { type: "number" },
            },
          },
          additionalProperties: false,
        },
        description:
          "Alias for `simulations`. Both are accepted; this is the form checked for a too-low iteration count.",
      },
      hypothesis: {
        type: "object",
        properties: {
          id: { type: "string" },
          statement: { type: "string" },
          alternatives: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "The hypothesis; the thought text by default (bayesian)",
      },
      priorJustification: {
        type: "string",
        description: "Why this prior (bayesian)",
      },
      likelihoodDescription: {
        type: "string",
        description: "What the likelihood measures (bayesian)",
      },
      sensitivity: {
        type: "object",
        properties: {
          priorRange: {
            type: "array",
            items: { type: "number" },
            minItems: 2,
            maxItems: 2,
          },
          posteriorRange: {
            type: "array",
            items: { type: "number" },
            minItems: 2,
            maxItems: 2,
          },
        },
        additionalProperties: false,
        description: "Prior and posterior ranges (bayesian)",
      },
      beliefFunctions: {
        type: "array",
        items: beliefFunctionJson,
        description:
          "Belief functions; massFunction fills one when empty (evidential)",
      },
      combinedBelief: {
        ...beliefFunctionJson,
        description: "The combined belief function (evidential)",
      },
      plausibility: {
        type: "object",
        properties: {
          id: { type: "string" },
          assignments: {
            type: "array",
            items: {
              type: "object",
              properties: {
                hypothesisSet: { type: "array", items: { type: "string" } },
                plausibility: { type: "number", minimum: 0, maximum: 1 },
                belief: { type: "number", minimum: 0, maximum: 1 },
                uncertaintyInterval: {
                  type: "array",
                  items: { type: "number" },
                  minItems: 2,
                  maxItems: 2,
                },
              },
              additionalProperties: false,
            },
          },
        },
        additionalProperties: false,
        description: "Plausibility per hypothesis set (evidential)",
      },
      decisions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            selectedHypothesis: { type: "array", items: { type: "string" } },
            confidence: { type: "number", minimum: 0, maximum: 1 },
            reasoning: { type: "string" },
            alternatives: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  hypothesis: { type: "array", items: { type: "string" } },
                  expectedUtility: { type: "number" },
                  risk: { type: "number" },
                },
                additionalProperties: false,
              },
            },
          },
          additionalProperties: false,
        },
        description: "Decisions taken from the beliefs (evidential)",
      },
    },
    required: [...baseThoughtRequired],
    additionalProperties: false,
  },
} as const;

/** A condition of a scenario (counterfactual). */
const conditionJson = {
  type: "object",
  properties: {
    factor: { type: "string" },
    value: { type: "string" },
    isIntervention: { type: "boolean" },
  },
  additionalProperties: false,
} as const;

/** An outcome of a scenario (counterfactual). */
const outcomeJson = {
  type: "object",
  properties: {
    description: { type: "string" },
    impact: { type: "string", enum: ["positive", "negative", "neutral"] },
    magnitude: { type: "number", minimum: 0, maximum: 1 },
  },
  additionalProperties: false,
} as const;

/** An actual or counterfactual scenario. */
const scenarioJson = {
  type: "object",
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    description: { type: "string" },
    conditions: { type: "array", items: conditionJson },
    outcomes: { type: "array", items: outcomeJson },
    likelihood: { type: "number", minimum: 0, maximum: 1 },
  },
  additionalProperties: false,
} as const;

/**
 * deepthinking_causal - Causal and Counterfactual reasoning
 */
export const deepthinking_causal_schema = {
  name: "deepthinking_causal",
  description: "Causal: graphs, counterfactuals (abductive moved to core)",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["causal", "counterfactual"],
        description: "Causal reasoning mode",
      },
      nodes: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            type: {
              type: "string",
              enum: ["cause", "effect", "mediator", "confounder"],
              description: "Role of the node in the causal graph",
            },
          },
          required: ["id", "name"],
          additionalProperties: false,
        },
        description: "Nodes in the causal graph",
      },
      edges: {
        type: "array",
        items: {
          type: "object",
          properties: {
            from: { type: "string" },
            to: { type: "string" },
            strength: { type: "number", minimum: 0, maximum: 1 },
            confidence: { type: "number", minimum: 0, maximum: 1 },
            type: { type: "string" },
          },
          required: ["from", "to"],
          additionalProperties: false,
        },
        description: "Causal edges in the graph",
      },
      causalGraph: {
        type: "object",
        properties: {
          nodes: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                name: { type: "string" },
                description: { type: "string" },
                type: {
                  type: "string",
                  enum: ["cause", "effect", "mediator", "confounder"],
                  description: "Role of the node in the causal graph",
                },
              },
              required: ["id", "name"],
              additionalProperties: false,
            },
          },
          edges: {
            type: "array",
            items: {
              type: "object",
              properties: {
                from: { type: "string" },
                to: { type: "string" },
                strength: { type: "number", minimum: 0, maximum: 1 },
                confidence: { type: "number", minimum: 0, maximum: 1 },
                type: { type: "string" },
              },
              required: ["from", "to"],
              additionalProperties: false,
            },
          },
        },
        required: ["nodes", "edges"],
        additionalProperties: false,
        description:
          "Causal graph in nested form; equivalent to the top-level nodes/edges pair",
      },
      interventions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            node: { type: "string" },
            value: { type: "string" },
            effect: { type: "string" },
          },
          required: ["node"],
          additionalProperties: false,
        },
        description: "Interventions applied to the causal graph",
      },
      counterfactual: {
        type: "object",
        properties: {
          actual: { type: "string" },
          hypothetical: { type: "string" },
          consequence: { type: "string" },
        },
        additionalProperties: false,
        description: "Counterfactual scenario",
      },
      observations: {
        type: "array",
        items: { type: "string" },
        description: "Observed phenomena for abductive reasoning",
      },
      explanations: {
        type: "array",
        items: {
          type: "object",
          properties: {
            hypothesis: { type: "string" },
            plausibility: { type: "number", minimum: 0, maximum: 1 },
          },
          required: ["hypothesis"],
          additionalProperties: false,
        },
        description: "Candidate explanations",
      },
      thoughtType: {
        type: "string",
        description:
          "Thought type; an unknown value becomes problem_definition (causal)",
      },
      mechanisms: {
        type: "array",
        items: {
          type: "object",
          properties: {
            from: { type: "string" },
            to: { type: "string" },
            description: { type: "string" },
            type: { type: "string", enum: ["direct", "indirect", "feedback"] },
          },
          additionalProperties: false,
        },
        description: "Causal mechanisms between nodes (causal)",
      },
      confounders: {
        type: "array",
        items: {
          type: "object",
          properties: {
            nodeId: { type: "string" },
            affects: { type: "array", items: { type: "string" } },
            description: { type: "string" },
          },
          additionalProperties: false,
        },
        description: "Confounders and the nodes they affect (causal)",
      },
      actual: {
        ...scenarioJson,
        description:
          "The actual scenario; replaces actualConditions and actualOutcomes (counterfactual)",
      },
      actualConditions: {
        type: "array",
        items: conditionJson,
        description: "Conditions of the actual scenario (counterfactual)",
      },
      actualOutcomes: {
        type: "array",
        items: outcomeJson,
        description: "Outcomes of the actual scenario (counterfactual)",
      },
      counterfactuals: {
        type: "array",
        items: scenarioJson,
        description: "Alternative scenarios (counterfactual)",
      },
      comparison: {
        type: "object",
        properties: {
          differences: {
            type: "array",
            items: {
              type: "object",
              properties: {
                aspect: { type: "string" },
                actual: { type: "string" },
                counterfactual: { type: "string" },
              },
              additionalProperties: false,
            },
          },
          insights: { type: "array", items: { type: "string" } },
          lessons: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "Differences, insights and lessons (counterfactual)",
      },
      interventionPoint: {
        type: "object",
        properties: {
          description: { type: "string" },
          timing: { type: "string" },
          feasibility: { type: "number", minimum: 0, maximum: 1 },
          expectedImpact: { type: "number", minimum: 0, maximum: 1 },
        },
        additionalProperties: false,
        description:
          "Where to intervene; 0.5 scores by default (counterfactual)",
      },
      causalChains: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            events: { type: "array", items: { type: "string" } },
            branchingPoint: { type: "string" },
            divergence: { type: "string" },
          },
          additionalProperties: false,
        },
        description: "Event chains and where they diverge (counterfactual)",
      },
    },
    required: [...baseThoughtRequired],
    additionalProperties: false,
  },
} as const;

/** The value of one coalition in a cooperative game (gametheory). */
const coalitionValueJson = {
  type: "object",
  properties: {
    coalition: { type: "array", items: { type: "string" } },
    value: { type: "number" },
    formationReason: { type: "string" },
  },
  additionalProperties: false,
} as const;

/**
 * deepthinking_strategic - Game Theory and Optimization
 */
export const deepthinking_strategic_schema = {
  name: "deepthinking_strategic",
  description:
    "Strategic: game theory, Nash equilibria, optimization, constraint satisfaction (CSP)",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["gametheory", "optimization", "constraint"],
        description: "Strategic reasoning mode",
      },
      thoughtType: {
        type: "string",
        description:
          "Step within the mode. Constraint: 'problem_formulation', 'variable_definition', 'constraint_definition', 'domain_reduction', 'arc_consistency', 'propagation', 'solution_search', 'backtracking', 'feasibility_check'. An unrecognised value is accepted with a warning.",
      },
      players: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            isRational: {
              type: "boolean",
              description: "Whether player is rational",
            },
            availableStrategies: {
              type: "array",
              items: { type: "string" },
              description: "Strategy IDs available to this player",
            },
            role: { type: "string", description: "Player's role in the game" },
          },
          required: ["id", "name", "isRational", "availableStrategies"],
          additionalProperties: false,
        },
        description: "Players in the game",
      },
      strategies: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            playerId: {
              type: "string",
              description: "ID of the player using this strategy",
            },
            name: { type: "string", description: "Strategy name" },
            description: {
              type: "string",
              description: "Strategy description",
            },
            isPure: {
              type: "boolean",
              description: "Whether this is a pure strategy",
            },
            probability: {
              type: "number",
              minimum: 0,
              maximum: 1,
              description: "Probability for mixed strategies",
            },
          },
          required: ["id", "playerId", "name", "description", "isPure"],
          additionalProperties: false,
        },
        description: "Available strategies",
      },
      payoffMatrix: {
        type: "object",
        properties: {
          players: {
            type: "array",
            items: { type: "string" },
            description: "Player IDs in the matrix",
          },
          dimensions: {
            type: "array",
            items: { type: "number" },
            description: "Dimensions of the payoff matrix",
          },
          payoffs: {
            type: "array",
            items: {
              type: "object",
              properties: {
                strategyProfile: {
                  type: "array",
                  items: { type: "string" },
                  description: "Strategy IDs for this profile",
                },
                payoffs: {
                  type: "array",
                  items: { type: "number" },
                  description: "Payoff values for each player",
                },
              },
              required: ["strategyProfile", "payoffs"],
              additionalProperties: false,
            },
            description: "Payoff entries",
          },
        },
        required: ["players", "dimensions", "payoffs"],
        additionalProperties: false,
        description: "Payoff matrix for the game",
      },
      objectiveFunction: {
        type: "string",
        description: "Function to optimize",
      },
      constraints: {
        type: "array",
        items: { type: "string" },
        description: "Optimization constraints",
      },
      optimizationMethod: {
        type: "string",
        description: "Method used for optimization",
      },
      solution: {
        type: "object",
        properties: {
          value: { type: "string" },
          variables: {
            type: "object",
            additionalProperties: { type: "number" },
          },
        },
        additionalProperties: false,
        description: "Optimization solution",
      },
      // --- Constraint satisfaction mode (v9.3.4) ---
      variables: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            domain: {
              type: "array",
              items: { type: ["string", "number"] },
              description: "Values the variable may take",
            },
            currentValue: { type: ["string", "number"] },
            domainReduced: { type: "boolean" },
            assignedAt: { type: "integer", minimum: 0 },
          },
          additionalProperties: false,
        },
        description: "CSP decision variables",
      },
      cspConstraints: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            type: {
              type: "string",
              description:
                "'unary', 'binary', 'n_ary' or 'global'. Inferred from arity when omitted; an unrecognised value falls back to 'binary'.",
            },
            variables: {
              type: "array",
              items: { type: "string" },
              description: "IDs of the variables this constraint relates",
            },
            expression: { type: "string" },
            satisfied: { type: "boolean" },
            priority: {
              type: "string",
              description: "'required', 'soft' or 'preference'",
            },
            weight: { type: "number" },
          },
          additionalProperties: false,
        },
        description:
          "CSP constraints. Named `cspConstraints` because `constraints` is already the optimization mode's array of strings. Send this one for mode 'constraint' and do NOT send `constraints` in the same call: `constraints` takes precedence in the handler, so its strings would be read as constraint objects.",
      },
      currentAssignments: {
        type: "object",
        additionalProperties: { type: ["string", "number"] },
        description: "Value currently assigned to each variable ID",
      },
      assignmentHistory: {
        type: "array",
        items: {
          type: "object",
          properties: {
            variableId: { type: "string" },
            value: { type: ["string", "number"] },
            step: { type: "integer", minimum: 0 },
            backtracked: { type: "boolean" },
          },
          additionalProperties: false,
        },
        description: "Search trace: one entry per assignment or backtrack",
      },
      arcs: {
        type: "array",
        items: {
          type: "object",
          properties: {
            from: { type: "string" },
            to: { type: "string" },
            constraintId: { type: "string" },
          },
          additionalProperties: false,
        },
        description:
          "Arcs of the constraint graph. Derived from variables and constraints when omitted.",
      },
      backtracks: {
        type: "integer",
        minimum: 0,
        description: "Number of backtracks performed so far",
      },
      searchStep: {
        type: "integer",
        minimum: 0,
        description: "Current search step",
      },
      isArcConsistent: {
        type: "boolean",
        description:
          "Whether the problem is arc consistent; computed if omitted",
      },
      solutionStatus: {
        type: "string",
        description: "'searching', 'found', 'infeasible' or 'timeout'",
      },
      solutionCount: {
        type: "integer",
        minimum: 0,
        description: "Number of solutions found so far",
      },
      game: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          description: { type: "string" },
          type: {
            type: "string",
            enum: [
              "normal_form",
              "extensive_form",
              "cooperative",
              "non_cooperative",
            ],
          },
          numPlayers: { type: "integer", minimum: 1 },
          isZeroSum: { type: "boolean" },
          isPerfectInformation: { type: "boolean" },
        },
        additionalProperties: false,
        description: "The game (gametheory)",
      },
      nashEquilibria: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            strategyProfile: { type: "array", items: { type: "string" } },
            payoffs: { type: "array", items: { type: "number" } },
            type: { type: "string", enum: ["pure", "mixed"] },
            isStrict: { type: "boolean" },
            stability: { type: "number", minimum: 0, maximum: 1 },
            formula: { type: "string" },
          },
          additionalProperties: false,
        },
        description:
          "Equilibria; computed from the payoff matrix when omitted (gametheory)",
      },
      dominantStrategies: {
        type: "array",
        items: {
          type: "object",
          properties: {
            playerId: { type: "string" },
            strategyId: { type: "string" },
            type: {
              type: "string",
              enum: ["strictly_dominant", "weakly_dominant"],
            },
            dominatesStrategies: { type: "array", items: { type: "string" } },
            justification: { type: "string" },
            formula: { type: "string" },
          },
          additionalProperties: false,
        },
        description: "Dominant strategies; computed when omitted (gametheory)",
      },
      gameTree: {
        type: "object",
        properties: {
          rootNode: { type: "string" },
          nodes: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                type: {
                  type: "string",
                  enum: ["decision", "chance", "terminal"],
                },
                playerId: { type: "string" },
                parentNode: { type: "string" },
                childNodes: { type: "array", items: { type: "string" } },
                action: { type: "string" },
                probability: { type: "number", minimum: 0, maximum: 1 },
                payoffs: { type: "array", items: { type: "number" } },
              },
              additionalProperties: false,
            },
          },
          informationSets: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                playerId: { type: "string" },
                nodes: { type: "array", items: { type: "string" } },
                availableActions: { type: "array", items: { type: "string" } },
              },
              additionalProperties: false,
            },
          },
        },
        additionalProperties: false,
        description: "Extensive-form game tree (gametheory)",
      },
      minimaxAnalysis: {
        type: "object",
        properties: {
          gameValue: { type: "number" },
          maximin: { type: "number" },
          minimax: { type: "number" },
          hasSaddlePoint: { type: "boolean" },
          saddlePoint: {
            type: "array",
            items: { type: "number" },
            minItems: 2,
            maxItems: 2,
          },
          optimalRowStrategy: { type: "array", items: { type: "number" } },
          optimalColumnStrategy: { type: "array", items: { type: "number" } },
          solutionMethod: {
            type: "string",
            enum: [
              "linear_programming",
              "lemke_howson",
              "iterative",
              "analytical",
            ],
          },
          securityLevels: {
            type: "object",
            properties: {
              rowPlayer: { type: "number" },
              columnPlayer: { type: "number" },
            },
            additionalProperties: false,
          },
        },
        additionalProperties: false,
        description: "Zero-sum minimax result (gametheory)",
      },
      cooperativeGame: {
        type: "object",
        properties: {
          id: { type: "string" },
          players: { type: "array", items: { type: "string" } },
          characteristicFunction: { type: "array", items: coalitionValueJson },
          isSuperadditive: { type: "boolean" },
          isConvex: { type: "boolean" },
          hasNonEmptyCore: { type: "boolean" },
          shapleyValues: {
            type: "object",
            additionalProperties: { type: "number" },
          },
          nucleolus: { type: "array", items: { type: "number" } },
          banzhafIndex: {
            type: "object",
            additionalProperties: { type: "number" },
          },
          description: { type: "string" },
        },
        additionalProperties: false,
        description: "Cooperative game (gametheory)",
      },
      coalitionAnalysis: {
        type: "object",
        properties: {
          grandCoalition: {
            type: "object",
            properties: {
              players: { type: "array", items: { type: "string" } },
              value: { type: "number" },
            },
            additionalProperties: false,
          },
          coalitions: { type: "array", items: coalitionValueJson },
          vetoPlayers: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "Coalitions and veto players (gametheory)",
      },
      problem: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          description: { type: "string" },
          type: {
            type: "string",
            enum: [
              "linear",
              "nonlinear",
              "integer",
              "mixed_integer",
              "constraint_satisfaction",
              "multi_objective",
            ],
          },
          approach: {
            type: "string",
            enum: ["exact", "heuristic", "metaheuristic", "approximation"],
          },
          complexity: { type: "string" },
        },
        additionalProperties: false,
        description: "The problem; type linear by default (optimization)",
      },
      objectives: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            type: { type: "string", enum: ["minimize", "maximize"] },
            formula: { type: "string" },
            variables: { type: "array", items: { type: "string" } },
            weight: { type: "number", minimum: 0, maximum: 1 },
          },
          additionalProperties: false,
        },
        description: "Objectives; minimize by default (optimization)",
      },
      analysis: {
        type: "object",
        properties: {
          id: { type: "string" },
          robustness: { type: "number", minimum: 0, maximum: 1 },
          criticalConstraints: { type: "array", items: { type: "string" } },
          shadowPrices: {
            type: "object",
            additionalProperties: { type: "number" },
          },
          recommendations: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "Sensitivity analysis (optimization)",
      },
    },
    required: [...baseThoughtRequired],
    additionalProperties: false,
  },
} as const;

/**
 * deepthinking_analytical - Analogical, First Principles, Meta-Reasoning, and Cryptanalytic
 * Phase 14: Added cryptanalytic mode
 */
export const deepthinking_analytical_schema = {
  name: "deepthinking_analytical",
  description:
    "Analytical: analogical mapping, first principles, meta-reasoning, cryptanalytic (decibans)",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: [
          "analogical",
          "firstprinciples",
          "metareasoning",
          "cryptanalytic",
        ],
        description: "Analytical reasoning mode",
      },
      sourceAnalogy: {
        type: "object",
        properties: {
          domain: { type: "string" },
          elements: {
            type: "array",
            items: { type: "string" },
          },
          relations: {
            type: "array",
            items: { type: "string" },
          },
        },
        additionalProperties: false,
        description: "Source domain for analogy",
      },
      targetAnalogy: {
        type: "object",
        properties: {
          domain: { type: "string" },
          elements: {
            type: "array",
            items: { type: "string" },
          },
          relations: {
            type: "array",
            items: { type: "string" },
          },
        },
        additionalProperties: false,
        description: "Target domain for analogy",
      },
      mappings: {
        type: "array",
        items: {
          type: "object",
          properties: {
            source: { type: "string" },
            target: { type: "string" },
            confidence: { type: "number", minimum: 0, maximum: 1 },
          },
          required: ["source", "target"],
          additionalProperties: false,
        },
        description: "Mappings between domains",
      },
      fundamentals: {
        type: "array",
        items: { type: "string" },
        description: "Fundamental truths or axioms",
      },
      derivedInsights: {
        type: "array",
        items: { type: "string" },
        description: "Insights derived from first principles",
      },
      insights: {
        type: "array",
        items: {
          type: "object",
          properties: {
            description: { type: "string" },
            sourceEvidence: { type: "string" },
            targetApplication: { type: "string" },
            novelty: { type: "number", minimum: 0, maximum: 1 },
          },
          additionalProperties: false,
        },
        description:
          "Insights from the analogy; strings are accepted too (analogical)",
      },
      inferences: {
        type: "array",
        items: {
          type: "object",
          properties: {
            sourcePattern: { type: "string" },
            targetPrediction: { type: "string" },
            confidence: { type: "number", minimum: 0, maximum: 1 },
            needsVerification: { type: "boolean" },
          },
          additionalProperties: false,
        },
        description: "Predictions for the target domain (analogical)",
      },
      limitations: {
        type: "array",
        items: { type: "string" },
        description: "Limits of the analogy; derived when omitted (analogical)",
      },
      analogyStrength: {
        type: "number",
        minimum: 0,
        maximum: 1,
        description:
          "Strength of the analogy; computed when omitted (analogical)",
      },
      question: {
        type: "string",
        description: "The question to answer (firstprinciples)",
      },
      principles: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            type: {
              type: "string",
              enum: [
                "axiom",
                "definition",
                "observation",
                "logical_inference",
                "assumption",
              ],
            },
            statement: { type: "string" },
            justification: { type: "string" },
            dependsOn: { type: "array", items: { type: "string" } },
            confidence: { type: "number", minimum: 0, maximum: 1 },
          },
          additionalProperties: false,
        },
        description: "Foundational principles (firstprinciples)",
      },
      derivationSteps: {
        type: "array",
        items: {
          type: "object",
          properties: {
            stepNumber: { type: "integer", minimum: 0 },
            principle: { type: "string" },
            inference: { type: "string" },
            logicalForm: { type: "string" },
            confidence: { type: "number", minimum: 0, maximum: 1 },
          },
          additionalProperties: false,
        },
        description: "Steps from the principles (firstprinciples)",
      },
      conclusion: {
        type: "object",
        properties: {
          statement: { type: "string" },
          derivationChain: {
            type: "array",
            items: { type: "integer", minimum: 0 },
          },
          certainty: { type: "number", minimum: 0, maximum: 1 },
          limitations: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "The conclusion and its certainty (firstprinciples)",
      },
      alternativeInterpretations: {
        type: "array",
        items: { type: "string" },
        description: "Other readings of the result (firstprinciples)",
      },
      currentStrategy: {
        type: "object",
        properties: {
          mode: { type: "string" },
          approach: { type: "string" },
          thoughtsSpent: { type: "integer", minimum: 0 },
          progressIndicators: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "The strategy in use (metareasoning)",
      },
      strategyEvaluation: {
        type: "object",
        properties: {
          effectiveness: { type: "number", minimum: 0, maximum: 1 },
          efficiency: { type: "number", minimum: 0, maximum: 1 },
          confidence: { type: "number", minimum: 0, maximum: 1 },
          progressRate: { type: "number" },
          qualityScore: { type: "number", minimum: 0, maximum: 1 },
          issues: { type: "array", items: { type: "string" } },
          strengths: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description:
          "How well the strategy works; 0.5 scores by default (metareasoning)",
      },
      alternativeStrategies: {
        type: "array",
        items: {
          type: "object",
          properties: {
            mode: { type: "string" },
            reasoning: { type: "string" },
            expectedBenefit: { type: "string" },
            switchingCost: { type: "number", minimum: 0, maximum: 1 },
            recommendationScore: { type: "number", minimum: 0, maximum: 1 },
          },
          additionalProperties: false,
        },
        description: "Other strategies (metareasoning)",
      },
      recommendation: {
        type: "object",
        properties: {
          action: {
            type: "string",
            enum: ["CONTINUE", "SWITCH", "REFINE", "COMBINE"],
          },
          targetMode: { type: "string" },
          justification: { type: "string" },
          confidence: { type: "number", minimum: 0, maximum: 1 },
          expectedImprovement: { type: "string" },
        },
        additionalProperties: false,
        description: "What to do next; derived when omitted (metareasoning)",
      },
      resourceAllocation: {
        type: "object",
        properties: {
          timeSpent: { type: "number" },
          thoughtsRemaining: { type: "integer", minimum: 0 },
          complexityLevel: { type: "string", enum: ["low", "medium", "high"] },
          urgency: { type: "string", enum: ["low", "medium", "high"] },
          recommendation: { type: "string" },
        },
        additionalProperties: false,
        description: "Effort and urgency (metareasoning)",
      },
      qualityMetrics: {
        type: "object",
        properties: {
          logicalConsistency: { type: "number", minimum: 0, maximum: 1 },
          evidenceQuality: { type: "number", minimum: 0, maximum: 1 },
          completeness: { type: "number", minimum: 0, maximum: 1 },
          originality: { type: "number", minimum: 0, maximum: 1 },
          clarity: { type: "number", minimum: 0, maximum: 1 },
          overallQuality: { type: "number", minimum: 0, maximum: 1 },
        },
        additionalProperties: false,
        description: "Quality scores of the reasoning (metareasoning)",
      },
      sessionContext: {
        type: "object",
        properties: {
          sessionId: { type: "string" },
          totalThoughts: { type: "integer", minimum: 0 },
          modesUsed: { type: "array", items: { type: "string" } },
          modeSwitches: { type: "integer", minimum: 0 },
          problemType: { type: "string" },
          historicalEffectiveness: { type: "number", minimum: 0, maximum: 1 },
        },
        additionalProperties: false,
        description: "Context of the session (metareasoning)",
      },
      thoughtType: {
        type: "string",
        description:
          "Cryptanalytic thought type; hypothesis_formation by default (cryptanalytic)",
      },
      ciphertext: {
        type: "string",
        description: "The ciphertext (cryptanalytic)",
      },
      plaintext: {
        type: "string",
        description: "The recovered plaintext (cryptanalytic)",
      },
      cipherType: {
        type: "string",
        enum: [
          "substitution_simple",
          "substitution_polyalphabetic",
          "substitution_polygraphic",
          "transposition",
          "rotor",
          "stream",
          "block",
          "unknown",
        ],
        description: "The cipher family (cryptanalytic)",
      },
      hypotheses: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            description: { type: "string" },
            cipherType: {
              type: "string",
              enum: [
                "substitution_simple",
                "substitution_polyalphabetic",
                "substitution_polygraphic",
                "transposition",
                "rotor",
                "stream",
                "block",
                "unknown",
              ],
            },
            priorProbability: { type: "number", minimum: 0, maximum: 1 },
            evidence: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  observation: { type: "string" },
                  decibans: { type: "number" },
                  likelihoodRatio: { type: "number" },
                  source: {
                    type: "string",
                    enum: [
                      "frequency",
                      "pattern",
                      "crib",
                      "statistical",
                      "structural",
                    ],
                  },
                  confidence: { type: "number", minimum: 0, maximum: 1 },
                  explanation: { type: "string" },
                },
                additionalProperties: false,
              },
            },
          },
          additionalProperties: false,
        },
        description: "Hypotheses scored in decibans (cryptanalytic)",
      },
      currentHypothesis: {
        type: "object",
        properties: {
          id: { type: "string" },
          description: { type: "string" },
          cipherType: {
            type: "string",
            enum: [
              "substitution_simple",
              "substitution_polyalphabetic",
              "substitution_polygraphic",
              "transposition",
              "rotor",
              "stream",
              "block",
              "unknown",
            ],
          },
          priorProbability: { type: "number", minimum: 0, maximum: 1 },
          evidence: {
            type: "array",
            items: {
              type: "object",
              properties: {
                observation: { type: "string" },
                decibans: { type: "number" },
                likelihoodRatio: { type: "number" },
                source: {
                  type: "string",
                  enum: [
                    "frequency",
                    "pattern",
                    "crib",
                    "statistical",
                    "structural",
                  ],
                },
                confidence: { type: "number", minimum: 0, maximum: 1 },
                explanation: { type: "string" },
              },
              additionalProperties: false,
            },
          },
        },
        additionalProperties: false,
        description: "The hypothesis in focus (cryptanalytic)",
      },
      evidenceChains: {
        type: "array",
        items: {
          type: "object",
          properties: {
            hypothesis: { type: "string" },
            observations: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  observation: { type: "string" },
                  decibans: { type: "number" },
                  likelihoodRatio: { type: "number" },
                  source: {
                    type: "string",
                    enum: [
                      "frequency",
                      "pattern",
                      "crib",
                      "statistical",
                      "structural",
                    ],
                  },
                  confidence: { type: "number", minimum: 0, maximum: 1 },
                  explanation: { type: "string" },
                },
                additionalProperties: false,
              },
            },
            confirmationThreshold: { type: "number" },
            refutationThreshold: { type: "number" },
          },
          additionalProperties: false,
        },
        description: "Evidence for one hypothesis (cryptanalytic)",
      },
      keySpaceAnalysis: {
        type: "object",
        properties: {
          totalKeys: { type: "number" },
          eliminatedKeys: { type: "number" },
          remainingKeys: { type: "number" },
          reductionFactor: { type: "number" },
          eliminationMethods: {
            type: "array",
            items: {
              type: "object",
              properties: {
                method: { type: "string" },
                keysEliminated: { type: "number" },
                explanation: { type: "string" },
              },
              additionalProperties: false,
            },
          },
          estimatedWorkRemaining: { type: "string" },
        },
        additionalProperties: false,
        description: "Key space and its reduction (cryptanalytic)",
      },
      frequencyAnalysis: {
        type: "object",
        properties: {
          chiSquared: { type: "number" },
          degreesOfFreedom: { type: "integer", minimum: 0 },
          pValue: { type: "number", minimum: 0, maximum: 1 },
          significantDeviations: {
            type: "array",
            items: {
              type: "object",
              properties: {
                character: { type: "string" },
                observed: { type: "number" },
                expected: { type: "number" },
                deviation: { type: "number" },
                isSignificant: { type: "boolean" },
              },
              additionalProperties: false,
            },
          },
          indexOfCoincidence: { type: "number" },
        },
        additionalProperties: false,
        description: "Letter frequency statistics (cryptanalytic)",
      },
      banburismusAnalysis: {
        type: "array",
        items: {
          type: "object",
          properties: {
            messageA: { type: "string" },
            messageB: { type: "string" },
            offset: { type: "integer", minimum: 0 },
            coincidences: { type: "integer", minimum: 0 },
            expectedCoincidences: { type: "number" },
            decibanScore: { type: "number" },
            isSignificant: { type: "boolean" },
            inference: { type: "string" },
          },
          additionalProperties: false,
        },
        description: "Banburismus comparisons (cryptanalytic)",
      },
      cribAnalysis: {
        type: "array",
        items: {
          type: "object",
          properties: {
            crib: { type: "string" },
            position: { type: "integer", minimum: 0 },
            ciphertext: { type: "string" },
            contradictions: { type: "array", items: { type: "string" } },
            score: { type: "number" },
            isViable: { type: "boolean" },
          },
          additionalProperties: false,
        },
        description: "Crib placements (cryptanalytic)",
      },
      patterns: {
        type: "array",
        items: {
          type: "object",
          properties: {
            pattern: { type: "string" },
            positions: {
              type: "array",
              items: { type: "integer", minimum: 0 },
            },
            suggestion: { type: "string" },
            decibanContribution: { type: "number" },
          },
          additionalProperties: false,
        },
        description: "Isomorphism patterns (cryptanalytic)",
      },
      keyInsight: {
        type: "string",
        description: "Key insight (cryptanalytic)",
      },
    },
    required: [...baseThoughtRequired],
    additionalProperties: false,
  },
} as const;

/**
 * deepthinking_scientific - Scientific Method, Systems Thinking, Formal Logic
 */
export const deepthinking_scientific_schema = {
  name: "deepthinking_scientific",
  description:
    "Scientific: hypothesis testing, systems thinking, formal logic, modal logic (possible worlds)",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["scientificmethod", "systemsthinking", "formallogic", "modal"],
        description: "Scientific reasoning mode",
      },
      thoughtType: {
        type: "string",
        description:
          "Step within the mode. Modal: 'world_definition', 'proposition_analysis', 'accessibility_analysis', 'necessity_proof', 'possibility_proof', 'modal_inference', 'countermodel'. An unrecognised value is accepted with a warning.",
      },
      hypothesis: {
        type: "string",
        description: "Scientific hypothesis",
      },
      predictions: {
        type: "array",
        items: { type: "string" },
        description: "Testable predictions",
      },
      experiments: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            description: { type: "string" },
            result: { type: "string" },
          },
          required: ["id", "description"],
          additionalProperties: false,
        },
        description: "Experiments conducted",
      },
      systemComponents: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            role: { type: "string" },
          },
          required: ["id", "name"],
          additionalProperties: false,
        },
        description: "Components of the system",
      },
      interactions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            from: { type: "string" },
            to: { type: "string" },
            type: { type: "string" },
          },
          required: ["from", "to", "type"],
          additionalProperties: false,
        },
        description: "Interactions between components",
      },
      feedbackLoops: {
        type: "array",
        items: {
          type: "object",
          properties: {
            type: {
              type: "string",
              enum: ["positive", "negative", "neutral"],
            },
            components: {
              type: "array",
              items: { type: "string" },
            },
          },
          additionalProperties: false,
        },
        description: "Feedback loops in the system",
      },
      premises: {
        type: "array",
        items: { type: "string" },
        description: "Logical premises",
      },
      conclusion: {
        type: "string",
        description: "Logical conclusion",
      },
      inference: {
        type: "string",
        description: "Type of logical inference used",
      },
      // --- Modal logic mode (v9.3.4) ---
      worlds: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            propositions: {
              type: "object",
              additionalProperties: { type: "boolean" },
              description:
                "Truth assignment in this world, keyed by proposition content",
            },
            isActual: { type: "boolean" },
            accessibility: {
              type: "array",
              items: { type: "string" },
              description: "IDs of worlds reachable from this one",
            },
          },
          additionalProperties: false,
        },
        description:
          "Possible worlds of the Kripke model. A default world is created when none is given.",
      },
      actualWorld: {
        type: "string",
        description:
          "ID of the designated actual world; inferred from `isActual` when omitted",
      },
      propositions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            content: { type: "string" },
            operator: {
              type: "string",
              description:
                "'necessary', 'possible', 'contingent', 'impossible', 'known', 'believed', 'obligatory', 'permitted', 'always' or 'eventually'. Defaults to 'contingent'.",
            },
            truthValue: { type: "boolean" },
            worldsTrue: {
              type: "array",
              items: { type: "string" },
              description: "Derived from the worlds when omitted",
            },
            worldsFalse: {
              type: "array",
              items: { type: "string" },
              description: "Derived from the worlds when omitted",
            },
          },
          additionalProperties: false,
        },
        description: "Modal propositions being evaluated",
      },
      accessibilityRelations: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            fromWorld: { type: "string" },
            toWorld: { type: "string" },
            type: {
              type: "string",
              description:
                "'reflexive', 'symmetric', 'transitive', 'euclidean' or 'serial'. Defaults to 'reflexive'.",
            },
            modalType: {
              type: "string",
              description:
                "Overrides modalDomain for this relation: 'alethic', 'epistemic', 'deontic' or 'temporal'",
            },
          },
          additionalProperties: false,
        },
        description: "Accessibility relation R of the Kripke frame",
      },
      inferences: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            premises: {
              type: "array",
              items: { type: "string" },
            },
            conclusion: { type: "string" },
            rule: { type: "string" },
            valid: { type: "boolean" },
            justification: { type: "string" },
          },
          additionalProperties: false,
        },
        description:
          "Modal inferences. Distinct from `inference`, the formal-logic rule name.",
      },
      modalLogicType: {
        type: "string",
        description:
          "Modal system: 'K', 'T', 'S4', 'S5', 'D', 'B' or 'custom'. An unrecognised value is accepted with a warning.",
      },
      modalDomain: {
        type: "string",
        description:
          "'alethic', 'epistemic', 'deontic' or 'temporal'. Defaults to 'alethic'.",
      },
      researchQuestion: {
        type: "object",
        properties: {
          id: { type: "string" },
          question: { type: "string" },
          background: { type: "string" },
          rationale: { type: "string" },
          significance: { type: "string" },
          variables: {
            type: "object",
            properties: {
              independent: { type: "array", items: { type: "string" } },
              dependent: { type: "array", items: { type: "string" } },
              control: { type: "array", items: { type: "string" } },
            },
            additionalProperties: false,
          },
        },
        additionalProperties: false,
        description: "The research question (scientificmethod)",
      },
      scientificHypotheses: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            type: {
              type: "string",
              enum: ["null", "alternative", "directional", "non_directional"],
            },
            statement: { type: "string" },
            prediction: { type: "string" },
            rationale: { type: "string" },
            testable: { type: "boolean" },
            falsifiable: { type: "boolean" },
          },
          additionalProperties: false,
        },
        description: "Hypotheses to test (scientificmethod)",
      },
      experiment: {
        type: "object",
        properties: {
          id: { type: "string" },
          type: {
            type: "string",
            enum: [
              "experimental",
              "quasi_experimental",
              "observational",
              "correlational",
            ],
          },
          design: { type: "string" },
          independentVariables: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                name: { type: "string" },
                description: { type: "string" },
                measurementScale: {
                  type: "string",
                  enum: ["nominal", "ordinal", "interval", "ratio"],
                },
                unit: { type: "string" },
              },
              additionalProperties: false,
            },
          },
          dependentVariables: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                name: { type: "string" },
                description: { type: "string" },
                measurementScale: {
                  type: "string",
                  enum: ["nominal", "ordinal", "interval", "ratio"],
                },
                unit: { type: "string" },
              },
              additionalProperties: false,
            },
          },
          sampleSize: { type: "integer", minimum: 0 },
          randomization: { type: "boolean" },
          blinding: {
            type: "string",
            enum: ["none", "single", "double", "triple"],
          },
          controls: { type: "array", items: { type: "string" } },
          procedure: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "Experiment design (scientificmethod)",
      },
      data: {
        type: "object",
        properties: {
          id: { type: "string" },
          method: { type: "array", items: { type: "string" } },
          instruments: { type: "array", items: { type: "string" } },
          measurements: {
            type: "array",
            items: {
              type: "object",
              properties: {
                variableId: { type: "string" },
                values: { type: "array", items: { type: "number" } },
              },
              additionalProperties: false,
            },
          },
          dataQuality: {
            type: "object",
            properties: {
              completeness: { type: "number", minimum: 0, maximum: 1 },
              reliability: { type: "number", minimum: 0, maximum: 1 },
              validity: { type: "number", minimum: 0, maximum: 1 },
            },
            additionalProperties: false,
          },
          limitations: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        description: "Collected data (scientificmethod)",
      },
      analysis: {
        type: "object",
        properties: {
          id: { type: "string" },
          tests: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                name: { type: "string" },
                hypothesisTested: { type: "string" },
                testStatistic: { type: "number" },
                pValue: { type: "number", minimum: 0, maximum: 1 },
                alpha: { type: "number", minimum: 0, maximum: 1 },
                result: {
                  type: "string",
                  enum: ["reject_null", "fail_to_reject_null"],
                },
                interpretation: { type: "string" },
              },
              additionalProperties: false,
            },
          },
          summary: { type: "string" },
          effectSize: {
            type: "object",
            properties: {
              type: { type: "string" },
              value: { type: "number" },
              interpretation: { type: "string" },
            },
            additionalProperties: false,
          },
        },
        additionalProperties: false,
        description: "Statistical analysis (scientificmethod)",
      },
      system: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          description: { type: "string" },
          boundary: { type: "string" },
          purpose: { type: "string" },
          timeHorizon: { type: "string" },
        },
        additionalProperties: false,
        description: "The system (systemsthinking)",
      },
      components: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            type: {
              type: "string",
              enum: ["stock", "flow", "variable", "parameter", "delay"],
            },
            description: { type: "string" },
            unit: { type: "string" },
            initialValue: { type: "number" },
            influencedBy: { type: "array", items: { type: "string" } },
          },
          additionalProperties: false,
        },
        description: "System components (systemsthinking)",
      },
      leveragePoints: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            location: { type: "string" },
            description: { type: "string" },
            effectiveness: { type: "number", minimum: 0, maximum: 1 },
            difficulty: { type: "number", minimum: 0, maximum: 1 },
            type: {
              type: "string",
              enum: ["parameter", "feedback", "structure", "goal", "paradigm"],
            },
            interventionExamples: { type: "array", items: { type: "string" } },
          },
          additionalProperties: false,
        },
        description: "Leverage points (systemsthinking)",
      },
      behaviors: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            pattern: { type: "string" },
            causes: { type: "array", items: { type: "string" } },
            timeframe: { type: "string" },
          },
          additionalProperties: false,
        },
        description: "Emergent behaviors (systemsthinking)",
      },
      logicalInferences: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            rule: { type: "string" },
            premises: { type: "array", items: { type: "string" } },
            conclusion: { type: "string" },
            justification: { type: "string" },
            valid: { type: "boolean" },
          },
          additionalProperties: false,
        },
        description: "Inference steps (formallogic)",
      },
      proof: {
        type: "object",
        properties: {
          id: { type: "string" },
          theorem: { type: "string" },
          technique: { type: "string" },
          steps: {
            type: "array",
            items: {
              type: "object",
              properties: {
                stepNumber: { type: "integer", minimum: 0 },
                statement: { type: "string" },
                justification: { type: "string" },
                rule: { type: "string" },
                referencesSteps: {
                  type: "array",
                  items: { type: "integer", minimum: 0 },
                },
              },
              additionalProperties: false,
            },
          },
          conclusion: { type: "string" },
          valid: { type: "boolean" },
          completeness: { type: "number", minimum: 0, maximum: 1 },
        },
        additionalProperties: false,
        description: "A proof (formallogic)",
      },
      truthTable: {
        type: "object",
        properties: {
          id: { type: "string" },
          propositions: { type: "array", items: { type: "string" } },
          formula: { type: "string" },
          rows: {
            type: "array",
            items: {
              type: "object",
              properties: {
                rowNumber: { type: "integer", minimum: 0 },
                assignments: {
                  type: "object",
                  additionalProperties: { type: "boolean" },
                },
                result: { type: "boolean" },
              },
              additionalProperties: false,
            },
          },
          isTautology: { type: "boolean" },
          isContradiction: { type: "boolean" },
          isContingent: { type: "boolean" },
        },
        additionalProperties: false,
        description: "A truth table (formallogic)",
      },
      satisfiability: {
        type: "object",
        properties: {
          id: { type: "string" },
          formula: { type: "string" },
          satisfiable: { type: "boolean" },
          model: { type: "object", additionalProperties: { type: "boolean" } },
          method: {
            type: "string",
            enum: ["dpll", "cdcl", "resolution", "truth_table", "other"],
          },
          explanation: { type: "string" },
        },
        additionalProperties: false,
        description: "A satisfiability result (formallogic)",
      },
    },
    required: [...baseThoughtRequired],
    additionalProperties: false,
  },
} as const;

/**
 * deepthinking_engineering - Engineering and Algorithmic modes
 * Phase 14: New tool for engineering-focused reasoning
 */
export const deepthinking_engineering_schema = {
  name: "deepthinking_engineering",
  description:
    "Engineering: requirements, trade studies, FMEA, ADRs, algorithm design (CLRS), recursive decomposition. Algorithmic mode also accepts these fields, which are not listed: dpFormulation, greedyProof, loopInvariants, graphContext, dataStructure, amortizedAnalysis, comparison, executionTrace, correctnessProof.invariants, and algorithm members beyond name, description and category. See https://github.com/danielsimonjr/deepthinking-mcp/blob/master/docs/modes/ALGORITHMIC.md",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["engineering", "algorithmic", "recursive"],
        description: "Engineering reasoning mode",
      },
      thoughtType: {
        type: "string",
        description:
          "Step within the mode. Algorithmic: 'algorithm_definition', 'complexity_analysis', 'recurrence_solving', 'correctness_proof', 'invariant_identification', 'divide_and_conquer', 'dynamic_programming', 'greedy_choice', 'backtracking', 'branch_and_bound', 'randomized_analysis', 'amortized_analysis', 'data_structure_design', 'data_structure_analysis', 'augmentation', 'graph_traversal', 'shortest_path', 'minimum_spanning_tree', 'network_flow', 'matching', 'string_matching', 'computational_geometry', 'number_theoretic', 'approximation', 'online_algorithm', 'parallel_algorithm'. Recursive: 'problem_decomposition', 'base_case_identification', 'recursive_case_definition', 'recurrence_formulation', 'recursive_step', 'subproblem_solution', 'solution_combination', 'termination_analysis'. An unrecognised value is accepted with a warning; algorithmic mode then uses 'algorithm_definition' and recursive mode uses 'problem_decomposition'.",
      },
      // Engineering-specific properties
      analysisType: {
        type: "string",
        description:
          "'requirements', 'trade-study', 'fmea', 'design-decision' or 'comprehensive'. An unrecognised value is replaced by 'comprehensive' with a warning.",
      },
      designChallenge: {
        type: "string",
      },
      requirements: {
        type: "object",
        properties: {
          requirements: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                title: { type: "string" },
                description: { type: "string" },
                source: {
                  type: "string",
                },
                priority: {
                  type: "string",
                  description: "must, should, could or wont",
                },
                status: {
                  type: "string",
                },
                rationale: { type: "string" },
                verificationMethod: {
                  type: "string",
                  description: "inspection, analysis, demonstration or test",
                },
                verificationCriteria: {
                  type: "array",
                  items: { type: "string" },
                },
                tracesTo: { type: "array", items: { type: "string" } },
                satisfiedBy: { type: "array", items: { type: "string" } },
                relatedTo: { type: "array", items: { type: "string" } },
              },
              additionalProperties: false,
            },
          },
          coverage: {
            type: "object",
            properties: {
              total: { type: "integer" },
              verified: { type: "integer" },
              tracedToSource: { type: "integer" },
              allocatedToDesign: { type: "integer" },
            },
            required: [
              "total",
              "verified",
              "tracedToSource",
              "allocatedToDesign",
            ],
            additionalProperties: false,
          },
        },
        additionalProperties: false,
      },
      tradeStudy: {
        type: "object",
        properties: {
          title: { type: "string" },
          objective: { type: "string" },
          alternatives: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                name: { type: "string" },
                description: { type: "string" },
                pros: { type: "array", items: { type: "string" } },
                cons: { type: "array", items: { type: "string" } },
                estimatedCost: { type: "number" },
                riskLevel: {
                  type: "string",
                  description: "low, medium or high",
                },
              },
              additionalProperties: false,
            },
          },
          criteria: {
            type: "array",
            items: {
              type: ["string", "object"],
              properties: {
                id: { type: "string" },
                name: { type: "string" },
                description: { type: "string" },
                weight: {
                  type: "number",
                  description: "0 to 1; weights should sum to 1",
                },
                unit: { type: "string" },
                higherIsBetter: { type: "boolean" },
              },
              additionalProperties: false,
              description:
                "An object with id and weight. A bare string has no weight: weight 0 is used, with a warning.",
            },
          },
          scores: {
            type: "array",
            items: {
              type: "object",
              properties: {
                alternativeId: { type: "string" },
                criteriaId: { type: "string" },
                score: { type: "number" },
                rationale: { type: "string" },
              },
              additionalProperties: false,
            },
          },
          recommendation: {
            type: "string",
          },
          justification: { type: "string" },
          sensitivityNotes: { type: "string" },
        },
        additionalProperties: false,
      },
      fmea: {
        type: "object",
        properties: {
          title: { type: "string" },
          system: { type: "string" },
          failureModes: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                component: { type: "string" },
                function: { type: "string" },
                failureMode: { type: "string" },
                cause: { type: "string" },
                effect: { type: "string" },
                systemEffect: { type: "string" },
                severity: { type: "integer" },
                occurrence: { type: "integer" },
                detection: { type: "integer" },
                currentControls: { type: "string" },
                mitigation: { type: "string" },
                responsible: { type: "string" },
                targetDate: { type: "string" },
                mitigationStatus: {
                  type: "string",
                  description: "open, in-progress, completed or verified",
                },
              },
              additionalProperties: false,
            },
          },
          rpnThreshold: {
            type: "number",
            description: "RPN needing action; defaults to 100",
          },
        },
        additionalProperties: false,
      },
      designDecisions: {
        type: "object",
        properties: {
          decisions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                title: { type: "string" },
                date: { type: "string" },
                status: {
                  type: "string",
                },
                context: { type: "string" },
                decision: { type: "string" },
                alternatives: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      option: { type: "string" },
                      description: { type: "string" },
                      pros: { type: "array", items: { type: "string" } },
                      cons: { type: "array", items: { type: "string" } },
                    },
                    additionalProperties: false,
                  },
                },
                rationale: { type: "string" },
                consequences: { type: "array", items: { type: "string" } },
                supersededBy: { type: "string" },
                relatedDecisions: { type: "array", items: { type: "string" } },
                stakeholders: { type: "array", items: { type: "string" } },
              },
              additionalProperties: false,
            },
          },
          projectName: { type: "string" },
        },
        additionalProperties: false,
      },
      assessment: {
        type: "object",
        properties: {
          confidence: { type: "number" },
          keyRisks: { type: "array", items: { type: "string" } },
          nextSteps: { type: "array", items: { type: "string" } },
          openIssues: { type: "array", items: { type: "string" } },
        },
        required: ["confidence", "keyRisks", "nextSteps", "openIssues"],
        additionalProperties: false,
      },
      // Algorithmic-specific properties. The Zod schema accepts more than is listed
      // here; the omitted paths are pinned in tests/unit/tools/schemas/advertised-omissions.ts.
      designPattern: {
        type: "string",
        description:
          "Design pattern: brute_force, divide_and_conquer, dynamic_programming, greedy, backtracking, branch_and_bound, randomized, approximation, online, parallel, incremental, prune_and_search. An unrecognised value is not stored, with a warning; hyphens are read as underscores.",
      },
      algorithm: {
        type: "object",
        properties: {
          name: { type: "string" },
          description: { type: "string" },
          category: { type: "string" },
        },
        description: "The algorithm under analysis",
      },
      clrsCategory: { type: "string" },
      clrsAlgorithm: { type: "string" },
      pseudocode: { type: "string" },
      keyInsight: { type: "string" },
      timeComplexity: {
        type: "object",
        properties: {
          bestCase: { type: "string" },
          averageCase: { type: "string" },
          worstCase: { type: "string" },
          amortized: { type: "string" },
          recurrence: { type: "string" },
          closedForm: { type: "string" },
          masterTheorem: {
            type: "object",
            properties: {
              a: { type: "number" },
              b: { type: "number" },
              f: { type: "string" },
              case: { type: "integer" },
            },
            additionalProperties: false,
          },
          inputSensitive: {
            type: "object",
            properties: {
              parameter: { type: "string" },
              complexity: { type: "string" },
            },
            additionalProperties: false,
          },
        },
        additionalProperties: false,
        description: "Time complexity",
      },
      spaceComplexity: {
        type: "object",
        properties: {
          auxiliary: { type: "string" },
          total: { type: "string" },
          inPlace: { type: "boolean" },
          stackDepth: { type: "string" },
          cacheEfficiency: {
            type: "object",
            properties: {
              cacheOblivious: { type: "boolean" },
              cacheComplexity: { type: "string" },
            },
            additionalProperties: false,
          },
        },
        additionalProperties: false,
        description: "Space complexity",
      },
      correctnessProof: {
        type: "object",
        properties: {
          id: { type: "string" },
          algorithm: { type: "string" },
          method: {
            type: "string",
            description:
              "'loop_invariant', 'induction', 'contradiction', 'direct' or 'structural'",
          },
          preconditions: { type: "array", items: { type: "string" } },
          postconditions: { type: "array", items: { type: "string" } },
          inductionBase: { type: "string" },
          inductionStep: { type: "string" },
          terminationArgument: {
            type: "object",
            properties: {
              decreasingQuantity: { type: "string" },
              lowerBound: { type: "string" },
              proof: { type: "string" },
            },
            additionalProperties: false,
          },
          proofSteps: { type: "array", items: { type: "string" } },
          keyInsights: { type: "array", items: { type: "string" } },
        },
        description: "Correctness proof",
      },
      // --- Recursive mode (v9.3.4) ---
      subproblems: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            size: {
              type: ["string", "number"],
              description: "Problem size, numeric (n/2) or symbolic ('n-1')",
            },
            depth: { type: "integer", minimum: 0 },
            parentId: { type: "string" },
            status: {
              type: "string",
              description:
                "'pending', 'in_progress', 'solving' or 'solved'. Defaults to 'pending'.",
            },
            result: { type: "string" },
          },
          additionalProperties: false,
        },
        description: "Subproblems produced by the decomposition",
      },
      baseCases: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            condition: { type: "string" },
            result: { type: "string" },
            verified: { type: "boolean" },
          },
          additionalProperties: false,
        },
        description: "Terminating cases of the recursion",
      },
      baseCaseReached: {
        type: "boolean",
        description:
          "Whether a base case has been reached; inferred from verified base cases when omitted",
      },
      currentDepth: {
        type: "integer",
        minimum: 0,
        description:
          "Current recursion depth; inferred from subproblems when omitted",
      },
      maxDepth: {
        type: "integer",
        minimum: 0,
        description:
          "Recursion depth limit; omitted means no limit and no depth warning",
      },
      recurrence: {
        type: "object",
        properties: {
          id: { type: "string" },
          formula: {
            type: "string",
            description: "e.g. T(n) = 2T(n/2) + O(n)",
          },
          baseCase: { type: "string" },
          closedForm: { type: "string" },
          complexity: { type: "string", description: "e.g. O(n log n)" },
          solutionMethod: {
            type: "string",
            description:
              "'master_theorem', 'substitution', 'recursion_tree' or 'generating_function'",
          },
          solution: { type: "string" },
          solutionProof: { type: "string" },
          recursionTree: {
            type: "object",
            properties: {
              levelWork: { type: "string" },
              levels: { type: "string" },
              totalWork: { type: "string" },
            },
            additionalProperties: false,
          },
        },
        additionalProperties: false,
        description:
          "Recurrence relation. Recursive mode reads formula, baseCase, closedForm and complexity; algorithmic mode reads every member.",
      },
      strategy: {
        type: "string",
        description:
          "Decomposition strategy: 'divide_and_conquer', 'decrease_and_conquer', 'transform_and_conquer' or 'dynamic_programming'.",
      },
      divisionFactor: {
        type: "number",
        description: "Branching factor for divide and conquer",
      },
    },
    required: [...baseThoughtRequired],
  },
} as const;

/**
 * deepthinking_academic - Academic Research modes
 * Phase 14: New tool for academic research reasoning
 * Designed for PhD students and scientific paper writing
 */
export const deepthinking_academic_schema = {
  name: "deepthinking_academic",
  description:
    "Academic: synthesis (literature review), argumentation (Toulmin), critique (peer review), analysis (qualitative). Each mode also accepts these fields, which are not listed: synthesis: findings, patterns, contradictions, framework, reviewMetadata; argumentation: arguments, currentArgument, argumentChain, dialectic; critique: methodologyEvaluation, argumentCritique, evidenceCritique, contributionEvaluation; analysis: codebook, currentCodes, thematicMap, gtCategories, discoursePatterns, rigorAssessment. See https://github.com/danielsimonjr/deepthinking-mcp/tree/master/docs/modes. A malformed optional field in these modes is ignored.",
  inputSchema: {
    type: "object",
    properties: {
      ...baseThoughtProperties,
      mode: {
        type: "string",
        enum: ["synthesis", "argumentation", "critique", "analysis"],
        description: "Academic research reasoning mode",
      },
      thoughtType: {
        type: "string",
        description:
          "Reasoning type within the mode; steers handler guidance and Socratic questions",
      },
      // Synthesis-specific properties
      sources: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            type: { type: "string" },
            title: { type: "string" },
            authors: { type: "array", items: { type: "string" } },
            year: { type: "integer" },
            venue: { type: "string" },
            doi: { type: "string" },
            relevance: { type: "number", minimum: 0, maximum: 1 },
          },
          required: ["id", "title"],
        },
        description: "Literature sources being synthesized",
      },
      themes: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            sourceIds: { type: "array", items: { type: "string" } },
            strength: { type: "number", minimum: 0, maximum: 1 },
            consensus: {
              type: "string",
              enum: ["strong", "moderate", "weak", "contested"],
            },
          },
          required: ["id", "name"],
        },
        description: "Identified themes across sources",
      },
      gaps: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            description: { type: "string" },
            type: {
              type: "string",
              enum: [
                "empirical",
                "theoretical",
                "methodological",
                "population",
                "contextual",
              ],
            },
            importance: {
              type: "string",
              enum: ["critical", "significant", "moderate", "minor"],
            },
          },
          required: ["id", "description"],
        },
        description: "Identified gaps in the literature (structured)",
      },
      // Argumentation-specific properties (Toulmin model)
      claims: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            statement: { type: "string" },
            type: {
              type: "string",
              enum: ["fact", "value", "policy", "definition", "cause"],
            },
            strength: {
              type: "string",
              enum: ["strong", "moderate", "tentative"],
            },
          },
          required: ["id", "statement"],
        },
        description: "Claims in the argument",
      },
      grounds: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            type: {
              type: "string",
              enum: [
                "empirical",
                "statistical",
                "testimonial",
                "analogical",
                "logical",
                "textual",
              ],
            },
            content: { type: "string" },
            source: { type: "string" },
            reliability: { type: "number", minimum: 0, maximum: 1 },
          },
          required: ["id", "content"],
        },
        description: "Grounds/evidence supporting claims",
      },
      warrants: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            statement: { type: "string" },
            type: {
              type: "string",
              enum: [
                "generalization",
                "analogy",
                "causal",
                "authority",
                "principle",
                "definition",
              ],
            },
            groundsIds: { type: "array", items: { type: "string" } },
            claimId: { type: "string" },
          },
          required: ["id", "statement"],
        },
        description: "Warrants connecting grounds to claims",
      },
      rebuttals: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            objection: { type: "string" },
            type: {
              type: "string",
              enum: [
                "factual",
                "logical",
                "ethical",
                "practical",
                "definitional",
              ],
            },
            strength: { type: "string", enum: ["strong", "moderate", "weak"] },
            response: { type: "string" },
          },
          required: ["id", "objection"],
        },
        description: "Potential rebuttals and counter-arguments",
      },
      argumentStrength: {
        type: "number",
        minimum: 0,
        maximum: 1,
        description: "Overall argument strength (0-1)",
      },
      // Critique-specific properties
      critiquedWork: {
        type: "object",
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          authors: { type: "array", items: { type: "string" } },
          year: { type: "integer" },
          type: { type: "string" },
          field: { type: "string" },
        },
        required: ["title"],
        description: "Work being critiqued",
      },
      strengths: {
        type: "array",
        items: { type: "string" },
        description: "Identified strengths",
      },
      weaknesses: {
        type: "array",
        items: { type: "string" },
        description: "Identified weaknesses",
      },
      suggestions: {
        type: "array",
        items: { type: "string" },
        description: "Improvement suggestions",
      },
      // Analysis-specific properties
      methodology: {
        type: "string",
        enum: [
          "thematic_analysis",
          "grounded_theory",
          "discourse_analysis",
          "content_analysis",
          "phenomenological",
          "narrative_analysis",
          "framework_analysis",
          "template_analysis",
          "mixed_qualitative",
        ],
        description: "Qualitative analysis methodology",
      },
      dataSources: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            type: { type: "string" },
            description: { type: "string" },
            participantId: { type: "string" },
          },
          required: ["id", "type"],
        },
        description: "Data sources for analysis",
      },
      codes: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            label: { type: "string" },
            definition: { type: "string" },
            type: {
              type: "string",
              enum: [
                "descriptive",
                "in_vivo",
                "process",
                "initial",
                "focused",
                "axial",
                "theoretical",
                "emotion",
                "value",
              ],
            },
            frequency: { type: "integer" },
            examples: { type: "array", items: { type: "string" } },
          },
          required: ["id", "label"],
        },
        description: "Coding scheme for analysis",
      },
      memos: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            type: {
              type: "string",
              enum: [
                "analytical",
                "theoretical",
                "methodological",
                "reflexive",
                "code",
                "operational",
              ],
            },
            content: { type: "string" },
            relatedCodes: { type: "array", items: { type: "string" } },
          },
          required: ["id", "content"],
        },
        description: "Analytical memos",
      },
      saturationReached: {
        type: "boolean",
        description: "Whether theoretical saturation has been reached",
      },
      keyInsight: {
        type: "string",
        description: "Key insight from the analysis",
      },
      // Fields that the academic handlers read. The Zod schema accepts more than is
      // listed here; the omitted fields are pinned in
      // tests/unit/tools/schemas/advertised-omissions.ts.
      concepts: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: textJson(),
            term: textJson(),
            definition: textJson(),
            sourceIds: textListJson(),
            frequency: intJson(),
            importance: numberJson(),
            relatedConcepts: textListJson(),
            variations: textListJson(),
          },
        },
        description: "Concepts (synthesis)",
      },
      relations: {
        type: "array",
        items: conceptRelationJson(),
        description: "Relations between concepts (synthesis)",
      },
      conclusions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            statement: textJson(),
            confidence: numberJson(),
            supportingSources: textListJson(),
            qualifications: textListJson(),
            implications: textListJson(),
            futureDirections: textListJson(),
          },
        },
        description: "Conclusions (synthesis)",
      },
      currentClaim: claimJson(),
      backings: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: textJson(),
            content: textJson(),
            type: enumJson(
              "theoretical",
              "empirical",
              "authoritative",
              "definitional",
              "precedent",
            ),
            source: textJson(),
            warrantId: textJson(),
            credibility: numberJson(),
          },
        },
        description: "Backings of warrants (argumentation)",
      },
      qualifiers: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: textJson(),
            term: textJson(),
            certainty: numberJson(),
            conditions: textListJson(),
            scope: textJson(),
          },
        },
        description: "Qualifiers (argumentation)",
      },
      fallacies: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: textJson(),
            name: textJson(),
            category: enumJson("formal", "informal"),
            description: textJson(),
            location: textJson(),
            severity: enumJson("critical", "significant", "minor"),
            correction: textJson(),
          },
        },
        description: "Fallacies found (argumentation)",
      },
      rhetoricalStrategies: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: textJson(),
            appeal: enumJson("ethos", "pathos", "logos"),
            technique: textJson(),
            content: textJson(),
            effectiveness: numberJson(),
            appropriateness: enumJson(
              "appropriate",
              "questionable",
              "inappropriate",
            ),
            context: textJson(),
          },
        },
        description: "Rhetorical strategies (argumentation)",
      },
      audienceConsideration: {
        type: "object",
        properties: {
          targetAudience: textJson(),
          sharedAssumptions: textListJson(),
          potentialResistance: textListJson(),
          persuasionStrategy: textJson(),
        },
        description: "Audience (argumentation)",
      },
      critiquePoints: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: textJson(),
            type: enumJson("strength", "weakness", "concern", "suggestion"),
            category: enumJson(
              "methodology",
              "argument",
              "evidence",
              "contribution",
              "writing",
              "ethics",
            ),
            severity: enumJson("critical", "major", "minor", "neutral"),
            description: textJson(),
            location: textJson(),
            recommendation: textJson(),
            evidence: textJson(),
          },
        },
        description: "Critique points (critique)",
      },
      improvements: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: textJson(),
            area: textJson(),
            current: textJson(),
            suggested: textJson(),
            rationale: textJson(),
            priority: enumJson("essential", "recommended", "optional"),
            feasibility: enumJson("easy", "moderate", "difficult"),
          },
        },
        description: "Improvement suggestions (critique)",
      },
      verdict: {
        type: "object",
        properties: {
          recommendation: enumJson(
            "accept",
            "minor_revision",
            "major_revision",
            "reject",
          ),
          confidence: numberJson(),
          summary: textJson(),
          majorStrengths: textListJson(),
          majorWeaknesses: textListJson(),
          keyImprovements: textListJson(),
        },
        description: "Verdict (critique)",
      },
      dataSegments: {
        type: "array",
        items: dataSegmentJson(),
        description: "Data segments (analysis)",
      },
      totalSegments: intJson(),
      theoreticalSampling: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: textJson(),
            currentGaps: textListJson(),
            samplingDecision: textJson(),
            rationale: textJson(),
            categoryTargeted: textJson(),
            outcome: textJson(),
          },
        },
        description: "Theoretical sampling (analysis)",
      },
    },
    required: [...baseThoughtRequired],
    // Open on purpose: the Zod schema accepts fields that this schema does not list (see the tool description).
  },
} as const;

/**
 * deepthinking_session - Session management actions
 */
export const deepthinking_session_schema = {
  name: "deepthinking_session",
  description:
    "Session: summarize, export, export_all, get, switch_mode, recommend, delete",
  inputSchema: {
    type: "object",
    properties: {
      sessionId: {
        type: "string",
        description:
          "Session ID (required for most actions except recommend_mode)",
      },
      action: {
        type: "string",
        enum: [
          "summarize",
          "export",
          "export_all",
          "get_session",
          "switch_mode",
          "recommend_mode",
          "delete_session",
        ],
        description: "Session action to perform",
      },
      exportFormat: {
        type: "string",
        enum: [
          "markdown",
          "latex",
          "json",
          "html",
          "jupyter",
          "mermaid",
          "dot",
          "ascii",
        ],
        description: "Export format (for export action)",
      },
      exportProfile: {
        type: "string",
        enum: [
          "academic",
          "presentation",
          "documentation",
          "archive",
          "minimal",
        ],
        description: exportProfileDescription,
      },
      includeContent: {
        type: "boolean",
        description:
          "Include full export content in response (for export_all action)",
      },
      outputDir: {
        type: "string",
        description:
          "Output directory path for file export. When provided, exports write to files instead of returning content. Creates session subdirectory automatically.",
      },
      overwrite: {
        type: "boolean",
        description:
          "Overwrite existing files when exporting to outputDir (default: false)",
      },
      newMode: {
        type: "string",
        description: "New thinking mode (for switch_mode action)",
      },
      problemType: {
        type: "string",
        description: "Quick problem type for mode recommendation",
      },
      problemCharacteristics: {
        type: "object",
        properties: {
          domain: { type: "string", description: "Problem domain" },
          complexity: {
            type: "string",
            enum: ["low", "medium", "high"],
            description: "Problem complexity level",
          },
          uncertainty: {
            type: "string",
            enum: ["low", "medium", "high"],
            description: "Uncertainty level",
          },
          timeDependent: {
            type: "boolean",
            description: "Whether problem involves time",
          },
          multiAgent: {
            type: "boolean",
            description: "Whether problem involves multiple agents",
          },
          requiresProof: {
            type: "boolean",
            description: "Whether formal proof is needed",
          },
          requiresQuantification: {
            type: "boolean",
            description: "Whether quantitative analysis is needed",
          },
          hasIncompleteInfo: {
            type: "boolean",
            description: "Whether information is incomplete",
          },
          requiresExplanation: {
            type: "boolean",
            description: "Whether explanation is needed",
          },
          hasAlternatives: {
            type: "boolean",
            description: "Whether alternative scenarios exist",
          },
        },
        required: [
          "domain",
          "complexity",
          "uncertainty",
          "timeDependent",
          "multiAgent",
          "requiresProof",
          "requiresQuantification",
          "hasIncompleteInfo",
          "requiresExplanation",
          "hasAlternatives",
        ],
        additionalProperties: false,
        description:
          "Detailed problem characteristics for comprehensive recommendation",
      },
      includeCombinations: {
        type: "boolean",
        description: "Include mode combinations in recommendations",
      },
      includeReasoningTypes: {
        type: "boolean",
        description:
          "Include advisory reasoning-type advice from the 69-type taxonomy (default true)",
      },
    },
    required: ["action"],
    additionalProperties: false,
  },
} as const;

/**
 * deepthinking_analyze - Multi-Mode Analysis Tool
 * Phase 12 Sprint 3: Combines multiple reasoning modes for comprehensive analysis
 */
export const deepthinking_analyze_schema = {
  name: "deepthinking_analyze",
  description: `Multi-mode reasoning analysis: combines insights from multiple thinking modes.

Runs 2-10 reasoning modes on the same thought, merges insights using a specified strategy,
handles conflicts between perspectives, and produces a synthesized conclusion.

**Presets:**
- comprehensive_analysis: Thorough multi-perspective analysis (5 modes)
- hypothesis_testing: Evidence-based hypothesis evaluation (4 modes)
- decision_making: Strategic decision analysis (4 modes)
- root_cause: Causal analysis for problem diagnosis (4 modes)
- future_planning: Temporal and scenario analysis (4 modes)

**Merge Strategies:**
- union: Combine all insights, remove duplicates
- intersection: Only insights agreed upon by all modes
- weighted: Weight insights by mode confidence/importance
- hierarchical: Primary mode with supporting evidence
- dialectical: Thesis-antithesis-synthesis approach`,
  inputSchema: {
    type: "object",
    properties: {
      thought: {
        type: "string",
        description:
          "The thought, problem, or question to analyze using multiple reasoning modes",
        minLength: 1,
      },
      preset: {
        type: "string",
        enum: [
          "comprehensive_analysis",
          "hypothesis_testing",
          "decision_making",
          "root_cause",
          "future_planning",
        ],
        description: "Pre-defined mode combination preset",
      },
      customModes: {
        type: "array",
        items: {
          type: "string",
          enum: [
            "sequential",
            "shannon",
            "mathematics",
            "physics",
            "hybrid",
            "inductive",
            "deductive",
            "abductive",
            "causal",
            "bayesian",
            "counterfactual",
            "temporal",
            "gametheory",
            "evidential",
            "analogical",
            "firstprinciples",
            "systemsthinking",
            "scientificmethod",
            "formallogic",
            "historical",
            "stochastic",
            "constraint",
            "modal",
            "recursive",
            "optimization",
            "engineering",
            "computability",
            "cryptanalytic",
            "algorithmic",
            "synthesis",
            "argumentation",
            "critique",
            "analysis",
            "metareasoning",
          ],
        },
        minItems: 2,
        maxItems: 10,
        description:
          "Custom selection of modes (overrides preset). Minimum 2, maximum 10 modes.",
      },
      mergeStrategy: {
        type: "string",
        enum: [
          "union",
          "intersection",
          "weighted",
          "hierarchical",
          "dialectical",
        ],
        default: "union",
        description: "Strategy for merging insights from different modes",
      },
      sessionId: {
        type: "string",
        description: "Optional session ID to associate analysis with",
      },
      context: {
        type: "string",
        description:
          "Additional context or background information for the analysis",
      },
      timeoutPerMode: {
        type: "integer",
        minimum: 1000,
        maximum: 120000,
        default: 30000,
        description:
          "Ignored. Accepted for compatibility only: each mode runs to completion and no time limit applies (range 1000-120000, default 30000)",
      },
    },
    required: ["thought"],
    additionalProperties: false,
  },
} as const;

/**
 * All tool schemas as array (v8.4.0 - 13 tools)
 * Phase 12 Sprint 3: Added deepthinking_analyze
 * Phase 14: Added deepthinking_engineering and deepthinking_academic
 */
export const jsonSchemas = [
  deepthinking_core_schema,
  deepthinking_standard_schema,
  deepthinking_mathematics_schema,
  deepthinking_temporal_schema,
  deepthinking_probabilistic_schema,
  deepthinking_causal_schema,
  deepthinking_strategic_schema,
  deepthinking_analytical_schema,
  deepthinking_scientific_schema,
  deepthinking_engineering_schema,
  deepthinking_academic_schema,
  deepthinking_session_schema,
  deepthinking_analyze_schema,
] as const;
