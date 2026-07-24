/**
 * Action deduplication — registry-driven merge groups.
 */

import { assignActionOwner, getMergeGroupByKeyword } from "./registry";
import type { ActionCenterItem } from "./types";

export function deduplicateActions(
  items: ActionCenterItem[]
): { merged: ActionCenterItem[]; mergeTrace: string[] } {
  const mergeTrace: string[] = [];
  const groups = new Map<string, ActionCenterItem[]>();

  for (const item of items) {
    const text = `${item.title} ${item.description} ${item.recommendedAction}`;
    const mergeGroup = getMergeGroupByKeyword(text);
    const key = mergeGroup?.id ?? item.title.toLowerCase().slice(0, 40);
    const existing = groups.get(key) ?? [];
    existing.push(item);
    groups.set(key, existing);
  }

  const merged: ActionCenterItem[] = [];

  for (const [, groupItems] of groups) {
    if (groupItems.length === 1) {
      merged.push(groupItems[0]);
      continue;
    }

    const sorted = [...groupItems].sort((a, b) => {
      const priorityOrder = ["P1", "P2", "P3", "P4", "P5", "P6"];
      const aIdx = priorityOrder.indexOf(a.priority);
      const bIdx = priorityOrder.indexOf(b.priority);
      return (aIdx >= 0 ? aIdx : 99) - (bIdx >= 0 ? bIdx : 99);
    });

    const primary = sorted[0];
    const registryGroup = getMergeGroupByKeyword(
      groupItems.map((i) => i.title).join(" ")
    );

    mergeTrace.push(
      `Merged ${groupItems.length} actions into "${registryGroup?.mergedTitle ?? primary.title}"`
    );

    const mergedItem: ActionCenterItem = {
      ...primary,
      id: primary.id,
      title: registryGroup?.mergedTitle ?? primary.title,
      description: registryGroup?.mergedDescription ?? primary.description,
      recommendedAction: registryGroup?.mergedAction ?? primary.recommendedAction,
      actionType: registryGroup?.actionType ?? primary.actionType,
      discipline: registryGroup?.primaryDiscipline ?? primary.discipline,
      relatedSignals: [...new Set(groupItems.flatMap((i) => i.relatedSignals))],
      relatedEvidence: [...new Set(groupItems.flatMap((i) => i.relatedEvidence))],
      confidence: Math.round(
        groupItems.reduce((s, i) => s + i.confidence, 0) / groupItems.length
      ),
      mergedFrom: groupItems.map((i) => i.id),
      rankScore: Math.max(...groupItems.map((i) => i.rankScore)),
    };

    mergedItem.owner = assignActionOwner(
      mergedItem.actionType,
      mergedItem.discipline,
      `${mergedItem.title} ${mergedItem.description}`,
      primary.owner
    );

    merged.push(mergedItem);
  }

  return { merged, mergeTrace };
}
