import type { EngineeringExecutionResult } from "@/features/engineering-execution/types/execution-result";
import type { OperatorAlarmItem, OperatorActionItem } from "@/features/operator-analysis/types";

function mapSeverity(severity: string): OperatorAlarmItem["severity"] {
  const s = severity.toUpperCase();
  if (s === "CRITICAL") return "critical";
  if (s === "HIGH" || s === "WARNING") return "high";
  if (s === "MEDIUM") return "medium";
  return "low";
}

export type AlarmSummary = {
  activeAlarms: OperatorAlarmItem[];
  warnings: string[];
  criticalFindings: OperatorActionItem[];
};

export function aggregateAlarmSummary(result: EngineeringExecutionResult): AlarmSummary {
  const alarms: OperatorAlarmItem[] = [];

  for (const alert of result.monitoringReport?.alerts ?? []) {
    alarms.push({
      id: alert.id,
      title: alert.title,
      message: alert.message,
      severity: mapSeverity(alert.severity),
      source: "Operations Monitor",
    });
  }

  for (const rule of result.ruleReport?.triggeredRules ?? []) {
    if (rule.severity === "low") continue;
    alarms.push({
      id: rule.ruleId,
      title: rule.ruleName,
      message: rule.triggerReason ?? rule.recommendedAction ?? "Operational limit exceeded",
      severity: mapSeverity(rule.severity),
      source: "Operational Check",
    });
  }

  const warnings = [
    ...(result.performanceReport?.warnings ?? []),
    ...(Array.isArray(result.ruleReport?.summary) ? result.ruleReport.summary : []),
    ...(Array.isArray(result.monitoringReport?.summary) ? result.monitoringReport.summary : []),
  ].filter(Boolean);

  const criticalFindings: OperatorActionItem[] = (result.findingReport?.findings ?? [])
    .filter((f) => f.severity === "critical" || f.severity === "high")
    .slice(0, 5)
    .map((f) => ({
      id: f.id,
      title: f.title,
      urgency: f.urgency.replace(/_/g, " "),
      description: f.description,
    }));

  return {
    activeAlarms: alarms.sort((a, b) => {
      const order = ["critical", "high", "medium", "low"];
      return order.indexOf(a.severity) - order.indexOf(b.severity);
    }),
    warnings: [...new Set(warnings)].slice(0, 8),
    criticalFindings,
  };
}
