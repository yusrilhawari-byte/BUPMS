/** Maximum summary lines. */
export const MAX_TWIN_SUMMARY_LINES = 8;

/** Freshness threshold in milliseconds (synthetic for stateless sync). */
export const TWIN_FRESHNESS_THRESHOLD_MS = 300_000;

/** Integrity completeness weight factors. */
export const TWIN_INTEGRITY_WEIGHTS = {
  equipment: 0.35,
  topology: 0.25,
  relationships: 0.2,
  synchronization: 0.2,
} as const;

/** Visualization layer defaults. */
export const VISUALIZATION_LAYER_ORDER = {
  plant: 0,
  area: 1,
  system: 2,
  equipment: 3,
  component: 4,
} as const;

/** Default plant twin code. */
export const DEFAULT_TWIN_PLANT_CODE = "DT-PLANT-001";

/** System area identifiers. */
export const SYSTEM_AREAS = {
  BOILER: "boiler-area",
  STEAM: "steam-area",
  WATER: "water-area",
  FUEL: "fuel-area",
  AUXILIARY: "auxiliary-area",
  UTILITY: "utility-area",
} as const;

/** Coordinate spacing for visualization model. */
export const VISUALIZATION_COORDINATE_SPACING = {
  x: 100,
  y: 80,
  z: 0,
} as const;
