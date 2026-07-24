/**
 * Maps Boiler Health Result to Boiler Workspace data contracts.
 */

import { KPI_DATA } from "@/features/dashboard/data/kpi-data";
import type { BoilerHealthData } from "@/features/boiler-health/types";
import type { HealthStatus, IKpiCard } from "@/shared/interfaces";

import {
  mapHealthGradeToCategory,
  mapHealthStatusToUiStatus,
} from "./health-badge";
import type { BoilerHealthResult } from "./types";

function mapDisciplineStatusToUi(status: string): HealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning" || status === "attention") return "warning";
  return "healthy";
}

export function mapBoilerHealthToWorkspace(
  result: BoilerHealthResult,
  options?: {
    capacity?: string;
    boilerType?: string;
    fuelType?: string;
    runningHours?: string;
    lastUpdated?: string;
    executiveKpis?: IKpiCard[];
  }
): BoilerHealthData {
  const uiStatus = mapHealthStatusToUiStatus(result.healthStatus);

  const breakdown = result.disciplineScores.map((d) => ({
    id: d.disciplineId,
    label: d.title.replace(" Intelligence", ""),
    score: d.score,
    status: mapDisciplineStatusToUi(d.status),
  }));

  return {
    identity: {
      boilerName: result.boilerName,
      equipmentId: result.equipmentId,
      capacity: options?.capacity ?? "45 t/h",
      boilerType: options?.boilerType ?? "Water Tube — Bi-Drum",
      fuelType: options?.fuelType ?? "Natural Gas",
      status: uiStatus,
      statusLabel: result.healthBadge.statusLabel,
      runningHours: options?.runningHours ?? "12,480 h",
      lastUpdated: options?.lastUpdated ?? "11 Jul 2026, 17:45",
    },
    healthScore: {
      score: result.overallHealthScore,
      status: uiStatus,
      category: `Grade ${result.healthGrade} — ${mapHealthGradeToCategory(result.healthGrade)}`,
    },
    breakdown,
    executiveKpis: options?.executiveKpis ?? KPI_DATA,
    priorityIssue: {
      id: "issue-1",
      title: result.topFindings[0] ?? result.executiveSummary.primaryDegradation,
      impact: result.executiveSummary.mainOperationalRisk,
      confidence: result.confidenceScore,
    },
    quickActions: [
      { id: "performance", label: "Performance" },
      { id: "combustion", label: "Combustion" },
      { id: "water-treatment", label: "Water Treatment" },
      { id: "trend", label: "Trend" },
      { id: "export", label: "Export" },
    ],
  };
}
