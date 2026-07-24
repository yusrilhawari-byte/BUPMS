import type { ComparisonDirection } from "./common";

export interface ITrendPoint {
  label: string;
  value: number;
}

export interface ITrendSeries {
  key: string;
  label: string;
  unit?: string;
  color: string;
  data: ITrendPoint[];
}

export interface ITrendComparison {
  value: string;
  direction: ComparisonDirection;
  isPositive: boolean;
  label?: string;
}

export interface IEvidenceTrend {
  series: ITrendSeries[];
  correlation?: string;
  summary?: string;
}
