// Components
export {
  ValidationDashboard,
  ValidationCard,
  ValidationTimeline,
  ValidationScoreCard,
  ValidationSummary,
  PipelineValidationCard,
  ModuleValidationCard,
  RecommendationCard,
  SystemStatusCard,
} from "./components";

// Pages
export { ValidationDashboardPage } from "./pages/validation-dashboard-page";

// Services — Public API
export { systemValidationService } from "./services";

// Hooks
export { useSystemValidation } from "./hooks";

// Builders & Report
export { buildSystemValidationReport, buildValidationSummary } from "./builders/report.builder";
export { generateValidationReport } from "./report/validation-report.generator";

// Collectors & Scenarios
export { collectSystemData, collectRbacIntegrity } from "./collectors/system-data.collector";
export { VALIDATION_SCENARIOS } from "./scenarios/validation-scenarios";

// Validators
export { runAllModuleValidations, validatePipelineStages } from "./validators";

// Score
export {
  calculateScore,
  calculateOverallScore,
  resolveOverallStatus,
} from "./score/readiness-score.calculator";

// Timeline
export { buildValidationTimeline } from "./timeline/validation-timeline.builder";

// Constants & Types
export * from "./constants";
export * from "./types";

// Utils
export * from "./utils";
