"use client";

import { useMemo } from "react";

import { engineeringShiftReportService } from "@/features/shift-report/services";
import type { ShiftReportQuery } from "@/features/shift-report/types";

export function useShiftReport(query: ShiftReportQuery = {}, refreshKey?: string | number) {
  const reports = useMemo(
    () => engineeringShiftReportService.listReports(query),
    [
      query.plantId,
      query.areaId,
      query.shift,
      query.shiftDate,
      query.operatorId,
      query.routeId,
      query.status,
      refreshKey,
    ]
  );

  const latest = reports[0] ?? null;

  return { reports, latest };
}

export function useShiftReportByRoute(routeId: string | null, refreshKey?: string | number) {
  const report = useMemo(() => {
    if (!routeId) return null;
    return engineeringShiftReportService.listReports({ routeId })[0] ?? null;
  }, [routeId, refreshKey]);

  return { report };
}
