import type {
  WorkspaceDrawerData,
  WorkspaceEmptyStateData,
  WorkspaceErrorStateData,
  WorkspaceHeaderData,
  WorkspaceStatusBarData,
  WorkspaceToolbarData,
} from "@/features/workspace/types";

export const WORKSPACE_PLACEHOLDER_HEADER: WorkspaceHeaderData = {
  moduleName: "Workspace Framework",
  equipmentName: "Equipment A-01",
  status: "healthy",
  shift: "Day Shift A",
  lastUpdate: "11 Jul 2026, 11:35",
  quickActions: [
    { id: "view-evidence", label: "View Evidence" },
    { id: "open-analysis", label: "Open Analysis" },
  ],
};

export const WORKSPACE_PLACEHOLDER_TOOLBAR: WorkspaceToolbarData = {
  dateLabel: "11 Jul 2026",
  shiftOptions: [
    { id: "day-a", label: "Day Shift A" },
    { id: "day-b", label: "Day Shift B" },
    { id: "night-a", label: "Night Shift A" },
  ],
  selectedShift: "day-a",
  equipmentOptions: [
    { id: "eq-a01", label: "Equipment A-01" },
    { id: "eq-b02", label: "Equipment B-02" },
    { id: "eq-c03", label: "Equipment C-03" },
  ],
  selectedEquipment: "eq-a01",
  compareOptions: [
    { id: "yesterday", label: "vs Yesterday" },
    { id: "last-week", label: "vs Last Week" },
    { id: "baseline", label: "vs Baseline" },
  ],
  selectedCompare: "yesterday",
};

export const WORKSPACE_PLACEHOLDER_STATUS: WorkspaceStatusBarData = {
  connectionStatus: "connected",
  dataQuality: "Good — 98.2% tags available",
  activeAlarms: 2,
  message: "Framework preview — dummy data only",
};

export const WORKSPACE_PLACEHOLDER_DRAWER: WorkspaceDrawerData = {
  title: "Engineering Insight",
  subtitle: "Progressive disclosure panel",
  sections: [
    {
      type: "observation",
      title: "Observation",
      content:
        "Operating parameters are within expected range for the selected equipment and shift.",
    },
    {
      type: "evidence",
      title: "Supporting Evidence",
      content:
        "Trend data and raw tag readings will appear here when the module is connected to live data.",
    },
    {
      type: "calculation",
      title: "Calculation Reference",
      content:
        "Domain layer calculations will be displayed with formula metadata and engineering standard references.",
    },
    {
      type: "recommendation",
      title: "Recommendation",
      content:
        "JARVIS-generated recommendations will be linked to evidence items in this section.",
    },
    {
      type: "raw-data",
      title: "Raw Data",
      content: "Tag: EQ_A01.STEAM_FLOW — Last value: 42.8 t/h at 11:35",
    },
    {
      type: "export",
      title: "Export",
      content: "Export this insight package to PDF or Excel when export module is implemented.",
    },
  ],
};

export const WORKSPACE_PLACEHOLDER_EMPTY: WorkspaceEmptyStateData = {
  title: "No Data Available",
  description:
    "This workspace section has no data for the selected date, shift, or equipment.",
  reasons: [
    "Equipment may be offline or in maintenance mode",
    "Selected shift has not started data collection",
    "Data source connection is not yet configured",
  ],
  suggestedActions: [
    "Select a different shift or equipment from the toolbar",
    "Check connection status in the status bar",
    "Contact system administrator if the issue persists",
  ],
};

export const WORKSPACE_PLACEHOLDER_ERROR: WorkspaceErrorStateData = {
  title: "Data Retrieval Failed",
  reason:
    "Unable to load workspace data. The data source did not respond within the expected timeout.",
  lastAvailableValue: "Last successful update: 11 Jul 2026, 10:45",
};
