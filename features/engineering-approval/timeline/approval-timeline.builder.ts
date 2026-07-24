import type { ApprovalHistoryEntry } from "@/features/engineering-approval/types";

export function buildApprovalTimeline(history: ApprovalHistoryEntry[]): ApprovalHistoryEntry[] {
  return [...history].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
}
