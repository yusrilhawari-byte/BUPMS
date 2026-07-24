import type { Identifier, Timestamp } from "@/lib/core/types/common";

/** Persisted domain event record in the event journal. */
export type EventJournalEntry = {
  id: Identifier;
  eventId: Identifier;
  eventType: string;
  aggregateType: string;
  aggregateId: Identifier;
  actorId: Identifier;
  timestamp: Timestamp;
  payload: Record<string, unknown>;
  version: number;
};

export type AggregateStreamVersion = {
  aggregateId: Identifier;
  version: number;
};
