import type { ComparisonDirection } from "@/shared/interfaces";

export type PercentageInput = {
  part: number;
  whole: number;
};

export type PercentageResult = {
  percent: number;
};

export type MovingAverageInput = {
  values: number[];
  windowSize: number;
};

export type MovingAverageResult = {
  averages: number[];
};

export type TrendDirectionInput = {
  current: number;
  previous: number;
  threshold?: number;
};

export type TrendDirectionResult = {
  direction: ComparisonDirection;
  changePercent: number;
  isPositive: boolean;
};

export type UnitConversionInput = {
  value: number;
  fromUnit: string;
  toUnit: string;
};

export type UnitConversionResult = {
  value: number;
  unit: string;
};

export type RoundingInput = {
  value: number;
  decimalPlaces: number;
};

export type RoundingResult = {
  value: number;
};

export type EngineeringFormatInput = {
  value: number;
  unit?: string;
  decimalPlaces?: number;
};

export type EngineeringFormatResult = {
  formatted: string;
  value: number;
  unit?: string;
};
