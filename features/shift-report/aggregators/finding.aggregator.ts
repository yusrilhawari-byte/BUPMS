import type { ShiftFindingsSummary, ShiftReportBuildInput } from "@/features/shift-report/types";
import { uniqueBy } from "@/features/shift-report/utils";

export function aggregateShiftFindings(input: ShiftReportBuildInput): Pick<
  ShiftFindingsSummary,
  "topFindings" | "recurringIssues"
> {
  const findings = input.executionResults.flatMap((r) => r.findingReport?.findings ?? []);
  const insightTexts = input.analysisReports.flatMap((r) => r.insights);

  const sorted = [...findings].sort((a, b) => {
    const order = { critical: 0, high: 1, medium: 2, low: 3 };
    return (order[a.severity] ?? 4) - (order[b.severity] ?? 4);
  });

  const titleCounts = new Map<string, number>();
  for (const f of findings) {
    titleCounts.set(f.title, (titleCounts.get(f.title) ?? 0) + 1);
  }

  const recurringIssues = [...titleCounts.entries()]
    .filter(([, count]) => count > 1)
    .map(([title, count]) => `${title} (${count} occurrences)`);

  return {
    topFindings: uniqueBy(sorted, (f) => f.id)
      .slice(0, 5)
      .map((f) => ({ id: f.id, title: f.title, severity: f.severity })),
    recurringIssues: [...recurringIssues, ...insightTexts.slice(0, 3)].slice(0, 5),
  };
}
