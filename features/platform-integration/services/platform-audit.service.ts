import { createAuditEvent } from "@/lib/core/audit/audit-event";
import type { AuditEvent } from "@/lib/core/audit/audit-event";
import { PLATFORM_EVENT_NAMES } from "@/features/platform-integration/events/platform-events";
import type { DomainEvent } from "@/lib/core/domain/domain-event";
import {
  DraftSavedEvent,
  LogsheetSubmittedEvent,
  SessionApprovedEvent,
  SessionCreatedEvent,
  SessionRejectedEvent,
  SessionUpdatedEvent,
} from "@/features/platform-integration/events/platform-events";

const auditStore: AuditEvent[] = [];

const ACTION_LABELS: Record<string, string> = {
  [PLATFORM_EVENT_NAMES.draftSaved]: "Draft Saved",
  [PLATFORM_EVENT_NAMES.logsheetSubmitted]: "Logsheet Submitted",
  [PLATFORM_EVENT_NAMES.sessionCreated]: "Session Created",
  [PLATFORM_EVENT_NAMES.sessionUpdated]: "Session Updated",
  [PLATFORM_EVENT_NAMES.sessionApproved]: "Session Approved",
  [PLATFORM_EVENT_NAMES.sessionRejected]: "Session Rejected",
};

/**
 * Central platform audit store consumed by Engineering Session timeline.
 */
export class PlatformAuditService {
  record(
    action: string,
    resource: string,
    resourceId: string,
    actor: string,
    metadata?: Record<string, unknown>
  ): AuditEvent {
    const auditEvent = createAuditEvent({
      actor,
      action,
      resource,
      resourceId,
      metadata,
    });

    auditStore.unshift(auditEvent);
    return auditEvent;
  }

  recordFromDomainEvent(event: DomainEvent, actor: string, resourceId: string): AuditEvent {
    return this.record(event.eventName, "engineering-session", resourceId, actor, {
      eventId: event.id,
      occurredAt: event.occurredAt,
      label: ACTION_LABELS[event.eventName] ?? event.eventName,
    });
  }

  list(limit = 100): AuditEvent[] {
    return auditStore.slice(0, limit);
  }

  listByResourceId(resourceId: string): AuditEvent[] {
    return auditStore.filter((event) => event.resourceId === resourceId);
  }

  listByResourceIds(resourceIds: string[]): AuditEvent[] {
    const idSet = new Set(resourceIds);
    return auditStore.filter((event) => idSet.has(event.resourceId));
  }

  toTimelineLabel(action: string): string {
    return ACTION_LABELS[action] ?? action;
  }
}

export const platformAuditService = new PlatformAuditService();

export function mapDomainEventToAudit(event: DomainEvent): void {
  if (event instanceof DraftSavedEvent) {
    platformAuditService.recordFromDomainEvent(event, event.actorName, event.logsheetId);
    return;
  }

  if (event instanceof LogsheetSubmittedEvent) {
    platformAuditService.recordFromDomainEvent(event, event.operatorName, event.logsheetId);
    return;
  }

  if (event instanceof SessionCreatedEvent) {
    platformAuditService.recordFromDomainEvent(event, event.operatorId, event.sessionId);
    return;
  }

  if (event instanceof SessionUpdatedEvent) {
    platformAuditService.recordFromDomainEvent(event, event.operatorId, event.sessionId);
    return;
  }

  if (event instanceof SessionApprovedEvent) {
    platformAuditService.recordFromDomainEvent(event, event.approverId, event.sessionId);
    return;
  }

  if (event instanceof SessionRejectedEvent) {
    platformAuditService.record(
      event.eventName,
      "engineering-session",
      event.sessionId,
      event.approverId,
      {
        eventId: event.id,
        occurredAt: event.occurredAt,
        label: ACTION_LABELS[event.eventName] ?? event.eventName,
        reason: event.reason,
      }
    );
    return;
  }
}
