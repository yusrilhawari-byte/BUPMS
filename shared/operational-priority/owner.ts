/**
 * Deterministic owner assignment.
 */

import { OWNER_ASSIGNMENT_REGISTRY } from "./registry";
import type {
  OperationalOwner,
  OperationalPriorityLevel,
  OperationalQueueItem,
  OwnerAssignment,
} from "./types";

const DEFAULT_OWNER: OperationalOwner = "Utility Supervisor";
const DEFAULT_SKILL = "Utility Operations";

export function assignOwner(
  item: Pick<
    OperationalQueueItem,
    "title" | "description" | "discipline" | "priority" | "relatedSignals"
  >
): { owner: OperationalOwner; requiredSkill: string } {
  const text = [
    item.title,
    item.description,
    ...item.relatedSignals,
  ]
    .join(" ")
    .toLowerCase();

  for (const rule of OWNER_ASSIGNMENT_REGISTRY) {
    if (!rule.priorityLevels.includes(item.priority)) continue;

    const disciplineMatch =
      rule.disciplines.length === 0 ||
      rule.disciplines.includes(item.discipline);

    const keywordMatch =
      rule.matchKeywords.length === 0 ||
      rule.matchKeywords.some((kw) => text.includes(kw));

    if (disciplineMatch && keywordMatch) {
      return { owner: rule.owner, requiredSkill: rule.requiredSkill };
    }
  }

  for (const rule of OWNER_ASSIGNMENT_REGISTRY) {
    if (
      rule.disciplines.includes(item.discipline) &&
      rule.priorityLevels.includes(item.priority)
    ) {
      return { owner: rule.owner, requiredSkill: rule.requiredSkill };
    }
  }

  return { owner: DEFAULT_OWNER, requiredSkill: DEFAULT_SKILL };
}

export function buildOwnerAssignments(
  queue: OperationalQueueItem[]
): OwnerAssignment[] {
  return queue.map((item) => ({
    itemId: item.id,
    title: item.title,
    owner: item.owner,
    targetWindow: item.targetWindow,
    priority: item.priority,
  }));
}

export function getOwnerMatrix(): typeof OWNER_ASSIGNMENT_REGISTRY {
  return OWNER_ASSIGNMENT_REGISTRY;
}
