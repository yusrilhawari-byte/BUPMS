import { buildExecutiveKPIs, buildInsights, buildScorecards } from "@/features/executive-dashboard/builders/scorecard.builder";
import { collectExecutiveData } from "@/features/executive-dashboard/collectors/executive-data.collector";
import { buildExecutiveTimeline } from "@/features/executive-dashboard/timeline/executive-timeline.builder";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import { nowIso } from "@/features/executive-dashboard/utils";
import { generateId } from "@/lib/core/utils/id";

export function buildExecutiveDashboardReport(refreshSource = "build"): ExecutiveDashboardReport {
  const data = collectExecutiveData();
  const enterprise = data.enterpriseReport;
  const live = data.liveDashboard;
  const dashboardId = generateId("executive");
  const timestamp = nowIso();

  const plantHealth = live.plantHealth?.score ?? enterprise?.enterpriseHealth ?? 0;
  const fleetHealth = data.fleetReport?.fleetHealth ?? enterprise?.enterprise.fleetHealth ?? plantHealth;
  const enterpriseHealth = enterprise?.enterpriseHealth ?? plantHealth;

  const systemStatus = data.latestValidation?.overallStatus
    ?? (enterprise ? `Enterprise Health ${enterpriseHealth}%` : "Awaiting enterprise intelligence");

  return {
    id: dashboardId,
    dashboardId,
    timestamp,
    enterpriseHealth,
    fleetHealth,
    plantHealth,
    executiveKPIs: buildExecutiveKPIs(data),
    scorecards: buildScorecards(data),
    insights: buildInsights(data),
    businessImpact: enterprise?.businessImpact
      ? {
          annualCostSaving: enterprise.businessImpact.annualCostSaving,
          co2ReductionTons: enterprise.businessImpact.co2ReductionTons,
          reliabilityGainPercent: enterprise.businessImpact.reliabilityGainPercent,
          availabilityGainPercent: enterprise.businessImpact.availabilityGainPercent,
          currency: enterprise.businessImpact.currency,
        }
      : null,
    investmentPriorities: (enterprise?.investmentPriorities ?? []).map((p) => ({
      id: p.id,
      title: p.title,
      priorityScore: p.priorityScore,
      roi: p.roi,
    })),
    recommendations: (enterprise?.executiveRecommendations ?? []).map((r) => ({
      id: r.id,
      title: r.title,
      priority: r.priority,
      horizon: r.horizon,
    })),
    risks: (enterprise?.enterpriseRisks ?? []).map((r) => ({
      id: r.id,
      title: r.title,
      severity: r.severity,
    })),
    timeline: buildExecutiveTimeline(data),
    systemStatus,
    enterpriseReport: enterprise,
    fleetReport: data.fleetReport,
    liveDashboard: live,
    latestValidation: data.latestValidation,
    latestApproval: data.latestApproval,
    metadata: {
      source: refreshSource,
      hasEnterpriseIntelligence: enterprise != null,
      plantCount: enterprise?.enterprise.plantCount ?? 1,
    },
  };
}
