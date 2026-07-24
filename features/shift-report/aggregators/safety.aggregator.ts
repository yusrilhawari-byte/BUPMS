import type { ShiftSafetySummary, ShiftReportBuildInput } from "@/features/shift-report/types";

export function aggregateShiftSafetySummary(input: ShiftReportBuildInput): ShiftSafetySummary {
  const { analysisReports, executionResults } = input;

  let criticalAlarms = 0;
  let highAlarms = 0;
  let warnings = 0;
  const abnormalEvents: string[] = [];

  for (const report of analysisReports) {
    for (const alarm of report.activeAlarms) {
      if (alarm.severity === "critical") criticalAlarms += 1;
      else if (alarm.severity === "high") highAlarms += 1;
      else if (alarm.severity === "medium" || alarm.severity === "low") warnings += 1;
      abnormalEvents.push(`${alarm.title}: ${alarm.message}`);
    }
    warnings += report.warnings.length;
    abnormalEvents.push(...report.warnings);
  }

  let trips = 0;
  let interlocks = 0;

  for (const result of executionResults) {
    for (const rule of result.ruleReport?.triggeredRules ?? []) {
      const name = rule.ruleName.toLowerCase();
      if (name.includes("trip") || name.includes("shutdown")) trips += 1;
      if (name.includes("interlock") || name.includes("safety")) interlocks += 1;
    }
    for (const finding of result.findingReport?.findings ?? []) {
      if (finding.category === "safety" && finding.severity === "critical") {
        abnormalEvents.push(finding.title);
      }
    }
  }

  return {
    trips,
    interlocks,
    criticalAlarms,
    highAlarms,
    warnings,
    abnormalEvents: [...new Set(abnormalEvents)].slice(0, 12),
  };
}
