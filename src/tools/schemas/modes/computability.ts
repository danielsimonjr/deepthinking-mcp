/**
 * Computability Mode Fields
 *
 * The twelve fields that ComputabilityHandler reads from a computability
 * thought. The handler fills the missing members of a machine, a reduction, a
 * diagonalization and a proof with defaults, so every member here is optional.
 * The advertised schema of `deepthinking_mathematics` lists a part of these
 * fields (see `advertised-omissions.ts`); this schema accepts and bounds all of
 * them.
 */

import { z } from "zod";
import {
  IdSchema,
  NameSchema,
  TextSchema,
  IdArraySchema,
  TextArraySchema,
  tolerantFields,
} from "../shared.js";
import { MAX_LENGTHS } from "../../../utils/sanitization.js";

const NESTED = MAX_LENGTHS.NESTED_ARRAY_ITEMS;

const MachineSchema = z.object({
  id: IdSchema.optional(),
  name: NameSchema.optional(),
  description: TextSchema.optional(),
  states: IdArraySchema.optional(),
  inputAlphabet: IdArraySchema.optional(),
  tapeAlphabet: IdArraySchema.optional(),
  blankSymbol: IdSchema.optional(),
  transitions: z
    .array(
      z.object({
        fromState: IdSchema,
        readSymbol: IdSchema,
        toState: IdSchema,
        writeSymbol: IdSchema,
        direction: z.enum(["L", "R", "S"]),
      }),
    )
    .max(NESTED)
    .optional(),
  initialState: IdSchema.optional(),
  acceptStates: IdArraySchema.optional(),
  rejectStates: IdArraySchema.optional(),
  type: z
    .enum(["deterministic", "nondeterministic", "multi_tape", "oracle"])
    .optional(),
  oracle: IdSchema.optional(),
});

const ReductionSchema = z.object({
  id: IdSchema.optional(),
  fromProblem: IdSchema.optional(),
  toProblem: IdSchema.optional(),
  type: z
    .enum(["many_one", "turing", "polynomial_time", "log_space"])
    .optional(),
  reductionFunction: z
    .object({
      description: TextSchema.optional(),
      inputTransformation: TextSchema.optional(),
      outputInterpretation: TextSchema.optional(),
      preserves: TextSchema.optional(),
    })
    .optional(),
  correctnessProof: z
    .object({
      forwardDirection: TextSchema.optional(),
      backwardDirection: TextSchema.optional(),
    })
    .optional(),
  reductionComplexity: TextSchema.optional(),
});

const DiagonalizationSchema = z.object({
  id: IdSchema.optional(),
  enumeration: z
    .object({
      description: TextSchema.optional(),
      indexSet: IdSchema.optional(),
      enumeratedObjects: TextSchema.optional(),
    })
    .optional(),
  diagonalConstruction: z
    .object({
      description: TextSchema.optional(),
      rule: TextSchema.optional(),
      resultingObject: TextSchema.optional(),
    })
    .optional(),
  contradiction: z
    .object({
      assumption: TextSchema.optional(),
      consequence: TextSchema.optional(),
      impossibility: TextSchema.optional(),
    })
    .optional(),
  pattern: z.enum(["cantor", "turing", "godel", "rice", "custom"]).optional(),
  historicalNote: TextSchema.optional(),
});

const DecisionProblemSchema = z.object({
  id: IdSchema.optional(),
  name: NameSchema.optional(),
  description: TextSchema.optional(),
  inputFormat: TextSchema.optional(),
  question: TextSchema.optional(),
  yesInstances: TextArraySchema.optional(),
  noInstances: TextArraySchema.optional(),
  decidabilityStatus: z
    .enum(["decidable", "semi_decidable", "undecidable", "unknown"])
    .optional(),
  complexityClass: IdSchema.optional(),
  reducesTo: IdArraySchema.optional(),
  reducesFrom: IdArraySchema.optional(),
});

