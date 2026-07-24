import { generateId } from "@/lib/core/utils/id";
import type { TriggeredRule } from "@/features/engineering-rule/types/rule.types";
import type {
  EngineeringFinding,
  FindingTemplate,
} from "@/features/engineering-finding/types/finding.types";
import { aggregateEvidence } from "@/features/engineering-finding/evidence/evidence-aggregator";
import { assessImpact } from "@/features/engineering-finding/impact/impact.engine";
import { evaluateUrgency, escalateUrgency } from "@/features/engineering-finding/urgency/urgency.engine";
import {
  averageConfidence,
  highestPriority,
  worstSeverity,
} from "@/features/engineering-finding/shared/validation.helper";

/** Builds an EngineeringFinding from a template and matched triggered rules. */
export function buildFindingFromTemplate(
  template: FindingTemplate,
  matchedRules: TriggeredRule[]
): EngineeringFinding {
  const severities = matchedRules.map((r) => r.severity);
  const priorities = matchedRules.map((r) => r.priority);
  const confidences = matchedRules.map((r) => r.confidence);

  const severity = worstSeverity(severities.length > 0 ? severities : [template.defaultSeverity]);
  const priority = highestPriority(priorities.length > 0 ? priorities : ["MEDIUM"]);
  const confidence = averageConfidence(confidences);

  const baseUrgency = evaluateUrgency(severity, priority, matchedRules.length);
  const urgency = escalateUrgency(baseUrgency, matchedRules.length, severity);

  return {
    id: generateId("finding"),
    code: template.code,
    title: template.title,
    category: template.category,
    description: template.description,
    severity,
    priority,
    confidence,
    status: "open",
    evidence: aggregateEvidence(matchedRules),
    affectedSystems: template.affectedSystems,
    impact: assessImpact(template.category, severity, template.impactAreas),
    urgency,
    recommendationReference: template.recommendationReference,
    knowledgeReference: template.knowledgeReference,
    metadata: {
      sourceRuleCodes: matchedRules.map((r) => r.ruleCode),
      sourceRuleCount: matchedRules.length,
      templateId: template.id,
    },
  };
}

/** Builds a standalone finding from a single unmatched triggered rule. */
export function buildFindingFromRule(rule: TriggeredRule): EngineeringFinding {
  return {
    id: generateId("finding"),
    code: `FIND-${rule.ruleCode}`,
    title: rule.ruleName,
    category: mapRuleCategory(rule.category),
    description: rule.triggerReason,
    severity: rule.severity,
    priority: rule.priority,
    confidence: rule.confidence,
    status: "open",
    evidence: aggregateEvidence([rule]),
    affectedSystems: [mapRuleCategory(rule.category)],
    impact: assessImpact(mapRuleCategory(rule.category), rule.severity),
    urgency: evaluateUrgency(rule.severity, rule.priority, 1),
    recommendationReference: rule.recommendedAction,
    knowledgeReference: "BUPMS Knowledge Base — Pending",
    metadata: {
      sourceRuleCodes: [rule.ruleCode],
      sourceRuleCount: 1,
      standalone: true,
    },
  };
}

function mapRuleCategory(
  category: TriggeredRule["category"]
): EngineeringFinding["category"] {
  return category as EngineeringFinding["category"];
}

export const findingBuilder = {
  fromTemplate: buildFindingFromTemplate,
  fromRule: buildFindingFromRule,
};
