import type { Identifier, Timestamp } from "@/lib/core/types/common";
import { generateId } from "@/lib/core/utils/id";

/**
 * Base domain event contract for aggregate lifecycle notifications.
 */
export abstract class DomainEvent {
  readonly id: Identifier;

  readonly occurredAt: Timestamp;

  readonly aggregateId: Identifier;

  readonly eventName: string;

  protected constructor(aggregateId: Identifier, eventName: string, id?: Identifier, occurredAt?: Timestamp) {
    this.id = id ?? generateId("event");
    this.occurredAt = occurredAt ?? new Date().toISOString();
    this.aggregateId = aggregateId;
    this.eventName = eventName;
  }
}
