"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import {
  ExecutionCard,
  ExecutionDetail,
  ExecutionJournalPanel,
  PipelineTimeline,
  StageProgress,
} from "@/features/engineering-execution/components";
import { useEngineeringExecution } from "@/features/engineering-execution/hooks";
import { engineeringExecutionService } from "@/features/engineering-execution/services";

export function ExecutionHubPage() {
  const { user, isLoading } = useUser();
  const searchParams = useSearchParams();
  const queryId = searchParams.get("id");
  const [refreshKey, setRefreshKey] = useState(0);
  const { executions, latest, runtime } = useEngineeringExecution({}, refreshKey);

  const selected = useMemo(() => {
    if (queryId) {
      return engineeringExecutionService.findExecution(queryId) ?? executions[0] ?? null;
    }
    return executions[0] ?? latest;
  }, [queryId, executions, latest, refreshKey]);

  const completedCount = executions.filter(
    (e) => e.status === "completed" || e.status === "completed-with-warning"
  ).length;

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.executionRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading executions…" />
      ) : (
        <AppShell
          title="Engineering Executions"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-6">
            <p className="text-sm text-muted-foreground">
              The only application gateway into the Engineering Intelligence Pipeline.
              Every committed snapshot automatically creates an execution.
            </p>

            <div className="grid gap-3 sm:grid-cols-3">
              <StatCard label="Total Executions" value={String(executions.length)} />
              <StatCard label="Completed" value={String(completedCount)} />
              <StatCard
                label="Last MC Refresh"
                value={runtime.lastMissionControlRefreshToken?.slice(0, 20) ?? "—"}
              />
            </div>

            {selected ? (
              <>
                {selected.result?.summary ? (
                  <div className="rounded-xl border border-border/60 bg-card p-4">
                    <p className="text-xs text-muted-foreground">Execution Summary</p>
                    <p className="text-lg font-semibold">{selected.result.summary.headline}</p>
                    <p className="text-xs text-muted-foreground">
                      Confidence {(selected.result.summary.overallConfidence * 100).toFixed(0)}% ·{" "}
                      {selected.result.summary.completedStages}/{selected.result.summary.totalStages}{" "}
                      stages
                    </p>
                  </div>
                ) : null}
                <ExecutionDetail execution={selected} />
                <StageProgress execution={selected} />
                <PipelineTimeline stageRuns={selected.journal.stageRuns} />
                <ExecutionJournalPanel journal={selected.journal} />
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                No executions yet. Commit a snapshot from the logsheet workflow to trigger the
                pipeline.
              </p>
            )}

            <div className="grid gap-3 md:grid-cols-2">
              {executions.slice(0, 8).map((execution) => (
                <ExecutionCard
                  key={execution.id}
                  execution={execution}
                  selected={selected?.id === execution.id}
                  onSelect={() => setRefreshKey((k) => k + 1)}
                />
              ))}
            </div>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}
