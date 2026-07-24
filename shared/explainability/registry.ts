/**
 * Explainability registry.
 * Single source of truth for explanation narrative templates.
 */

import type { ExplanationRegistryEntry } from "./types";

export const EXPLAINABILITY_REGISTRY: ExplanationRegistryEntry[] = [
  {
    id: "root-cause-selection",
    title: "Root Cause Selection",
    description:
      "Explains why a specific root cause was selected over alternatives from reasoning chains.",
    conclusionType: "root-cause",
    narrativeTemplate:
      "Engineering analysis identified {primaryCause} as the most probable root cause for {primaryProblem}. This conclusion is supported by {evidenceCount} evidence items across {disciplineCount} disciplines with {confidence}% confidence.",
    assumptionKeys: [
      "discipline-outputs-current",
      "correlation-rules-deterministic",
      "no-formula-recalculation",
    ],
    requiredEvidenceTypes: ["capability", "signal", "correlation"],
    weightFactors: [
      "evidence",
      "ruleConsistency",
      "correlation",
      "disciplineAgreement",
    ],
  },
  {
    id: "correlation-support",
    title: "Cross-Discipline Correlation Support",
    description:
      "Explains how cross-discipline correlation rules support the selected conclusion.",
    conclusionType: "correlation",
    narrativeTemplate:
      "{matchedRuleCount} cross-discipline correlation rules matched, linking {disciplines} to confirm {rootCause}. Rule {topRuleId} provides the strongest cross-discipline evidence.",
    assumptionKeys: [
      "correlation-registry-driven",
      "discipline-outputs-only",
    ],
    requiredEvidenceTypes: ["correlation", "discipline"],
    weightFactors: ["correlation", "ruleConsistency", "evidence"],
  },
  {
    id: "health-degradation-context",
    title: "Boiler Health Degradation Context",
    description:
      "Explains how boiler health status contextualizes the root cause conclusion.",
    conclusionType: "health-degradation",
    narrativeTemplate:
      "Boiler health score {healthScore} ({healthStatus}) indicates {degradationFocus}. The selected root cause aligns with the primary degradation area: {primaryDegradation}.",
    assumptionKeys: [
      "health-index-weighted",
      "discipline-scores-aggregated",
    ],
    requiredEvidenceTypes: ["discipline"],
    weightFactors: ["disciplineAgreement", "evidence"],
  },
  {
    id: "recommendation-rationale",
    title: "Recommendation Rationale",
    description:
      "Explains why the recommended engineering action follows from the root cause.",
    conclusionType: "recommendation",
    narrativeTemplate:
      "Recommended action: {recommendedAction}. This addresses {primaryCause} with estimated business impact: {businessImpactSummary}.",
    assumptionKeys: [
      "recommendation-from-reasoning",
      "business-impact-placeholder",
    ],
    requiredEvidenceTypes: ["interpretation", "kpi"],
    weightFactors: ["evidence", "correlation"],
  },
  {
    id: "alternative-rejection",
    title: "Alternative Cause Rejection",
    description:
      "Explains why alternative causes were ranked lower than the primary selection.",
    conclusionType: "root-cause",
    narrativeTemplate:
      "Alternative cause {causeLabel} ranked #{rank} at {probability}% — rejected because {rejectionReason}.",
    assumptionKeys: [
      "hypothesis-ranking-deterministic",
      "evidence-completeness-weighted",
    ],
    requiredEvidenceTypes: ["capability", "signal"],
    weightFactors: ["evidence", "missingInformation"],
  },
  {
    id: "confidence-assessment",
    title: "Confidence Assessment",
    description:
      "Explains the weighted confidence factors behind the conclusion.",
    conclusionType: "root-cause",
    narrativeTemplate:
      "Overall confidence {confidenceLevel} ({overallScore}%) based on evidence ({evidence}%), rule consistency ({ruleConsistency}%), correlation ({correlation}%), and discipline agreement ({disciplineAgreement}%).",
    assumptionKeys: [
      "seven-factor-confidence",
      "historical-optional",
    ],
    requiredEvidenceTypes: ["capability", "signal", "correlation", "trend"],
    weightFactors: [
      "evidence",
      "ruleConsistency",
      "correlation",
      "disciplineAgreement",
      "historicalAvailability",
      "missingInformation",
    ],
  },
];

export function getExplanationEntryById(
  id: string
): ExplanationRegistryEntry | undefined {
  return EXPLAINABILITY_REGISTRY.find((e) => e.id === id);
}

export function getEntriesByConclusionType(
  type: ExplanationRegistryEntry["conclusionType"]
): ExplanationRegistryEntry[] {
  return EXPLAINABILITY_REGISTRY.filter((e) => e.conclusionType === type);
}
