export const FEEDWATER_TEMPERATURE_METADATA = {
  id: "feedwater-temperature", title: "Feedwater Thermal Index",
  engineeringDescription: "Feedwater temperature below target increases boiler fuel demand per ton of steam.",
  businessDescription: "Quantifies feedwater thermal index for feedwater intelligence.",
  engineeringReference: "ASME PTC 4 · Economizer Outlet", engineeringOwner: "Feedwater Engineering Team",
  unit: "°C", displayPrecision: 1, category: "feedwater",
} as const;
export type FeedwaterTemperatureMetadata = typeof FEEDWATER_TEMPERATURE_METADATA;
