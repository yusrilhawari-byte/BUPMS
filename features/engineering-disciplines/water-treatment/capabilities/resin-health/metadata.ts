export const RESIN_HEALTH_METADATA = {
  id: "resin-health", title: "Resin Health Index",
  engineeringDescription: "Resin exhaustion, fouling, or channeling reduces treated water quality and softener capacity.",
  businessDescription: "Quantifies resin health index for water treatment intelligence.",
  engineeringReference: "Ion Exchange Resin Best Practice", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type ResinHealthMetadata = typeof RESIN_HEALTH_METADATA;
