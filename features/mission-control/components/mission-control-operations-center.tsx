"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { EngineeringWorkspace, WORKSPACE_TABS } from "@/features/experience/components/workspace/engineering-workspace";
import { MISSION_QUICK_ACTIONS } from "@/features/experience/components/executive/quick-action-bar";
import { useExperiencePage } from "@/features/experience/hooks/use-experience-page";
import { useInvestigation } from "@/features/experience/hooks/use-investigation";
import { cn } from "@/lib/utils";
import { MissionControlEvidenceDrawer } from "@/features/dashboard/components/mission-control-evidence-drawer";
import type { MissionControlEvidenceTab } from "@/features/platform-integration/services/mission-control-pipeline-orchestrator.service";
import { getMissionControlEvidenceSnapshot } from "@/features/platform-integration/services/mission-control-pipeline-orchestrator.service";
import { useMissionControlOperations } from "@/features/mission-control/hooks/use-mission-control-operations";
import { EngineeringSessionWidget } from "@/features/mission-control/widgets/engineering-session-widget";
import { FindingWidget } from "@/features/mission-control/widgets/finding-widget";
import { JarvisSummaryWidget } from "@/features/mission-control/widgets/jarvis-summary-widget";
import { KnowledgeWidget } from "@/features/mission-control/widgets/knowledge-widget";
import { KpiSummaryWidget } from "@/features/mission-control/widgets/kpi-summary-widget";
import { OperatorActivityWidget } from "@/features/mission-control/widgets/operator-activity-widget";
import { PlantHealthWidget } from "@/features/mission-control/widgets/plant-health-widget";
import { PredictionWidget } from "@/features/mission-control/widgets/prediction-widget";
import { RecommendationWidget } from "@/features/mission-control/widgets/recommendation-widget";
import { TimelineWidget } from "@/features/mission-control/widgets/timeline-widget";
import "@/features/platform-integration";

const kpiTabMap: Record<string, MissionControlEvidenceTab> = {
  "boiler-efficiency": "health",
  "specific-gas": "health",
  "fuel-per-ton": "health",
  "steam-production": "timeline",
  "feedwater-temperature": "correlation",
  "condensate-return": "risk",
};

/** Mission Control — APP-007 Unified Experience. */
export function MissionControlOperationsCenter() {
  const router = useRouter();
  const { operations, isRefreshing, refresh } = useMissionControlOperations();
  const investigation = useInvestigation();
  const [sessionRefreshKey, setSessionRefreshKey] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<MissionControlEvidenceTab>("overview");
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);

  const openDrawer = useCallback(
    (tab: MissionControlEvidenceTab = "overview", target?: string) => {
      setDrawerTab(tab);
      setScrollTarget(target ?? null);
      setDrawerOpen(true);
    },
    []
  );

  const workspacePanels = operations ? (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <PlantHealthWidget data={operations.plantHealth} onView={() => openDrawer("health")} />
        <PredictionWidget data={operations.predictions} onView={() => openDrawer("forecast")} />
        <FindingWidget data={operations.findings} onView={() => openDrawer("health")} />
        <RecommendationWidget data={operations.recommendations} onView={() => openDrawer("recommendation")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KnowledgeWidget data={operations.knowledge} onView={() => openDrawer("recommendation")} />
        <EngineeringSessionWidget refreshKey={sessionRefreshKey} onView={() => router.push("/engineering-session")} />
        <OperatorActivityWidget activity={operations.operatorActivity} onView={() => router.push("/engineering-session")} />
        <TimelineWidget events={operations.timeline} onView={() => openDrawer("timeline")} />
      </div>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <KpiSummaryWidget kpis={operations.kpis} onView={(kpiId) => openDrawer(kpiTabMap[kpiId] ?? "executive-summary")} />
        <JarvisSummaryWidget data={operations.jarvis} onView={() => openDrawer("recommendation", "recommended-action")} />
      </div>
    </div>
  ) : null;

  const { page } = useExperiencePage({
    userName: operations?.meta.userName,
    quickActions: MISSION_QUICK_ACTIONS,
    pageTitle: "Mission Control",
    pageDescription: "Observe plant operations, investigate findings, and coordinate engineering response.",
    workspaceContent: (
      <EngineeringWorkspace
        activeTab={investigation.workspaceMemory.activeTab}
        onTabChange={(tab) => investigation.setActiveTab(tab as typeof investigation.workspaceMemory.activeTab)}
        tabs={[...WORKSPACE_TABS]}
      >
        {workspacePanels}
      </EngineeringWorkspace>
    ),
  });

  const handleRefresh = useCallback(() => {
    refresh();
    setSessionRefreshKey((key) => key + 1);
  }, [refresh]);

  if (!operations || !page) {
    return null;
  }

  const pipeline = getMissionControlEvidenceSnapshot();

  return (
    <>
      <AppShell
        title="Mission Control"
        lastUpdate={operations.meta.lastUpdate}
        shift={operations.meta.shift}
        userName={operations.meta.userName}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      >
        <div className={cn(isRefreshing && "pointer-events-none opacity-60")} aria-busy={isRefreshing}>
          {page}
        </div>
      </AppShell>

      <MissionControlEvidenceDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        pipeline={pipeline}
        activeTab={drawerTab}
        scrollTarget={scrollTarget}
        onExport={() => openDrawer("executive-summary")}
      />
    </>
  );
}
