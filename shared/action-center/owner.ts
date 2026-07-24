/**
 * Owner assignment — registry driven, consumes existing assignments.
 */

import { assignActionOwner } from "./registry";
import type { ActionCenterItem, ActionOwnerAssignment } from "./types";

export function applyOwners(items: ActionCenterItem[]): ActionCenterItem[] {
  return items.map((item) => ({
    ...item,
    owner: assignActionOwner(
      item.actionType,
      item.discipline,
      `${item.title} ${item.description}`,
      item.owner
    ),
  }));
}

export function buildOwnerAssignments(
  items: ActionCenterItem[]
): ActionOwnerAssignment[] {
  return items.map((item) => ({
    itemId: item.id,
    title: item.title,
    owner: item.owner,
    executionWindow: item.executionWindow,
    actionType: item.actionType,
  }));
}

export function buildOwnerQueue(
  items: ActionCenterItem[]
): Record<string, ActionCenterItem[]> {
  const queue: Record<string, ActionCenterItem[]> = {};
  for (const item of items) {
    const existing = queue[item.owner] ?? [];
    existing.push(item);
    queue[item.owner] = existing;
  }
  return queue;
}
