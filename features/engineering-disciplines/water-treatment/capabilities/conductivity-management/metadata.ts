export const CONDUCTIVITY_MANAGEMENT_METADATA = {
  id: "conductivity-management", title: "Conductivity Management Index",
  engineeringDescription: "High boiler conductivity without adequate blowdown increases scale and corrosion risk.",
  businessDescription: "Quantifies conductivity management index for water treatment intelligence.",
  engineeringReference: "Boiler Water Conductivity Control", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type ConductivityManagementMetadata = typeof CONDUCTIVITY_MANAGEMENT_METADATA;
