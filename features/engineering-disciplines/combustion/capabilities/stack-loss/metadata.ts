export const STACK_LOSS_METADATA = {
  id: "stack-loss",
  title: "Stack Heat Loss Analysis",
  engineeringDescription: "Stack heat loss elevated due to high flue gas temperature and excess air volume.",
  businessDescription: "Quantifies stack heat loss analysis against engineering targets for combustion intelligence.",
  engineeringReference: "ASME PTC 4 · Heat Balance",
  engineeringOwner: "Combustion Engineering Team",
  unit: "%",
  displayPrecision: 1,
  category: "combustion",
} as const;

export type StackLossMetadata = typeof STACK_LOSS_METADATA;
