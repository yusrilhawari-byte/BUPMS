"use client";

import { AppShell } from "@/components/layout/app-shell";
import { StatusBadge } from "@/features/master-data/components/status-badge";
import { formatUtilityType } from "@/features/master-data/builders/master-data-builder";
import { utilityService } from "@/features/master-data/services/utility-service";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { useMemo } from "react";

export function UtilitiesPage() {
  const { user, isLoading } = useUser();
  const utilities = useMemo(() => utilityService.list().items, []);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.masterDataRead}>
      {isLoading || !user ? (
        <LoadingState />
      ) : (
        <AppShell
          title="Utilities"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="overflow-hidden rounded-xl border border-border/60 bg-white">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/30">
                <tr>
                  <th className="px-4 py-3 text-left">Code</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {utilities.map((utility) => (
                  <tr key={utility.id}>
                    <td className="px-4 py-3 font-mono text-xs">{utility.code}</td>
                    <td className="px-4 py-3 font-medium">{utility.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatUtilityType(utility.utilityType)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={utility.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
