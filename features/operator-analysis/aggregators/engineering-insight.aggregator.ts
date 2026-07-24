import type { EngineeringExecutionResult } from "@/features/engineering-execution/types/execution-result";
import type { OperatorTrendItem } from "@/features/operator-analysis/types";
import { TREND_LABELS } from "@/features/operator-analysis/constants";
import { findCalculationValue } from "@/features/operator-analysis/utils";

function directionFromTrend(
  direction: string | undefined
): OperatorTrendItem["direction"] {
  if (direction === "Increasing") return "up";
  if (direction === "Decreasing") return "down";
  return "stable";
}

export function aggregateEngineeringInsights(result: EngineeringExecutionResult): string[] {
  const insights: string[] = [];

  if (result.performanceReport?.summary?.length) {
    for (const point of result.performanceReport.summary.slice(0, 3)) {
      insights.push(`${point.problem} — ${point.action}`);
    }
  }

  if (result.knowledgeReport?.summary?.length) {
    insights.push(...result.knowledgeReport.summary.slice(0, 2));
  }

  if (result.decisionReport?.executiveSummary?.length) {
    insights.push(...result.decisionReport.executiveSummary.slice(0, 2));
  }

  if (result.optimizationReport?.summary?.length) {
    insights.push(...result.optimizationReport.summary.slice(0, 1));
  }

  return [...new Set(insights)].slice(0, 6);
}

export function aggregateTrendSummary(result: EngineeringExecutionResult): OperatorTrendItem[] {
  const calc = result.calculationReport?.results;
  const trends = result.performanceReport?.trend ?? [];

  const items: OperatorTrendItem[] = [];

  const efficiency = findCalculationValue(calc, ["Boiler Efficiency", "Efficiency"]);
  const steam = findCalculationValue(calc, ["Steam"]);
  const fuel = findCalculationValue(calc, ["Fuel"]);
  const stack = findCalculationValue(calc, ["Stack"]);

  const efficiencyTrend = trends.find((t) =>
    t.formulaName.toLowerCase().includes("efficiency")
  );

  items.push({
    id: "efficiency",
    label: TREND_LABELS.efficiency,
    direction: directionFromTrend(efficiencyTrend?.direction),
    value: efficiency ? `${efficiency.value}${efficiency.unit}` : "—",
    status: efficiency && efficiency.value < 85 ? "warning" : "normal",
  });

  items.push({
    id: "steam",
    label: TREND_LABELS.steam,
    direction: "stable",
    value: steam ? `${steam.value} ${steam.unit}` : "—",
    status: "normal",
  });

  items.push({
    id: "fuel",
    label: TREND_LABELS.fuel,
    direction: "stable",
    value: fuel ? `${fuel.value} ${fuel.unit}` : "—",
    status: "normal",
  });

  items.push({
    id: "pressure",
    label: TREND_LABELS.pressure,
    direction: "stable",
    value: stack ? `${stack.value}${stack.unit}` : "—",
    status: stack && stack.value > 12 ? "attention" : "normal",
  });

  items.push({
    id: "temperature",
    label: TREND_LABELS.temperature,
    direction: directionFromTrend(trends[0]?.direction),
    value: trends[0]?.formulaName ?? "—",
    status: "normal",
  });

  return items;
}
