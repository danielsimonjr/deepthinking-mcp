/**
 * Academic Mode Handler Fields
 *
 * The fields that the four academic handlers (synthesis, argumentation,
 * critique, analysis) read, and that Zod would otherwise remove before the
 * handler runs. Each handler keeps these blocks as sent and fills the missing
 * parts with defaults, so every member is optional. The advertised schema of
 * `deepthinking_academic` lists a part of these fields (see
 * `advertised-omissions.ts`); this schema accepts and bounds all of them.
 */

import { z } from "zod";
import {
  IdSchema,
  NameSchema,
  TextSchema,
  IdArraySchema,
  TextArraySchema,
  boundedRecord,
  tolerantFields,
} from "../shared.js";
import { MAX_LENGTHS } from "../../../utils/sanitization.js";

const NESTED = MAX_LENGTHS.NESTED_ARRAY_ITEMS;

const id = IdSchema.optional();
const name = NameSchema.optional();
const text = TextSchema.optional();
const ids = IdArraySchema.optional();
const texts = TextArraySchema.optional();
const num = z.number().optional();
const flag = z.boolean().optional();
const score = z.number().min(0).max(1).optional();
const count = z.number().int().min(0).optional();

type Shape = Record<string, z.ZodTypeAny>;
const obj = (shape: Shape) => z.object(shape).optional();
const list = (shape: Shape) => z.array(z.object(shape)).max(NESTED).optional();
const oneOf = <T extends [string, ...string[]]>(...values: T) =>
  z.enum(values).optional();

// Shapes shared by several fields. They are factories of values, and Zod
// inlines them in the derived JSON Schema.
const conceptShape: Shape = {
  id,
  term: name,
  definition: text,
  sourceIds: ids,
  frequency: count,
  importance: score,
  relatedConcepts: ids,
  variations: ids,
};

const relationShape: Shape = {
  id,
  fromId: id,
  toId: id,
  type: oneOf(
    "causes",
    "correlates",
    "contradicts",
    "supports",
    "extends",
    "refines",
    "subsumes",
  ),
  strength: score,
  evidence: ids,
  description: text,
};

const claimShape: Shape = {
  id,
  statement: text,
  type: oneOf("fact", "value", "policy", "definition", "cause"),
  scope: oneOf("universal", "general", "particular"),
  strength: oneOf("strong", "moderate", "tentative"),
  contested: flag,
  latex: text,
};

const groundsShape: Shape = {
  id,
  type: oneOf(
    "empirical",
    "statistical",
    "testimonial",
    "analogical",
    "logical",
    "textual",
  ),
  content: text,
  source: id,
  reliability: score,
  relevance: score,
  sufficiency: oneOf("sufficient", "partial", "insufficient"),
  verifiable: flag,
};

const warrantShape: Shape = {
  id,
  statement: text,
  type: oneOf(
    "generalization",
    "analogy",
    "causal",
    "authority",
    "principle",
    "definition",
  ),
  implicit: flag,
  strength: score,
  assumptions: ids,
  groundsIds: ids,
  claimId: id,
};

const backingShape: Shape = {
  id,
  content: text,
  type: oneOf(
    "theoretical",
    "empirical",
    "authoritative",
    "definitional",
    "precedent",
  ),
  source: id,
  warrantId: id,
  credibility: score,
};

const qualifierShape: Shape = {
  id,
  term: name,
  certainty: score,
  conditions: ids,
  scope: id,
};

const rebuttalShape: Shape = {
  id,
  objection: text,
  type: oneOf("factual", "logical", "ethical", "practical", "definitional"),
  strength: oneOf("strong", "moderate", "weak"),
  targetElement: oneOf("claim", "grounds", "warrant", "backing"),
  targetId: id,
  response: obj({
    strategy: oneOf("refute", "concede", "qualify", "reframe", "outweigh"),
    content: text,
    effectiveness: score,
  }),
};

