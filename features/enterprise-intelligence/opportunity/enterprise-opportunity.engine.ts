import { generateId } from "@/lib/core/utils/id";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import type {
  EnterpriseOpportunity,
  EnterpriseOpportunityType,
  EnterpriseTemplate,
} from "@/features/enterprise-intelligence/types/enterprise.types";
import { getBenchmarkAverage } from "@/features/enterprise-intelligence/shared/fleet-extractor";

/** Generates enterprise-wide opportunities from fleet intelligence. */
export function generateEnterpriseOpportunities(
  report: FleetIntelligenceReport,
  templates: EnterpriseTemplate[]
): EnterpriseOpportunity[] {
  const oppTemplates = templates.filter((t) => t.category === "OPPORTUNITY");
  const opportunities: EnterpriseOpportunity[] = [];

  const fuelBenchmark = report.benchmark.find((b) => b.metricType === "FUEL_EFFICIENCY");
  if (fuelBenchmark && fuelBenchmark.fleetBest - fuelBenchmark.fleetAverage >= 5) {
    const template = oppTemplates.find((t) => t.subType === "FUEL_SAVING") ?? oppTemplates[0];
    const underperformers = fuelBenchmark.entries.filter((e) => e.deviation < 0);
    opportunities.push({
      id: generateId(),
      code: template?.code ?? "ENT-OPP-001",
      opportunityType: "FUEL_SAVING",
      title: template?.title ?? "Fuel Saving Opportunity",
      description: `Fleet fuel efficiency gap of ${Math.round(fuelBenchmark.fleetBest - fuelBenchmark.fleetAverage)} points — fuel saving opportunity across ${underperformers.length} plant(s).`,
      targetPlants: underperformers.map((e) => e.plantCode),
      estimatedValue: Math.round((fuelBenchmark.fleetBest - fuelBenchmark.fleetAverage) * underperformers.length * 10000),
      confidence: Math.min(90, fuelBenchmark.fleetBest),
      priority: underperformers.length >= 2 ? "HIGH" : "MEDIUM",
    });
  }

  const steamAvg = getBenchmarkAverage(report, "STEAM_PRODUCTION");
  if (steamAvg < 80) {
    const template = oppTemplates.find((t) => t.subType === "HEAT_RECOVERY") ?? oppTemplates[0];
    opportunities.push({
      id: generateId(),
      code: template?.code ?? "ENT-OPP-002",
      opportunityType: "HEAT_RECOVERY",
      title: template?.title ?? "Heat Recovery Opportunity",
      description: `Fleet steam production at ${steamAvg}% — heat recovery and economizer opportunities.`,
      targetPlants: report.plants.filter((p) => p.steamProduction < steamAvg).map((p) => p.plantCode),
      estimatedValue: Math.round((80 - steamAvg) * report.fleet.plantCount * 8000),
      confidence: 75,
      priority: "MEDIUM",
    });
  }

  const waterPlants = report.plants.filter((p) => p.boilerHealth < 75);
  if (waterPlants.length >= 1) {
    const template = oppTemplates.find((t) => t.subType === "WATER_SAVING") ?? oppTemplates[0];
    opportunities.push({
      id: generateId(),
      code: template?.code ?? "ENT-OPP-003",
      opportunityType: "WATER_SAVING",
      title: template?.title ?? "Water Saving Opportunity",
      description: `${waterPlants.length} plant(s) with boiler health below 75 — water treatment optimization opportunity.`,
      targetPlants: waterPlants.map((p) => p.plantCode),
      estimatedValue: waterPlants.length * 15000,
      confidence: 70,
      priority: "MEDIUM",
    });
  }

  if (report.bestPractices.length >= 2) {
    const template = oppTemplates.find((t) => t.subType === "MAINTENANCE_OPTIMIZATION") ?? oppTemplates[0];
    opportunities.push({
      id: generateId(),
      code: template?.code ?? "ENT-OPP-004",
      opportunityType: "MAINTENANCE_OPTIMIZATION",
      title: template?.title ?? "Maintenance Optimization Opportunity",
      description: `${report.bestPractices.length} transferable best practices available for maintenance optimization.`,
      targetPlants: [...new Set(report.bestPractices.flatMap((bp) => bp.targetPlantCodes))],
      estimatedValue: report.bestPractices.length * 25000,
      confidence: 80,
      priority: "HIGH",
    });
  }

  const prodBenchmark = report.benchmark.find((b) => b.metricType === "OVERALL");
  if (prodBenchmark && prodBenchmark.fleetAverage < 80) {
    const template = oppTemplates.find((t) => t.subType === "PRODUCTION_OPTIMIZATION") ?? oppTemplates[0];
    opportunities.push({
      id: generateId(),
      code: template?.code ?? "ENT-OPP-005",
      opportunityType: "PRODUCTION_OPTIMIZATION",
      title: template?.title ?? "Production Optimization Opportunity",
      description: `Fleet overall performance at ${prodBenchmark.fleetAverage}% — production optimization across fleet.`,
      targetPlants: report.plants.map((p) => p.plantCode),
      estimatedValue: Math.round((80 - prodBenchmark.fleetAverage) * report.fleet.plantCount * 12000),
      confidence: report.fleetOptimization,
      priority: "HIGH",
    });
  }

  return opportunities;
}

export const enterpriseOpportunityEngine = {
  generate: generateEnterpriseOpportunities,
};
