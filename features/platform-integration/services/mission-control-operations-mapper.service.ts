import { DASHBOARD_META } from "@/features/dashboard/data/meta-data";
import { KPI_DATA } from "@/features/dashboard/data/kpi-data";
import { historyService } from "@/features/engineering-session/services/history-service";
import type {
  JarvisSummaryView,
  KpiSummaryView,
  MissionControlOperationsReadModel,
  OperatorActivityView,
  TimelineEventView,
  WidgetCardView,
} from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import { MISSION_CONTROL_OPERATIONS_READ_MODEL_ID } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import type { EngineeringPipelineChainResult } from "@/features/platform-integration/services/engineering-pipeline-chain.service";
import type { MissionControlPipelineResult } from "@/features/platform-integration/services/mission-control-pipeline-orchestrator.service";
import type { HealthStatus } from "@/shared/interfaces";

function scoreToStatus(score: number): HealthStatus {
  if (score >= 85) return "healthy";
  if (score >= 70) return "warning";
  return "critical";
}

function riskToStatus(level: string): HealthStatus {
  if (level === "CRITICAL") return "critical";
  if (level === "HIGH") return "warning";
  if (level === "MEDIUM") return "neutral";
  return "healthy";
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1)}…`;
}

function mapKpis(pipeline: MissionControlPipelineResult): KpiSummaryView[] {
  const efficiency = pipeline.boilerHealth.overallHealthScore;

  return KPI_DATA.map((kpi) => {
    if (kpi.id === "boiler-efficiency") {
      return {
        id: kpi.id,
        label: kpi.label,
        value: `${efficiency.toFixed(1)}%`,
        status: scoreToStatus(efficiency),
        comparison: kpi.comparison?.value,
      };
    }
    return {
      id: kpi.id,
      label: kpi.label,
      value: kpi.value,
      status: kpi.status,
      comparison: kpi.comparison?.value,
    };
  });
}

function mapTimeline(pipeline: MissionControlPipelineResult): TimelineEventView[] {
  const points = pipeline.timeline.timeline.points;
  return points.slice(-5).map((point, index) => ({
    id: `tl-${index}`,
    timestamp: point.timestamp,
    label: truncate(point.label, 60),
    status:
      point.healthStatus === "critical"
        ? "critical"
        : point.healthStatus === "warning" || point.healthStatus === "attention"
          ? "warning"
          : "neutral",
  }));
}

function mapOperatorActivity(): OperatorActivityView[] {
  return historyService.getRecentActivity(5).map((item, index) => ({
    id: `op-${index}-${item.sessionId}`,
    operator: item.actor,
    action: truncate(item.event, 50),
    timestamp: item.timestamp,
  }));
}

function mapJarvis(pipeline: MissionControlPipelineResult): JarvisSummaryView {
  const card = pipeline.executiveDecisionCard;
  const opportunity = pipeline.engineeringOpportunity.topOpportunity;

  return {
    problem: truncate(card.executiveSummary, 80),
    cause: truncate(card.topRootCause ?? pipeline.rootCause.overallRootCause, 80),
    action: truncate(card.recommendedTodayAction ?? pipeline.explanation.recommendedAction, 80),
    benefit: truncate(
      opportunity?.potentialSaving
        ? `Est. saving ${opportunity.potentialSaving}`
        : opportunity?.title ?? "Improved efficiency and reduced fuel cost",
      80
    ),
    confidence: Math.round(card.overallConfidence),
  };
}

/** Maps pipeline + engineering chain to operations read model. */
export function mapToOperationsReadModel(
  pipeline: MissionControlPipelineResult,
  chain: EngineeringPipelineChainResult,
  version = 1
): MissionControlOperationsReadModel {
  const score = pipeline.boilerHealth.overallHealthScore;
  const healthStatus = scoreToStatus(score);

  const plantHealth: WidgetCardView = {
    title: "Plant Health",
    bigNumber: score,
    badgeLabel: healthStatus === "healthy" ? "Healthy" : healthStatus === "warning" ? "Attention" : "Critical",
    status: healthStatus,
    insight: {
      line1: truncate(pipeline.boilerHealth.executiveSummary.narrative, 70),
      line2: truncate(pipeline.timeline.trend.interpretation, 70),
    },
    actionLabel: "View Health",
  };

  const predictions = chain.predictionReport;
  const topPrediction = predictions?.predictions[0];

  const predictionWidget: WidgetCardView & { estimatedLoss: number } = {
    title: "Predictions",
    bigNumber: predictions?.totalPredictions ?? 0,
    badgeLabel: topPrediction ? topPrediction.riskLevel : "None",
    status: topPrediction ? riskToStatus(topPrediction.riskLevel) : "neutral",
    insight: {
      line1: topPrediction ? truncate(topPrediction.title, 70) : "No active predictions",
      line2: topPrediction ? `${topPrediction.probability}% probability · ${topPrediction.trend} trend` : undefined,
    },
    actionLabel: "View Predictions",
    estimatedLoss: predictions?.estimatedAnnualLoss ?? 0,
  };

  const findings = chain.findingReport;
  const topFinding = findings?.findings[0];

  const findingWidget: WidgetCardView = {
    title: "Findings",
    bigNumber: findings?.totalFindings ?? pipeline.boilerHealth.topFindings.length,
    badgeLabel: findings?.critical ? `${findings.critical} Critical` : "Active",
    status: (findings?.critical ?? 0) > 0 ? "critical" : (findings?.high ?? 0) > 0 ? "warning" : "neutral",
    insight: {
      line1: topFinding ? truncate(topFinding.title, 70) : truncate(pipeline.boilerHealth.topFindings[0] ?? "No findings", 70),
      line2: findings ? `${findings.high} high · ${findings.medium} medium` : undefined,
    },
    actionLabel: "View Findings",
  };

  const recommendations = chain.recommendationReport;
  const topRec = recommendations?.recommendations[0];

  const recommendationWidget: WidgetCardView & { estimatedSaving: number } = {
    title: "Recommendations",
    bigNumber: recommendations?.totalRecommendations ?? pipeline.rootCause.recommendedActions.length,
    badgeLabel: topRec?.priority ?? "Pending",
    status: topRec?.priority === "CRITICAL" ? "critical" : topRec?.priority === "HIGH" ? "warning" : "healthy",
    insight: {
      line1: topRec ? truncate(topRec.title, 70) : truncate(pipeline.rootCause.recommendedActions[0]?.title ?? "No recommendations", 70),
      line2: recommendations ? `Est. saving ${recommendations.estimatedAnnualSaving.toLocaleString()}/yr` : undefined,
    },
    actionLabel: "View Actions",
    estimatedSaving: recommendations?.estimatedAnnualSaving ?? 0,
  };

  const knowledge = chain.knowledgeReport;
  const topArticle = knowledge?.knowledge[0];

  const knowledgeWidget: WidgetCardView = {
    title: "Knowledge",
    bigNumber: knowledge?.matchedArticles ?? 0,
    badgeLabel: topArticle?.category ?? "Articles",
    status: (knowledge?.matchedArticles ?? 0) > 0 ? "healthy" : "neutral",
    insight: {
      line1: topArticle ? truncate(topArticle.title, 70) : "No knowledge articles matched",
      line2: topArticle ? truncate(topArticle.summary, 70) : undefined,
    },
    actionLabel: "View Knowledge",
  };

  return {
    id: MISSION_CONTROL_OPERATIONS_READ_MODEL_ID,
    plantHealth,
    predictions: predictionWidget,
    findings: findingWidget,
    recommendations: recommendationWidget,
    knowledge: knowledgeWidget,
    kpis: mapKpis(pipeline),
    timeline: mapTimeline(pipeline),
    jarvis: mapJarvis(pipeline),
    operatorActivity: mapOperatorActivity(),
    meta: {
      lastUpdate: new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(pipeline.generatedAt)),
      shift: DASHBOARD_META.shift,
      userName: DASHBOARD_META.userName,
    },
    lastProjectedAt: new Date().toISOString(),
    version,
  };
}
