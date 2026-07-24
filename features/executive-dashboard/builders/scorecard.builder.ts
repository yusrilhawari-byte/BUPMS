import { SCORECARD_IDS } from "@/features/executive-dashboard/constants";
import type {
  ExecutiveCollectedData,
  ExecutiveInsight,
  ExecutiveKPIWidget,
  ExecutiveScorecard,
} from "@/features/executive-dashboard/types";
import { formatCurrency, formatPercent, scoreToStatus } from "@/features/executive-dashboard/utils";
import type { EnterpriseIntelligenceReport } from "@/features/enterprise-intelligence/types/enterprise.types";

const KPI_LABELS: Record<string, string> = {
  ENERGY_COST: "Fuel Cost",
  FUEL_CONSUMPTION: "Fuel Consumption",
  STEAM_PRODUCTION: "Steam Production",
  RELIABILITY: "Reliability",
  AVAILABILITY: "Availability",
  SAFETY: "Safety",
  MAINTENANCE_COST: "Maintenance Readiness",
  OPTIMIZATION_INDEX: "Optimization Index",
};

export function buildExecutiveKPIs(data: ExecutiveCollectedData): ExecutiveKPIWidget[] {
  const enterprise = data.enterpriseReport;
  const live = data.liveDashboard;

  if (enterprise?.executiveKPIs.length) {
    return enterprise.executiveKPIs.map((kpi) => ({
      id: kpi.id,
      label: KPI_LABELS[kpi.kpiType] ?? kpi.name,
      value: `${kpi.value}${kpi.unit ? ` ${kpi.unit}` : ""}`,
      status:
        kpi.status === "ON_TARGET" || kpi.status === "ABOVE_TARGET" ? "green" : kpi.status === "BELOW_TARGET" ? "orange" : "yellow",
      unit: kpi.unit,
    }));
  }

  const plantScore = live.plantHealth?.score ?? 0;
  const confidence = live.executionSummary?.confidence ?? live.analysisReport?.confidenceScore ?? 0;
  const pipeline = live.executionSummary?.pipelineSuccess ?? 0;

  return [
    { id: "plant-health", label: "Overall Plant Health", value: formatPercent(plantScore), status: scoreToStatus(plantScore), unit: "%" },
    { id: "fleet-health", label: "Fleet Health", value: data.fleetReport ? formatPercent(data.fleetReport.fleetHealth) : "—", status: data.fleetReport ? scoreToStatus(data.fleetReport.fleetHealth) : "gray", unit: "%" },
    { id: "enterprise-health", label: "Enterprise Health", value: enterprise ? formatPercent(enterprise.enterpriseHealth) : "—", status: enterprise ? scoreToStatus(enterprise.enterpriseHealth) : "gray", unit: "%" },
    { id: "confidence", label: "Engineering Confidence", value: formatPercent(confidence * 100), status: confidence >= 0.7 ? "green" : "yellow", unit: "%" },
    { id: "pipeline", label: "Pipeline Success", value: formatPercent(pipeline), status: pipeline >= 80 ? "green" : "yellow", unit: "%" },
    { id: "validation", label: "System Readiness", value: data.latestValidation ? formatPercent(data.latestValidation.overallScore) : "—", status: data.latestValidation ? scoreToStatus(data.latestValidation.overallScore) : "gray", unit: "%" },
  ];
}

export function buildScorecards(data: ExecutiveCollectedData): ExecutiveScorecard[] {
  const enterprise = data.enterpriseReport;
  const live = data.liveDashboard;
  const validation = data.latestValidation;

  const plantHealth = live.plantHealth?.score ?? enterprise?.enterpriseHealth ?? 0;
  const fleetHealth = data.fleetReport?.fleetHealth ?? enterprise?.enterprise.fleetHealth ?? plantHealth;
  const enterpriseHealth = enterprise?.enterpriseHealth ?? plantHealth;
  const validationScore = validation?.overallScore ?? enterprise?.enterpriseReadiness ?? 0;
  const safetyScore = enterprise?.enterprise.averageSafety ?? plantHealth;
  const reliabilityScore = enterprise?.enterprise.averageReliability ?? plantHealth;
  const availabilityScore = enterprise?.enterprise.averageAvailability ?? plantHealth;
  const optimizationIndex = data.fleetReport?.fleetOptimization ?? enterprise?.enterprise.fleetOptimization ?? plantHealth;
  const digitalMaturity = validationScore;

  return [
    { id: SCORECARD_IDS.engineering, title: "Engineering Score", score: Math.round(enterpriseHealth), status: scoreToStatus(enterpriseHealth), detail: "Enterprise engineering performance" },
    { id: SCORECARD_IDS.operational, title: "Operational Score", score: Math.round(availabilityScore), status: scoreToStatus(availabilityScore), detail: "Plant availability and operations" },
    { id: SCORECARD_IDS.business, title: "Business Score", score: Math.round((enterpriseHealth + validationScore) / 2), status: scoreToStatus((enterpriseHealth + validationScore) / 2), detail: "Business readiness and impact" },
    { id: SCORECARD_IDS.energy, title: "Energy Score", score: Math.round(optimizationIndex), status: scoreToStatus(optimizationIndex), detail: "Energy and fuel optimization" },
    { id: SCORECARD_IDS.reliability, title: "Reliability Score", score: Math.round(reliabilityScore), status: scoreToStatus(reliabilityScore), detail: "Fleet reliability index" },
    { id: SCORECARD_IDS.safety, title: "Safety Score", score: Math.round(safetyScore), status: scoreToStatus(safetyScore), detail: "Enterprise safety posture" },
    { id: SCORECARD_IDS.maintenance, title: "Maintenance Score", score: Math.round((reliabilityScore + availabilityScore) / 2), status: scoreToStatus((reliabilityScore + availabilityScore) / 2), detail: "Maintenance readiness" },
    { id: SCORECARD_IDS.digitalMaturity, title: "Digital Maturity", score: Math.round(digitalMaturity), status: scoreToStatus(digitalMaturity), detail: "System validation readiness" },
  ];
}

export function buildInsights(data: ExecutiveCollectedData): ExecutiveInsight[] {
  const enterprise = data.enterpriseReport;
  const insights: ExecutiveInsight[] = [];

  if (enterprise?.strategicInsights.length) {
    for (const insight of enterprise.strategicInsights.slice(0, 8)) {
      insights.push({
        id: insight.id,
        category: insight.insightType.replace(/_/g, " "),
        title: insight.title,
        description: insight.description,
        priority: insight.priority,
      });
    }
  }

  if (enterprise?.executiveRecommendations.length) {
    const top = enterprise.executiveRecommendations[0];
    insights.push({
      id: top.id,
      category: "Investment Recommendation",
      title: top.title,
      description: top.expectedOutcome,
      priority: top.priority,
    });
  }

  if (data.fleetReport?.bestPractices.length) {
    const bp = data.fleetReport.bestPractices[0];
    insights.push({
      id: bp.id,
      category: "Best Practice Summary",
      title: bp.title,
      description: bp.description,
      priority: "MEDIUM",
    });
  }

  if (insights.length === 0 && data.liveDashboard.plantHealth) {
    insights.push({
      id: "plant-health-insight",
      category: "Plant Performance",
      title: data.liveDashboard.plantHealth.label,
      description: data.liveDashboard.plantHealth.headline,
      priority: "MEDIUM",
    });
  }

  return insights;
}

export function buildKPIWidgets(data: ExecutiveCollectedData): ExecutiveKPIWidget[] {
  return buildExecutiveKPIs(data);
}
