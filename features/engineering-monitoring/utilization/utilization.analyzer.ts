import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { UTILIZATION_CAPACITY_BASELINE } from "@/features/engineering-monitoring/constants/monitoring-config";
import type { UtilizationMetrics } from "@/features/engineering-monitoring/types/monitoring.types";
import { clamp, roundTo } from "@/features/engineering-monitoring/shared/validation.helper";

/** Analyzes utilization metrics from runtime report. */
export function analyzeUtilization(report: ExecutionRuntimeReport): UtilizationMetrics {
  const instances = report.runtimeInstances;
  const total = instances.length;
  const capacity = UTILIZATION_CAPACITY_BASELINE;

  if (total === 0) {
    return {
      overallUtilization: 0,
      operatorUtilization: 0,
      supervisorUtilization: 0,
      queueUtilization: 0,
      capacityUsed: 0,
      capacityAvailable: capacity,
      roleBreakdown: {},
    };
  }

  const activeStates = [
    ExecutionState.RUNNING,
    ExecutionState.ACCEPTED,
    ExecutionState.ASSIGNED,
  ];
  const activeCount = instances.filter((i) => activeStates.includes(i.state)).length;
  const queuedCount = instances.filter(
    (i) => i.state === ExecutionState.QUEUED || i.state === ExecutionState.BLOCKED
  ).length;

  const roleBreakdown: Record<string, number> = {};
  for (const assignment of report.assignmentStatus) {
    const key = assignment.role;
    const isActive =
      assignment.status === "ACCEPTED" ||
      assignment.status === "ASSIGNED" ||
      assignment.status === "COMPLETED";
    if (isActive) {
      roleBreakdown[key] = (roleBreakdown[key] ?? 0) + 1;
    }
  }

  const operatorCount = roleBreakdown["OPERATOR"] ?? 0;
  const supervisorCount = roleBreakdown["SUPERVISOR"] ?? 0;
  const totalRoles = Object.values(roleBreakdown).reduce((s, c) => s + c, 0);

  const overallUtilization = roundTo(clamp(activeCount / capacity, 0, 1));
  const operatorUtilization =
    operatorCount > 0 ? roundTo(clamp(operatorCount / (capacity * 0.6), 0, 1)) : 0;
  const supervisorUtilization =
    supervisorCount > 0 ? roundTo(clamp(supervisorCount / (capacity * 0.2), 0, 1)) : 0;
  const queueUtilization = roundTo(clamp(queuedCount / capacity, 0, 1));

  return {
    overallUtilization,
    operatorUtilization,
    supervisorUtilization,
    queueUtilization,
    capacityUsed: activeCount,
    capacityAvailable: Math.max(0, capacity - activeCount),
    roleBreakdown,
  };
}

export const utilizationAnalyzer = {
  analyze: analyzeUtilization,
};
