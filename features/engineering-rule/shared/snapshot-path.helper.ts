import type { PerformanceSnapshot } from "@/features/engineering-performance/types/performance.types";

/** Resolves a dot-path field value from PerformanceSnapshot. */
export function resolveSnapshotField(
  snapshot: PerformanceSnapshot,
  field: string
): unknown {
  if (field === "healthScore") return snapshot.healthScore;
  if (field === "healthCategory") return snapshot.healthCategory;
  if (field === "overallStatus") return snapshot.overallStatus;
  if (field === "overallRating") return snapshot.overallRating;
  if (field === "warnings.count") return snapshot.warnings.length;
  if (field === "diagnosis.count") return snapshot.diagnosis.length;
  if (field === "opportunities.count") return snapshot.opportunities.length;

  if (field.startsWith("kpi.")) {
    const kpiName = field.slice(4);
    const parts = kpiName.split(".");
    const formulaName = parts[0];
    const kpi = snapshot.kpis.find((k) => k.formulaName === formulaName);
    if (!kpi) return undefined;

    if (parts.length === 1) return kpi;
    const prop = parts[1];
    if (prop === "value") return kpi.value;
    if (prop === "status") return kpi.status;
    if (prop === "rating") return kpi.rating;
    if (prop === "deviation") return kpi.deviation;
    if (prop === "target") return kpi.target;
    if (prop === "unit") return kpi.unit;
    return kpi[prop as keyof typeof kpi];
  }

  if (field.startsWith("trend.")) {
    const parts = field.slice(6).split(".");
    const formulaName = parts[0];
    const trend = snapshot.trend.find((t) => t.formulaName === formulaName);
    if (!trend) return undefined;
    if (parts[1] === "direction") return trend.direction;
    if (parts[1] === "slope") return trend.slope;
    return trend;
  }

  if (field.startsWith("diagnosis.has.")) {
    const code = field.slice(14);
    return snapshot.diagnosis.some((d) => d.code === code);
  }

  if (field.startsWith("opportunity.has.")) {
    const category = field.slice(16);
    return snapshot.opportunities.some((o) => o.category === category);
  }

  return undefined;
}

/** Finds a KPI item by formula name. */
export function findKpi(snapshot: PerformanceSnapshot, formulaName: string) {
  return snapshot.kpis.find((k) => k.formulaName === formulaName) ?? null;
}

/** Checks if a KPI status matches degraded states. */
export function isKpiDegraded(
  snapshot: PerformanceSnapshot,
  formulaName: string
): boolean {
  const kpi = findKpi(snapshot, formulaName);
  return kpi?.status === "WARNING" || kpi?.status === "CRITICAL";
}

/** Checks if a KPI status is critical. */
export function isKpiCritical(
  snapshot: PerformanceSnapshot,
  formulaName: string
): boolean {
  return findKpi(snapshot, formulaName)?.status === "CRITICAL";
}
