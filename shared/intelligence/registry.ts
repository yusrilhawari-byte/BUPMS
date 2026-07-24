/**
 * Intelligence Registry — extension point for future intelligence modules.
 * Future providers register here. No engine modification required.
 */

import type { AssumptionProvider } from "./assumption-types";
import type { ProbabilityProvider } from "./probability-types";
import type { RecommendationRankingProvider } from "./recommendation-ranking-types";
import type { ROIProvider } from "./roi-types";
import type { SustainabilityProvider } from "./sustainability-types";
import type { TimelineProvider } from "./timeline-types";
import type { TraceabilityProvider } from "./traceability-types";
import type { IntelligenceModuleId } from "./types";

export type IntelligenceProviderRegistry = {
  timeline: TimelineProvider[];
  probability: ProbabilityProvider[];
  recommendationRanking: RecommendationRankingProvider[];
  roi: ROIProvider[];
  sustainability: SustainabilityProvider[];
  traceability: TraceabilityProvider[];
  assumptions: AssumptionProvider[];
};

/** Empty registry — future modules register providers at startup or via config */
export const INTELLIGENCE_PROVIDER_REGISTRY: IntelligenceProviderRegistry = {
  timeline: [],
  probability: [],
  recommendationRanking: [],
  roi: [],
  sustainability: [],
  traceability: [],
  assumptions: [],
};

export function registerTimelineProvider(provider: TimelineProvider): void {
  INTELLIGENCE_PROVIDER_REGISTRY.timeline.push(provider);
}

export function registerProbabilityProvider(
  provider: ProbabilityProvider
): void {
  INTELLIGENCE_PROVIDER_REGISTRY.probability.push(provider);
}

export function registerRecommendationRankingProvider(
  provider: RecommendationRankingProvider
): void {
  INTELLIGENCE_PROVIDER_REGISTRY.recommendationRanking.push(provider);
}

export function registerROIProvider(provider: ROIProvider): void {
  INTELLIGENCE_PROVIDER_REGISTRY.roi.push(provider);
}

export function registerSustainabilityProvider(
  provider: SustainabilityProvider
): void {
  INTELLIGENCE_PROVIDER_REGISTRY.sustainability.push(provider);
}

export function registerTraceabilityProvider(
  provider: TraceabilityProvider
): void {
  INTELLIGENCE_PROVIDER_REGISTRY.traceability.push(provider);
}

export function registerAssumptionProvider(
  provider: AssumptionProvider
): void {
  INTELLIGENCE_PROVIDER_REGISTRY.assumptions.push(provider);
}

export function getProvidersForCapability(
  moduleId: IntelligenceModuleId,
  capabilityId: string
): Array<{ id: string; title: string }> {
  const registry = INTELLIGENCE_PROVIDER_REGISTRY;

  switch (moduleId) {
    case "timeline":
      return registry.timeline
        .filter((p) => p.supportedCapabilityIds.includes(capabilityId))
        .map((p) => ({ id: p.id, title: p.title }));
    case "probability":
      return registry.probability
        .filter((p) => p.supportedCapabilityIds.includes(capabilityId))
        .map((p) => ({ id: p.id, title: p.title }));
    case "recommendation-ranking":
      return registry.recommendationRanking
        .filter((p) => p.supportedCapabilityIds.includes(capabilityId))
        .map((p) => ({ id: p.id, title: p.title }));
    case "roi":
      return registry.roi
        .filter((p) => p.supportedCapabilityIds.includes(capabilityId))
        .map((p) => ({ id: p.id, title: p.title }));
    case "sustainability":
      return registry.sustainability
        .filter((p) => p.supportedCapabilityIds.includes(capabilityId))
        .map((p) => ({ id: p.id, title: p.title }));
    case "traceability":
      return registry.traceability
        .filter((p) => p.supportedCapabilityIds.includes(capabilityId))
        .map((p) => ({ id: p.id, title: p.title }));
    case "assumptions":
      return registry.assumptions
        .filter((p) => p.supportedCapabilityIds.includes(capabilityId))
        .map((p) => ({ id: p.id, title: p.title }));
    default:
      return [];
  }
}

export function getRegisteredProviderCount(): Record<
  IntelligenceModuleId,
  number
> {
  return {
    timeline: INTELLIGENCE_PROVIDER_REGISTRY.timeline.length,
    probability: INTELLIGENCE_PROVIDER_REGISTRY.probability.length,
    "recommendation-ranking":
      INTELLIGENCE_PROVIDER_REGISTRY.recommendationRanking.length,
    roi: INTELLIGENCE_PROVIDER_REGISTRY.roi.length,
    sustainability: INTELLIGENCE_PROVIDER_REGISTRY.sustainability.length,
    traceability: INTELLIGENCE_PROVIDER_REGISTRY.traceability.length,
    assumptions: INTELLIGENCE_PROVIDER_REGISTRY.assumptions.length,
  };
}
