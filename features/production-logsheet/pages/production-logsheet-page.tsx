"use client";

import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { CheckpointCard } from "@/features/production-logsheet/components/checkpoint-card";
import { CheckpointProgressBar } from "@/features/production-logsheet/components/checkpoint-progress";
import { CheckpointTimeline } from "@/features/production-logsheet/components/checkpoint-timeline";
import { CurrentLocationCard } from "@/features/production-logsheet/components/current-location-card";
import { InspectionItemCard } from "@/features/production-logsheet/components/inspection-item-card";
import { InspectionRouteCard } from "@/features/production-logsheet/components/inspection-route-card";
import { MissionChecklist } from "@/features/production-logsheet/components/mission-checklist";
import { MissionSidebar } from "@/features/production-logsheet/components/mission-sidebar";
import { NextCheckpointCard } from "@/features/production-logsheet/components/next-checkpoint-card";
import { RouteProgressBar } from "@/features/production-logsheet/components/route-progress";
import { useInspectionRoute } from "@/features/production-logsheet/hooks";
import { ObservationSessionSummary } from "@/features/engineering-observation/components/observation-session-summary";
import { ObservationTimeline } from "@/features/engineering-observation/components/observation-timeline";
import { useEngineeringObservation } from "@/features/engineering-observation/hooks";
import { PipelineStatusCard } from "@/features/engineering-snapshot/components/pipeline-status-card";
import { SnapshotSummary } from "@/features/engineering-snapshot/components/snapshot-summary";
import { ValidationSummaryCard } from "@/features/engineering-snapshot/components/validation-summary-card";
import { VariableCoverage } from "@/features/engineering-snapshot/components/variable-coverage";
import { useEngineeringSnapshot } from "@/features/engineering-snapshot/hooks";
import { OperatorAnalysisPanel } from "@/features/operator-analysis/components";
import { useOperatorAnalysis } from "@/features/operator-analysis/hooks";
import { triggerShiftReportFromRoute } from "@/features/shift-report/bridges/route-bridge";
import { engineeringShiftReportService } from "@/features/shift-report/services";
import { triggerApprovalFromShiftReport } from "@/features/engineering-approval/bridges/shift-report-bridge";
import { ShiftReportPreview } from "@/features/shift-report/components";
import { useShiftReportByRoute } from "@/features/shift-report/hooks";
import { EngineeringWorkspace } from "@/features/experience/components/workspace/engineering-workspace";
import { useExperiencePage } from "@/features/experience/hooks/use-experience-page";
import { useInvestigation } from "@/features/experience/hooks/use-investigation";

