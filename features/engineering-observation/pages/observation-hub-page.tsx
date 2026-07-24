"use client";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { ObservationHistory } from "@/features/engineering-observation/components/observation-history";
import { ObservationTimeline } from "@/features/engineering-observation/components/observation-timeline";
import { ObservationSessionSummary } from "@/features/engineering-observation/components/observation-session-summary";
import { ObservationCard } from "@/features/engineering-observation/components/observation-card";
import { useEngineeringObservation } from "@/features/engineering-observation/hooks";
import { engineeringObservationService } from "@/features/engineering-observation/services";

export function ObservationHubPage() {
  const { user, isLoading } = useUser();
  const { observations, pipelineObservations, session } = useEngineeringObservation({});

  const committed = engineeringObservationService.listObservations({
    status: "committed",
  });

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.observationRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading observations…" />
      ) : (
        <AppShell
          title="Engineering Observations"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-6">
            <p className="text-sm text-muted-foreground">
              Immutable committed observations feed the Engineering Pipeline. Draft values from the
              UI are never consumed directly by engines.
            </p>

            <ObservationSessionSummary session={session} />

            <div className="grid gap-4 sm:grid-cols-3">
              <PipelineStat label="Total Observations" value={observations.length} />
              <PipelineStat label="Committed (Pipeline)" value={pipelineObservations.length} />
              <PipelineStat label="Ready for Engines" value={committed.length} />
            </div>

            <ObservationTimeline observations={observations.slice(0, 20)} />

            <ObservationHistory
              observations={observations.slice(0, 10).map((o) => ({
                id: o.id,
                variableCode: o.variableCode,
                variableName: o.variableName,
                displayValue: o.displayValue,
                status: o.status,
                observedAt: o.observedAt,
              }))}
            />

            <div className="grid gap-3 md:grid-cols-2">
              {observations.slice(0, 6).map((obs) => (
                <ObservationCard key={obs.id} observation={obs} />
              ))}
            </div>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}

function PipelineStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border/60 bg-white p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-2xl font-medium tabular-nums">{value}</p>
    </div>
  );
}
