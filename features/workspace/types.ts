import type { HealthStatus } from "@/shared/interfaces";

export type WorkspaceTabId =
  | "overview"
  | "performance"
  | "trend"
  | "evidence"
  | "history"
  | "settings";

export type WorkspaceDrawerContentType =
  | "observation"
  | "evidence"
  | "calculation"
  | "recommendation"
  | "raw-data"
  | "export";

export type WorkspaceViewState = "content" | "loading" | "error" | "empty";

export type WorkspaceBreadcrumbItem = {
  label: string;
  href?: string;
};

export type WorkspaceQuickAction = {
  id: string;
  label: string;
  onClick?: () => void;
};

export type WorkspaceHeaderData = {
  moduleName: string;
  equipmentName: string;
  status: HealthStatus;
  statusLabel?: string;
  shift: string;
  lastUpdate: string;
  riskLevel?: string;
  owner?: string;
  confidence?: number;
  healthScore?: number;
  quickActions?: WorkspaceQuickAction[];
};

export type WorkspaceToolbarOption = {
  id: string;
  label: string;
};

export type WorkspaceToolbarData = {
  dateLabel: string;
  shiftOptions: WorkspaceToolbarOption[];
  selectedShift: string;
  equipmentOptions: WorkspaceToolbarOption[];
  selectedEquipment: string;
  compareOptions: WorkspaceToolbarOption[];
  selectedCompare: string;
};

export type WorkspaceStatusBarData = {
  connectionStatus: "connected" | "degraded" | "disconnected";
  dataQuality: string;
  activeAlarms: number;
  message?: string;
};

export type WorkspaceDrawerSection = {
  type: WorkspaceDrawerContentType;
  title: string;
  content: string;
};

export type WorkspaceDrawerData = {
  title: string;
  subtitle?: string;
  sections: WorkspaceDrawerSection[];
};

export type WorkspaceEmptyStateData = {
  title: string;
  description: string;
  reasons: string[];
  suggestedActions: string[];
};

export type WorkspaceErrorStateData = {
  title: string;
  reason: string;
  lastAvailableValue?: string;
  onRetry?: () => void;
};

export type WorkspaceContext = {
  moduleId: string;
  moduleName: string;
  equipmentId: string;
  equipmentName: string;
};

export const WORKSPACE_TABS: { id: WorkspaceTabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "performance", label: "Performance" },
  { id: "trend", label: "Trend" },
  { id: "evidence", label: "Evidence" },
  { id: "history", label: "History" },
  { id: "settings", label: "Settings" },
];

export const WORKSPACE_DRAWER_TYPE_LABELS: Record<
  WorkspaceDrawerContentType,
  string
> = {
  observation: "Observation",
  evidence: "Evidence",
  calculation: "Calculation",
  recommendation: "Recommendation",
  "raw-data": "Raw Data",
  export: "Export",
};