export function ProductionLogsheetPage() {
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const [activeItemId, setActiveItemId] = useState<string | undefined>();
  const [skipReason, setSkipReason] = useState("");
  const [showSkipCheckpoint, setShowSkipCheckpoint] = useState(false);
  const [analysisCheckpointId, setAnalysisCheckpointId] = useState<string | null>(null);
  const [analysisRefreshKey, setAnalysisRefreshKey] = useState(0);
  const [shiftReportTriggered, setShiftReportTriggered] = useState<string | null>(null);

  const {
    route,
    runtime,
    currentCheckpoint,
    nextCheckpoint,
    currentMission,
    missionAccessMode,
    error,
    isBusy,
    generateRoute,
    resumeRoute,
    completeCheckpoint,
    skipCheckpoint,
    goNext,
    goPrevious,
    submitValue,
    skipItem,
    recentRoutes,
    clearRoute,
  } = useInspectionRoute(user);

  const canExecute = hasPermission(AUTH_PERMISSIONS.logsheetExecute);
  const missionReadOnly = missionAccessMode === "read-only";
  const canEditMission = canExecute && !missionReadOnly;

  const activeItem =
    currentMission?.items.find((item) => item.id === activeItemId) ??
    currentMission?.items.find((item) => item.status === "pending");

  const { observations: checkpointObservations, session: observationSession } =
    useEngineeringObservation(
      {
        missionId: currentMission?.id,
        checkpointId: currentCheckpoint?.id,
      },
      route?.updatedAt
    );

  const { activeSnapshot, pipelineSnapshots } = useEngineeringSnapshot(
    {
      missionId: currentMission?.id,
      checkpointId: currentCheckpoint?.id,
      routeId: route?.id,
    },
    route?.updatedAt
  );

  const { report: analysisReport, isReady: analysisReady } = useOperatorAnalysis(
    {
      checkpointId: analysisCheckpointId ?? undefined,
      missionId: currentMission?.id,
    },
    `${route?.updatedAt}-${analysisRefreshKey}`
  );

  const handleCompleteCheckpoint = useCallback(() => {
    const completedId = currentCheckpoint?.id;
    completeCheckpoint();
    if (completedId) {
      setAnalysisCheckpointId(completedId);
      window.setTimeout(() => setAnalysisRefreshKey((k) => k + 1), 300);
    }
  }, [completeCheckpoint, currentCheckpoint?.id]);

  const { report: shiftReport } = useShiftReportByRoute(
    route?.status === "completed" ? route.id : null,
    `${route?.updatedAt}-${shiftReportTriggered}`
  );

  useEffect(() => {
    if (route?.status !== "completed" || shiftReportTriggered === route.id) return;
    window.setTimeout(() => {
      triggerShiftReportFromRoute(route);
      const report = engineeringShiftReportService.listReports({ routeId: route.id })[0];
      if (report) triggerApprovalFromShiftReport(report);
      setShiftReportTriggered(route.id);
    }, 500);
  }, [route?.status, route?.id, route?.updatedAt, shiftReportTriggered]);

  const investigation = useInvestigation();

  useEffect(() => {
    if (!currentCheckpoint) return;
    investigation.setInvestigation({
      equipmentId: currentCheckpoint.equipmentId,
      equipmentLabel: currentCheckpoint.equipmentName,
      missionId: currentMission?.id ?? null,
      missionLabel: currentMission?.equipmentName ?? null,
      currentView: "logsheet",
    });
    investigation.setActiveTab("logsheet");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- checkpoint-driven sync
  }, [currentCheckpoint?.id, currentMission?.id]);

  const logsheetWorkspace = (
    <EngineeringWorkspace title="Production Logsheet" subtitle={runtime.currentShiftLabel}>
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
            {error ? (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </div>
            ) : null}

            {!route ? (
              <>
                <section className="space-y-3">
                  <div>
                    <h2 className="text-lg font-medium">Inspection Route</h2>
                    <p className="text-sm text-muted-foreground">
                      Follow physical plant checkpoints — route built from equipment master, collection
                      strategy, and route order. No manual equipment selection required.
                    </p>
                  </div>
                  {canExecute ? (
                    <Button disabled={isBusy} onClick={generateRoute}>
                      Generate Boiler House Route
                    </Button>
                  ) : null}
                </section>

                {recentRoutes.length > 0 ? (
                  <section className="space-y-3">
                    <h3 className="text-sm font-medium">Recent Routes</h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {recentRoutes.map((r) => (
                        <InspectionRouteCard
                          key={r.id}
                          route={r}
                          onResume={
                            r.status !== "completed" && canExecute
                              ? () => resumeRoute(r.id)
                              : undefined
                          }
                        />
                      ))}
                    </div>
                  </section>
                ) : null}
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-medium">{route.areaName} Inspection Route</h2>
                    <p className="text-sm text-muted-foreground">
                      {route.shiftLabel} · Checkpoint {route.currentCheckpointIndex + 1} of{" "}
                      {route.checkpointCount}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {canExecute ? (
                      <>
                        <Button variant="outline" size="sm" onClick={goPrevious} disabled={isBusy}>
                          Previous
                        </Button>
                        <Button variant="outline" size="sm" onClick={goNext} disabled={isBusy}>
                          Next
                        </Button>
                        <Button size="sm" onClick={handleCompleteCheckpoint} disabled={isBusy}>
                          Complete Checkpoint
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowSkipCheckpoint((v) => !v)}
                        >
                          Skip
                        </Button>
                      </>
                    ) : null}
                    <Button size="sm" variant="ghost" onClick={clearRoute}>
                      Back
                    </Button>
                  </div>
                </div>

                {showSkipCheckpoint && canExecute ? (
                  <div className="flex flex-wrap items-end gap-2 rounded-lg border p-3">
                    <label className="flex flex-1 flex-col gap-1 text-sm">
                      Skip reason
                      <input
                        className="rounded-lg border px-3 py-2"
                        value={skipReason}
                        onChange={(e) => setSkipReason(e.target.value)}
                        placeholder="Why skip this checkpoint?"
                      />
                    </label>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!skipReason.trim() || isBusy}
                      onClick={() => {
                        skipCheckpoint(skipReason);
                        setSkipReason("");
                        setShowSkipCheckpoint(false);
                      }}
                    >
                      Confirm Skip
                    </Button>
                  </div>
                ) : null}

                <RouteProgressBar progress={route.progress} />

                <div className="grid gap-4 sm:grid-cols-2">
                  <CurrentLocationCard checkpoint={currentCheckpoint} />
                  <NextCheckpointCard checkpoint={nextCheckpoint} />
                </div>

                {currentCheckpoint ? (
                  <CheckpointProgressBar progress={currentCheckpoint.progress} />
                ) : null}

                <ObservationSessionSummary session={observationSession} />
                <SnapshotSummary snapshot={activeSnapshot} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <ValidationSummaryCard summary={activeSnapshot?.validationSummary ?? null} />
                  <VariableCoverage snapshot={activeSnapshot} />
                </div>
                <PipelineStatusCard
                  snapshot={activeSnapshot}
                  pipelineCount={pipelineSnapshots.length}
                />

                {analysisCheckpointId && analysisReady && analysisReport ? (
                  <OperatorAnalysisPanel report={analysisReport} compact />
                ) : null}

                {route.status === "completed" && shiftReport ? (
                  <ShiftReportPreview report={shiftReport} compact />
                ) : null}

                <div className="grid gap-6 lg:grid-cols-[280px_1fr_320px]">
                  <MissionSidebar mission={currentMission} runtime={runtime} />

                  <div className="space-y-4">
                    {currentCheckpoint ? (
                      <CheckpointCard checkpoint={currentCheckpoint} isCurrent />
                    ) : null}

                    {currentMission && activeItem ? (
                      <>
                        <InspectionItemCard
                          item={activeItem}
                          onSubmit={(value) => submitValue(activeItem.id, value)}
                          onSkip={(reason) => skipItem(activeItem.id, reason)}
                          disabled={isBusy || !canEditMission}
                        />
                        <div className="grid gap-3 md:grid-cols-2">
                          {currentMission.items
                            .filter((item) => item.status === "pending" || item.status === "overdue")
                            .slice(0, 4)
                            .map((item) => (
                              <InspectionItemCard
                                key={item.id}
                                item={item}
                                onSubmit={(value) => submitValue(item.id, value)}
                                onSkip={(reason) => skipItem(item.id, reason)}
                                disabled={isBusy || !canEditMission}
                              />
                            ))}
                        </div>
                      </>
                    ) : currentCheckpoint && !currentCheckpoint.missionId ? (
                      <p className="text-sm text-muted-foreground">
                        No EVR variables registered for {currentCheckpoint.equipmentName}. Skip or
                        complete to continue.
                      </p>
                    ) : route.status === "completed" ? (
                      <p className="text-sm font-medium text-emerald-700">Route completed.</p>
                    ) : null}
                  </div>

                  <div className="space-y-4">
                    {currentMission ? (
                      <MissionChecklist
                        items={currentMission.items}
                        activeItemId={activeItem?.id}
                        onSelect={setActiveItemId}
                      />
                    ) : null}
                    <CheckpointTimeline route={route} currentCheckpointId={currentCheckpoint?.id} />
                    <ObservationTimeline observations={checkpointObservations} />
                  </div>
                </div>
              </>
            )}
          </div>
    </EngineeringWorkspace>
  );

  const { page } = useExperiencePage({
    userName: user?.fullName,
    pageTitle: "Production Logsheet",
    pageDescription:
      "Follow physical plant checkpoints — route built from equipment master and collection strategy.",
    workspaceContent: logsheetWorkspace,
  });

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.logsheetRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading production logsheet…" />
      ) : !page ? (
        <LoadingState label="Building engineering operating system…" />
      ) : (
        <AppShell
          title="Production Logsheet"
          lastUpdate={new Date(runtime.currentTime).toLocaleString()}
          shift={runtime.currentShiftLabel}
          userName={user.fullName}
        >
          {page}
        </AppShell>
      )}
    </ProtectedContent>
  );
}
