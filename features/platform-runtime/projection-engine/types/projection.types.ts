import type { DomainEvent } from "@/lib/core/domain/domain-event";
import type { Timestamp } from "@/lib/core/types/common";

export type ProjectionStatus = "idle" | "active" | "error";

export type ProjectionState = {
  name: string;
  status: ProjectionStatus;
  lastAppliedAt: Timestamp | null;
  version: number;
  lastEventType: string | null;
};

export interface Projection {
  readonly name: string;
  apply(event: DomainEvent): void;
  bootstrap?(): void;
  getState(): ProjectionState;
}
