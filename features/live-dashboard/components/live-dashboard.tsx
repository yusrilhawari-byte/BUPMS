"use client";

import { WIDGET_IDS } from "@/features/live-dashboard/constants";
import { AlarmWidget } from "@/features/live-dashboard/components/alarm-widget";
import { ApprovalWidget } from "@/features/live-dashboard/components/approval-widget";
import { ExecutionWidget } from "@/features/live-dashboard/components/execution-widget";
import { PlantHealthWidget } from "@/features/live-dashboard/components/plant-health-widget";
import { RecommendationWidget } from "@/features/live-dashboard/components/recommendation-widget";
import { RefreshIndicator } from "@/features/live-dashboard/components/refresh-indicator";
import { ShiftWidget } from "@/features/live-dashboard/components/shift-widget";
import { StatusWidget } from "@/features/live-dashboard/components/status-widget";
import { TimelineWidget } from "@/features/live-dashboard/components/timeline-widget";
import { ValidationWidget } from "@/features/live-dashboard/components/validation-widget";
import type { LiveDashboardReport } from "@/features/live-dashboard/types";

type LiveDashboardProps = {
  dashboard: LiveDashboardReport;
  isRefreshing: boolean;
  lastRefreshedAt: string | null;
  pollIntervalMs: number;
  onManualRefresh?: () => void;
};

function findWidget(dashboard: LiveDashboardReport, id: string) {
  return dashboard.widgets.find((w) => w.widgetId === id);
}

export function LiveDashboard({
  dashboard,
  isRefreshing,
  lastRefreshedAt,
  pollIntervalMs,
}: LiveDashboardProps) {
  const statusWidgetIds = new Set<string>([
    WIDGET_IDS.boilerStatus,
    WIDGET_IDS.steamStatus,
    WIDGET_IDS.fuelStatus,
    WIDGET_IDS.combustionStatus,
    WIDGET_IDS.waterTreatmentStatus,
    WIDGET_IDS.safetyStatus,
    WIDGET_IDS.currentShift,
    WIDGET_IDS.currentOperator,
    WIDGET_IDS.currentRoute,
    WIDGET_IDS.currentCheckpoint,
  ]);

  const statusWidgets = dashboard.widgets.filter((w) => statusWidgetIds.has(w.widgetId));

  return (
    <div className="flex flex-col gap-6">
      <RefreshIndicator
        isRefreshing={isRefreshing}
        lastRefreshedAt={lastRefreshedAt}
        pollIntervalMs={pollIntervalMs}
      />

      <PlantHealthWidget health={dashboard.plantHealth} />

      {findWidget(dashboard, WIDGET_IDS.overallStatus) ? (
        <StatusWidget widget={findWidget(dashboard, WIDGET_IDS.overallStatus)!} />
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {statusWidgets.map((widget) => (
          <StatusWidget key={widget.widgetId} widget={widget} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <ExecutionWidget summary={dashboard.executionSummary} />
        <TimelineWidget entries={dashboard.timeline} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <RecommendationWidget recommendations={dashboard.recommendations} />
        <AlarmWidget alarms={dashboard.alarms} warnings={dashboard.warnings} />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <ShiftWidget report={dashboard.latestShiftReport} />
        <ApprovalWidget approval={dashboard.latestApproval} />
        <ValidationWidget validation={dashboard.systemValidation} />
      </div>
    </div>
  );
}
