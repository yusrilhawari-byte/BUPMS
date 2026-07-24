import type { VerificationTemplate } from "@/features/engineering-verification/types/verification.types";

/** Helper to create verification template. */
function createTemplate(
  id: string,
  code: string,
  title: string,
  category: VerificationTemplate["category"],
  alertCategories: VerificationTemplate["alertCategories"],
  complianceMetric: string,
  complianceThreshold: number,
  baseScore: number = 70
): VerificationTemplate {
  return {
    id,
    code,
    title,
    description: `Verify ${title.toLowerCase()} from monitoring data.`,
    category,
    alertCategories,
    evidenceCriteria: [
      { type: "HEALTH", source: "runtimeHealth", description: "Runtime health status" },
      { type: "METRIC", source: "executionMetrics", description: "Execution metrics" },
    ],
    complianceCriteria: [
      {
        criterion: title,
        threshold: complianceThreshold,
        metric: complianceMetric,
      },
    ],
    baseScore,
    reopenOnFailure: true,
    maxReopenAttempts: 2,
    tags: [category, code.toLowerCase()],
  };
}

/** 25 seed verification templates. */
export const SEED_VERIFICATION_TEMPLATES: VerificationTemplate[] = [
  createTemplate("ver-001", "VER-EXEC-COMPLETE", "Execution Completion Verification", "execution", ["HEALTH"], "completionRate", 0.8),
  createTemplate("ver-002", "VER-EXEC-FAILURE", "Execution Failure Verification", "execution", ["HEALTH"], "failureRate", 0.9),
  createTemplate("ver-003", "VER-SLA-COMPLIANCE", "SLA Compliance Verification", "sla", ["SLA"], "slaCompliance", 0.85),
  createTemplate("ver-004", "VER-SLA-BREACH", "SLA Breach Verification", "sla", ["SLA", "DELAY"], "slaCompliance", 0.7),
  createTemplate("ver-005", "VER-HEALTH-STATUS", "Runtime Health Verification", "execution", ["HEALTH"], "healthyPercentage", 0.75),
  createTemplate("ver-006", "VER-BOTTLENECK", "Bottleneck Resolution Verification", "execution", ["BOTTLENECK"], "completionRate", 0.7),
  createTemplate("ver-007", "VER-DELAY", "Execution Delay Verification", "sla", ["DELAY"], "slaCompliance", 0.8),
  createTemplate("ver-008", "VER-QUEUE-UTIL", "Queue Utilization Verification", "effectiveness", ["QUEUE", "UTILIZATION"], "utilization", 0.5),
  createTemplate("ver-009", "VER-ASSIGNMENT", "Assignment Acceptance Verification", "execution", ["HEALTH"], "assignmentAcceptanceRate", 0.8),
  createTemplate("ver-010", "VER-SAFETY-EXEC", "Safety Execution Verification", "safety", ["HEALTH"], "failureRate", 0.95),
  createTemplate("ver-011", "VER-CRITICAL-ALERT", "Critical Alert Resolution Verification", "quality", ["HEALTH", "SLA"], "completionRate", 0.85),
  createTemplate("ver-012", "VER-SHUTDOWN-QUEUE", "Shutdown Queue Verification", "execution", ["QUEUE", "BOTTLENECK"], "completionRate", 0.75),
  createTemplate("ver-013", "VER-IMMEDIATE-QUEUE", "Immediate Queue Verification", "sla", ["SLA", "DELAY"], "slaCompliance", 0.9),
  createTemplate("ver-014", "VER-PLANNED-QUEUE", "Planned Queue Verification", "execution", ["QUEUE"], "completionRate", 0.7),
  createTemplate("ver-015", "VER-DEFERRED-QUEUE", "Deferred Queue Verification", "effectiveness", ["QUEUE"], "completionRate", 0.6),
  createTemplate("ver-016", "VER-SYNC-CONFLICT", "Synchronization Conflict Verification", "execution", ["HEALTH", "BOTTLENECK"], "failureRate", 0.85),
  createTemplate("ver-017", "VER-RETRY-POLICY", "Retry Policy Verification", "execution", ["HEALTH"], "failureRate", 0.8),
  createTemplate("ver-018", "VER-OPERATOR-UTIL", "Operator Utilization Verification", "effectiveness", ["UTILIZATION"], "utilization", 0.4),
  createTemplate("ver-019", "VER-SUPERVISOR-UTIL", "Supervisor Utilization Verification", "effectiveness", ["UTILIZATION"], "utilization", 0.3),
  createTemplate("ver-020", "VER-ROOT-CAUSE-EXEC", "Execution Root Cause Verification", "root-cause", ["BOTTLENECK", "HEALTH"], "completionRate", 0.7),
  createTemplate("ver-021", "VER-ROOT-CAUSE-SLA", "SLA Root Cause Verification", "root-cause", ["SLA", "DELAY"], "slaCompliance", 0.75),
  createTemplate("ver-022", "VER-IMPROVEMENT-PLAN", "Improvement Plan Verification", "improvement", ["HEALTH", "SLA", "BOTTLENECK"], "completionRate", 0.65),
  createTemplate("ver-023", "VER-COMPLIANCE-OVERALL", "Overall Compliance Verification", "compliance", ["HEALTH", "SLA"], "slaCompliance", 0.85),
  createTemplate("ver-024", "VER-QUALITY-GATE", "Quality Gate Verification", "quality", ["HEALTH", "SLA", "BOTTLENECK"], "completionRate", 0.9),
  createTemplate("ver-025", "VER-EFFECTIVENESS", "Effectiveness Verification", "effectiveness", ["HEALTH", "UTILIZATION"], "completionRate", 0.8),
];
