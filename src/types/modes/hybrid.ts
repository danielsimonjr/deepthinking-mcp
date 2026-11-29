/**
 * Hybrid Reasoning Mode - Type Definitions
 * Combines multiple reasoning modes with dynamic switching
 */

import {
  BaseThought,
  ThinkingMode,
  ShannonStage,
  ExtendedThoughtType,
} from "../core.js";

import type { MathematicalModel } from "./mathematics.js";
import type { PhysicalInterpretation, TensorProperties } from "./physics.js";

export type { MathematicalModel, PhysicalInterpretation, TensorProperties };

/**
 * Hybrid-mode thought
 * Combines features from multiple reasoning modes
 */
export interface HybridThought extends BaseThought {
  mode: ThinkingMode.HYBRID;
  thoughtType?: ExtendedThoughtType;
  stage?: ShannonStage;
  uncertainty?: number;
  dependencies?: string[];
  assumptions?: string[];
  revisionReason?: string;
  mathematicalModel?: MathematicalModel;
  tensorProperties?: TensorProperties;
  physicalInterpretation?: PhysicalInterpretation;
  primaryMode: "sequential" | "shannon" | "mathematics" | "physics";
  secondaryFeatures: string[];
  switchReason?: string;
}

/** Re-exported from core.ts, which holds the one definition. */
export { isHybridThought } from "../core.js";
