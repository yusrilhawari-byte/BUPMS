/**
 * Executive summary builder — deterministic narrative, max 200 words.
 */

import { getSummarySections, MAX_SUMMARY_WORDS } from "./registry";
import type {
  ExecutiveHighlight,
  ExecutiveStatus,
  NormalizedExecutiveContext,
} from "./types";

function fillTemplate(
  template: string,
  vars: Record<string, string | number | null>
): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    const replacement =
      value !== null && value !== undefined ? String(value) : "not identified";
    result = result.replace(new RegExp(`\\{${key}\\}`, "g"), replacement);
  }
  return result;
}

function truncateToWordLimit(text: string, limit: number): string {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= limit) return text;
  return words.slice(0, limit).join(" ") + ".";
}

export function buildExecutiveSummaryNarrative(
  executiveStatus: ExecutiveStatus,
  context: NormalizedExecutiveContext,
  highlights: ExecutiveHighlight,
  actionWindow: string | null
): string {
  const sections = getSummarySections(executiveStatus);
  const vars: Record<string, string | number | null> = {
    boilerName: context.boilerName,
    healthScore: context.healthScore,
    healthStatus: context.healthStatus,
    topPriority: highlights.topPriority,
    topOpportunity: highlights.topOpportunity,
    topRisk: highlights.topRisk,
    topRootCause: highlights.topRootCause,
    topBusinessImpact: highlights.topBusinessImpact,
    topAction: highlights.topAction,
    topOwner: highlights.topOwner,
    trendLabel: context.trendLabel,
    trendDirection: context.trendDirection,
    forecastInterpretation: context.forecastInterpretation,
    actionWindow,
  };

  const parts: string[] = [];

  for (const section of sections) {
    const filled = fillTemplate(section.template, vars);
    if (!filled.includes("not identified") || section.section === "health") {
      parts.push(filled);
    }
  }

  const narrative = parts.join(" ");
  return truncateToWordLimit(narrative, MAX_SUMMARY_WORDS);
}
