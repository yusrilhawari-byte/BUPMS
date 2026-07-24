export const BURNER_PERFORMANCE_METADATA = {
  id: "burner-performance",
  title: "Burner Performance Analysis",
  engineeringDescription: "Burner performance below target suggests combustion tuning or mechanical inspection required.",
  businessDescription: "Quantifies burner performance analysis against engineering targets for combustion intelligence.",
  engineeringReference: "Burner OEM Performance Curve",
  engineeringOwner: "Combustion Engineering Team",
  unit: "index",
  displayPrecision: 0,
  category: "combustion",
} as const;

export type BurnerPerformanceMetadata = typeof BURNER_PERFORMANCE_METADATA;
