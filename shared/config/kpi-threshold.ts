/**
 * Engineering KPI threshold configuration.
 * No hardcoded thresholds inside UI — import from here.
 */

import type { KpiDirection } from "@/domain/metadata/kpi-definition";

export type KpiThreshold = {
  id: string;
  name: string;
  unit: string;
  direction: KpiDirection;
  target: number;
  warning: number;
  critical: number;
};

export const KPI_THRESHOLDS: KpiThreshold[] = [
  {
    id: "boiler-efficiency",
    name: "Boiler Efficiency",
    unit: "%",
    direction: "higher-is-better",
    target: 88,
    warning: 85,
    critical: 82,
  },
  {
    id: "steam-pressure",
    name: "Steam Pressure",
    unit: "bar",
    direction: "higher-is-better",
    target: 10,
    warning: 9,
    critical: 8,
  },
  {
    id: "specific-gas",
    name: "Specific Gas Consumption",
    unit: "kg/t",
    direction: "lower-is-better",
    target: 60,
    warning: 63,
    critical: 66,
  },
  {
    id: "condensate-return",
    name: "Condensate Return",
    unit: "%",
    direction: "higher-is-better",
    target: 85,
    warning: 80,
    critical: 75,
  },
  {
    id: "feedwater-temperature",
    name: "Feedwater Temperature",
    unit: "°C",
    direction: "higher-is-better",
    target: 105,
    warning: 100,
    critical: 95,
  },
  {
    id: "blowdown",
    name: "Blowdown Rate",
    unit: "m³/h",
    direction: "lower-is-better",
    target: 2.0,
    warning: 3.0,
    critical: 4.0,
  },
  {
    id: "softener-conductivity",
    name: "Softener Conductivity",
    unit: "µS/cm",
    direction: "lower-is-better",
    target: 50,
    warning: 100,
    critical: 200,
  },
  {
    id: "chemical-tank-level",
    name: "Chemical Tank Level",
    unit: "%",
    direction: "higher-is-better",
    target: 60,
    warning: 30,
    critical: 15,
  },
];

export function getKpiThreshold(id: string): KpiThreshold | undefined {
  return KPI_THRESHOLDS.find((threshold) => threshold.id === id);
}

/**
 * Evaluates a KPI value against configured thresholds.
 * TODO: Implement full evaluation logic when domain layer is connected.
 */
export function evaluateKpiStatus(
  thresholdId: string,
  value: number
): "healthy" | "warning" | "critical" | "neutral" {
  const threshold = getKpiThreshold(thresholdId);
  if (!threshold) return "neutral";

  void value;
  // TODO: Compare value against target/warning/critical based on direction
  return "neutral";
}
