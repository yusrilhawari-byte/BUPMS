export const PH_MANAGEMENT_METADATA = {
  id: "ph-management", title: "pH Management Index",
  engineeringDescription: "Feedwater pH outside operating window affects chemical program effectiveness and corrosion.",
  businessDescription: "Quantifies ph management index for water treatment intelligence.",
  engineeringReference: "Boiler Water pH Control Standard", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type PhManagementMetadata = typeof PH_MANAGEMENT_METADATA;
