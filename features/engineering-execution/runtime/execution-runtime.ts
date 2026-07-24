import type { EngineeringExecution } from "@/features/engineering-execution/types";

let runtime: {
  activeExecutionId: string | null;
  lastMissionControlRefreshToken: string | null;
  lastCompletedExecutionId: string | null;
} = {
  activeExecutionId: null,
  lastMissionControlRefreshToken: null,
  lastCompletedExecutionId: null,
};

export function getExecutionRuntime() {
  return { ...runtime };
}

export function updateExecutionRuntime(
  patch: Partial<{
    activeExecutionId: string | null;
    lastMissionControlRefreshToken: string | null;
    lastCompletedExecutionId: string | null;
  }>
) {
  runtime = { ...runtime, ...patch };
  return getExecutionRuntime();
}

export function notifyMissionControlRefresh(token: string, execution: EngineeringExecution) {
  updateExecutionRuntime({
    lastMissionControlRefreshToken: token,
    lastCompletedExecutionId: execution.id,
    activeExecutionId: execution.status === "running" ? execution.id : null,
  });
}
