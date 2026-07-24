"use client";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { ExportHub } from "@/features/report-export/components";

export function ExportHubPage() {
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const canExport = hasPermission(AUTH_PERMISSIONS.exportCreate);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.exportRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading export hub…" />
      ) : (
        <AppShell
          title="Report Export"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-4xl">
            <p className="mb-6 text-sm text-muted-foreground">
              Universal export engine for all BUPMS reports. Read-only presentation layer — exports
              existing report data without modifying underlying modules or performing calculations.
            </p>
            <ExportHub userName={user.fullName} canExport={canExport} />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
