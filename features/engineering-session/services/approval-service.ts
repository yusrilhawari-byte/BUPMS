import type { EngineeringSession } from "@/features/engineering-session/types";
import {
  canApproveSession,
  canCloseSession,
  canRejectSession,
  createAuditEntry,
  createTimelineEvent,
  isSessionLocked,
} from "@/features/engineering-session/utils/session-utils";

export class ApprovalService {
  approve(session: EngineeringSession, actor: string, reason?: string): EngineeringSession {
    if (!canApproveSession(session)) {
      throw new Error("Session cannot be approved in current status.");
    }

    const now = new Date().toISOString();
    const event = createTimelineEvent(
      "approved",
      "Session Approved",
      actor,
      "supervisor",
      reason
    );

    return {
      ...session,
      status: "approved",
      approvedAt: now,
      updatedAt: now,
      rejectionReason: undefined,
      content: {
        ...session.content,
        timeline: [...session.content.timeline, event],
        supervisorNotes: reason ?? session.content.supervisorNotes,
      },
      auditTrail: [
        ...session.auditTrail,
        createAuditEntry(actor, "supervisor", "approve", reason),
      ],
    };
  }

  reject(session: EngineeringSession, actor: string, reason: string): EngineeringSession {
    if (!canRejectSession(session)) {
      throw new Error("Session cannot be rejected in current status.");
    }

    const now = new Date().toISOString();
    const event = createTimelineEvent(
      "rejected",
      "Session Rejected",
      actor,
      "supervisor",
      reason
    );

    return {
      ...session,
      status: "draft",
      updatedAt: now,
      submittedAt: undefined,
      rejectionReason: reason,
      content: {
        ...session.content,
        timeline: [...session.content.timeline, event],
        supervisorNotes: reason,
      },
      auditTrail: [
        ...session.auditTrail,
        createAuditEntry(actor, "supervisor", "reject", reason),
      ],
    };
  }

  close(session: EngineeringSession, actor: string, reason?: string): EngineeringSession {
    if (!canCloseSession(session)) {
      throw new Error("Session cannot be closed in current status.");
    }

    const now = new Date().toISOString();
    const event = createTimelineEvent(
      "closed",
      "Session Closed",
      actor,
      "supervisor",
      reason
    );

    return {
      ...session,
      status: "closed",
      closedAt: now,
      updatedAt: now,
      content: {
        ...session.content,
        timeline: [...session.content.timeline, event],
      },
      auditTrail: [
        ...session.auditTrail,
        createAuditEntry(actor, "supervisor", "close", reason),
      ],
    };
  }

  isLocked(session: EngineeringSession): boolean {
    return isSessionLocked(session);
  }
}

export const approvalService = new ApprovalService();
