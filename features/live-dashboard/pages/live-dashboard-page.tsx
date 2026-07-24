"use client";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { productLabel } from "@/features/experience/constants/product-language";
import { EngineeringWorkspace } from "@/features/experience/components/workspace/engineering-workspace";
import { useExperiencePage } from "@/features/experience/hooks/use-experience-page";
import { LiveDashboard } from "@/features/live-dashboard/components";
import { useLiveDashboard } from "@/features/live-dashboard/hooks";

export function LiveDashboardPage() {
  const { user, isLoading } = useUser();
  const { dashboard, isRefreshing, lastRefreshedAt, pollIntervalMs } = useLiveDashboard();
  const { page } = useExperiencePage({
    userName: user?.fullName,
    pageTitle: productLabel("dashboard"),
    pageDescription:
      "Real-time operational view — auto-refreshes after every engineering execution, shift report, approval, or system check.",
    workspaceContent: dashboard ? (
      <EngineeringWorkspace title={productLabel("dashboard")}>
        <LiveDashboard
          dashboard={dashboard}
          isRefreshing={isRefreshing}
          lastRefreshedAt={lastRefreshedAt}
          pollIntervalMs={pollIntervalMs}
        />
      </EngineeringWorkspace>
    ) : null,
  });

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.dashboardRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading plant overview…" />
      ) : !dashboard || !page ? (
        <LoadingState label="Building engineering operating system…" />
      ) : (
        <AppShell
          title={productLabel("dashboard")}
          lastUpdate={new Date(dashboard.timestamp).toLocaleString()}
          shift={dashboard.currentShift ?? user.shiftName}
          userName={user.fullName}
        >
          {page}
        </AppShell>
      )}
    </ProtectedContent>
  );
}
