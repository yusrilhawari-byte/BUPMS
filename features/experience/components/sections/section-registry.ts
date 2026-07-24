export type ExperienceSectionId =
  | "quick-actions"
  | "context"
  | "hero"
  | "critical-alerts"
  | "copilot"
  | "primary-kpi"
  | "engineering-panels"
  | "timeline"
  | "activity"
  | "explorer"
  | "digital-twin"
  | "evidence"
  | "internals"
  | "workspace";

export type SectionRegistryEntry = {
  id: ExperienceSectionId;
  label: string;
  collapsible: boolean;
  defaultCollapsed: boolean;
  order: number;
};

/** APP-007 Sprint 1 Part 1 — mandatory universal section order. */
export const SECTION_REGISTRY: SectionRegistryEntry[] = [
  { id: "quick-actions", label: "Quick Actions", collapsible: false, defaultCollapsed: false, order: 1 },
  { id: "context", label: "Plant Context", collapsible: false, defaultCollapsed: false, order: 2 },
  { id: "hero", label: "Decision Hero", collapsible: false, defaultCollapsed: false, order: 3 },
  { id: "critical-alerts", label: "Operational Alerts", collapsible: false, defaultCollapsed: false, order: 4 },
  { id: "copilot", label: "Engineering Copilot", collapsible: true, defaultCollapsed: false, order: 5 },
  { id: "primary-kpi", label: "Primary KPI", collapsible: true, defaultCollapsed: false, order: 6 },
  { id: "engineering-panels", label: "Engineering Panels", collapsible: true, defaultCollapsed: false, order: 7 },
  { id: "timeline", label: "Engineering Timeline", collapsible: true, defaultCollapsed: false, order: 8 },
  { id: "activity", label: "Live Plant Activity", collapsible: true, defaultCollapsed: false, order: 9 },
  { id: "explorer", label: "Engineering Explorer", collapsible: true, defaultCollapsed: false, order: 10 },
  { id: "digital-twin", label: "Digital Twin", collapsible: true, defaultCollapsed: false, order: 11 },
  { id: "evidence", label: "Engineering Evidence", collapsible: true, defaultCollapsed: true, order: 12 },
  { id: "internals", label: "Engineering Internals", collapsible: true, defaultCollapsed: true, order: 13 },
  { id: "workspace", label: "Engineering Workspace", collapsible: false, defaultCollapsed: false, order: 14 },
];

export function getSectionMeta(id: ExperienceSectionId): SectionRegistryEntry {
  const entry = SECTION_REGISTRY.find((s) => s.id === id);
  if (!entry) throw new Error(`Unknown section: ${id}`);
  return entry;
}
