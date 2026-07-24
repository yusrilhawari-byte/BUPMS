/**
 * Engineering KPI categories.
 */

export const KPI_CATEGORIES = [
  "efficiency",
  "reliability",
  "availability",
  "performance",
  "steam",
  "water",
  "fuel",
  "energy",
  "emission",
  "maintenance",
  "production",
  "economics",
  "safety",
] as const;

export type KPICategory = (typeof KPI_CATEGORIES)[number];

export const KPI_CATEGORY_LABELS: Record<KPICategory, string> = {
  efficiency: "Efficiency",
  reliability: "Reliability",
  availability: "Availability",
  performance: "Performance",
  steam: "Steam",
  water: "Water",
  fuel: "Fuel",
  energy: "Energy",
  emission: "Emission",
  maintenance: "Maintenance",
  production: "Production",
  economics: "Economics",
  safety: "Safety",
};

export function isKpiCategory(value: string): value is KPICategory {
  return (KPI_CATEGORIES as readonly string[]).includes(value);
}
