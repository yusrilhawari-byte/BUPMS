import type { ShiftFindingsSummary, ShiftReportBuildInput } from "@/features/shift-report/types";
import { uniqueBy } from "@/features/shift-report/utils";

export function aggregateShiftRecommendations(
  input: ShiftReportBuildInput
): Pick<ShiftFindingsSummary, "topRecommendations" | "priorityActions"> {
  const recommendations = input.analysisReports.flatMap((r) => r.topRecommendations);
  const actions = input.analysisReports.flatMap((r) => r.immediateActions);

  return {
    topRecommendations: uniqueBy(recommendations, (r) => r.id)
      .slice(0, 5)
      .map((r) => ({ id: r.id, title: r.title, priority: r.priority })),
    priorityActions: uniqueBy(actions, (a) => a.id)
      .slice(0, 5)
      .map((a) => ({ id: a.id, title: a.title, urgency: a.urgency })),
  };
}
