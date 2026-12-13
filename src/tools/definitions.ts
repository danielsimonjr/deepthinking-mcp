/**
 * Focused Tool Definitions (v8.4.0)
 * Sprint 5 Task 5.4: Split monolithic tool into focused tools
 * Phase 12 Sprint 3: Added deepthinking_analyze (13 total tools)
 * Phase 14: Added deepthinking_engineering and deepthinking_academic
 *
 * REFACTORED: Now using hand-written JSON schemas like working MCP servers
 * - Follows pattern from sequential-thinking-mcp and memory-mcp
 * - Zod schemas kept for runtime validation only
 */

import { jsonSchemas } from "./json-schemas.js";
import { withZodBounds } from "./schema-bounds.js";
import { SessionActionSchema } from "./schemas/base.js";
import { CoreModeSchema, StandardSchema } from "./schemas/modes/core.js";
import { MathSchema } from "./schemas/modes/mathematics.js";
import { TemporalSchema } from "./schemas/modes/temporal.js";
import { ProbabilisticSchema } from "./schemas/modes/probabilistic.js";
import { CausalSchema } from "./schemas/modes/causal.js";
import { StrategicSchema } from "./schemas/modes/strategic.js";
import { AnalyticalSchema } from "./schemas/modes/analytical.js";
import { ScientificSchema } from "./schemas/modes/scientific.js";
import { EngineeringSchema } from "./schemas/modes/engineering.js";
import { AcademicSchema } from "./schemas/modes/academic.js";
import { academicHandlerFields } from "./schemas/modes/academic-fields.js";
import { computabilityFields } from "./schemas/modes/computability.js";
import { analyzeInputSchema } from "./schemas/analyze.js";

/**
 * Tool name to schema mapping for validation
 * Phase 12 Sprint 3: Added deepthinking_analyze
 * Phase 14: Added engineering and academic schemas
 */
export const toolSchemas = {
  deepthinking_core: CoreModeSchema,
  deepthinking_standard: StandardSchema,
  deepthinking_mathematics: MathSchema,
  deepthinking_temporal: TemporalSchema,
  deepthinking_probabilistic: ProbabilisticSchema,
  deepthinking_causal: CausalSchema,
  deepthinking_strategic: StrategicSchema,
  deepthinking_analytical: AnalyticalSchema,
  deepthinking_scientific: ScientificSchema,
  deepthinking_engineering: EngineeringSchema,
  deepthinking_academic: AcademicSchema,
  deepthinking_session: SessionActionSchema,
  deepthinking_analyze: analyzeInputSchema,
} as const;

/**
 * The advertised definitions: the hand-written JSON Schemas, each carrying the
 * length, count and numeric bounds of the Zod schema that enforces its tool
 * (see `schema-bounds.ts`). Property names, `required` lists and enums stay
 * hand-written; `advertised-schema-conformance.test.ts` checks them.
 */
const advertised = jsonSchemas.map((definition) =>
  withZodBounds(
    definition,
    toolSchemas[definition.name as keyof typeof toolSchemas],
  ),
) as unknown as typeof jsonSchemas;

/**
 * 13 focused tools with hand-written JSON schemas (v8.4.0)
 * Zod schemas used only for runtime validation
 * Phase 5: Added deepthinking_core for fundamental reasoning
 * Phase 12 Sprint 3: Added deepthinking_analyze
 * Phase 14: Added deepthinking_engineering and deepthinking_academic
 */
export const tools = {
  deepthinking_core: advertised[0],
  deepthinking_standard: advertised[1],
  deepthinking_mathematics: advertised[2],
  deepthinking_temporal: advertised[3],
  deepthinking_probabilistic: advertised[4],
  deepthinking_causal: advertised[5],
  deepthinking_strategic: advertised[6],
  deepthinking_analytical: advertised[7],
  deepthinking_scientific: advertised[8],
  deepthinking_engineering: advertised[9],
  deepthinking_academic: advertised[10],
  deepthinking_session: advertised[11],
  deepthinking_analyze: advertised[12],
};

/**
 * All tools as array for MCP ListTools
 */
export const toolList = advertised;

