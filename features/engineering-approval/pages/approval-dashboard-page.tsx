"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { ApprovalDashboard } from "@/features/engineering-approval/components";
import { useEngineeringApproval } from "@/features/engineering-approval/hooks";
import { engineeringApprovalService } from "@/features/engineering-approval/services";
import type { EngineeringApprovalReport } from "@/features/engineering-approval/types";

export function ApprovalDashboardPage() {
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const searchParams = useSearchParams();
  const approvalIdFromUrl = searchParams.get("id");
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(approvalIdFromUrl);
  const { approvals, pending } = useEngineeringApproval({}, refreshKey);

  const selected = useMemo(() => {
    if (selectedId) {
      return engineeringApprovalService.findApproval(selectedId);
    }
    return pending[0] ?? approvals[0] ?? null;
  }, [selectedId, pending, approvals, refreshKey]);

  const canReview =
    hasPermission(AUTH_PERMISSIONS.approvalReview) ||
    hasPermission(AUTH_PERMISSIONS.approvalApprove);

  const handleSelect = useCallback((approval: EngineeringApprovalReport) => {
    setSelectedId(approval.approvalId);
    const url = new URL(window.location.href);
    url.searchParams.set("id", approval.approvalId);
    window.history.replaceState(null, "", url.toString());
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.approvalRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading approvals…" />
      ) : (
        <AppShell
          title="Supervisor Approval Dashboard"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-6xl">
            <p className="mb-6 text-sm text-muted-foreground">
              Engineering governance for completed shift reports. Every action is auditable and
              stored separately from immutable shift report data.
            </p>
            <ApprovalDashboard
              approvals={approvals}
              selected={selected}
              onSelect={handleSelect}
              canReview={canReview}
              userId={user.id}
              userName={user.fullName}
              userRole={user.roleName}
              onRefresh={handleRefresh}
            />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
