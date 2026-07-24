import type {
  EngineeringFinding,
  FindingReport,
} from "@/features/engineering-finding/types/finding.types";
import { MAX_FINDING_SUMMARY_LINES } from "@/features/engineering-finding/constants/finding-config";

function countBySeverity(
  findings: EngineeringFinding[],
  severity: EngineeringFinding["severity"]
): number {
  return findings.filter((f) => f.severity === severity).length;
}

function buildSummary(findings: EngineeringFinding[]): string[] {
  const summary: string[] = [];

  if (findings.length === 0) {
    summary.push("No engineering findings — all rules passed.");
    return summary;
  }

  summary.push(`${findings.length} engineering finding(s) identified.`);

  const critical = findings.filter((f) => f.severity === "critical");
  if (critical.length > 0) {
    summary.push(`Critical: ${critical.map((f) => f.title).join(", ")}`);
  }

  const immediate = findings.filter((f) => f.urgency === "IMMEDIATE");
  if (immediate.length > 0) {
    summary.push(`Immediate action: ${immediate.map((f) => f.title).join(", ")}`);
  }

  for (const finding of findings.slice(0, 2)) {
    if (summary.length >= MAX_FINDING_SUMMARY_LINES) break;
    summary.push(`${finding.title}: ${finding.recommendationReference}`);
  }

  return summary.slice(0, MAX_FINDING_SUMMARY_LINES);
}

/** Builds a FindingReport from engineering findings. */
export function buildFindingReport(findings: EngineeringFinding[]): FindingReport {
  return {
    totalFindings: findings.length,
    critical: countBySeverity(findings, "critical"),
    high: countBySeverity(findings, "high"),
    medium: countBySeverity(findings, "medium"),
    low: countBySeverity(findings, "low"),
    summary: buildSummary(findings),
    findings,
    generatedAt: new Date().toISOString(),
    metadata: {
      immediateCount: findings.filter((f) => f.urgency === "IMMEDIATE").length,
      avgConfidence:
        findings.length > 0
          ? Math.round(
              (findings.reduce((acc, f) => acc + f.confidence, 0) / findings.length) * 100
            ) / 100
          : 0,
    },
  };
}
