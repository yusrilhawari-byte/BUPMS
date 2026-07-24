import type { EngineeringExecutionResult } from "@/features/engineering-execution/types/execution-result";
import type { HealthLevel } from "@/features/operator-analysis/types";
import {
  healthCategoryToLevel,
  scoreToHealthLevel,
} from "@/features/operator-analysis/utils";

export type HealthSummary = {
  score: number;
  level: HealthLevel;
  label: string;
  headline: string;
  equipmentStatus: string;
};

export function aggregateHealthSummary(result: EngineeringExecutionResult): HealthSummary {
  const perf = result.performanceReport;
  const plant = result.plantStateReport;

  const score = perf?.healthScore ?? plant?.overallHealth ?? 0;
  const level = perf?.healthCategory
    ? healthCategoryToLevel(perf.healthCategory)
    : scoreToHealthLevel(score);

  const label =
    perf?.healthCategory ??
    (level === "green" ? "Good" : level === "yellow" ? "Fair" : level === "orange" ? "Poor" : "Critical");

  const headline =
    result.summary?.headline ??
    perf?.summary?.[0]?.problem ??
    plant?.summary?.[0] ??
    "Engineering health assessment complete.";

  const equipmentStatus =
    plant?.operationalReadiness !== undefined
      ? `${plant.operationalReadiness}% ready`
      : String(perf?.overallStatus ?? label);

  return { score, level, label, headline, equipmentStatus: String(equipmentStatus) };
}
