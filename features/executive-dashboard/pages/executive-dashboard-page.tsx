"use client";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { useExperiencePage } from "@/features/experience/hooks/use-experience-page";
import { PrivilegeElevationGate } from "@/features/privilege-elevation/components/privilege-elevation-gate";

export function ExecutiveDashboardPage() {
  const { user, isLoading } = useUser();
  const { page, report, isRefreshing, refresh } = useExperiencePage({
    userName: user?.fullName,
    pageTitle: "Executive Decision Center",
    pageDescription: "Plant-wide engineering intelligence — observe, investigate, act, validate.",
  });

  return (
    <PrivilegeElevationGate permission={AUTH_PERMISSIONS.executiveRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading executive dashboard…" />
      ) : !page || !report ? (
        <LoadingState label="Building engineering operating system…" />
      ) : (
        <AppShell
          title="Executive Decision Center"
          lastUpdate={new Date(report.timestamp).toLocaleString()}
          shift={report.liveDashboard.currentShift ?? user.shiftName}
          userName={user.fullName}
          onRefresh={refresh}
          isRefreshing={isRefreshing}
        >
          {page}
        </AppShell>
      )}
    </PrivilegeElevationGate>
  );
}
