import type {
  FuelConsumptionInput,
  FuelConsumptionValidation,
} from "@/features/engineering-gas-measurement/types/gas-measurement.types";

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/** Engineering validation — warnings only, never throws. */
export function validateFuelConsumptionInput(
  input: FuelConsumptionInput
): FuelConsumptionValidation {
  const warnings: string[] = [];
  const errors: string[] = [];

  if (!isFiniteNumber(input.currentTotalizer)) {
    warnings.push("Invalid current totalizer reading — must be a finite number.");
  } else if (input.currentTotalizer < 0) {
    warnings.push("Current totalizer reading is negative — verify meter configuration.");
  }

  if (input.previousTotalizer === null || input.previousTotalizer === undefined) {
    warnings.push("Missing previous totalizer reading — consumption cannot be calculated.");
  } else if (!isFiniteNumber(input.previousTotalizer)) {
    warnings.push("Invalid previous totalizer reading — must be a finite number.");
  } else if (input.previousTotalizer < 0) {
    warnings.push("Previous totalizer reading is negative — verify meter configuration.");
  }

  if (!isFiniteNumber(input.intervalHours) || input.intervalHours <= 0) {
    warnings.push("Interval hours must be greater than zero.");
  }

  if (
    isFiniteNumber(input.currentTotalizer) &&
    isFiniteNumber(input.previousTotalizer) &&
    input.currentTotalizer < input.previousTotalizer
  ) {
    warnings.push("Negative consumption — current reading is below previous reading.");
  }

  const isValid =
    warnings.length === 0 &&
    isFiniteNumber(input.currentTotalizer) &&
    isFiniteNumber(input.previousTotalizer) &&
    isFiniteNumber(input.intervalHours) &&
    input.intervalHours > 0;

  return { isValid, warnings, errors };
}

export function validateVolumeInput(volume: number): FuelConsumptionValidation {
  const warnings: string[] = [];
  if (!Number.isFinite(volume)) {
    warnings.push("Volume must be a finite number.");
  } else if (volume < 0) {
    warnings.push("Volume cannot be negative.");
  }
  return { isValid: warnings.length === 0, warnings, errors: [] };
}
