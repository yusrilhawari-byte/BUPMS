/**
 * Specific Gas Consumption capability metadata.
 * Single source of truth for capability identity and engineering traceability.
 */

export const SPECIFIC_GAS_METADATA = {
  id: "specific-gas",
  title: "Specific Gas Consumption Analysis",
  engineeringDescription:
    "Calculates specific natural gas consumption (Nm³ per ton of steam) to quantify fuel intensity relative to steam output. Evaluates performance against plant benchmarks per ISO 50001 energy performance indicators.",
  businessDescription:
    "Answers why gas consumption is increasing by quantifying Nm³/ton, comparing against engineering targets, and estimating business impact without manual calculation.",
  engineeringReference: "ASME PTC 4 · ISO 50001 · Plant Internal Benchmark",
  engineeringOwner: "Boiler Engineering Team",
  unit: "Nm³/ton",
  displayPrecision: 1,
  category: "boiler",
} as const;

export type SpecificGasMetadata = typeof SPECIFIC_GAS_METADATA;
