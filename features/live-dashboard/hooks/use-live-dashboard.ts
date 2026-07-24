"use client";

import { useCallback, useEffect, useState } from "react";

import { REFRESH_POLL_INTERVAL_MS } from "@/features/live-dashboard/constants";
import { dashboardRuntime } from "@/features/live-dashboard/runtime/dashboard-runtime";
import { liveDashboardService } from "@/features/live-dashboard/services";
import type { LiveDashboardReport } from "@/features/live-dashboard/types";

export function useLiveDashboard() {
  const [dashboard, setDashboard] = useState<LiveDashboardReport | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshReason, setLastRefreshReason] = useState<string | null>(null);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string | null>(null);

  const refresh = useCallback((reason = "manual") => {
    setIsRefreshing(true);
    try {
      const report = liveDashboardService.refreshDashboard();
      setDashboard(report);
      setLastRefreshReason(reason);
      setLastRefreshedAt(new Date().toISOString());
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    refresh("initial");

    const unsubscribe = dashboardRuntime.start((reason) => {
      refresh(reason);
    });

    return () => {
      unsubscribe();
      dashboardRuntime.stop();
    };
  }, [refresh]);

  return {
    dashboard,
    isRefreshing,
    lastRefreshReason,
    lastRefreshedAt,
    pollIntervalMs: REFRESH_POLL_INTERVAL_MS,
    refresh,
  };
}
