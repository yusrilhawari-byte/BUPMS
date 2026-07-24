import type { DigitalTwinReport } from "@/features/digital-twin/types/twin.types";
import { BENCHMARK_WEIGHTS } from "@/features/fleet-intelligence/constants/fleet-config";
import { aggregateFleet } from "@/features/fleet-intelligence/aggregation/fleet-aggregator.engine";
import { benchmarkFleet } from "@/features/fleet-intelligence/benchmark/fleet-benchmark.engine";
import { generateBestPractices } from "@/features/fleet-intelligence/best-practice/best-practice.engine";
import { distributeRecommendations } from "@/features/fleet-intelligence/distribution/recommendation-distributor.engine";
import { calculateEnterpriseKPIs } from "@/features/fleet-intelligence/kpi/fleet-kpi.engine";
import { learnFromFleet } from "@/features/fleet-intelligence/learning/fleet-learning.engine";
import { rankFleet } from "@/features/fleet-intelligence/ranking/fleet-ranking.engine";
import { identifyFleetRisks } from "@/features/fleet-intelligence/risk/fleet-risk.engine";
import { fleetRegistry } from "@/features/fleet-intelligence/registry/fleet-registry";
import { extractAllPlantSummaries } from "@/features/fleet-intelligence/shared/twin-extractor";
import type {
  FleetIntelligenceSnapshot,
  FleetTemplate,
} from "@/features/fleet-intelligence/types/fleet.types";
import { clamp } from "@/features/fleet-intelligence/shared/twin-extractor";

/** Calculates fleet-level optimization score from plant summaries. */
function calculateFleetOptimization(
  plants: ReturnType<typeof extractAllPlantSummaries>
): number {
  if (plants.length === 0) return 0;
  return Math.round(
    plants.reduce((s, p) => s + p.optimizationScore, 0) / plants.length
  );
}

/** Calculates weighted fleet health score. */
function calculateFleetHealth(
  plants: ReturnType<typeof extractAllPlantSummaries>
): number {
  if (plants.length === 0) return 0;

  const weighted = plants.reduce((s, p) => {
    return (
      s +
      p.health * BENCHMARK_WEIGHTS.OVERALL +
      p.boilerHealth * BENCHMARK_WEIGHTS.BOILER_HEALTH +
      p.safetyScore * BENCHMARK_WEIGHTS.SAFETY +
      p.reliabilityScore * BENCHMARK_WEIGHTS.RELIABILITY
    );
  }, 0);

  const totalWeight =
    BENCHMARK_WEIGHTS.OVERALL +
    BENCHMARK_WEIGHTS.BOILER_HEALTH +
    BENCHMARK_WEIGHTS.SAFETY +
    BENCHMARK_WEIGHTS.RELIABILITY;

  return clamp(Math.round(weighted / (plants.length * totalWeight) * 100), 0, 100);
}

/** Builds complete fleet intelligence snapshot from digital twin reports. */
export function buildFleetSnapshot(
  reports: DigitalTwinReport[],
  templates?: FleetTemplate[]
): FleetIntelligenceSnapshot {
  const registry = templates ?? fleetRegistry.list();
  const plants = extractAllPlantSummaries(reports);
  const fleet = aggregateFleet(plants, registry);
  const benchmark = benchmarkFleet(plants, registry);
  const ranking = rankFleet(plants, registry);
  const learning = learnFromFleet(plants, registry);
  const bestPractices = generateBestPractices(plants, benchmark, registry);
  const risks = identifyFleetRisks(plants, registry);
  const enterpriseKPIs = calculateEnterpriseKPIs(fleet, registry);
  const recommendationDistribution = distributeRecommendations(
    plants,
    benchmark,
    bestPractices,
    registry
  );

  const fleetHealth = calculateFleetHealth(plants);
  const fleetOptimization = calculateFleetOptimization(plants);
  const fleetConfidence = fleet.averageConfidence;

  return {
    fleet,
    plants,
    benchmark,
    ranking,
    enterpriseKPIs,
    bestPractices,
    learning,
    risks,
    recommendationDistribution,
    fleetHealth,
    fleetOptimization,
    fleetConfidence,
  };
}

export const fleetBuilder = {
  build: buildFleetSnapshot,
};
