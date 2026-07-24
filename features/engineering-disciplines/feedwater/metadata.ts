/**
 * Feedwater Intelligence discipline metadata.
 */

export const FEEDWATER_DISCIPLINE_METADATA = {
  id: "feedwater",
  title: "Feedwater Intelligence",
  description:
    "Complete feedwater system engineering discipline from makeup water to boiler entry.",
  engineeringOwner: "Feedwater Engineering Team",
  engineeringReference: "ASME PTC 4 · ASME Section VIII · ISO 50001",
  category: "feedwater",
  version: "1.0.0",
} as const;

export type FeedwaterDisciplineMetadata = typeof FEEDWATER_DISCIPLINE_METADATA;
