import type { HealthLevel, OperationalStatus } from "@/features/operator-analysis/types";

export function scoreToHealthLevel(score: number): HealthLevel {
  if (score >= 85) return "green";
  if (score >= 70) return "yellow";
  if (score >= 50) return "orange";
  return "red";
}

export function healthCategoryToLevel(category: string): HealthLevel {
  const normalized = category.toLowerCase();
  if (normalized.includes("excellent") || normalized.includes("good")) return "green";
  if (normalized.includes("fair")) return "yellow";
  if (normalized.includes("poor")) return "orange";
  if (normalized.includes("critical")) return "red";
  return "yellow";
}

export function severityToOperationalStatus(
  severity: string
): OperationalStatus {
  const s = severity.toLowerCase();
  if (s === "critical") return "critical";
  if (s === "high") return "warning";
  if (s === "medium") return "attention";
  return "normal";
}

export function calculationStatusToOperational(status: string): OperationalStatus {
  if (status === "CRITICAL") return "critical";
  if (status === "WARNING") return "warning";
  if (status === "GOOD" || status === "EXCELLENT") return "normal";
  return "attention";
}

export function formatPercent(value: number | null | undefined, unit = "%"): string | null {
  if (value === null || value === undefined || !Number.isFinite(value)) return null;
  return `${value.toFixed(1)}${unit}`;
}

export function formatValue(value: number | null | undefined, unit: string): string | null {
  if (value === null || value === undefined || !Number.isFinite(value)) return null;
  return `${value.toFixed(1)} ${unit}`;
}

export function findCalculationValue(
  results: Array<{ formulaName: string; value: number; unit: string }> | undefined,
  names: string[]
): { value: number; unit: string } | null {
  if (!results) return null;
  for (const name of names) {
    const match = results.find(
      (r) => r.formulaName.toLowerCase().includes(name.toLowerCase())
    );
    if (match) return { value: match.value, unit: match.unit };
  }
  return null;
}

export function categoryLabel(category: string): string {
  return category
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function clampConfidence(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}
