import type {
  InspectionCheckpoint,
  InspectionRoute,
  RouteProgress,
} from "@/features/production-logsheet/types/route";
import type { MissionProgress } from "@/features/production-logsheet/types";

export function buildCheckpointProgress(
  items: InspectionCheckpoint["missionItems"]
): MissionProgress {
  const totalItems = items.length;
  const completed = items.filter((i) => i.status === "completed").length;
  const skipped = items.filter((i) => i.status === "skipped").length;
  const overdue = items.filter((i) => i.status === "overdue").length;
  const remaining = totalItems - completed - skipped;

  return {
    totalItems,
    completed,
    remaining,
    skipped,
    overdue,
    progressPercent: totalItems === 0 ? 100 : Math.round((completed / totalItems) * 100),
    estimatedRemainingMinutes: items
      .filter((i) => i.status === "pending" || i.status === "overdue")
      .reduce((sum, i) => sum + i.estimatedMinutes, 0),
  };
}

export function buildRouteProgress(
  checkpoints: InspectionCheckpoint[],
  currentCheckpointIndex: number
): RouteProgress {
  const totalCheckpoints = checkpoints.length;
  const completed = checkpoints.filter((c) => c.status === "completed").length;
  const skipped = checkpoints.filter((c) => c.status === "skipped").length;
  const overdue = checkpoints.filter((c) => c.status === "overdue").length;
  const remaining = totalCheckpoints - completed - skipped;

  const walkingRemaining = checkpoints
    .slice(currentCheckpointIndex)
    .reduce((sum, c) => sum + c.estimatedWalkingMinutes, 0);
  const inspectionRemaining = checkpoints
    .filter((c) => c.status === "pending" || c.status === "ready" || c.status === "in-progress" || c.status === "overdue")
    .reduce((sum, c) => sum + c.progress.estimatedRemainingMinutes + c.estimatedInspectionMinutes, 0);

  return {
    totalCheckpoints,
    completed,
    remaining,
    skipped,
    overdue,
    progressPercent:
      totalCheckpoints === 0 ? 0 : Math.round((completed / totalCheckpoints) * 100),
    estimatedRemainingMinutes: walkingRemaining + inspectionRemaining,
    currentCheckpointIndex,
  };
}

export function refreshRouteProgress(route: InspectionRoute): InspectionRoute {
  const checkpoints = route.checkpoints.map((cp) => ({
    ...cp,
    progress: buildCheckpointProgress(cp.missionItems),
  }));

  let status = route.status;
  const progress = buildRouteProgress(checkpoints, route.currentCheckpointIndex);

  if (progress.remaining === 0 && progress.overdue === 0 && progress.completed + progress.skipped === progress.totalCheckpoints) {
    status = "completed";
  } else if (progress.overdue > 0 && route.status === "in-progress") {
    status = "overdue";
  }

  return {
    ...route,
    checkpoints,
    progress,
    status,
    checkpointCount: checkpoints.length,
    estimatedDurationMinutes: checkpoints.reduce(
      (sum, cp) => sum + cp.estimatedWalkingMinutes + cp.estimatedInspectionMinutes,
      0
    ),
    completedAt: status === "completed" ? route.completedAt ?? new Date().toISOString() : route.completedAt,
    updatedAt: new Date().toISOString(),
  };
}
