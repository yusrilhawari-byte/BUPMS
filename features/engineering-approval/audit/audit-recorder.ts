import type {
  ApprovalHistoryEntry,
  ApprovalStatus,
  AuditTrailEntry,
} from "@/features/engineering-approval/types";
import { generateId } from "@/lib/core/utils/id";
import { nowIso } from "@/features/engineering-approval/utils";

export function createAuditEntry(input: {
  userId: string;
  userName: string;
  role: string;
  action: string;
  previousStatus: ApprovalStatus;
  currentStatus: ApprovalStatus;
  comment?: string | null;
  sessionId?: string | null;
}): AuditTrailEntry {
  return {
    id: generateId("audit"),
    timestamp: nowIso(),
    userId: input.userId,
    userName: input.userName,
    role: input.role,
    action: input.action,
    previousStatus: input.previousStatus,
    currentStatus: input.currentStatus,
    comment: input.comment ?? null,
    sessionId: input.sessionId ?? null,
    ipAddress: null,
  };
}

export function createHistoryEntry(input: {
  stage: string;
  actor: string;
  role: string;
  action: string;
  comment?: string | null;
}): ApprovalHistoryEntry {
  return {
    id: generateId("history"),
    stage: input.stage,
    actor: input.actor,
    role: input.role,
    action: input.action,
    timestamp: nowIso(),
    comment: input.comment ?? null,
  };
}
