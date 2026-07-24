import type {
  DiagnosisItem,
  KpiItem,
  OpportunityItem,
  PerformanceSnapshot,
  SummaryPoint,
} from "@/features/engineering-performance/types/performance.types";

const MAX_SUMMARY_POINTS = 5;

/**
 * Builds Problem → Cause → Action summary points from snapshot data.
 * Maximum 3–5 concise points, no long paragraphs.
 */
export function buildSummary(snapshot: Pick<
  PerformanceSnapshot,
  "diagnosis" | "kpis" | "opportunities" | "warnings" | "healthScore" | "healthCategory"
>): SummaryPoint[] {
  const points: SummaryPoint[] = [];

  for (const dx of snapshot.diagnosis.slice(0, 2)) {
    points.push({
      problem: dx.title,
      cause: dx.possibleCause,
      action: dx.recommendedAction,
    });
  }

  const criticalKpis = snapshot.kpis.filter(
    (kpi) => kpi.status === "CRITICAL" || kpi.status === "WARNING"
  );

  for (const kpi of criticalKpis.slice(0, 2)) {
    if (points.length >= MAX_SUMMARY_POINTS) break;

    const existing = points.some((p) => p.problem.includes(kpi.name));
    if (existing) continue;

    points.push({
      problem: `${kpi.name} at ${kpi.value} ${kpi.unit} (${kpi.status})`,
      cause: `Deviation of ${kpi.deviation} from target ${kpi.target}`,
      action: `Review ${kpi.name} and implement corrective measures.`,
    });
  }

  if (points.length === 0 && snapshot.opportunities.length > 0) {
    const opp = snapshot.opportunities[0];
    points.push({
      problem: `Improvement opportunity: ${opp.title}`,
      cause: opp.description,
      action: `Estimated impact: ${opp.estimatedImpact}`,
    });
  }

  if (points.length === 0) {
    points.push({
      problem: `Plant health score: ${snapshot.healthScore} (${snapshot.healthCategory})`,
      cause: "All monitored KPIs within acceptable range.",
      action: "Continue routine monitoring and preventive maintenance.",
    });
  }

  return points.slice(0, MAX_SUMMARY_POINTS);
}

/** Builds summary from raw analysis components. */
export function buildSummaryFromComponents(input: {
  diagnosis: DiagnosisItem[];
  kpis: KpiItem[];
  opportunities: OpportunityItem[];
  warnings: string[];
  healthScore: number;
  healthCategory: PerformanceSnapshot["healthCategory"];
}): SummaryPoint[] {
  return buildSummary(input);
}
