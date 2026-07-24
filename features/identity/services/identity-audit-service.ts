import { IDENTITY_EVENT_NAMES } from "@/features/identity/constants/identity-config";
import type { IdentityDomainEvent } from "@/features/identity/domain/identity-events";
import { createAuditEvent } from "@/lib/core/audit/audit-event";
import type { AuditEvent } from "@/lib/core/audit/audit-event";
import { EventPublisher, memoryEventBus } from "@/lib/core/domain/domain-events";
import type { DomainEvent } from "@/lib/core/domain/domain-event";
import { SYSTEM_ACTOR_ID } from "@/features/identity/constants/identity-config";

const auditEvents: AuditEvent[] = [];

/**
 * Publishes identity domain events and records audit trail entries.
 */
export class IdentityAuditService {
  private readonly publisher = new EventPublisher(memoryEventBus);

  constructor() {
    Object.values(IDENTITY_EVENT_NAMES).forEach((eventName) => {
      memoryEventBus.subscribe(eventName, (event) => {
        this.recordFromDomainEvent(event as IdentityDomainEvent);
      });
    });
  }

  publish(event: DomainEvent): void {
    this.publisher.publish(event);
  }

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

    auditEvents.unshift(auditEvent);
    return auditEvent;
  }

  list(limit = 50): AuditEvent[] {
    return auditEvents.slice(0, limit);
  }

  private recordFromDomainEvent(event: IdentityDomainEvent): void {
    this.record(
      event.eventName,
      "identity",
      event.aggregateId,
      event.actorId ?? SYSTEM_ACTOR_ID,
      {
        eventId: event.id,
        occurredAt: event.occurredAt,
      }
    );
  }
}

export const identityAuditService = new IdentityAuditService();