/**
 * Mode to tool name mapping for routing
 * Phase 14: every mode in FULLY_IMPLEMENTED_MODES (34 today) is accessible
 * v9.1.0: Added historical mode to temporal tool
 * v9.3.4: Added stochastic, constraint, modal and recursive. Each had a full
 *   handler, a registered validator and a place in FULLY_IMPLEMENTED_MODES, but
 *   no tool accepted the value -- so a client told by `recommend_mode` to use
 *   e.g. `stochastic` for a Monte Carlo problem had no tool that would take it.
 *   `custom` is deliberately still absent: it is the one mode NOT in
 *   FULLY_IMPLEMENTED_MODES, and its payload (`customFields[].value`,
 *   `metadata`) is arbitrary user data that the MAX_LENGTHS input caps cannot
 *   bound. Exposing it is a separate decision, not an oversight to patch here.
 *
 * This map covers all 34 fully-implemented modes.
 */
export const modeToToolMap: Record<string, string> = {
  // Core reasoning modes (fundamental)
  inductive: "deepthinking_core",
  deductive: "deepthinking_core",
  abductive: "deepthinking_core",

  // Standard workflow modes
  sequential: "deepthinking_standard",
  shannon: "deepthinking_standard",
  hybrid: "deepthinking_standard",

  // Math/Physics/Computability modes
  mathematics: "deepthinking_mathematics",
  physics: "deepthinking_mathematics",
  computability: "deepthinking_mathematics",

  // Temporal/Historical modes
  temporal: "deepthinking_temporal",
  historical: "deepthinking_temporal",

  // Probabilistic modes
  bayesian: "deepthinking_probabilistic",
  evidential: "deepthinking_probabilistic",
  stochastic: "deepthinking_probabilistic",

  // Causal modes
  causal: "deepthinking_causal",
  counterfactual: "deepthinking_causal",

  // Strategic modes
  gametheory: "deepthinking_strategic",
  optimization: "deepthinking_strategic",
  constraint: "deepthinking_strategic",

  // Analytical modes (includes cryptanalytic)
  analogical: "deepthinking_analytical",
  firstprinciples: "deepthinking_analytical",
  metareasoning: "deepthinking_analytical",
  cryptanalytic: "deepthinking_analytical",

  // Scientific modes
  scientificmethod: "deepthinking_scientific",
  systemsthinking: "deepthinking_scientific",
  formallogic: "deepthinking_scientific",
  modal: "deepthinking_scientific",

  // Engineering modes (Phase 14)
  engineering: "deepthinking_engineering",
  algorithmic: "deepthinking_engineering",
  recursive: "deepthinking_engineering",

  // Academic research modes (Phase 14)
  synthesis: "deepthinking_academic",
  argumentation: "deepthinking_academic",
  critique: "deepthinking_academic",
  analysis: "deepthinking_academic",
};

/**
 * Get the appropriate tool for a mode
 */
export function getToolForMode(mode: string): string {
  const tool = modeToToolMap[mode];
  if (!tool) {
    // Default to standard for unknown modes
    return "deepthinking_standard";
  }
  return tool;
}

/**
 * Check if a tool name is valid
 */
export function isValidTool(toolName: string): boolean {
  return toolName in toolSchemas;
}

/**
 * Get schema for a tool
 */
export function getSchemaForTool(toolName: string) {
  if (!isValidTool(toolName)) {
    throw new Error(`Unknown tool: ${toolName}`);
  }
  return toolSchemas[toolName as keyof typeof toolSchemas];
}

/**
 * The newly declared fields of each tool that drop a malformed value (see
 * `tolerantFields` in `schemas/shared.ts`), in schema order. The server names
 * the ones that it dropped in the reply.
 */
export const tolerantFieldNames: Readonly<Record<string, readonly string[]>> = {
  deepthinking_academic: Object.keys(academicHandlerFields),
  deepthinking_mathematics: Object.keys(computabilityFields),
};

/**
 * Name the tolerant fields that the call sent and the schema dropped.
 *
 * @param toolName - The tool that was called.
 * @param raw - The arguments as the client sent them.
 * @param parsed - The arguments after the Zod schema ran.
 * @returns The names of the dropped fields, in schema order; empty when none.
 */
export function ignoredFields(
  toolName: string,
  raw: unknown,
  parsed: unknown,
): string[] {
  if (typeof raw !== "object" || raw === null) return [];
  const sent = raw as Record<string, unknown>;
  const kept = (parsed ?? {}) as Record<string, unknown>;
  return (tolerantFieldNames[toolName] ?? []).filter(
    (name) => sent[name] !== undefined && kept[name] === undefined,
  );
}
