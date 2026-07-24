"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { EngineeringPanel } from "@/features/experience/components/panels/engineering-panel";
import { UniversalChrome } from "@/features/experience/components/chrome/universal-chrome";
import { DecisionCard } from "@/features/experience/components/decision/decision-card";
import { DigitalTwinV2 } from "@/features/experience/components/digital-twin/digital-twin-v2";
import { EngineeringExplorer } from "@/features/experience/components/explorer/engineering-explorer";
import { BusinessImpactCard } from "@/features/experience/components/executive/business-impact-card";
import { CriticalAlertsSection } from "@/features/experience/components/executive/critical-alerts-section";
import { EngineeringCopilot } from "@/features/experience/components/executive/engineering-copilot";
import { EngineeringEvidenceSection } from "@/features/experience/components/executive/engineering-evidence-section";
import { EngineeringIntelligenceCard } from "@/features/experience/components/executive/engineering-intelligence-card";
import { EquipmentContextBar } from "@/features/experience/components/executive/equipment-context-bar";
import { MiniPlantStatusMap } from "@/features/experience/components/executive/mini-plant-status-map";
import { PrimaryKpiSection } from "@/features/experience/components/executive/primary-kpi-section";
import { QuickActionBar } from "@/features/experience/components/executive/quick-action-bar";
import { RecentActivityFeed } from "@/features/experience/components/executive/recent-activity-feed";
import { EquipmentQuickCardV2 } from "@/features/experience/components/equipment/equipment-quick-card-v2";
import { EngineeringTimeline } from "@/features/experience/components/timeline/engineering-timeline";
import { StatusStrip } from "@/features/experience/components/chrome/status-strip";
import { ExperiencePage } from "@/features/experience/layout/experience-page";
import { mapHeroToDecisionCard } from "@/features/experience/mappers/decision-card.mapper";
import { mapEngineeringExplorer } from "@/features/experience/mappers/engineering-explorer.mapper";
import { mapEngineeringTimeline } from "@/features/experience/mappers/engineering-timeline.mapper";
import {
  mapDigitalTwinV2,
  mapEquipmentQuickCardV2,
} from "@/features/experience/mappers/equipment-quick-card-v2.mapper";
import { mapExecutiveDecisionCenter } from "@/features/experience/mappers/executive-decision-center.mapper";
import { mapLivePlantActivity } from "@/features/experience/mappers/live-plant-activity.mapper";
import { useExecutiveDashboard } from "@/features/executive-dashboard/hooks";
import { useMissionControlOperations } from "@/features/mission-control/hooks/use-mission-control-operations";
import { productLabel } from "@/features/experience/constants/product-language";
import type { QuickActionView } from "@/features/experience/types/executive-view.types";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import { useInvestigation } from "@/features/experience/hooks/use-investigation";

type UseExperiencePageOptions = {
  userName?: string;
  quickActions?: QuickActionView[];
  workspaceContent?: ReactNode;
  pageTitle?: string;
  pageDescription?: string;
};

