export const FEEDWATER_PUMP_METADATA = {
  id: "feedwater-pump", title: "Feedwater Pump Performance",
  engineeringDescription: "Pump performance below target suggests fouling, cavitation, or control instability.",
  businessDescription: "Quantifies feedwater pump performance for feedwater intelligence.",
  engineeringReference: "Pump OEM Curve · Hydraulic Benchmark", engineeringOwner: "Feedwater Engineering Team",
  unit: "index", displayPrecision: 0, category: "feedwater",
} as const;
export type FeedwaterPumpMetadata = typeof FEEDWATER_PUMP_METADATA;
