export const GAS_MEASUREMENT_THRESHOLDS = {
  normalMaxSm3PerH: 4000,
  warningMaxSm3PerH: 4500,
  criticalMaxSm3PerH: 4800,
  targetSfcSm3PerTon: 85,
} as const;

export type GasMeasurementStatus = "excellent" | "normal" | "warning" | "critical" | "unknown";

export function toGasMeasurementStatus(
  averageFlowSm3PerH: number
): GasMeasurementStatus {
  const { normalMaxSm3PerH, warningMaxSm3PerH, criticalMaxSm3PerH } = GAS_MEASUREMENT_THRESHOLDS;
  if (averageFlowSm3PerH <= 0) return "unknown";
  if (averageFlowSm3PerH >= criticalMaxSm3PerH) return "critical";
  if (averageFlowSm3PerH >= warningMaxSm3PerH) return "warning";
  if (averageFlowSm3PerH <= normalMaxSm3PerH) return "normal";
  return "warning";
}
