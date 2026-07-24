// Components
export {
  ExecutiveDashboard,
  ExecutiveHealthWidget,
  ExecutiveKPIWidgetGrid,
  ScorecardWidget,
  BusinessImpactWidget,
  InvestmentWidget,
  RiskWidget,
  RecommendationWidget,
  TimelineWidget,
  ValidationWidget,
} from "./components";

// Pages
export { ExecutiveDashboardPage } from "./pages/executive-dashboard-page";

// Services — Public API
export { executiveDashboardService } from "./services";

// Hooks
export { useExecutiveDashboard } from "./hooks";

// Builders
export { buildExecutiveDashboardReport } from "./builders/dashboard.builder";
export { buildExecutiveKPIs, buildScorecards, buildInsights } from "./builders/scorecard.builder";

// Collectors
export { collectExecutiveData } from "./collectors/executive-data.collector";

// Timeline, Widgets, Insights, Scorecards
export { buildExecutiveTimeline } from "./timeline/executive-timeline.builder";
export { buildExecutiveWidgets } from "./widgets/widget.builder";
export { WIDGET_REGISTRY } from "./widgets/widget-registry";

// Constants & Types
export * from "./constants";
export * from "./types";

// Utils
export * from "./utils";
