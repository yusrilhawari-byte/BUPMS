/**
 * Priority action builder — ranked engineering actions from disciplines.
 */

import type { CombustionIntelligenceResult } from "@/features/engineering-disciplines/combustion";
import type { FeedwaterIntelligenceResult } from "@/features/engineering-disciplines/feedwater";

import type { SteamIntelligenceResult } from "@/features/engineering-disciplines/steam";
import type { WaterTreatmentIntelligenceResult } from "@/features/engineering-disciplines/water-treatment";

import type { PriorityAction, PriorityActionCategory } from "./types";

type DisciplineActionInput = {
  disciplineId: string;
  priority: string;
  primaryAction: string;
  secondaryActions: string[];
  rationale: string;
};

function mapDisciplinePriority(
  priority: string
): PriorityActionCategory {
  if (priority === "immediate") return "immediate";
  if (priority === "next-shift") return "24-hours";
  if (priority === "next-maintenance") return "next-shutdown";
  if (priority === "observation") return "preventive";
  if (priority === "future-improvement") return "future-improvement";
  return "future-improvement";
}

export function buildPriorityActionsFromCombustion(
  combustion: CombustionIntelligenceResult
): DisciplineActionInput {
  return {
    disciplineId: "combustion",
    priority: combustion.recommendationSummary.priority,
    primaryAction: combustion.recommendationSummary.primaryAction,
    secondaryActions: combustion.recommendationSummary.secondaryActions,
    rationale: combustion.engineeringSummary.mostProbableIssue,
  };
}

export function buildPriorityActionsFromFeedwater(
  feedwater: FeedwaterIntelligenceResult
): DisciplineActionInput {
  return {
    disciplineId: "feedwater",
    priority: feedwater.recommendationSummary.priority,
    primaryAction: feedwater.recommendationSummary.primaryAction,
    secondaryActions: feedwater.recommendationSummary.secondaryActions,
    rationale: feedwater.engineeringSummary.mostProbableIssue,
  };
}

export function buildPriorityActionsFromSteam(
  steam: SteamIntelligenceResult
): DisciplineActionInput {
  return {
    disciplineId: "steam",
    priority: steam.recommendationSummary.priority,
    primaryAction: steam.recommendationSummary.primaryAction,
    secondaryActions: steam.recommendationSummary.secondaryActions,
    rationale: steam.engineeringSummary.mostProbableEngineeringIssue,
  };
}

export function buildPriorityActionsFromWaterTreatment(
  waterTreatment: WaterTreatmentIntelligenceResult
): DisciplineActionInput {
  return {
    disciplineId: "water-treatment",
    priority: waterTreatment.recommendationSummary.priority,
    primaryAction: waterTreatment.recommendationSummary.primaryAction,
    secondaryActions: waterTreatment.recommendationSummary.secondaryActions,
    rationale: waterTreatment.engineeringSummary.mostProbableEngineeringIssue,
  };
}

export function buildPriorityActions(
  inputs: DisciplineActionInput[]
): PriorityAction[] {
  const actions: PriorityAction[] = [];

  for (const input of inputs) {
    actions.push({
      category: mapDisciplinePriority(input.priority),
      action: input.primaryAction,
      disciplineId: input.disciplineId,
      rationale: input.rationale,
    });

    for (const secondary of input.secondaryActions.slice(0, 2)) {
      actions.push({
        category:
          mapDisciplinePriority(input.priority) === "immediate"
            ? "24-hours"
            : "preventive",
        action: secondary,
        disciplineId: input.disciplineId,
        rationale: input.rationale,
      });
    }
  }

  const order: PriorityActionCategory[] = [
    "immediate",
    "24-hours",
    "next-shutdown",
    "preventive",
    "future-improvement",
  ];

  return actions.sort(
    (a, b) => order.indexOf(a.category) - order.indexOf(b.category)
  );
}
