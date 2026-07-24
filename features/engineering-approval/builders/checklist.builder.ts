import type { EngineeringShiftReport } from "@/features/shift-report/types";
import type { ReviewChecklistItem } from "@/features/engineering-approval/types";

export function buildReviewChecklist(report: EngineeringShiftReport): ReviewChecklistItem[] {
  const { summary, safetySummary, engineeringSummary, findings } = report;

  return [
    {
      id: "checkpoints",
      label: "All checkpoints completed",
      passed: summary.inspectionCoveragePercent >= 100,
      detail: `${summary.completedCheckpoints} checkpoints · ${summary.inspectionCoveragePercent}% coverage`,
    },
    {
      id: "observations",
      label: "Observations committed",
      passed: summary.variablesCollected > 0,
      detail: `${summary.variablesCollected} variables collected`,
    },
    {
      id: "snapshots",
      label: "Snapshots committed",
      passed: summary.engineeringExecutions > 0,
      detail: `${summary.engineeringExecutions} executions from committed snapshots`,
    },
    {
      id: "executions",
      label: "Engineering executions completed",
      passed: summary.engineeringExecutions > 0,
      detail: `${summary.engineeringExecutions} pipeline runs`,
    },
    {
      id: "pipeline-success",
      label: "Pipeline success rate acceptable",
      passed: summary.pipelineSuccessRate >= 80,
      detail: `${summary.pipelineSuccessRate}% success rate`,
    },
    {
      id: "variables",
      label: "Variable completeness",
      passed: summary.variablesMissing === 0,
      detail:
        summary.variablesMissing === 0
          ? "All required variables present"
          : `${summary.variablesMissing} variables missing`,
    },
    {
      id: "alarms",
      label: "Alarms acknowledged",
      passed: safetySummary.criticalAlarms === 0,
      detail: `${safetySummary.criticalAlarms} critical · ${safetySummary.highAlarms} high alarms`,
    },
    {
      id: "warnings",
      label: "Warnings acknowledged",
      passed: safetySummary.warnings <= 3,
      detail: `${safetySummary.warnings} warnings recorded`,
    },
    {
      id: "abnormal-events",
      label: "Abnormal events reviewed",
      passed: safetySummary.abnormalEvents.length <= 2,
      detail: `${safetySummary.abnormalEvents.length} abnormal events`,
    },
    {
      id: "operator-notes",
      label: "Operator notes reviewed",
      passed: true,
      detail: `${findings.operatorNotes.length} operator notes`,
    },
    {
      id: "recommendations",
      label: "Engineering recommendations reviewed",
      passed: findings.topRecommendations.length >= 0,
      detail: `${findings.topRecommendations.length} recommendations`,
    },
    {
      id: "confidence",
      label: "Confidence score acceptable",
      passed: engineeringSummary.averageConfidence >= 0.7,
      detail: `${Math.round(engineeringSummary.averageConfidence * 100)}% average confidence`,
    },
  ];
}

export function isChecklistComplete(items: ReviewChecklistItem[]): boolean {
  return items.every((item) => item.passed);
}
