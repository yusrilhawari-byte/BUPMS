import type { DomainEvent } from "@/lib/core/domain/domain-event";
import {
  DraftSavedEvent,
  LogsheetSubmittedEvent,
  SessionApprovedEvent,
  SessionCreatedEvent,
  SessionRejectedEvent,
  SessionUpdatedEvent,
} from "@/features/platform-integration/events/platform-events";
import type { EventJournalEntry } from "@/features/platform-runtime/event-journal/types/event-journal-entry";

function serializePayload(event: DomainEvent): Record<string, unknown> {
  const record: Record<string, unknown> = {
    eventName: event.eventName,
    aggregateId: event.aggregateId,
  };

  if (event instanceof DraftSavedEvent) {
    record.logsheetId = event.logsheetId;
    record.templateId = event.templateId;
    record.actorId = event.actorId;
    record.actorName = event.actorName;
  } else if (event instanceof LogsheetSubmittedEvent) {
    record.logsheetId = event.logsheetId;
    record.templateId = event.templateId;
    record.operatorId = event.operatorId;
    record.operatorName = event.operatorName;
    record.plantId = event.plantId;
    record.areaId = event.areaId;
    record.shiftId = event.shiftId;
    record.submittedAt = event.submittedAt;
  } else if (event instanceof SessionCreatedEvent) {
    record.sessionId = event.sessionId;
    record.operatorId = event.operatorId;
  } else if (event instanceof SessionUpdatedEvent) {
    record.sessionId = event.sessionId;
    record.operatorId = event.operatorId;
  } else if (event instanceof SessionApprovedEvent) {
    record.sessionId = event.sessionId;
    record.approverId = event.approverId;
  } else if (event instanceof SessionRejectedEvent) {
    record.sessionId = event.sessionId;
    record.approverId = event.approverId;
    record.reason = event.reason;
  }

  return record;
}

function resolveAggregateType(event: DomainEvent): string {
  if (event instanceof DraftSavedEvent || event instanceof LogsheetSubmittedEvent) {
    return "logsheet";
  }

  return "engineering-session";
}

function resolveActorId(event: DomainEvent): string {
  if (event instanceof DraftSavedEvent) {
    return event.actorId;
  }

  if (event instanceof LogsheetSubmittedEvent) {
    return event.operatorId;
  }

  if (event instanceof SessionCreatedEvent || event instanceof SessionUpdatedEvent) {
    return event.operatorId;
  }

  if (event instanceof SessionApprovedEvent || event instanceof SessionRejectedEvent) {
    return event.approverId;
  }

  return "system";
}

export function mapDomainEventToJournalEntry(
  event: DomainEvent,
  version: number
): EventJournalEntry {
  return {
    id: event.id,
    eventId: event.id,
    eventType: event.eventName,
    aggregateType: resolveAggregateType(event),
    aggregateId: event.aggregateId,
    actorId: resolveActorId(event),
    timestamp: event.occurredAt,
    payload: serializePayload(event),
    version,
  };
}
