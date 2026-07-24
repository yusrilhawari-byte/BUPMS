"use client";

import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import { BusinessImpactCard } from "@/features/experience/components/executive/business-impact-card";
import { CriticalAlertsSection } from "@/features/experience/components/executive/critical-alerts-section";
import { EngineeringCopilot } from "@/features/experience/components/executive/engineering-copilot";
import { EngineeringEvidenceSection } from "@/features/experience/components/executive/engineering-evidence-section";
import { EngineeringIntelligenceCard } from "@/features/experience/components/executive/engineering-intelligence-card";
import { EquipmentContextBar } from "@/features/experience/components/executive/equipment-context-bar";
import { ExecutiveHero } from "@/features/experience/components/executive/executive-hero";
import { MiniPlantStatusMap } from "@/features/experience/components/executive/mini-plant-status-map";
import { PrimaryKpiSection } from "@/features/experience/components/executive/primary-kpi-section";
import { QuickActionBar } from "@/features/experience/components/executive/quick-action-bar";
import { RecentActivityFeed } from "@/features/experience/components/executive/recent-activity-feed";
import { BoilerHouseDigitalTwin } from "@/features/experience/components/digital-twin/boiler-house-digital-twin";
import { EquipmentQuickCard } from "@/features/experience/components/equipment/equipment-quick-card";
import { SPACING } from "@/features/experience/constants/design-tokens";
import { mapEquipmentQuickCard } from "@/features/experience/mappers/equipment-quick-card.mapper";
import type { ExecutiveDecisionCenterView } from "@/features/experience/types/executive-view.types";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import { cn } from "@/lib/utils";

type ExecutiveDecisionCenterProps = {
  view: ExecutiveDecisionCenterView;
  report: ExecutiveDashboardReport;
  isRefreshing: boolean;
  onRefresh: () => void;
  className?: string;
};

export function ExecutiveDecisionCenter({
  view,
  report,
  isRefreshing,
  onRefresh,
  className,
}: ExecutiveDecisionCenterProps) {
  const [quickCardOpen, setQuickCardOpen] = useState(false);
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string | null>(null);

  const selectedEquipment =
    view.miniMap.find((e) => e.id === selectedEquipmentId) ??
    view.digitalTwin.find((e) => e.id === selectedEquipmentId);

  const quickCardView = selectedEquipment ? mapEquipmentQuickCard(selectedEquipment, report) : null;

  const handleEquipmentSelect = useCallback((equipment: { id: string }) => {
    setSelectedEquipmentId(equipment.id);
    setQuickCardOpen(true);
  }, []);

  return (
    <div className={cn("flex flex-col", SPACING.sectionGap, className)}>
      <div className="flex flex-wrap items-center justify-end gap-3">
        <Button variant="outline" size="sm" onClick={onRefresh} disabled={isRefreshing}>
          {isRefreshing ? "Refreshing…" : "Refresh"}
        </Button>
      </div>

      <QuickActionBar actions={view.quickActions} />
      <EquipmentContextBar context={view.context} />
      <ExecutiveHero view={view.hero} />
      <CriticalAlertsSection alerts={view.criticalAlerts} />
      <EngineeringCopilot view={view.copilot} />
      <PrimaryKpiSection kpis={view.primaryKpis} />
      <BusinessImpactCard view={view.businessImpact} />
      <EngineeringIntelligenceCard view={view.intelligence} />
      <RecentActivityFeed activity={view.activity} />
      <MiniPlantStatusMap equipment={view.miniMap} onSelect={handleEquipmentSelect} />
      <BoilerHouseDigitalTwin nodes={view.digitalTwin} onSelect={handleEquipmentSelect} />
      <EngineeringEvidenceSection report={report} />

      {quickCardView ? (
        <EquipmentQuickCard
          view={quickCardView}
          open={quickCardOpen}
          onClose={() => setQuickCardOpen(false)}
        />
      ) : null}
    </div>
  );
}