const ClassicProblemEnum = z.enum([
  "halting_problem",
  "acceptance_problem",
  "emptiness_problem",
  "equivalence_problem",
  "regularity_problem",
  "ambiguity_problem",
  "post_correspondence",
  "hilberts_tenth",
]);

/** Fields that ComputabilityHandler reads, to spread into the mathematics tool schema. */
const fields = {
  machines: z.array(MachineSchema).max(NESTED).optional(),
  computationTrace: z
    .object({
      machine: IdSchema.optional(),
      input: TextSchema.optional(),
      steps: z
        .array(
          z.object({
            stepNumber: z.number().int().min(0),
            state: IdSchema,
            tapeContents: TextSchema,
            headPosition: z.number().int(),
          }),
        )
        .max(NESTED)
        .optional(),
      result: z.enum(["accept", "reject", "loop", "running"]).optional(),
      totalSteps: z.number().int().min(0).optional(),
      spaceUsed: z.number().int().min(0).optional(),
      isTerminating: z.boolean().optional(),
      terminationReason: TextSchema.optional(),
    })
    .optional(),
  problems: z.array(DecisionProblemSchema).max(NESTED).optional(),
  currentProblem: DecisionProblemSchema.optional(),
  reductions: z.array(ReductionSchema).max(NESTED).optional(),
  reductionChain: IdArraySchema.optional(),
  decidabilityProof: z
    .object({
      id: IdSchema.optional(),
      problem: TextSchema.optional(),
      conclusion: z
        .enum(["decidable", "semi_decidable", "undecidable"])
        .optional(),
      method: z
        .enum([
          "direct_machine",
          "reduction",
          "diagonalization",
          "rice_theorem",
          "oracle",
        ])
        .optional(),
      decidingMachine: MachineSchema.optional(),
      reduction: ReductionSchema.optional(),
      knownUndecidableProblem: IdSchema.optional(),
      diagonalization: DiagonalizationSchema.optional(),
      riceApplication: z
        .object({
          property: TextSchema,
          isNontrivial: z.boolean(),
          isSemantic: z.boolean(),
        })
        .optional(),
      proofSteps: TextArraySchema.optional(),
      keyInsights: TextArraySchema.optional(),
    })
    .optional(),
  diagonalization: DiagonalizationSchema.optional(),
  complexityAnalysis: z
    .object({
      id: IdSchema.optional(),
      problem: TextSchema.optional(),
      timeComplexity: z
        .object({
          upperBound: IdSchema,
          lowerBound: IdSchema.optional(),
          tightBound: IdSchema.optional(),
          worstCase: IdSchema.optional(),
          averageCase: IdSchema.optional(),
          bestCase: IdSchema.optional(),
        })
        .optional(),
      spaceComplexity: z
        .object({
          upperBound: IdSchema,
          lowerBound: IdSchema.optional(),
          tightBound: IdSchema.optional(),
        })
        .optional(),
      complexityClass: IdSchema.optional(),
      classJustification: TextSchema.optional(),
      hardnessResults: z
        .object({
          hardFor: IdSchema,
          completeFor: IdSchema.optional(),
          reductionUsed: IdSchema.optional(),
        })
        .optional(),
      openQuestions: TextArraySchema.optional(),
    })
    .optional(),
  oracleAnalysis: z
    .object({
      id: IdSchema.optional(),
      baseClass: IdSchema.optional(),
      oracle: IdSchema.optional(),
      resultingClass: IdSchema.optional(),
      relativizedResults: z
        .array(
          z.object({
            statement: TextSchema,
            holdsRelativeTo: IdArraySchema.optional(),
            failsRelativeTo: IdArraySchema.optional(),
          }),
        )
        .max(NESTED)
        .optional(),
      separationOracles: IdArraySchema.optional(),
      collapseOracles: IdArraySchema.optional(),
    })
    .optional(),
  classicProblems: z.array(ClassicProblemEnum).max(8).optional(),
  keyInsight: TextSchema.optional(),
};

/** Fields that ComputabilityHandler reads; a malformed value is ignored. */
export const computabilityFields = tolerantFields(fields);
