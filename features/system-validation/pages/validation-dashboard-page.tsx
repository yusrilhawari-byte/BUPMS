"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { ValidationDashboard } from "@/features/system-validation/components";
import { useSystemValidation } from "@/features/system-validation/hooks";
import { systemValidationService } from "@/features/system-validation/services";
import type { SystemValidationReport } from "@/features/system-validation/types";

export function ValidationDashboardPage() {
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const searchParams = useSearchParams();
  const validationIdFromUrl = searchParams.get("id");
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(validationIdFromUrl);
  const { reports } = useSystemValidation({}, refreshKey);

  const selected = useMemo(() => {
    if (selectedId) return systemValidationService.findReport(selectedId);
    return reports[0] ?? null;
  }, [selectedId, reports, refreshKey]);

  const canRun =
    hasPermission(AUTH_PERMISSIONS.validationRun) ||
    hasPermission(AUTH_PERMISSIONS.validationManage);

  const handleSelect = useCallback((report: SystemValidationReport) => {
    setSelectedId(report.validationId);
    const url = new URL(window.location.href);
    url.searchParams.set("id", report.validationId);
    window.history.replaceState(null, "", url.toString());
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.validationRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading system validation…" />
      ) : (
        <AppShell
          title="System Validation & Readiness"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-6xl">
            <ValidationDashboard
              reports={reports}
              selected={selected}
              onSelect={handleSelect}
              canRun={canRun}
              onRefresh={handleRefresh}
            />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
