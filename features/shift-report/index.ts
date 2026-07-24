// Components
export {
  ShiftReportCard,
  ShiftSummaryCard,
  PerformanceSummaryCard,
  SafetySummaryCard,
  RecommendationSummaryCard,
  FindingSummaryCard,
  SignatureCard,
  ReportStatusBadge,
  ApprovalStatusBadge,
  ShiftReportPreview,
} from "./components";

// Pages
export { ShiftReportHubPage } from "./pages/shift-report-hub-page";

// Services — Public API
export { engineeringShiftReportService } from "./services";

// Hooks
export { useShiftReport, useShiftReportByRoute } from "./hooks";

// Builders
export {
  buildEngineeringShiftReport,
  buildShiftReportExportModel,
} from "./builders/shift-report.builder";

// Collectors & Bridges
export { collectShiftReportInput } from "./collectors/shift-input.collector";
export { triggerShiftReportFromRoute } from "./bridges/route-bridge";

// Aggregators
export { aggregateShiftSummary } from "./aggregators/summary.aggregator";
export { aggregateShiftEngineeringSummary } from "./aggregators/performance.aggregator";
export { aggregateShiftSafetySummary } from "./aggregators/safety.aggregator";
export { aggregateShiftRecommendations } from "./aggregators/recommendation.aggregator";
export { aggregateShiftFindings } from "./aggregators/finding.aggregator";
export { aggregateShiftConfidence } from "./aggregators/confidence.aggregator";
export { buildShiftSignatures, applySupervisorApproval } from "./aggregators/signature.builder";

// Constants & Types
export * from "./constants";
export * from "./types";

// Utils
export * from "./utils";

// Validators
export { validateShiftReportBuild } from "./validators";
