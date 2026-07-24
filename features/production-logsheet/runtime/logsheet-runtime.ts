import type { LogsheetRuntimeContext } from "@/features/production-logsheet/types";
import { getShiftLabel, resolveCurrentShift } from "@/features/production-logsheet/utils/shift-mapper";
import { nowIso } from "@/features/production-logsheet/utils";

let runtimeContext: LogsheetRuntimeContext = {
  currentShift: resolveCurrentShift(),
  currentShiftLabel: getShiftLabel(resolveCurrentShift()),
  currentTime: nowIso(),
  currentUserId: null,
  currentUserName: null,
  currentEquipmentId: null,
  currentMissionId: null,
  currentMissionAccessMode: null,
  currentRouteId: null,
  currentCheckpointId: null,
};

export function getLogsheetRuntime(): LogsheetRuntimeContext {
  return {
    ...runtimeContext,
    currentShift: resolveCurrentShift(),
    currentShiftLabel: getShiftLabel(resolveCurrentShift()),
    currentTime: nowIso(),
  };
}

export function updateLogsheetRuntime(
  patch: Partial<Omit<LogsheetRuntimeContext, "currentTime" | "currentShift" | "currentShiftLabel">>
): LogsheetRuntimeContext {
  const shift = resolveCurrentShift();
  runtimeContext = {
    ...runtimeContext,
    ...patch,
    currentShift: shift,
    currentShiftLabel: getShiftLabel(shift),
    currentTime: nowIso(),
  };
  return getLogsheetRuntime();
}

export function resetLogsheetRuntime(): void {
  runtimeContext = {
    currentShift: resolveCurrentShift(),
    currentShiftLabel: getShiftLabel(resolveCurrentShift()),
    currentTime: nowIso(),
    currentUserId: null,
    currentUserName: null,
    currentEquipmentId: null,
    currentMissionId: null,
    currentMissionAccessMode: null,
    currentRouteId: null,
    currentCheckpointId: null,
  };
}
