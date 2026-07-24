"use client";

import { useCallback, useEffect, useState } from "react";

import { executiveDashboardService } from "@/features/executive-dashboard/services";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";

export function useExecutiveDashboard() {
  const [dashboard, setDashboard] = useState<ExecutiveDashboardReport | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    try {
      const report = executiveDashboardService.refreshDashboard();
      setDashboard(report);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { dashboard, isRefreshing, refresh };
}
