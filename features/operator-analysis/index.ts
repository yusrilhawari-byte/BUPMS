// Components
export {
  OperatorAnalysisPanel,
  PlantHealthCard,
  EquipmentHealthCard,
  PerformanceCard,
  RecommendationCard,
  AlarmCard,
  TrendCard,
  ConfidenceCard,
  PipelineSummaryCard,
  ActionCard,
  AnalysisTimeline,
} from "./components";

// Pages
export { OperatorAnalysisPage } from "./pages/operator-analysis-page";

// Services — Public API
export { operatorAnalysisService } from "./services";

// Hooks
export { useOperatorAnalysis } from "./hooks";

// Builders
export {
  buildOperatorAnalysisReport,
  buildOperatorDashboard,
} from "./builders/operator-analysis.builder";

// Aggregators
export { aggregateHealthSummary } from "./aggregators/health-summary.aggregator";
export { aggregatePerformanceSummary } from "./aggregators/performance-summary.aggregator";
export { aggregateRecommendationSummary } from "./aggregators/recommendation-summary.aggregator";
export { aggregateAlarmSummary } from "./aggregators/alarm-summary.aggregator";
export { aggregatePrioritySummary } from "./aggregators/priority-summary.aggregator";
export { aggregateConfidenceSummary } from "./aggregators/confidence-summary.aggregator";
export {
  aggregateEngineeringInsights,
  aggregateTrendSummary,
} from "./aggregators/engineering-insight.aggregator";

// Constants & Types
export * from "./constants";
export * from "./types";

// Utils
export * from "./utils";
