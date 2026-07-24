export const DEAERATOR_PERFORMANCE_METADATA = {
  id: "deaerator-performance", title: "Deaerator Performance Index",
  engineeringDescription: "Deaerator performance below target risks dissolved oxygen carryover to boiler.",
  businessDescription: "Quantifies deaerator performance index for feedwater intelligence.",
  engineeringReference: "ASME Section VIII · Deaerator OEM", engineeringOwner: "Feedwater Engineering Team",
  unit: "index", displayPrecision: 0, category: "feedwater",
} as const;
export type DeaeratorPerformanceMetadata = typeof DEAERATOR_PERFORMANCE_METADATA;
