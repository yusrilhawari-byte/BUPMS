import { ApprovalTimeline } from "@/features/engineering-approval/components/approval-timeline";
import type { ApprovalHistoryEntry } from "@/features/engineering-approval/types";

type ApprovalHistoryProps = {
  history: ApprovalHistoryEntry[];
};

export function ApprovalHistory({ history }: ApprovalHistoryProps) {
  return <ApprovalTimeline entries={history} />;
}