export function useExperiencePage({
  userName,
  quickActions,
  workspaceContent,
  pageTitle,
  pageDescription,
}: UseExperiencePageOptions = {}) {
  const { dashboard, isRefreshing, refresh } = useExecutiveDashboard();
  const { operations } = useMissionControlOperations();
  const investigation = useInvestigation();
  const [quickCardOpen, setQuickCardOpen] = useState(false);
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string | null>(null);

  const view = useMemo(() => {
    if (!dashboard) return null;
    return mapExecutiveDecisionCenter(dashboard, operations, userName);
  }, [dashboard, operations, userName]);

  const plantActivity = useMemo(
    () => (dashboard ? mapLivePlantActivity(dashboard, operations) : []),
    [dashboard, operations]
  );

  const explorerNodes = useMemo(
    () => (dashboard ? mapEngineeringExplorer(dashboard) : []),
    [dashboard]
  );

  const timelineEvents = useMemo(
    () => (dashboard ? mapEngineeringTimeline(dashboard, operations) : []),
    [dashboard, operations]
  );

  const digitalTwinNodes = useMemo(() => {
    if (!view) return [];
    return mapDigitalTwinV2(view.digitalTwin, selectedEquipmentId, investigation.equipmentId);
  }, [view, selectedEquipmentId, investigation.equipmentId]);

  const quickCardView = useMemo(() => {
    if (!dashboard || !selectedEquipmentId || !view) return null;
    const equipment =
      view.miniMap.find((e) => e.id === selectedEquipmentId) ??
      view.digitalTwin.find((e) => e.id === selectedEquipmentId);
    return equipment ? mapEquipmentQuickCardV2(equipment, dashboard, operations) : null;
  }, [dashboard, operations, selectedEquipmentId, view]);

  const handleEquipmentSelect = useCallback(
    (equipment: { id: string; name?: string }) => {
      setSelectedEquipmentId(equipment.id);
      if (equipment.name) investigation.selectEquipment(equipment.id, equipment.name);
      setQuickCardOpen(true);
    },
    [investigation]
  );

  const page = useMemo(() => {
    if (!view || !dashboard) return null;

    const decision = mapHeroToDecisionCard(view.hero, view.businessImpact);
    const actions = quickActions ?? view.quickActions;

    return (
      <UniversalChrome
        statusStrip={
          <StatusStrip
            plantStatus={view.hero.plantStatus}
            plantStatusLabel={view.hero.plantStatusLabel}
            lastUpdate={new Date(dashboard.timestamp).toLocaleString()}
            shift={view.context.shiftLabel ?? undefined}
          />
        }
        workspaceHeader={
          pageTitle ? (
            <div className="space-y-1">
              <h2 className="text-xl font-semibold tracking-tight">{pageTitle}</h2>
              {pageDescription ? <p className="text-sm text-muted-foreground">{pageDescription}</p> : null}
            </div>
          ) : null
        }
        toolbar={
          <Button variant="outline" size="sm" onClick={refresh} disabled={isRefreshing}>
            {isRefreshing ? "Refreshing…" : "Refresh"}
          </Button>
        }
        evidenceDrawer={
          quickCardView ? (
            <EquipmentQuickCardV2
              view={quickCardView}
              open={quickCardOpen}
              onClose={() => setQuickCardOpen(false)}
            />
          ) : null
        }
      >
        <ExperiencePage
          quickActions={<QuickActionBar actions={actions} />}
          context={<EquipmentContextBar context={view.context} />}
          hero={<DecisionCard view={decision} />}
          criticalAlerts={<CriticalAlertsSection alerts={view.criticalAlerts} />}
          copilot={<EngineeringCopilot view={view.copilot} />}
          primaryKpi={<PrimaryKpiSection kpis={view.primaryKpis} />}
          engineeringPanels={
            <EngineeringPanel sectionId="engineering-panels" title={productLabel("widget")} collapsible>
              <div className="grid gap-4 xl:grid-cols-3">
                <BusinessImpactCard view={view.businessImpact} />
                <EngineeringIntelligenceCard view={view.intelligence} />
                <MiniPlantStatusMap equipment={view.miniMap} onSelect={handleEquipmentSelect} />
              </div>
            </EngineeringPanel>
          }
          timeline={<EngineeringTimeline events={timelineEvents} />}
          activity={<RecentActivityFeed activity={plantActivity} />}
          explorer={<EngineeringExplorer nodes={explorerNodes} />}
          digitalTwin={<DigitalTwinV2 nodes={digitalTwinNodes} onSelect={handleEquipmentSelect} />}
          evidence={<EngineeringEvidenceSection report={dashboard} />}
          workspace={workspaceContent}
        />
      </UniversalChrome>
    );
  }, [
    view,
    dashboard,
    quickActions,
    plantActivity,
    timelineEvents,
    explorerNodes,
    digitalTwinNodes,
    quickCardView,
    quickCardOpen,
    workspaceContent,
    isRefreshing,
    refresh,
    handleEquipmentSelect,
    pageTitle,
    pageDescription,
  ]);

  return {
    page,
    report: dashboard as ExecutiveDashboardReport | null,
    isRefreshing,
    refresh,
    view,
  };
}
