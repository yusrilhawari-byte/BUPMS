/**
 * Action scheduling templates — registry driven.
 */

import { getScheduleTemplate } from "./registry";
import type { ActionCenterItem, ActionType } from "./types";

export function applyScheduleNotes(items: ActionCenterItem[]): ActionCenterItem[] {
  return items.map((item) => ({
    ...item,
    description: item.description.includes("Schedule:")
      ? item.description
      : `${item.description} Schedule: ${getScheduleTemplate(item.actionType)}`,
  }));
}

export function getScheduleForType(actionType: ActionType): string {
  return getScheduleTemplate(actionType);
}
