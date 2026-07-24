import type { Timestamp } from "@/lib/core/types/common";
import type { QueueBucket, RuntimeHealthStatus } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Alert severity level. */
export type AlertSeverity = "INFO" | "WARNING" | "CRITICAL";

/** Alert category. */
export type AlertCategory =
  | "HEALTH"
  | "SLA"
  | "BOTTLENECK"
  | "DELAY"
  | "QUEUE"
  | "UTILIZATION";

/** SLA compliance status. */
export type SlaStatus = "MET" | "AT_RISK" | "BREACHED";

/** Bottleneck type. */
export type BottleneckType = "DEPENDENCY" | "QUEUE" | "ASSIGNMENT" | "RETRY" | "SYNC";

/** Monitoring alert output. */
export type MonitoringAlert = {
  id: string;
  code: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  category: AlertCategory;
  sourceAutomationCode?: string;
  sourceInstanceId?: string;
  timestamp: string;
  recommendation?: string;
};

/** Runtime health metrics. */
export type RuntimeHealthMetrics = {
  status: RuntimeHealthStatus;
  totalInstances: number;
  running: number;
  blocked: number;
  failed: number;
  completed: number;
  healthyPercentage: number;
  stateBreakdown: Record<string, number>;
  issues: string[];
};

/** Execution metrics. */
export type ExecutionMetrics = {
  totalExecutions: number;
  completedCount: number;
  failedCount: number;
  retryCount: number;
  averageRetryRate: number;
  completionRate: number;
  failureRate: number;
  syncConflictCount: number;
  assignmentAcceptanceRate: number;
};

/** Queue metrics. */
export type QueueMetrics = {
  totalQueued: number;
  immediateCount: number;
  todayCount: number;
  shiftCount: number;
  plannedCount: number;
  shutdownCount: number;
  deferredCount: number;
  averagePriorityScore: number;
  longestWaitPosition: number;
  bucketBreakdown: Record<QueueBucket, number>;
};

/** SLA target per queue bucket. */
export type SlaTarget = {
  queueBucket: QueueBucket;
  targetHours: number;
  actualAverageHours: number;
  compliance: number;
  status: SlaStatus;
};

/** SLA metrics. */
export type SlaMetrics = {
  overallCompliance: number;
  metCount: number;
  breachedCount: number;
  atRiskCount: number;
  slaTargets: SlaTarget[];
};

/** Bottleneck entry. */
export type BottleneckEntry = {
  automationCode: string;
  runtimeInstanceId: string;
  type: BottleneckType;
  description: string;
  blockedCount: number;
  severity: AlertSeverity;
};

/** Bottleneck analysis. */
export type BottleneckAnalysis = {
  detected: boolean;
  bottlenecks: BottleneckEntry[];
  primaryBottleneck?: string;
  impactScore: number;
};

/** Delay entry. */
export type DelayEntry = {
  runtimeInstanceId: string;
  automationCode: string;
  queueBucket: QueueBucket;
  scheduledAt: string;
  estimatedDelayHours: number;
  reason: string;
};

/** Delay analysis. */
export type DelayAnalysis = {
  totalDelayed: number;
  averageDelayHours: number;
  maxDelayHours: number;
  delays: DelayEntry[];
};

/** Utilization metrics. */
export type UtilizationMetrics = {
  overallUtilization: number;
  operatorUtilization: number;
  supervisorUtilization: number;
  queueUtilization: number;
  capacityUsed: number;
  capacityAvailable: number;
  roleBreakdown: Record<string, number>;
};

/** Monitoring report output. */
export type MonitoringReport = {
  runtimeHealth: RuntimeHealthMetrics;
  executionMetrics: ExecutionMetrics;
  queueMetrics: QueueMetrics;
  slaMetrics: SlaMetrics;
  bottleneckAnalysis: BottleneckAnalysis;
  delayAnalysis: DelayAnalysis;
  utilizationMetrics: UtilizationMetrics;
  alerts: MonitoringAlert[];
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Alert threshold configuration. */
export type AlertThresholds = {
  failureRate: number;
  blockedRate: number;
  delayHours: number;
  utilizationMin: number;
};

/** Monitoring template in registry. */
export type MonitoringTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  applicableQueueBuckets: QueueBucket[];
  slaTargetHours: number;
  alertThresholds: AlertThresholds;
  tags: string[];
};

/** Monitoring snapshot for builder input. */
export type MonitoringSnapshot = {
  runtimeHealth: RuntimeHealthMetrics;
  executionMetrics: ExecutionMetrics;
  queueMetrics: QueueMetrics;
  slaMetrics: SlaMetrics;
  bottleneckAnalysis: BottleneckAnalysis;
  delayAnalysis: DelayAnalysis;
  utilizationMetrics: UtilizationMetrics;
  alerts: MonitoringAlert[];
};