const toulminShape: Shape = {
  id,
  name,
  claim: obj(claimShape),
  grounds: list(groundsShape),
  warrants: list(warrantShape),
  backings: list(backingShape),
  qualifiers: list(qualifierShape),
  rebuttals: list(rebuttalShape),
  overallStrength: score,
  validity: oneOf("valid", "invalid", "questionable"),
  soundness: oneOf("sound", "unsound", "questionable"),
};

const dialecticPositionShape: Shape = {
  id,
  role: oneOf("thesis", "antithesis", "synthesis"),
  statement: text,
  proponents: ids,
  arguments: list(toulminShape),
  strengths: texts,
  weaknesses: texts,
};

const codeShape: Shape = {
  id,
  label: name,
  definition: text,
  type: oneOf(
    "descriptive",
    "in_vivo",
    "process",
    "initial",
    "focused",
    "axial",
    "theoretical",
    "emotion",
    "value",
    "versus",
    "evaluation",
  ),
  examples: ids,
  dataSegmentIds: ids,
  frequency: count,
  parentCodeId: id,
  childCodeIds: ids,
  relatedCodeIds: ids,
  memoIds: ids,
};

const dataSegmentShape: Shape = {
  id,
  sourceId: id,
  text,
  startPosition: count,
  endPosition: count,
  context: text,
  participantId: id,
  codes: ids,
  memos: ids,
};

const qualitativeThemeShape: Shape = {
  id,
  name,
  definition: text,
  level: oneOf("initial", "candidate", "refined", "final"),
  codeIds: ids,
  dataSegmentIds: ids,
  subthemeIds: ids,
  parentThemeId: id,
  prevalence: score,
  richness: score,
  keyQuotes: list({ quote: text, sourceId: id, significance: text }),
  narrative: text,
  boundaryConditions: texts,
  memoIds: ids,
};

const methodologyShape: Shape = {
  id,
  design: obj({
    designType: id,
    appropriateness: oneOf(
      "appropriate",
      "somewhat_appropriate",
      "inappropriate",
    ),
    justification: text,
    alternatives: texts,
    rating: num,
  }),
  sample: obj({
    sampleSize: count,
    sampleType: id,
    representativeness: oneOf("representative", "limited", "biased", "unclear"),
    selectionMethod: text,
    adequacy: oneOf("adequate", "marginal", "inadequate"),
    concerns: texts,
    rating: num,
  }),
  analysis: obj({
    methods: ids,
    appropriateness: oneOf(
      "appropriate",
      "somewhat_appropriate",
      "inappropriate",
    ),
    rigor: oneOf("rigorous", "adequate", "inadequate"),
    transparency: oneOf("transparent", "partial", "opaque"),
    reproducibility: oneOf("reproducible", "partially", "not_reproducible"),
    concerns: texts,
    rating: num,
  }),
  validity: obj({
    internal: obj({ rating: num, threats: texts, mitigations: texts }),
    external: obj({ rating: num, generalizability: text, limitations: texts }),
    construct: obj({ rating: num, operationalization: text, concerns: texts }),
    statistical: obj({
      rating: num,
      powerAnalysis: flag,
      effectSizes: flag,
      concerns: texts,
    }),
  }),
  overallRating: num,
  majorConcerns: texts,
  minorConcerns: texts,
};

