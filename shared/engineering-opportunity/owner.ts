/**
 * Opportunity owner assignment — registry driven.
 */

import { OPPORTUNITY_OWNER_REGISTRY } from "./registry";
import type {
  OpportunityCategory,
  OpportunityItem,
  OpportunityOwner,
  OwnerAssignment,
} from "./types";

const DEFAULT_OWNER: OpportunityOwner = "Utility Supervisor";

export function assignOpportunityOwner(
  item: Pick<
    OpportunityItem,
    "title" | "description" | "category" | "discipline" | "recommendedAction"
  >
): OpportunityOwner {
  const text = [
    item.title,
    item.description,
    item.recommendedAction,
  ]
    .join(" ")
    .toLowerCase();

  for (const rule of OPPORTUNITY_OWNER_REGISTRY) {
    const categoryMatch = rule.categories.includes(item.category);
    const disciplineMatch =
      rule.disciplines.length === 0 ||
      rule.disciplines.includes(item.discipline);
    const keywordMatch =
      rule.matchKeywords.length === 0 ||
      rule.matchKeywords.some((kw) => text.includes(kw));

    if (categoryMatch && disciplineMatch && keywordMatch) {
      return rule.owner;
    }
  }

  for (const rule of OPPORTUNITY_OWNER_REGISTRY) {
    if (
      rule.categories.includes(item.category) &&
      rule.disciplines.includes(item.discipline)
    ) {
      return rule.owner;
    }
  }

  return DEFAULT_OWNER;
}

export function buildOwnerAssignments(
  items: OpportunityItem[]
): OwnerAssignment[] {
  return items.map((item) => ({
    itemId: item.id,
    title: item.title,
    owner: item.owner,
    executionWindow: item.executionWindow,
    category: item.category,
  }));
}

export function getOwnerMatrix(): typeof OPPORTUNITY_OWNER_REGISTRY {
  return OPPORTUNITY_OWNER_REGISTRY;
}
