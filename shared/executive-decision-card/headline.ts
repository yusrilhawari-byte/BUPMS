/**
 * Executive headline builder — ONE sentence, registry driven.
 */

import { selectHeadlineTemplate } from "./registry";
import type { ExecutiveHighlight, ExecutiveStatus, NormalizedExecutiveContext } from "./types";

export type HeadlineContext = {
  executiveStatus: ExecutiveStatus;
  context: NormalizedExecutiveContext;
  highlights: ExecutiveHighlight;
  hasOpportunity: boolean;
  hasPriority: boolean;
  hasTrendIssue: boolean;
};

function fillTemplate(
  template: string,
  vars: Record<string, string | number | null>
): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    const replacement =
      value !== null && value !== undefined ? String(value) : "no item identified";
    result = result.replace(new RegExp(`\\{${key}\\}`, "g"), replacement);
  }
  return result.replace(/\s+/g, " ").trim();
}

export function buildExecutiveHeadline(input: HeadlineContext): {
  headline: string;
  templateId: string;
} {
  const template = selectHeadlineTemplate(
    input.executiveStatus,
    input.hasOpportunity,
    input.hasPriority,
    input.hasTrendIssue
  );

  const vars: Record<string, string | number | null> = {
    boilerName: input.context.boilerName,
    healthScore: input.context.healthScore,
    healthStatus: input.context.healthStatus,
    topPriority: input.highlights.topPriority,
    topOpportunity: input.highlights.topOpportunity,
    topRisk: input.highlights.topRisk,
    topRootCause: input.highlights.topRootCause,
    trendLabel: input.context.trendLabel,
    trendDirection: input.context.trendDirection,
    topAction: input.highlights.topAction,
    topOwner: input.highlights.topOwner,
  };

  const headline = fillTemplate(template.template, vars);

  return { headline, templateId: template.id };
}
