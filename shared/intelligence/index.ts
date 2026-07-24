/**
 * Engineering Intelligence Foundation — public API.
 * Contracts and extension points only. No implementations.
 */

export type {
  EngineeringCapabilityIntelligenceExtensions,
  EngineeringCapabilityResult,
  IntelligenceModuleDescriptor,
  IntelligenceModuleId,
  IntelligenceModuleStatus,
  WithIntelligenceExtensions,
} from "./types";

export { INTELLIGENCE_MODULES } from "./types";

export type {
  TimelineEvent,
  TimelineEventType,
  TimelineSequence,
  TimelineEvidence,
  TimelineConfidence,
  TimelineProvider,
  TimelineProviderResult,
} from "./timeline-types";

export type {
  PossibleCause,
  ProbabilityScore,
  EvidenceWeight,
  ProbabilityExplanation,
  ProbabilityProvider,
  ProbabilityProviderResult,
} from "./probability-types";

export type {
  RecommendationBenefit,
  ImplementationDifficulty,
  PriorityScore,
  RankedRecommendation,
  RecommendationRanking,
  RecommendationRankingProvider,
} from "./recommendation-ranking-types";

export type {
  EstimatedSaving,
  EstimatedInvestment,
  PaybackPeriod,
  AnnualSaving,
  ROIResult,
  ROIProvider,
} from "./roi-types";

export type {
  FuelImpact,
  CO2Impact,
  WaterImpact,
  EmissionImpact,
  SustainabilityImpact,
  SustainabilityProvider,
} from "./sustainability-types";

export type {
  TraceabilitySource,
  FormulaTraceabilityRecord,
  TraceabilityChain,
  TraceabilityProvider,
} from "./traceability-types";

export type {
  AssumptionCategory,
  AssumptionValidity,
  EngineeringAssumption,
  AssumptionSet,
  AssumptionProvider,
} from "./assumption-types";

export type { IntelligenceProviderRegistry } from "./registry";

export {
  INTELLIGENCE_PROVIDER_REGISTRY,
  registerTimelineProvider,
  registerProbabilityProvider,
  registerRecommendationRankingProvider,
  registerROIProvider,
  registerSustainabilityProvider,
  registerTraceabilityProvider,
  registerAssumptionProvider,
  getProvidersForCapability,
  getRegisteredProviderCount,
} from "./registry";
