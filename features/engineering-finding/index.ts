// Types
export type {
  FindingSeverity,
  FindingPriority,
  FindingStatus,
  ImpactArea,
  ImpactLevel,
  UrgencyCategory,
  FindingCategory,
  FindingEvidence,
  ImpactAssessment,
  EngineeringFinding,
  FindingReport,
  FindingTemplate,
} from "@/features/engineering-finding/types";

// Constants
export {
  SEVERITY_WEIGHT,
  PRIORITY_URGENCY_MAP,
  SEVERITY_URGENCY_OVERRIDE,
  CATEGORY_IMPACT_DEFAULTS,
  SEVERITY_TO_IMPACT,
  DEFAULT_KNOWLEDGE_REF,
  MAX_FINDING_SUMMARY_LINES,
} from "@/features/engineering-finding/constants";

// Shared
export {
  validateReportInput,
  worstSeverity,
  highestPriority,
  averageConfidence,
} from "@/features/engineering-finding/shared";

// Evidence
export {
  aggregateEvidence,
  aggregateRuleEvidence,
  evidenceAggregator,
} from "@/features/engineering-finding/evidence/evidence-aggregator";

// Impact
export {
  assessImpact,
  highestImpactLevel,
  impactEngine,
} from "@/features/engineering-finding/impact/impact.engine";

// Urgency
export {
  evaluateUrgency,
  escalateUrgency,
  urgencyEngine,
} from "@/features/engineering-finding/urgency/urgency.engine";

// Grouping
export {
  groupTriggeredRules,
  groupByTemplate,
  groupingEngine,
} from "@/features/engineering-finding/grouping/grouping.engine";

export type { GroupingResult } from "@/features/engineering-finding/grouping/grouping.engine";

// Aggregation
export {
  aggregateFindings,
  findingAggregator,
} from "@/features/engineering-finding/aggregation/finding.aggregator";

// Builders
export {
  buildFindingFromTemplate,
  buildFindingFromRule,
  findingBuilder,
} from "@/features/engineering-finding/builders/finding.builder";

export { buildFindingReport } from "@/features/engineering-finding/builders/finding-report.builder";

// Registry
export {
  FindingRegistry,
  findingRegistry,
} from "@/features/engineering-finding/registry/finding-registry";

export { SEED_FINDING_TEMPLATES } from "@/features/engineering-finding/registry/seed-findings";

// Services
export {
  FindingService,
  findingService,
  buildFindingsFromReport,
} from "@/features/engineering-finding/services/finding.service";
