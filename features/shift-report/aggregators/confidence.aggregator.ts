import type { ShiftEngineeringSummary, ShiftReportBuildInput } from "@/features/shift-report/types";
import { aggregateShiftEngineeringSummary } from "@/features/shift-report/aggregators/performance.aggregator";

export function aggregateShiftConfidence(input: ShiftReportBuildInput): number {
  return aggregateShiftEngineeringSummary(input).averageConfidence;
}

export function aggregateShiftPerformanceDisplay(
  input: ShiftReportBuildInput
): import("@/features/shift-report/types").ShiftPerformanceSummary {
  const eng = aggregateShiftEngineeringSummary(input);
  const combustionStatuses = input.analysisReports.map((r) => r.combustionStatus.headline);
  const waterStatuses = input.analysisReports.map((r) => r.waterTreatmentStatus.headline);
  const steamValues = input.analysisReports
    .map((r) => r.steamProduction)
    .filter(Boolean) as string[];

  const trendDirections = input.analysisReports.flatMap((r) =>
    r.trends.filter((t) => t.id === "efficiency").map((t) => t.direction)
  );
  const up = trendDirections.filter((d) => d === "up").length;
  const down = trendDirections.filter((d) => d === "down").length;
  const efficiencyTrend =
    up > down ? "Improving" : down > up ? "Declining" : "Stable";

  return {
    steamProduction: steamValues[0] ?? null,
    fuelUsage: eng.averageFuelConsumption,
    efficiencyTrend,
    combustionStatus: combustionStatuses[0] ?? "Normal",
    waterTreatmentStatus: waterStatuses[0] ?? "Normal",
  };
}

export type { ShiftEngineeringSummary };
