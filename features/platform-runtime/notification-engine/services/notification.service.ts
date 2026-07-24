import { MemoryRepository } from "@/lib/core/repository/memory-repository";
import { generateId } from "@/lib/core/utils/id";
import type { DomainEvent } from "@/lib/core/domain/domain-event";
import {
  SessionApprovedEvent,
  SessionRejectedEvent,
} from "@/features/platform-integration/events/platform-events";
import type { NotificationRecord } from "@/features/platform-runtime/notification-engine/types/notification.types";

/**
 * Runtime notification store — subscribes to domain events, no UI.
 */
export class NotificationService {
  private readonly repository = new MemoryRepository<NotificationRecord>();

  handleEvent(event: DomainEvent): void {
    if (event instanceof SessionApprovedEvent) {
      this.create({
        eventType: event.eventName,
        title: "Session Approved",
        message: `Engineering session ${event.sessionId} has been approved.`,
        recipientId: event.approverId,
        priority: "normal",
      });
      return;
    }

    if (event instanceof SessionRejectedEvent) {
      this.create({
        eventType: event.eventName,
        title: "Session Rejected",
        message: `Engineering session ${event.sessionId} was rejected: ${event.reason}`,
        recipientId: event.approverId,
        priority: "high",
      });
    }
  }

  create(input: Omit<NotificationRecord, "id" | "createdAt" | "read">): NotificationRecord {
    const record: NotificationRecord = {
      id: generateId("notification"),
      ...input,
      createdAt: new Date().toISOString(),
      read: false,
    };

    this.repository.create(record);
    return record;
  }

  list(limit = 50): NotificationRecord[] {
    return this.repository
      .findAll()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, limit);
  }

  listUnread(): NotificationRecord[] {
    return this.repository.findAll().filter((record) => !record.read);
  }

  count(): number {
    return this.repository.count();
  }

  markRead(id: string): void {
    const record = this.repository.findById(id);
    if (!record) return;

    this.repository.update({ ...record, read: true });
  }
}

export const notificationService = new NotificationService();
