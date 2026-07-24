export const CONDENSATE_RETURN_METADATA = {
  id: "condensate-return", title: "Condensate Recovery Ratio",
  engineeringDescription: "Low condensate return increases makeup water and fuel consumption.",
  businessDescription: "Quantifies condensate recovery ratio for feedwater intelligence.",
  engineeringReference: "ISO 50001 · Energy Recovery", engineeringOwner: "Feedwater Engineering Team",
  unit: "%", displayPrecision: 1, category: "feedwater",
} as const;
export type CondensateReturnMetadata = typeof CONDENSATE_RETURN_METADATA;
