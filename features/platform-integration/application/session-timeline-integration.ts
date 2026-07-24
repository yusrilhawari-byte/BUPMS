import type { AuditTrailEntry, SessionTimelineEvent } from "@/features/engineering-session/types";
import { sessionService } from "@/features/engineering-session/services/session-service";
import { platformAuditService } from "@/features/platform-integration/services/platform-audit.service";

function collectSessionAuditEvents(sessionId: string) {
  const session = sessionService.getById(sessionId);
  const resourceIds = [sessionId];

  if (session?.logsheetId) {
    resourceIds.push(session.logsheetId);
  }

  return platformAuditService
    .listByResourceIds(resourceIds)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

export function getSessionTimelineFromAudit(sessionId: string): SessionTimelineEvent[] {
  return collectSessionAuditEvents(sessionId).map((event) => ({
    id: event.id,
    type: mapActionToTimelineType(event.action),
    label: platformAuditService.toTimelineLabel(event.action),
    timestamp: event.timestamp,
    actor: event.actor,
    role: "operator",
    detail: event.metadata?.reason ? String(event.metadata.reason) : undefined,
  }));
}

export function getSessionAuditTrailFromPlatform(sessionId: string): AuditTrailEntry[] {
  return collectSessionAuditEvents(sessionId).map((event) => ({
    id: event.id,
    user: event.actor,
    role: "operator",
    action: mapActionToAuditAction(event.action),
    timestamp: event.timestamp,
    reason: event.metadata?.reason ? String(event.metadata.reason) : undefined,
  }));
}

function mapActionToTimelineType(action: string): SessionTimelineEvent["type"] {
  if (action.includes("draft")) return "draft-saved";
  if (action.includes("submitted")) return "submitted";
  if (action.includes("approved")) return "approved";
  if (action.includes("rejected")) return "rejected";
  if (action.includes("created")) return "draft-created";
  if (action.includes("updated")) return "draft-saved";
  return "draft-saved";
}

function mapActionToAuditAction(action: string): AuditTrailEntry["action"] {
  if (action.includes("draft")) return "save-draft";
  if (action.includes("submitted")) return "submit";
  if (action.includes("approved")) return "approve";
  if (action.includes("rejected")) return "reject";
  if (action.includes("created")) return "create";
  return "save-draft";
}
