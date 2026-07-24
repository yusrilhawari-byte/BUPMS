import type { DomainEvent } from "@/lib/core/domain/domain-event";
import { ok, type Result } from "@/lib/core/application/result";
import type { Identifier } from "@/lib/core/types/common";
import { getEventJournalRepository } from "@/features/platform-runtime/event-journal/repository/event-journal.repository";
import type { EventJournalEntry } from "@/features/platform-runtime/event-journal/types/event-journal-entry";
import { mapDomainEventToJournalEntry } from "@/features/platform-runtime/event-journal/utils/domain-event-mapper";

/**
 * Append-only event journal backed by MemoryRepository.
 */
export class EventJournalService {
  private readonly repository = getEventJournalRepository();

  private readonly aggregateVersions = new Map<Identifier, number>();

  append(event: DomainEvent): Result<EventJournalEntry> {
    const nextVersion = (this.aggregateVersions.get(event.aggregateId) ?? 0) + 1;
    this.aggregateVersions.set(event.aggregateId, nextVersion);

    const entry = mapDomainEventToJournalEntry(event, nextVersion);
    this.repository.create(entry);

    return ok(entry, "Event appended to journal.");
  }

  list(limit = 100): EventJournalEntry[] {
    return this.repository
      .findAll()
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
      .slice(0, limit);
  }

  listByAggregateId(aggregateId: Identifier): EventJournalEntry[] {
    return this.repository
      .findAll()
      .filter((entry) => entry.aggregateId === aggregateId)
      .sort((a, b) => a.version - b.version);
  }

  count(): number {
    return this.repository.count();
  }

  countSince(since: string): number {
    return this.repository
      .findAll()
      .filter((entry) => entry.timestamp >= since).length;
  }

  getAggregateVersion(aggregateId: Identifier): number {
    return this.aggregateVersions.get(aggregateId) ?? 0;
  }

  replay(): EventJournalEntry[] {
    return this.repository
      .findAll()
      .sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  }
}

export const eventJournalService = new EventJournalService();
