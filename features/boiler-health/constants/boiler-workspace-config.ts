export const BOILER_WORKSPACE_TABS = [
  { id: "overview", label: "Overview" },
  { id: "health", label: "Health" },
  { id: "timeline", label: "Timeline" },
  { id: "forecast", label: "Forecast" },
  { id: "correlation", label: "Correlation" },
  { id: "root-cause", label: "Root Cause" },
  { id: "recommendation", label: "Recommendation" },
  { id: "priority", label: "Priority" },
  { id: "opportunity", label: "Opportunity" },
  { id: "situation", label: "Situation" },
  { id: "risk", label: "Risk" },
  { id: "action-queue", label: "Action Queue" },
  { id: "executive-summary", label: "Executive Summary" },
] as const;

export type BoilerWorkspaceTabId =
  (typeof BOILER_WORKSPACE_TABS)[number]["id"];

export type BoilerFleetKey = "blr-a" | "blr-b" | "blr-c";

export type BoilerFleetEntry = {
  key: BoilerFleetKey;
  equipmentId: string;
  name: string;
  dataSource: "live" | "demo";
  healthScore?: number;
  status?: "healthy" | "warning" | "critical";
};

export const BOILER_FLEET: Record<BoilerFleetKey, BoilerFleetEntry> = {
  "blr-b": {
    key: "blr-b",
    equipmentId: "BLR-B-002",
    name: "Boiler B",
    dataSource: "live",
  },
  "blr-a": {
    key: "blr-a",
    equipmentId: "BLR-A-001",
    name: "Boiler A",
    dataSource: "demo",
    healthScore: 89.4,
    status: "healthy",
  },
  "blr-c": {
    key: "blr-c",
    equipmentId: "BLR-C-001",
    name: "Boiler C",
    dataSource: "demo",
    healthScore: 87.8,
    status: "healthy",
  },
};

const TAB_IDS = new Set<string>(BOILER_WORKSPACE_TABS.map((t) => t.id));

export function isBoilerWorkspaceTab(value: string | null): value is BoilerWorkspaceTabId {
  return value !== null && TAB_IDS.has(value);
}

export function normalizeEquipmentKey(param: string | null): BoilerFleetKey {
  if (!param) return "blr-b";
  const lower = param.toLowerCase();
  if (
    lower === "blr-a" ||
    lower === "boiler-a" ||
    lower === "blr-a-001" ||
    lower.includes("blr-a")
  ) {
    return "blr-a";
  }
  if (
    lower === "blr-c" ||
    lower === "boiler-c" ||
    lower === "blr-c-001" ||
    lower.includes("blr-c")
  ) {
    return "blr-c";
  }
  return "blr-b";
}
