import type { ApprovalNotificationEvent } from "@/features/engineering-approval/types";
import { generateId } from "@/lib/core/utils/id";
import { nowIso } from "@/features/engineering-approval/utils";

export function createNotificationEvent(input: {
  type: ApprovalNotificationEvent["type"];
  approvalId: string;
  reportId: string;
  message: string;
}): ApprovalNotificationEvent {
  return {
    id: generateId("notification"),
    type: input.type,
    approvalId: input.approvalId,
    reportId: input.reportId,
    message: input.message,
    timestamp: nowIso(),
    read: false,
  };
}
