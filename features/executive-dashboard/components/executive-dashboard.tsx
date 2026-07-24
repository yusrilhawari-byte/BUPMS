"use client";

import { Button } from "@/components/ui/button";
import { BusinessImpactWidget } from "@/features/executive-dashboard/components/business-impact-widget";
import { ExecutiveHealthWidget } from "@/features/executive-dashboard/components/executive-health-widget";
import { ExecutiveKPIWidgetGrid } from "@/features/executive-dashboard/components/executive-kpi-widget";
import { InvestmentWidget } from "@/features/executive-dashboard/components/investment-widget";
import { RecommendationWidget } from "@/features/executive-dashboard/components/recommendation-widget";
import { RiskWidget } from "@/features/executive-dashboard/components/risk-widget";
import { ScorecardWidget } from "@/features/executive-dashboard/components/scorecard-widget";
import { TimelineWidget } from "@/features/executive-dashboard/components/timeline-widget";
import { ValidationWidget } from "@/features/executive-dashboard/components/validation-widget";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";

type ExecutiveDashboardProps = {
  report: ExecutiveDashboardReport;
  isRefreshing: boolean;
  onRefresh: () => void;
};

export function ExecutiveDashboard({ report, isRefreshing, onRefresh }: ExecutiveDashboardProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {report.metadata.hasEnterpriseIntelligence
            ? "Enterprise intelligence active — executive KPIs from pipeline results."
            : "Presentation view from live dashboard — complete enterprise pipeline for full intelligence."}
        </p>
        <Button variant="outline" size="sm" onClick={onRefresh} disabled={isRefreshing}>
          {isRefreshing ? "Refreshing…" : "Refresh"}
        </Button>
      </div>

      <ExecutiveHealthWidget report={report} />
      <ExecutiveKPIWidgetGrid kpis={report.executiveKPIs} />
      <ScorecardWidget scorecards={report.scorecards} />

      <div className="grid gap-4 xl:grid-cols-2">
        <BusinessImpactWidget report={report} />
        <ValidationWidget validation={report.latestValidation} systemStatus={report.systemStatus} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <InvestmentWidget priorities={report.investmentPriorities} />
        <RiskWidget risks={report.risks} />
      </div>

      <RecommendationWidget insights={report.insights} recommendations={report.recommendations} />
      <TimelineWidget entries={report.timeline} />
    </div>
  );
}
