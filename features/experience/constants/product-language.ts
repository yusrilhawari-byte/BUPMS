/**
 * APP-007 — Product language. Never expose developer terminology in UI.
 */
export const PRODUCT_LANGUAGE = {
  dashboard: "Plant Overview",
  widget: "Engineering Panel",
  card: "Engineering Block",
  alert: "Operational Alert",
  evidencePackage: "Engineering Evidence",
  pipeline: "Production Pipeline",
  validation: "System Check",
  snapshot: "Engineering Record",
  timeline: "Engineering Timeline",
  activity: "Live Plant Activity",
  explorer: "Engineering Explorer",
  workspace: "Engineering Workspace",
  decisionCard: "Decision Center",
  copilot: "Engineering Copilot",
  internals: "Engineering Internals",
  plantStatus: "Plant Status",
  quickActions: "Quick Actions",
  context: "Investigation Context",
  digitalTwin: "Digital Twin",
  quickCard: "Equipment Summary",
} as const;

export type ProductLanguageKey = keyof typeof PRODUCT_LANGUAGE;

export function productLabel(key: ProductLanguageKey): string {
  return PRODUCT_LANGUAGE[key];
}
