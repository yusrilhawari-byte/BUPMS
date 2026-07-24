"use client";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { PipelineStatusCard } from "@/features/engineering-snapshot/components/pipeline-status-card";
import { SnapshotCard } from "@/features/engineering-snapshot/components/snapshot-card";
import { SnapshotSummary } from "@/features/engineering-snapshot/components/snapshot-summary";
import { SnapshotTimeline } from "@/features/engineering-snapshot/components/snapshot-timeline";
import { ValidationSummaryCard } from "@/features/engineering-snapshot/components/validation-summary-card";
import { VariableCoverage } from "@/features/engineering-snapshot/components/variable-coverage";
import { useEngineeringSnapshot } from "@/features/engineering-snapshot/hooks";

export function SnapshotHubPage() {
  const { user, isLoading } = useUser();
  const { snapshots, pipelineSnapshots } = useEngineeringSnapshot({});
  const latest = snapshots[0] ?? null;

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.snapshotRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading snapshots…" />
      ) : (
        <AppShell
          title="Engineering Snapshots"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-6">
            <p className="text-sm text-muted-foreground">
              Canonical engineering input for all downstream engines — one complete equipment
              condition per checkpoint timestamp.
            </p>

            <SnapshotSummary snapshot={latest} />
            <PipelineStatusCard snapshot={latest} pipelineCount={pipelineSnapshots.length} />
            <ValidationSummaryCard summary={latest?.validationSummary ?? null} />
            <VariableCoverage snapshot={latest} />
            <SnapshotTimeline snapshots={snapshots.slice(0, 15)} />

            <div className="grid gap-3 md:grid-cols-2">
              {snapshots.slice(0, 6).map((snap) => (
                <SnapshotCard key={snap.id} snapshot={snap} />
              ))}
            </div>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
