import { MemoryRepository } from "@/lib/core/repository/memory-repository";
import type { EventJournalEntry } from "@/features/platform-runtime/event-journal/types/event-journal-entry";

let repositoryInstance: MemoryRepository<EventJournalEntry> | null = null;

export function getEventJournalRepository(): MemoryRepository<EventJournalEntry> {
  if (!repositoryInstance) {
    repositoryInstance = new MemoryRepository<EventJournalEntry>();
  }

  return repositoryInstance;
}
