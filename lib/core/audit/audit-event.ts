import type { Dictionary, Identifier, Timestamp } from "@/lib/core/types/common";
import { generateId } from "@/lib/core/utils/id";

/**
 * Immutable audit event record for cross-engine traceability.
 */
export type AuditEvent = {
  id: Identifier;
  timestamp: Timestamp;
  actor: string;
  action: string;
  resource: string;
  resourceId: Identifier;
  metadata?: Dictionary<unknown>;
};

type CreateAuditEventInput = Omit<AuditEvent, "id" | "timestamp"> & {
  id?: Identifier;
  timestamp?: Timestamp;
};

/**
 * Creates an audit event with generated id and timestamp when omitted.
 */
export function createAuditEvent(input: CreateAuditEventInput): AuditEvent {
  return {
    id: input.id ?? generateId("audit"),
    timestamp: input.timestamp ?? new Date().toISOString(),
    actor: input.actor,
    action: input.action,
    resource: input.resource,
    resourceId: input.resourceId,
    metadata: input.metadata,
  };
}
