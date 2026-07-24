"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { ShiftReportCard, ShiftReportPreview } from "@/features/shift-report/components";
import { useShiftReport } from "@/features/shift-report/hooks";
import { engineeringShiftReportService } from "@/features/shift-report/services";

export function ShiftReportHubPage() {
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const searchParams = useSearchParams();
  const reportId = searchParams.get("id");
  const [refreshKey, setRefreshKey] = useState(0);
  const { reports, latest } = useShiftReport({}, refreshKey);

  const selected =
    (reportId ? engineeringShiftReportService.findReport(reportId) : null) ?? latest;

  const canApprove = hasPermission(AUTH_PERMISSIONS.shiftReportApprove);

  const handleApprove = useCallback(() => {
    if (!selected || !user) return;
    engineeringShiftReportService.approveReport(selected.reportId, user.fullName);
    setRefreshKey((k) => k + 1);
  }, [selected, user]);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.shiftReportRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading shift reports…" />
      ) : (
        <AppShell
          title="Engineering Shift Reports"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-6">
            <p className="text-sm text-muted-foreground">
              Automatic shift reports generated from completed engineering executions.
              Ready for supervisor review and approval.
            </p>

            {selected ? (
              <ShiftReportPreview
                report={selected}
                onApprove={handleApprove}
                canApprove={canApprove}
              />
            ) : (
              <p className="text-sm text-muted-foreground">
                Complete a full inspection route to generate a shift report.
              </p>
            )}

            <div className="grid gap-3 md:grid-cols-2">
              {reports.slice(0, 8).map((report) => (
                <ShiftReportCard key={report.reportId} report={report} />
              ))}
            </div>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
