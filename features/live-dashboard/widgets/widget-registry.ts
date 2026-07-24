import { WIDGET_IDS } from "@/features/live-dashboard/constants";

export type WidgetDefinition = {
  id: string;
  title: string;
  category: "health" | "status" | "execution" | "safety" | "context" | "governance";
};

/** Registry-driven widget catalog — presentation layer only. */
export const WIDGET_REGISTRY: WidgetDefinition[] = [
  { id: WIDGET_IDS.plantHealth, title: "Plant Health", category: "health" },
  { id: WIDGET_IDS.overallStatus, title: "Overall Status", category: "health" },
  { id: WIDGET_IDS.boilerStatus, title: "Boiler Status", category: "status" },
  { id: WIDGET_IDS.steamStatus, title: "Steam Status", category: "status" },
  { id: WIDGET_IDS.fuelStatus, title: "Fuel Status", category: "status" },
  { id: WIDGET_IDS.combustionStatus, title: "Combustion Status", category: "status" },
  { id: WIDGET_IDS.waterTreatmentStatus, title: "Water Treatment Status", category: "status" },
  { id: WIDGET_IDS.safetyStatus, title: "Safety Status", category: "safety" },
  { id: WIDGET_IDS.currentShift, title: "Current Shift", category: "context" },
  { id: WIDGET_IDS.currentOperator, title: "Current Operator", category: "context" },
  { id: WIDGET_IDS.executionStatus, title: "Execution Status", category: "execution" },
  { id: WIDGET_IDS.executionDuration, title: "Execution Duration", category: "execution" },
  { id: WIDGET_IDS.pipelineSuccess, title: "Pipeline Success", category: "execution" },
  { id: WIDGET_IDS.confidence, title: "Confidence", category: "execution" },
  { id: WIDGET_IDS.topRecommendations, title: "Top Recommendations", category: "safety" },
  { id: WIDGET_IDS.criticalAlarms, title: "Critical Alarms", category: "safety" },
  { id: WIDGET_IDS.warnings, title: "Warnings", category: "safety" },
  { id: WIDGET_IDS.currentRoute, title: "Current Route", category: "context" },
  { id: WIDGET_IDS.currentCheckpoint, title: "Current Checkpoint", category: "context" },
  { id: WIDGET_IDS.latestShiftReport, title: "Latest Shift Report", category: "governance" },
  { id: WIDGET_IDS.latestApprovalStatus, title: "Latest Approval Status", category: "governance" },
  { id: WIDGET_IDS.systemValidationStatus, title: "System Validation Status", category: "governance" },
];

export function getWidgetDefinition(widgetId: string): WidgetDefinition | undefined {
  return WIDGET_REGISTRY.find((w) => w.id === widgetId);
}
