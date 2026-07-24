import { EventPublisher, memoryEventBus } from "@/lib/core/domain/domain-events";
import {
  DraftSavedEvent,
  LogsheetSubmittedEvent,
  SessionApprovedEvent,
  SessionCreatedEvent,
  SessionRejectedEvent,
  SessionUpdatedEvent,
} from "@/features/platform-integration/events/platform-events";
import { mapDomainEventToAudit } from "@/features/platform-integration/services/platform-audit.service";
import { eventJournalService } from "@/features/platform-runtime/event-journal/services/event-journal.service";

/**
 * Publishes platform domain events, persists to journal, and records audit entries.
 */
class PlatformEventPublisher {
  private readonly publisher = new EventPublisher(memoryEventBus);

  publish(event: Parameters<typeof mapDomainEventToAudit>[0]): void {
    eventJournalService.append(event);
    mapDomainEventToAudit(event);
    this.publisher.publish(event);
  }

  publishDraftSaved(input: {
    logsheetId: string;
    templateId: string;
    actorId: string;
    actorName: string;
  }): void {
    this.publish(
      new DraftSavedEvent(input.logsheetId, input.templateId, input.actorId, input.actorName)
    );
  }

  publishLogsheetSubmitted(input: ConstructorParameters<typeof LogsheetSubmittedEvent>[0]): void {
    this.publish(new LogsheetSubmittedEvent(input));
  }

  publishSessionCreated(sessionId: string, operatorId: string): void {
    this.publish(new SessionCreatedEvent(sessionId, operatorId));
  }

  publishSessionUpdated(sessionId: string, operatorId: string): void {
    this.publish(new SessionUpdatedEvent(sessionId, operatorId));
  }

  publishSessionApproved(sessionId: string, approverId: string): void {
    this.publish(new SessionApprovedEvent(sessionId, approverId));
  }

  publishSessionRejected(sessionId: string, approverId: string, reason: string): void {
    this.publish(new SessionRejectedEvent(sessionId, approverId, reason));
  }
}

export const platformEventPublisher = new PlatformEventPublisher();

export { memoryEventBus as platformEventBus };
