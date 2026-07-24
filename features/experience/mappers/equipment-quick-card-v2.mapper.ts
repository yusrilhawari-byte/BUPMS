import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import type { MissionControlOperationsReadModel } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import type { EquipmentQuickCardV2View } from "@/features/experience/types/investigation.types";
import type { DigitalTwinNodeView, MiniPlantEquipmentView } from "@/features/experience/types/executive-view.types";

function formatCurrency(value: number, currency = "IDR"): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function mapEquipmentQuickCardV2(
  equipment: MiniPlantEquipmentView | DigitalTwinNodeView,
  report: ExecutiveDashboardReport,
  operations: MissionControlOperationsReadModel | null
): EquipmentQuickCardV2View {
  const live = report.liveDashboard;
  const recommendation =
    report.recommendations[0]?.title ?? live.recommendations[0]?.title ?? null;
  const alarm = live.alarms?.[0]?.title ?? null;
  const trend = live.analysisReport?.trends[0];
  const saving = report.businessImpact?.annualCostSaving;
  const currency = report.businessImpact?.currency ?? "IDR";

  return {
    equipmentId: equipment.id,
    equipmentName: equipment.name,
    equipmentCode: equipment.id.toUpperCase(),
    status:
      equipment.status === "critical"
        ? "critical"
        : equipment.status === "attention"
          ? "attention"
          : equipment.status === "information"
            ? "information"
            : equipment.status === "offline"
              ? "offline"
              : "healthy",
    healthScore: live.plantHealth?.score ?? null,
    availability: report.businessImpact
      ? `${report.businessImpact.availabilityGainPercent.toFixed(1)}% potential`
      : "—",
    efficiency: live.analysisReport?.boilerEfficiency ?? operations?.kpis.find((k) => k.id.includes("efficiency"))?.value ?? null,
    currentRecommendation: recommendation,
    currentMission: live.currentCheckpoint ? `Mission ${live.currentCheckpoint}` : live.currentRoute,
    lastInspection: live.latestShiftReport?.createdAt ?? null,
    trend: trend ? `${trend.label} ${trend.value}` : null,
    estimatedLoss: operations?.predictions.estimatedLoss
      ? formatCurrency(operations.predictions.estimatedLoss, currency)
      : null,
    expectedSaving:
      operations?.recommendations.estimatedSaving
        ? formatCurrency(operations.recommendations.estimatedSaving, currency)
        : saving
          ? formatCurrency(saving, currency)
          : null,
    latestAlarm: alarm,
    dashboardHref: equipment.href,
    logsheetHref: "/logsheet",
    timelineHref: `${equipment.href}${equipment.href.includes("?") ? "&" : "?"}tab=timeline`,
    evidenceHref: `${equipment.href}${equipment.href.includes("?") ? "&" : "?"}openEvidence=true`,
    investigationHref: equipment.href,
  };
}

export function mapDigitalTwinV2(
  nodes: DigitalTwinNodeView[],
  selectedEquipmentId: string | null,
  investigationEquipmentId: string | null
) {
  return nodes.map((node) => ({
    id: node.id,
    name: node.name,
    level: node.level,
    status:
      node.status === "critical"
        ? ("critical" as const)
        : node.status === "attention"
          ? ("attention" as const)
          : node.status === "information"
            ? ("information" as const)
            : node.status === "offline"
              ? ("offline" as const)
              : ("healthy" as const),
    operationalState: node.operationalState,
    healthScore: null,
    missionBadge: node.operationalState === "running" ? 1 : 0,
    alarmCount: node.operationalState === "alarm" ? 1 : 0,
    recommendationCount: node.status === "attention" ? 1 : 0,
    trendDirection: "flat" as const,
    href: node.href,
    isSelected: selectedEquipmentId === node.id,
    isInvestigationTarget: investigationEquipmentId === node.id,
  }));
}
