import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { DigitalTwinReport } from "@/features/digital-twin/types/twin.types";
import type {
  BestPractice,
  EnterpriseKPI,
  FleetBenchmark,
  FleetIntelligenceReport,
  FleetIntelligenceSnapshot,
  FleetRanking,
} from "@/features/fleet-intelligence/types/fleet.types";
import { buildFleetSnapshot } from "@/features/fleet-intelligence/builders/fleet.builder";
import { buildFleetReport } from "@/features/fleet-intelligence/builders/fleet-report.builder";
import { benchmarkFleet } from "@/features/fleet-intelligence/benchmark/fleet-benchmark.engine";
import { rankFleet } from "@/features/fleet-intelligence/ranking/fleet-ranking.engine";
import { learnFromFleet } from "@/features/fleet-intelligence/learning/fleet-learning.engine";
import { generateBestPractices } from "@/features/fleet-intelligence/best-practice/best-practice.engine";
import { calculateEnterpriseKPIs } from "@/features/fleet-intelligence/kpi/fleet-kpi.engine";
import { aggregateFleet } from "@/features/fleet-intelligence/aggregation/fleet-aggregator.engine";
import { fleetRegistry } from "@/features/fleet-intelligence/registry/fleet-registry";
import {
  extractAllPlantSummaries,
  validateDigitalTwinReportsInput,
} from "@/features/fleet-intelligence/shared/twin-extractor";

/**
 * Stateless fleet intelligence service — consumes DigitalTwinReport[] only.
 * Compares, benchmarks, learns, and distributes engineering intelligence across plants.
 */
export class FleetIntelligenceService {
  buildFleet(
    reports: DigitalTwinReport[]
  ): Result<FleetIntelligenceSnapshot> {
    const validation = validateDigitalTwinReportsInput(reports);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid digital twin reports.");
    }

    const snapshot = buildFleetSnapshot(reports);
    return ok(snapshot, "Fleet intelligence snapshot built.");
  }

  buildFleetReport(
    reports: DigitalTwinReport[]
  ): Result<FleetIntelligenceReport> {
    const validation = validateDigitalTwinReportsInput(reports);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid digital twin reports.");
    }

    const fleetReport = buildFleetReport(reports);
    return ok(fleetReport, "Fleet intelligence report built.");
  }

  benchmark(reports: DigitalTwinReport[]): FleetBenchmark[] {
    const plants = extractAllPlantSummaries(reports);
    return benchmarkFleet(plants, fleetRegistry.list());
  }

  rank(reports: DigitalTwinReport[]): FleetRanking[] {
    const plants = extractAllPlantSummaries(reports);
    return rankFleet(plants, fleetRegistry.list());
  }

  learn(reports: DigitalTwinReport[]) {
    const plants = extractAllPlantSummaries(reports);
    return learnFromFleet(plants, fleetRegistry.list());
  }

  generateBestPractices(reports: DigitalTwinReport[]): BestPractice[] {
    const plants = extractAllPlantSummaries(reports);
    const registry = fleetRegistry.list();
    const benchmarks = benchmarkFleet(plants, registry);
    return generateBestPractices(plants, benchmarks, registry);
  }

  calculateEnterpriseKPIs(reports: DigitalTwinReport[]): EnterpriseKPI[] {
    const plants = extractAllPlantSummaries(reports);
    const fleet = aggregateFleet(plants, fleetRegistry.list());
    return calculateEnterpriseKPIs(fleet, fleetRegistry.list());
  }

  summarize(reports: DigitalTwinReport[]): string[] {
    const fleetReport = buildFleetReport(reports);
    return fleetReport.summary;
  }
}

export const fleetIntelligenceService = new FleetIntelligenceService();

/** Convenience: build FleetIntelligenceReport directly from digital twin reports. */
export function buildFleetReportFromTwins(
  reports: DigitalTwinReport[]
): Result<FleetIntelligenceReport> {
  return fleetIntelligenceService.buildFleetReport(reports);
}
