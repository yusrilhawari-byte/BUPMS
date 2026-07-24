import type {
  AuditAction,
  AuditTrailEntry,
  EngineeringSession,
  SessionTimelineEvent,
  SessionTimelineEventType,
  SessionUserRole,
} from "@/features/engineering-session/types";

export function createTimelineEvent(
  type: SessionTimelineEventType,
  label: string,
  actor: string,
  role: SessionUserRole,
  detail?: string,
  options?: { id?: string; timestamp?: string }
): SessionTimelineEvent {
  return {
    id: options?.id ?? `evt-${type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    label,
    timestamp: options?.timestamp ?? new Date().toISOString(),
    actor,
    role,
    detail,
  };
}

export function createAuditEntry(
  user: string,
  role: SessionUserRole,
  action: AuditAction,
  reason?: string,
  options?: { id?: string; timestamp?: string }
): AuditTrailEntry {
  return {
    id: options?.id ?? `audit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    user,
    role,
    action,
    timestamp: options?.timestamp ?? new Date().toISOString(),
    reason,
  };
}

export function generateSessionId(): string {
  return `es-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function canEditSession(session: EngineeringSession): boolean {
  return session.status === "draft";
}

export function canSubmitSession(session: EngineeringSession): boolean {
  return session.status === "draft";
}

export function canApproveSession(session: EngineeringSession): boolean {
  return session.status === "submitted";
}

export function canRejectSession(session: EngineeringSession): boolean {
  return session.status === "submitted";
}

export function canCloseSession(session: EngineeringSession): boolean {
  return session.status === "approved";
}

export function isSessionLocked(session: EngineeringSession): boolean {
  return session.status === "approved" || session.status === "closed";
}

export function getApprovalStepIndex(status: EngineeringSession["status"]): number {
  switch (status) {
    case "draft":
      return 0;
    case "submitted":
      return 1;
    case "approved":
      return 2;
    case "closed":
      return 3;
    default:
      return 0;
  }
}
