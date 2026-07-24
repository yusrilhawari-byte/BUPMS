// Types
export type {
  AlertSeverity,
  AlertCategory,
  SlaStatus,
  BottleneckType,
  MonitoringAlert,
  RuntimeHealthMetrics,
  ExecutionMetrics,
  QueueMetrics,
  SlaTarget,
  SlaMetrics,
  BottleneckEntry,
  BottleneckAnalysis,
  DelayEntry,
  DelayAnalysis,
  UtilizationMetrics,
  MonitoringReport,
  AlertThresholds,
  MonitoringTemplate,
  MonitoringSnapshot,
} from "@/features/engineering-monitoring/types";

// Constants
export {
  SLA_TARGET_HOURS,
  DEFAULT_ALERT_THRESHOLDS,
  SLA_AT_RISK_THRESHOLD,
  BOTTLENECK_IMPACT_WEIGHTS,
  UTILIZATION_CAPACITY_BASELINE,
  MAX_MONITORING_SUMMARY_LINES,
  ALERT_SEVERITY_LABELS,
  MONITORING_QUEUE_LABELS,
  HEALTH_STATUS_SCORE,
} from "@/features/engineering-monitoring/constants";

// Shared
export {
  validateExecutionRuntimeReportInput,
  clamp,
  hoursBetween,
  roundTo,
  createValidator,
  type ValidationResult,
} from "@/features/engineering-monitoring/shared";

// Analyzers
export {
  analyzeRuntime,
  computeStateBreakdown,
  analyzeLifecycleComplexity,
  runtimeAnalyzer,
} from "@/features/engineering-monitoring/analyzers/runtime.analyzer";

export {
  analyzeQueue,
  findCongestedBuckets,
  queueAnalyzer,
} from "@/features/engineering-monitoring/analyzers/queue.analyzer";

// Health
export {
  analyzeExecutionHealth,
  computeHealthScore,
  requiresAttention,
  executionHealthEngine,
} from "@/features/engineering-monitoring/health/execution-health.engine";

// SLA
export {
  analyzeSla,
  slaEngine,
} from "@/features/engineering-monitoring/sla/sla.engine";

// Bottleneck
export {
  detectBottlenecks,
  bottleneckDetector,
} from "@/features/engineering-monitoring/bottleneck/bottleneck.detector";

// Delay
export {
  analyzeDelays,
  delayAnalyzer,
} from "@/features/engineering-monitoring/delay/delay.analyzer";

// Utilization
export {
  analyzeUtilization,
  utilizationAnalyzer,
} from "@/features/engineering-monitoring/utilization/utilization.analyzer";

// Alerts
export {
  generateAlerts,
  generateAlertsFromReport,
  monitoringAlertEngine,
} from "@/features/engineering-monitoring/alerts/monitoring-alert.engine";

// Builders
export {
  buildMonitoringSnapshot,
  monitoringBuilder,
} from "@/features/engineering-monitoring/builders/monitoring.builder";

export {
  buildMonitoringReport,
  monitoringReportBuilder,
} from "@/features/engineering-monitoring/builders/monitoring-report.builder";

// Registry
export {
  MonitoringRegistry,
  monitoringRegistry,
} from "@/features/engineering-monitoring/registry/monitoring-registry";

export { SEED_MONITORING_TEMPLATES } from "@/features/engineering-monitoring/registry/seed-monitoring";

// Services
export {
  MonitoringService,
  monitoringService,
  buildMonitoringReportFromRuntime,
} from "@/features/engineering-monitoring/services/monitoring.service";
