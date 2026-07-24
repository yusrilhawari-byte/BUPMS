/** Boiler efficiency thresholds (%). */
export const BOILER_EFFICIENCY_THRESHOLDS = {
  excellent: 90,
  good: 85,
  warning: 80,
  critical: 75,
} as const;

/** Excess air thresholds (%). */
export const EXCESS_AIR_THRESHOLDS = {
  excellent: 10,
  good: 15,
  warning: 25,
  critical: 35,
} as const;

/** Combustion efficiency thresholds (%). */
export const COMBUSTION_EFFICIENCY_THRESHOLDS = {
  excellent: 92,
  good: 88,
  warning: 82,
  critical: 75,
} as const;

/** Boiler load thresholds (%). */
export const BOILER_LOAD_THRESHOLDS = {
  excellent: { min: 70, max: 95 },
  good: { min: 60, max: 100 },
  warning: { min: 40, max: 105 },
} as const;

/** Blowdown percentage thresholds (%). */
export const BLOWDOWN_THRESHOLDS = {
  excellent: 2,
  good: 5,
  warning: 10,
  critical: 15,
} as const;

/** Cycles of concentration thresholds. */
export const COC_THRESHOLDS = {
  excellent: 10,
  good: 7,
  warning: 4,
  critical: 2,
} as const;

/** Stack loss thresholds (% of fuel input). */
export const STACK_LOSS_THRESHOLDS = {
  excellent: 8,
  good: 12,
  warning: 18,
  critical: 25,
} as const;

/** EnPI improvement thresholds (% change vs baseline). */
export const ENPI_THRESHOLDS = {
  excellent: -10,
  good: -5,
  warning: 5,
  critical: 15,
} as const;

/** Latent heat of vaporization at 100°C (kJ/kg). */
export const LATENT_HEAT_VAPORIZATION = 2257;

/** Standard calorific value placeholder (kJ/kg) for natural gas. */
export const DEFAULT_FUEL_CALORIFIC_VALUE = 42_000;
