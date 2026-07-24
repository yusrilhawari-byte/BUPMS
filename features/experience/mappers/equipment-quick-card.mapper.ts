import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import type { DigitalTwinNodeView, EquipmentQuickCardView, MiniPlantEquipmentView } from "@/features/experience/types/executive-view.types";

export function mapEquipmentQuickCard(
  equipment: MiniPlantEquipmentView | DigitalTwinNodeView,
  report: ExecutiveDashboardReport
): EquipmentQuickCardView {
  const live = report.liveDashboard;
  const recommendation = report.recommendations[0]?.title ?? live.recommendations[0]?.title ?? null;
  const alarm = live.alarms?.[0]?.title ?? null;

  return {
    equipmentId: equipment.id,
    equipmentName: equipment.name,
    equipmentCode: equipment.id.toUpperCase().replace(/-/g, "-"),
    operationalStatus: equipment.status,
    operationalState: "operationalState" in equipment ? equipment.operationalState : "running",
    currentMission: live.currentCheckpoint ? `Mission ${live.currentCheckpoint}` : live.currentRoute,
    latestRecommendation: recommendation,
    lastInspection: live.latestShiftReport?.createdAt ?? null,
    latestAlarm: alarm,
    dashboardHref: equipment.href,
    logsheetHref: "/logsheet",
    timelineHref: `${equipment.href}${equipment.href.includes("?") ? "&" : "?"}tab=timeline`,
    evidenceHref: `${equipment.href}${equipment.href.includes("?") ? "&" : "?"}openEvidence=true`,
  };
}
