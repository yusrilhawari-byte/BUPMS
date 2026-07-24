"use client";

import { useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/features/auth/components/empty-state";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { VariableDetail } from "@/features/engineering-variable-registry/components/variable-detail";
import { engineeringVariableService } from "@/features/engineering-variable-registry/services";

type VariableDetailPageProps = {
  variableId: string;
};

export function VariableDetailPage({ variableId }: VariableDetailPageProps) {
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const [refreshKey, setRefreshKey] = useState(0);

  const variable = useMemo(
    () => engineeringVariableService.findDetailById(variableId),
    [variableId, refreshKey]
  );

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.evrRead}>
      {isLoading || !user ? (
        <LoadingState />
      ) : !variable ? (
        <AppShell
          title="Variable Detail"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <EmptyState title="Variable not found" description="The requested variable does not exist." />
        </AppShell>
      ) : (
        <AppShell
          title="Variable Detail"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-4xl">
            <VariableDetail
              variable={variable}
              canManage={hasPermission(AUTH_PERMISSIONS.evrUpdate)}
              onArchive={() => {
                if (hasPermission(AUTH_PERMISSIONS.evrArchive)) {
                  engineeringVariableService.archive(variableId);
                  setRefreshKey((k) => k + 1);
                }
              }}
              onRestore={() => {
                if (hasPermission(AUTH_PERMISSIONS.evrRestore)) {
                  engineeringVariableService.restore(variableId);
                  setRefreshKey((k) => k + 1);
                }
              }}
              onClone={() => {
                if (hasPermission(AUTH_PERMISSIONS.evrClone)) {
                  engineeringVariableService.clone(variableId);
                  setRefreshKey((k) => k + 1);
                }
              }}
            />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
