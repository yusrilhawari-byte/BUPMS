export const GAS_MEASUREMENT_METADATA = {
  id: "gas-measurement",
  title: "Gas Measurement & Fuel Consumption",
  engineeringDescription:
    "Engineering-grade gas measurement from Dresser G650 meter and miniELCOR AGA8-G2 volume converter. Computes interval gas usage, average Sm³/h, equivalent Nm³/h, fuel energy, and specific fuel consumption with full evidence traceability.",
  businessDescription:
    "Quantifies actual fuel consumption from operator totalizer readings without manual calculation, supporting ISO 50001 energy performance tracking.",
  engineeringReference: "AGA Report No. 8 · ISO 5167 · ISO 50001 · ASME PTC 4",
  engineeringOwner: "Boiler Engineering Team",
  unit: "Sm3/h",
  displayPrecision: 1,
  category: "combustion",
} as const;

export type GasMeasurementMetadata = typeof GAS_MEASUREMENT_METADATA;
