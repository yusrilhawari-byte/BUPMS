import type { FleetTemplate } from "@/features/fleet-intelligence/types/fleet.types";

/** Helper to create fleet template. */
function createTemplate(
  id: string,
  code: string,
  title: string,
  category: FleetTemplate["category"],
  metricType: string,
  weight: number = 1.0
): FleetTemplate {
  return {
    id,
    code,
    title,
    description: `Fleet template for ${title.toLowerCase()}.`,
    category,
    metricType,
    weight,
    tags: [category.toLowerCase(), metricType.toLowerCase()],
  };
}

/** 50 seed fleet templates. */
export const SEED_FLEET_TEMPLATES: FleetTemplate[] = [
  // BENCHMARK (8)
  createTemplate("flt-bn01", "FLT-BENCH-001", "Fuel Efficiency Benchmark", "BENCHMARK", "FUEL_EFFICIENCY", 1.2),
  createTemplate("flt-bn02", "FLT-BENCH-002", "Steam Production Benchmark", "BENCHMARK", "STEAM_PRODUCTION", 1.1),
  createTemplate("flt-bn03", "FLT-BENCH-003", "Boiler Health Benchmark", "BENCHMARK", "BOILER_HEALTH", 1.3),
  createTemplate("flt-bn04", "FLT-BENCH-004", "Optimization Score Benchmark", "BENCHMARK", "OPTIMIZATION_SCORE", 1.2),
  createTemplate("flt-bn05", "FLT-BENCH-005", "Safety Benchmark", "BENCHMARK", "SAFETY", 1.5),
  createTemplate("flt-bn06", "FLT-BENCH-006", "Availability Benchmark", "BENCHMARK", "AVAILABILITY", 1.0),
  createTemplate("flt-bn07", "FLT-BENCH-007", "Reliability Benchmark", "BENCHMARK", "RELIABILITY", 1.1),
  createTemplate("flt-bn08", "FLT-BENCH-008", "Overall Fleet Benchmark", "BENCHMARK", "OVERALL", 1.4),

  // RANKING (8)
  createTemplate("flt-rk01", "FLT-RANK-001", "Overall Fleet Ranking", "RANKING", "OVERALL", 1.4),
  createTemplate("flt-rk02", "FLT-RANK-002", "Fuel Efficiency Ranking", "RANKING", "FUEL", 1.1),
  createTemplate("flt-rk03", "FLT-RANK-003", "Health Ranking", "RANKING", "HEALTH", 1.3),
  createTemplate("flt-rk04", "FLT-RANK-004", "Reliability Ranking", "RANKING", "RELIABILITY", 1.2),
  createTemplate("flt-rk05", "FLT-RANK-005", "Safety Ranking", "RANKING", "SAFETY", 1.5),
  createTemplate("flt-rk06", "FLT-RANK-006", "Optimization Ranking", "RANKING", "OVERALL", 1.0),
  createTemplate("flt-rk07", "FLT-RANK-007", "Availability Ranking", "RANKING", "HEALTH", 1.0),
  createTemplate("flt-rk08", "FLT-RANK-008", "Steam Production Ranking", "RANKING", "FUEL", 1.0),

  // KPI (8)
  createTemplate("flt-kp01", "FLT-KPI-001", "Fleet Health KPI", "KPI", "fleetHealth", 1.5),
  createTemplate("flt-kp02", "FLT-KPI-002", "Fleet Optimization KPI", "KPI", "fleetOptimization", 1.3),
  createTemplate("flt-kp03", "FLT-KPI-003", "Fleet Confidence KPI", "KPI", "fleetConfidence", 1.2),
  createTemplate("flt-kp04", "FLT-KPI-004", "Sync Rate KPI", "KPI", "syncRate", 1.0),
  createTemplate("flt-kp05", "FLT-KPI-005", "Safety Score KPI", "KPI", "safetyScore", 1.4),
  createTemplate("flt-kp06", "FLT-KPI-006", "Availability KPI", "KPI", "availability", 1.1),
  createTemplate("flt-kp07", "FLT-KPI-007", "Reliability KPI", "KPI", "reliability", 1.2),
  createTemplate("flt-kp08", "FLT-KPI-008", "Equipment Count KPI", "KPI", "equipmentCount", 0.8),

  // RISK (8)
  createTemplate("flt-rs01", "FLT-RISK-001", "Systemic Risk Detection", "RISK", "SYSTEMIC", 1.5),
  createTemplate("flt-rs02", "FLT-RISK-002", "Supplier Risk Detection", "RISK", "SUPPLIER", 1.2),
  createTemplate("flt-rs03", "FLT-RISK-003", "Fleet Degradation Risk", "RISK", "DEGRADATION", 1.3),
  createTemplate("flt-rs04", "FLT-RISK-004", "Common Failure Risk", "RISK", "COMMON_FAILURE", 1.4),
  createTemplate("flt-rs05", "FLT-RISK-005", "Critical Equipment Risk", "RISK", "SYSTEMIC", 1.3),
  createTemplate("flt-rs06", "FLT-RISK-006", "Sync Degradation Risk", "RISK", "DEGRADATION", 1.1),
  createTemplate("flt-rs07", "FLT-RISK-007", "Safety Compliance Risk", "RISK", "SYSTEMIC", 1.5),
  createTemplate("flt-rs08", "FLT-RISK-008", "Reliability Decline Risk", "RISK", "DEGRADATION", 1.2),

  // BEST PRACTICE (6)
  createTemplate("flt-bp01", "FLT-BEST-001", "Fuel Optimization Best Practice", "BEST_PRACTICE", "FUEL_EFFICIENCY", 1.2),
  createTemplate("flt-bp02", "FLT-BEST-002", "Boiler Maintenance Best Practice", "BEST_PRACTICE", "BOILER_HEALTH", 1.3),
  createTemplate("flt-bp03", "FLT-BEST-003", "Safety Protocol Best Practice", "BEST_PRACTICE", "SAFETY", 1.5),
  createTemplate("flt-bp04", "FLT-BEST-004", "Steam Efficiency Best Practice", "BEST_PRACTICE", "STEAM_PRODUCTION", 1.1),
  createTemplate("flt-bp05", "FLT-BEST-005", "Reliability Best Practice", "BEST_PRACTICE", "RELIABILITY", 1.2),
  createTemplate("flt-bp06", "FLT-BEST-006", "Optimization Strategy Best Practice", "BEST_PRACTICE", "OPTIMIZATION_SCORE", 1.1),

  // LEARNING (6)
  createTemplate("flt-ln01", "FLT-LEARN-001", "Pattern Learning", "LEARNING", "PATTERN", 1.0),
  createTemplate("flt-ln02", "FLT-LEARN-002", "Failure Learning", "LEARNING", "FAILURE", 1.2),
  createTemplate("flt-ln03", "FLT-LEARN-003", "Strategy Learning", "LEARNING", "STRATEGY", 1.1),
  createTemplate("flt-ln04", "FLT-LEARN-004", "Shared Learning", "LEARNING", "SHARED_LEARNING", 1.0),
  createTemplate("flt-ln05", "FLT-LEARN-005", "Cross-Plant Learning", "LEARNING", "SHARED_LEARNING", 1.1),
  createTemplate("flt-ln06", "FLT-LEARN-006", "Optimization Learning", "LEARNING", "STRATEGY", 1.0),

  // DISTRIBUTION (6)
  createTemplate("flt-ds01", "FLT-DIST-001", "Fuel Improvement Distribution", "DISTRIBUTION", "FUEL_EFFICIENCY", 1.1),
  createTemplate("flt-ds02", "FLT-DIST-002", "Health Improvement Distribution", "DISTRIBUTION", "HEALTH", 1.2),
  createTemplate("flt-ds03", "FLT-DIST-003", "Safety Improvement Distribution", "DISTRIBUTION", "SAFETY", 1.4),
  createTemplate("flt-ds04", "FLT-DIST-004", "Reliability Improvement Distribution", "DISTRIBUTION", "RELIABILITY", 1.1),
  createTemplate("flt-ds05", "FLT-DIST-005", "Optimization Distribution", "DISTRIBUTION", "OPTIMIZATION_SCORE", 1.0),
  createTemplate("flt-ds06", "FLT-DIST-006", "Best Practice Distribution", "DISTRIBUTION", "OVERALL", 1.2),
];
