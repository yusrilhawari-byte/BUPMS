import type { AnalysisBuildInput, OperatorAnalysisReport, OperatorDashboard } from "@/features/operator-analysis/types";
import { aggregateAlarmSummary } from "@/features/operator-analysis/aggregators/alarm-summary.aggregator";
import { aggregateConfidenceSummary } from "@/features/operator-analysis/aggregators/confidence-summary.aggregator";
import {
  aggregateEngineeringInsights,
  aggregateTrendSummary,
} from "@/features/operator-analysis/aggregators/engineering-insight.aggregator";
import { aggregateHealthSummary } from "@/features/operator-analysis/aggregators/health-summary.aggregator";
import { aggregatePerformanceSummary } from "@/features/operator-analysis/aggregators/performance-summary.aggregator";
import { aggregatePrioritySummary } from "@/features/operator-analysis/aggregators/priority-summary.aggregator";
import { aggregateRecommendationSummary } from "@/features/operator-analysis/aggregators/recommendation-summary.aggregator";

export function buildOperatorAnalysisReport(input: AnalysisBuildInput): OperatorAnalysisReport {
  const { result } = input;
  const health = aggregateHealthSummary(result);
  const performance = aggregatePerformanceSummary(result);
  const alarms = aggregateAlarmSummary(result);
  const recommendations = aggregateRecommendationSummary(result);
  const immediateActions = aggregatePrioritySummary(result);
  const confidenceScore = aggregateConfidenceSummary(result);
  const insights = aggregateEngineeringInsights(result);
  const trends = aggregateTrendSummary(result);

  const lastUpdated =
    result.performanceReport?.timestamp ??
    result.calculationReport?.timestamp ??
    new Date().toISOString();

  return {
    executionId: result.executionId,
    snapshotId: result.snapshotId,
    plantHealth: {
      score: health.score,
      level: health.level,
      label: health.label,
      headline: health.headline,
    },
    overallStatus: performance.overallStatus,
    equipmentStatus: health.equipmentStatus,
    boilerEfficiency: performance.boilerEfficiency,
    steamProduction: performance.steamProduction,
    steamPressureStatus: performance.steamPressureStatus,
    combustionStatus: performance.combustionStatus,
    fuelConsumptionStatus: performance.fuelConsumptionStatus,
    waterTreatmentStatus: performance.waterTreatmentStatus,
    statusCards: performance.statusCards,
    activeAlarms: alarms.activeAlarms,
    warnings: alarms.warnings,
    criticalFindings: alarms.criticalFindings,
    topRecommendations: recommendations,
    immediateActions,
    confidenceScore,
    pipelineDurationMs: input.pipelineDurationMs ?? 0,
    pipelineVersion: input.pipelineVersion ?? "bupms-eip-v1",
    executionSuccess: input.executionSuccess ?? true,
    lastUpdated,
    insights,
    trends,
  };
}

export function buildOperatorDashboard(input: AnalysisBuildInput): OperatorDashboard {
  const report = buildOperatorAnalysisReport(input);
  return {
    report,
    healthCard: report.plantHealth,
    statusCards: report.statusCards,
    recommendations: report.topRecommendations,
    alarms: report.activeAlarms,
    trends: report.trends,
  };
}
