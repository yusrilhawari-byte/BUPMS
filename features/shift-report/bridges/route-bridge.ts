import { engineeringShiftReportService } from "@/features/shift-report/services";
import type { InspectionRoute } from "@/features/production-logsheet/types/route";

/** Auto-generate shift report when the final checkpoint completes. */
export function triggerShiftReportFromRoute(route: InspectionRoute): void {
  if (route.status !== "completed") return;
  engineeringShiftReportService.buildReportFromRoute(route);
}
