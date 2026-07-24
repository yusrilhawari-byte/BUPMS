import { WIDGET_REGISTRY } from "@/features/executive-dashboard/widgets/widget-registry";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";

export function buildExecutiveWidgets(report: ExecutiveDashboardReport) {
  return WIDGET_REGISTRY.map((def) => {
    const kpi = report.executiveKPIs.find((k) => k.id === def.kpiId || k.label === def.title);
    return {
      ...def,
      value: kpi?.value ?? "—",
      status: kpi?.status ?? "gray",
    };
  });
}
