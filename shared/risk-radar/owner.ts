/**
 * Owner assignment — registry driven, consumes priority owners when available.
 */

import { assignOwner } from "./registry";
import type { OperationalPriorityResult } from "../operational-priority";
import type { EmergingRisk } from "./types";

export function resolveRecommendedOwner(
  risk: EmergingRisk | null,
  operationalPriority: OperationalPriorityResult
): string | null {
  if (!risk) {
    return (
      operationalPriority.topPriority?.owner ??
      operationalPriority.topRisk?.owner ??
      null
    );
  }

  const priorityOwner = operationalPriority.priorityQueue.find(
    (i) => i.title.toLowerCase() === risk.title.toLowerCase()
  )?.owner;

  if (priorityOwner) return priorityOwner;

  return risk.recommendedOwner || assignOwner(risk.discipline, risk.title);
}

export function assignRiskOwner(
  discipline: string,
  title: string,
  description: string,
  existingOwner?: string
): string {
  if (existingOwner) return existingOwner;
  return assignOwner(discipline, `${title} ${description}`);
}
