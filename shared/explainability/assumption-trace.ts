/**
 * Assumption trace builder for explainability.
 */

import { EXPLAINABILITY_REGISTRY } from "./registry";
import type { EngineeringExplanationInput } from "./types";

const BASE_ASSUMPTIONS = [
  "Explainability consumes module outputs only — no engineering formula recalculation.",
  "Root cause selection derived from shared/root-cause-reasoning deterministic chains.",
  "Cross-discipline support derived from shared/cross-discipline-correlation registry rules.",
  "Boiler Health provides executive context only — health scores are not recalculated.",
  "Business impact projections use shared/business placeholder estimates.",
  "Future AI models must consume this explanation contract instead of generating narratives from raw data.",
];

export function buildAssumptionTrace(
  input: EngineeringExplanationInput
): string[] {
  const assumptions = [...BASE_ASSUMPTIONS];

  for (const entry of EXPLAINABILITY_REGISTRY) {
    for (const key of entry.assumptionKeys) {
      assumptions.push(`[${entry.id}] ${key}`);
    }
  }

  if (!input.rootCauseReasoning.context.historicalTrend) {
    assumptions.push(
      "No historical trend provided — historical availability factor uses default weight."
    );
  }

  if (!input.rootCauseReasoning.context.forecastDirection) {
    assumptions.push(
      "No forecast direction provided — forecast consistency not evaluated."
    );
  }

  assumptions.push(
    ...input.rootCauseReasoning.aiMetadata.assumptions,
    ...input.crossDisciplineCorrelation.aiMetadata.assumptions
  );

  return [...new Set(assumptions)];
}
