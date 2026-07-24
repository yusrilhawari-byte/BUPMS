import type { DomainEvent } from "@/lib/core/domain/domain-event";

/** Handler invoked when a domain event is published. */
export type DomainEventHandler<E extends DomainEvent = DomainEvent> = (event: E) => void;

/**
 * In-memory event dispatcher for synchronous domain event handling.
 */
export class EventDispatcher {
  private readonly handlers = new Map<string, DomainEventHandler[]>();

  subscribe(eventName: string, handler: DomainEventHandler): () => void {
    const existing = this.handlers.get(eventName) ?? [];
    existing.push(handler);
    this.handlers.set(eventName, existing);

    return () => {
      const current = this.handlers.get(eventName) ?? [];
      this.handlers.set(
        eventName,
        current.filter((registered) => registered !== handler)
      );
    };
  }

  dispatch(event: DomainEvent): void {
    const handlers = this.handlers.get(event.eventName) ?? [];
    handlers.forEach((handler) => handler(event));
  }

  clear(eventName?: string): void {
    if (eventName) {
      this.handlers.delete(eventName);
      return;
    }

    this.handlers.clear();
  }
}

/**
 * Publishes domain events through a dispatcher.
 */
export class EventPublisher {
  constructor(private readonly dispatcher: EventDispatcher) {}

  publish(event: DomainEvent): void {
    this.dispatcher.dispatch(event);
  }
}

/**
 * Shared in-memory event bus for synchronous domain events.
 */
export class MemoryEventBus extends EventDispatcher {}

/** Global singleton event bus for lightweight cross-module wiring. */
export const memoryEventBus = new MemoryEventBus();
