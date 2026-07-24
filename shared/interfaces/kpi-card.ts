import type { ComparisonDirection, HealthStatus } from "./common";

export interface IKpiComparison {
  value: string;
  direction: ComparisonDirection;
  isPositive: boolean;
  label?: string;
}

export interface IKpiCard {
  id: string;
  label: string;
  value: string;
  unit?: string;
  comparison: IKpiComparison;
  sparkline: number[];
  status: HealthStatus;
}
