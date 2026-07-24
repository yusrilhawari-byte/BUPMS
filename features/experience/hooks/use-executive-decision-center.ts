"use client";

import { useMemo } from "react";

import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import { useExecutiveDashboard } from "@/features/executive-dashboard/hooks";
import { mapExecutiveDecisionCenter } from "@/features/experience/mappers/executive-decision-center.mapper";
import type { ExecutiveDecisionCenterView } from "@/features/experience/types/executive-view.types";
import { useMissionControlOperations } from "@/features/mission-control/hooks/use-mission-control-operations";

export function useExecutiveDecisionCenter(userName?: string): {
  view: ExecutiveDecisionCenterView | null;
  report: ExecutiveDashboardReport | null;
  isRefreshing: boolean;
  refresh: () => void;
} {
  const { dashboard, isRefreshing, refresh } = useExecutiveDashboard();
  const { operations } = useMissionControlOperations();

  const view = useMemo(() => {
    if (!dashboard) return null;
    return mapExecutiveDecisionCenter(dashboard, operations, userName);
  }, [dashboard, operations, userName]);

  return { view, report: dashboard, isRefreshing, refresh };
}