const academicFields = {
  // Synthesis
  concepts: list(conceptShape),
  findings: list({
    id,
    statement: text,
    sourceIds: ids,
    evidenceStrength: oneOf("strong", "moderate", "weak", "conflicting"),
    methodology: text,
    limitations: texts,
    implications: texts,
    replicationStatus: oneOf(
      "replicated",
      "partial",
      "not_replicated",
      "unknown",
    ),
  }),
  patterns: list({
    id,
    name,
    description: text,
    type: oneOf(
      "trend",
      "correlation",
      "causal",
      "methodological",
      "theoretical",
    ),
    sourceIds: ids,
    confidence: score,
    exceptions: texts,
    conditions: texts,
  }),
  relations: list(relationShape),
  contradictions: list({
    id,
    description: text,
    position1: obj({ statement: text, sourceIds: ids, reasoning: text }),
    position2: obj({ statement: text, sourceIds: ids, reasoning: text }),
    possibleResolution: text,
    methodologicalDifferences: texts,
    contextualDifferences: texts,
  }),
  framework: obj({
    id,
    name,
    description: text,
    coreConstructs: list(conceptShape),
    relationships: list(relationShape),
    assumptions: texts,
    scope: text,
    limitations: texts,
    applicability: texts,
    diagram: text,
  }),
  conclusions: list({
    statement: text,
    confidence: score,
    supportingSources: ids,
    qualifications: texts,
    implications: texts,
    futureDirections: texts,
  }),
  reviewMetadata: obj({
    searchStrategy: texts,
    inclusionCriteria: texts,
    exclusionCriteria: texts,
    dateRange: obj({ from: num, to: num }),
    totalSourcesFound: count,
    sourcesIncluded: count,
    sourcesExcluded: count,
  }),

  // Argumentation
  currentClaim: obj(claimShape),
  backings: list(backingShape),
  qualifiers: list(qualifierShape),
  arguments: list(toulminShape),
  currentArgument: obj(toulminShape),
  argumentChain: obj({
    id,
    arguments: list(toulminShape),
    finalClaim: obj(claimShape),
    chainStrength: score,
    weakestLink: id,
  }),
  dialectic: obj({
    id,
    topic: text,
    thesis: obj(dialecticPositionShape),
    antithesis: obj(dialecticPositionShape),
    synthesis: obj(dialecticPositionShape),
    resolution: oneOf(
      "thesis_prevails",
      "antithesis_prevails",
      "synthesis_achieved",
      "unresolved",
    ),
    resolutionReasoning: text,
  }),
  rhetoricalStrategies: list({
    id,
    appeal: oneOf("ethos", "pathos", "logos"),
    technique: text,
    content: text,
    effectiveness: score,
    appropriateness: oneOf("appropriate", "questionable", "inappropriate"),
    context: text,
  }),
  audienceConsideration: obj({
    targetAudience: text,
    sharedAssumptions: texts,
    potentialResistance: texts,
    persuasionStrategy: text,
  }),
  fallacies: list({
    id,
    name,
    category: oneOf("formal", "informal"),
    description: text,
    location: text,
    severity: oneOf("critical", "significant", "minor"),
    correction: text,
  }),

  // Critique
  methodologyEvaluation: obj(methodologyShape),
  argumentCritique: obj({
    id,
    logicalStructure: obj({
      premises: obj({ stated: texts, unstated: texts, questionable: texts }),
      conclusions: obj({
        main: text,
        supporting: texts,
        overreaching: texts,
      }),
      inferentialGaps: texts,
      circularReasoning: flag,
      overallCoherence: num,
    }),
    fallaciesIdentified: list({
      name,
      location: text,
      severity: oneOf("critical", "significant", "minor"),
    }),
    unsupportedClaims: texts,
    overinterpretations: texts,
    strengths: texts,
    rating: num,
  }),
  evidenceCritique: obj({
    id,
    evidenceProvided: list({
      description: text,
      quality: obj({
        type: oneOf("primary", "secondary", "tertiary"),
        reliability: num,
        validity: num,
        relevance: num,
        sufficiency: num,
        concerns: texts,
      }),
    }),
    evidenceMissing: texts,
    cherryPicking: flag,
    misrepresentation: texts,
    appropriateCitations: flag,
    overallRating: num,
  }),
  contributionEvaluation: obj({
    id,
    novelty: obj({
      theoreticalNovelty: num,
      methodologicalNovelty: num,
      empiricalNovelty: num,
      overallNovelty: num,
      comparisonToExisting: text,
      incrementalOrTransformative: oneOf(
        "incremental",
        "significant",
        "transformative",
      ),
    }),
    impact: obj({
      potentialImpact: oneOf("high", "moderate", "low"),
      targetAudience: texts,
      practicalImplications: texts,
      theoreticalImplications: texts,
      limitations: texts,
    }),
    clarity: num,
    significance: oneOf("major", "moderate", "minor", "unclear"),
    positionInLiterature: text,
  }),
  critiquePoints: list({
    id,
    type: oneOf("strength", "weakness", "concern", "suggestion"),
    category: oneOf(
      "methodology",
      "argument",
      "evidence",
      "contribution",
      "writing",
      "ethics",
    ),
    severity: oneOf("critical", "major", "minor", "neutral"),
    description: text,
    location: text,
    recommendation: text,
    evidence: text,
  }),
  improvements: list({
    id,
    area: text,
    current: text,
    suggested: text,
    rationale: text,
    priority: oneOf("essential", "recommended", "optional"),
    feasibility: oneOf("easy", "moderate", "difficult"),
  }),
  verdict: obj({
    recommendation: oneOf(
      "accept",
      "minor_revision",
      "major_revision",
      "reject",
    ),
    confidence: score,
    summary: text,
    majorStrengths: texts,
    majorWeaknesses: texts,
    keyImprovements: texts,
  }),

  // Analysis
  dataSegments: list(dataSegmentShape),
  totalSegments: count,
  codebook: obj({
    id,
    name,
    version: num,
    codes: list(codeShape),
    codeHierarchy: obj({
      rootCodeIds: ids,
      parentChildMap: boundedRecord(IdSchema, IdArraySchema).optional(),
    }),
    cooccurrences: list({
      codeId1: id,
      codeId2: id,
      frequency: count,
      segmentIds: ids,
      relationship: text,
    }),
    intercoderReliability: score,
  }),
  currentCodes: list(codeShape),
  thematicMap: obj({
    id,
    name,
    themes: list(qualitativeThemeShape),
    relationships: list({
      themeId1: id,
      themeId2: id,
      type: oneOf(
        "hierarchical",
        "associative",
        "causal",
        "temporal",
        "contrast",
      ),
      description: text,
    }),
    overarchingNarrative: text,
    diagramNotation: text,
  }),
  gtCategories: list({
    id,
    name,
    definition: text,
    properties: list({ name, dimensions: texts }),
    codes: ids,
    isCore: flag,
    saturation: oneOf("saturated", "developing", "sparse"),
    relationships: list({
      categoryId: id,
      type: oneOf("causal", "contextual", "consequential", "strategy"),
      description: text,
    }),
  }),
  theoreticalSampling: list({
    id,
    currentGaps: texts,
    samplingDecision: text,
    rationale: text,
    categoryTargeted: id,
    outcome: text,
  }),
  discoursePatterns: list({
    id,
    name,
    description: text,
    type: oneOf(
      "interpretive_repertoire",
      "subject_position",
      "ideological_dilemma",
      "rhetorical_device",
      "power_relation",
    ),
    examples: list(dataSegmentShape),
    function: text,
    effects: texts,
  }),
  rigorAssessment: obj({
    credibility: obj({ rating: num, strategies: texts }),
    transferability: obj({
      rating: num,
      thickDescription: flag,
      contextProvided: flag,
    }),
    dependability: obj({
      rating: num,
      auditTrail: flag,
      codebookStability: num,
    }),
    confirmability: obj({
      rating: num,
      reflexivity: flag,
      peerDebriefing: flag,
    }),
    saturation: obj({
      achieved: flag,
      evidence: text,
      newCodesLastN: count,
    }),
  }),
};

/** Fields that the academic handlers read; a malformed value is ignored. */
export const academicHandlerFields = tolerantFields(academicFields);
