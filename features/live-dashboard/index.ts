// Components
export {
  LiveDashboard,
  PlantHealthWidget,
  StatusWidget,
  RecommendationWidget,
  AlarmWidget,
  TimelineWidget,
  ExecutionWidget,
  ShiftWidget,
  ApprovalWidget,
  ValidationWidget,
  RefreshIndicator,
} from "./components";

// Pages
export { LiveDashboardPage } from "./pages/live-dashboard-page";

// Services — Public API
export { liveDashboardService } from "./services";

// Hooks
export { useLiveDashboard } from "./hooks";

// Builders
export { buildLiveDashboardReport } from "./builders/dashboard.builder";
export { buildWidgets, buildExecutionSummary } from "./builders/widget.builder";
export { buildTimeline } from "./builders/timeline.builder";

// Collectors
export {
  collectDashboardData,
  computeRefreshFingerprint,
  fingerprintsChanged,
} from "./collectors/dashboard-data.collector";

// Runtime & Refresh
export { dashboardRuntime } from "./runtime/dashboard-runtime";
export {
  startRefreshPolling,
  stopRefreshPolling,
  subscribeRefresh,
  triggerManualRefresh,
} from "./refresh/refresh-engine";
export {
  shouldRefreshDashboard,
  resetRefreshFingerprint,
  markFingerprintCurrent,
} from "./refresh/refresh-detector";

// Widgets
export { WIDGET_REGISTRY, getWidgetDefinition } from "./widgets/widget-registry";

// Constants & Types
export * from "./constants";
export * from "./types";

// Utils
export * from "./utils";
