/**
 * Engineering Intelligence — core shared contracts.
 * Architecture foundation only. No calculations, no UI.
 */

import type { AssumptionSet } from "./assumption-types";
import type { ProbabilityExplanation } from "./probability-types";
import type { RecommendationRanking } from "./recommendation-ranking-types";
import type { ROIResult } from "./roi-types";
import type { SustainabilityImpact } from "./sustainability-types";
import type { TimelineSequence } from "./timeline-types";
import type { TraceabilityChain } from "./traceability-types";

/**
 * Optional intelligence sections any Engineering Capability may expose.
 * All fields are optional — existing capabilities work without them.
 */
export type EngineeringCapabilityIntelligenceExtensions = {
  timeline?: TimelineSequence;
  probability?: ProbabilityExplanation;
  recommendationRanking?: RecommendationRanking;
  roi?: ROIResult;
  engineeringAssumptions?: AssumptionSet;
  formulaTraceability?: TraceabilityChain;
  sustainabilityImpact?: SustainabilityImpact;
  /** Optional published engineering signals */
  signals?: import("@/shared/signals").EngineeringSignal[];
};

/**
 * Extends any capability result with optional intelligence sections.
 * Usage: type ExtendedResult = WithIntelligenceExtensions<BoilerEfficiencyCapabilityResult>
 */
export type WithIntelligenceExtensions<TCapabilityResult> =
  TCapabilityResult & EngineeringCapabilityIntelligenceExtensions;

/** Marker for capability results that may include intelligence extensions */
export type EngineeringCapabilityResult<TCore = unknown> = TCore &
  Partial<EngineeringCapabilityIntelligenceExtensions>;

/** Intelligence module identifiers for registry and future engines */
export type IntelligenceModuleId =
  | "timeline"
  | "probability"
  | "recommendation-ranking"
  | "roi"
  | "sustainability"
  | "traceability"
  | "assumptions";

export type IntelligenceModuleStatus =
  | "foundation"
  | "planned"
  | "active"
  | "deprecated";

export type IntelligenceModuleDescriptor = {
  id: IntelligenceModuleId;
  title: string;
  status: IntelligenceModuleStatus;
  description: string;
};

export const INTELLIGENCE_MODULES: IntelligenceModuleDescriptor[] = [
  {
    id: "timeline",
    title: "Timeline Analysis",
    status: "foundation",
    description: "Temporal sequence of engineering events and evidence.",
  },
  {
    id: "probability",
    title: "Probability Analysis",
    status: "foundation",
    description: "Weighted root-cause probability scoring.",
  },
  {
    id: "recommendation-ranking",
    title: "Recommendation Ranking",
    status: "foundation",
    description: "Benefit-weighted recommendation prioritization.",
  },
  {
    id: "roi",
    title: "ROI Calculation",
    status: "foundation",
    description: "Investment and payback analysis for recommendations.",
  },
  {
    id: "sustainability",
    title: "Sustainability Impact",
    status: "foundation",
    description: "Fuel, CO₂, water, and emission impact contracts.",
  },
  {
    id: "traceability",
    title: "Formula Traceability",
    status: "foundation",
    description: "Formula, standard, and source traceability chain.",
  },
  {
    id: "assumptions",
    title: "Engineering Assumptions",
    status: "foundation",
    description: "Declared assumptions behind engineering calculations.",
  },
];
