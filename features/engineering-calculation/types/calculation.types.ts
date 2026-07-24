import type { Timestamp } from "@/lib/core/types/common";

/** Standard engineering calculation status. */
export type CalculationStatus =
  | "EXCELLENT"
  | "GOOD"
  | "WARNING"
  | "CRITICAL"
  | "UNKNOWN";

/** Standard engineering performance rating. */
export type CalculationRating = "A" | "B" | "C" | "D" | "E";

/** Engineering reference standard for a formula. */
export type EngineeringReference =
  | "ASME"
  | "ISO_50001"
  | "COMPANY_STANDARD"
  | "GENERIC_ENGINEERING";

/** Uniform result returned by every formula module. */
export type CalculationResult = {
  value: number;
  unit: string;
  status: CalculationStatus;
  rating: CalculationRating;
  interpretation: string;
  formulaName: string;
  reference: EngineeringReference;
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Interpretation output from a formula module. */
export type InterpretationOutput = {
  status: CalculationStatus;
  rating: CalculationRating;
  interpretation: string;
};

/** Formula category identifier. */
export type FormulaCategory =
  | "boiler"
  | "combustion"
  | "heat-transfer"
  | "water"
  | "energy"
  | "utilities";

/** Contract every formula module must satisfy. */
export type FormulaModule<TInput extends Record<string, unknown>> = {
  readonly name: string;
  readonly category: FormulaCategory;
  readonly reference: EngineeringReference;
  readonly unit: string;
  validate(input: TInput): import("@/lib/core/domain/validator").ValidationResult;
  calculate(input: TInput): number;
  interpret(value: number, input: TInput): InterpretationOutput;
};

/** Registered formula entry in the registry. */
export type RegisteredFormula = {
  name: string;
  category: FormulaCategory;
  reference: EngineeringReference;
  unit: string;
  execute: (input: Record<string, unknown>) => import("@/lib/core/application/result").Result<CalculationResult>;
};
