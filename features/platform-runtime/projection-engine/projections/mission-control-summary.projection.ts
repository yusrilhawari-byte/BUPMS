import type { EngineeringSession } from "@/features/engineering-session/types";
import { sessionService } from "@/features/engineering-session/services/session-service";
import type { DomainEvent } from "@/lib/core/domain/domain-event";
import {
  SessionApprovedEvent,
  SessionCreatedEvent,
  SessionRejectedEvent,
  SessionUpdatedEvent,
} from "@/features/platform-integration/events/platform-events";
import type { Projection, ProjectionState } from "@/features/platform-runtime/projection-engine/types/projection.types";
import { getReadModelRepository } from "@/features/platform-runtime/read-model/repository/read-model.repository";
import {
  MISSION_CONTROL_SUMMARY_READ_MODEL_ID,
  type MissionControlSummaryReadModel,
  type SessionSummaryItem,
} from "@/features/platform-runtime/read-model/types/mission-control-summary.read-model";

function toSummaryItem(session: EngineeringSession): SessionSummaryItem {
  return {
    id: session.id,
    boiler: session.boiler,
    status:
      session.status === "draft" && session.rejectionReason
        ? "rejected"
        : session.status,
    operator: session.operator,
    updatedAt: session.updatedAt,
  };
}

function buildCounts(sessions: Record<string, SessionSummaryItem>) {
  const counts = { draft: 0, submitted: 0, approved: 0, rejected: 0, closed: 0, total: 0 };

  for (const item of Object.values(sessions)) {
    counts.total += 1;

    if (item.status === "rejected") {
      counts.rejected += 1;
    } else if (item.status === "draft") {
      counts.draft += 1;
    } else if (item.status === "submitted") {
      counts.submitted += 1;
    } else if (item.status === "approved") {
      counts.approved += 1;
    } else if (item.status === "closed") {
      counts.closed += 1;
    }
  }

  return counts;
}

function buildRecentSessions(sessions: Record<string, SessionSummaryItem>): SessionSummaryItem[] {
  return Object.values(sessions)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);
}

/**
 * Builds Mission Control session summary read model from session lifecycle events.
 */
export class MissionControlSummaryProjection implements Projection {
  readonly name = "mission-control-summary";

  private version = 0;

  private lastAppliedAt: string | null = null;

  private lastEventType: string | null = null;

  private status: ProjectionState["status"] = "idle";

  private readonly readModelRepo = getReadModelRepository();

  bootstrap(): void {
    const sessions = sessionService.list(undefined, "updated-desc");
    const sessionMap: Record<string, SessionSummaryItem> = {};

    for (const session of sessions) {
      sessionMap[session.id] = toSummaryItem(session);
    }

    this.persistReadModel(sessionMap, "bootstrap");
    this.status = "active";
  }

  apply(event: DomainEvent): void {
    if (
      !(event instanceof SessionCreatedEvent) &&
      !(event instanceof SessionUpdatedEvent) &&
      !(event instanceof SessionApprovedEvent) &&
      !(event instanceof SessionRejectedEvent)
    ) {
      return;
    }

    const sessionId =
      event instanceof SessionCreatedEvent
        ? event.sessionId
        : event instanceof SessionUpdatedEvent
          ? event.sessionId
          : event instanceof SessionApprovedEvent
            ? event.sessionId
            : event.sessionId;

    const session = sessionService.getById(sessionId);
    if (!session) return;

    const current = this.getOrCreateReadModel();
    const sessions = { ...current.sessions, [sessionId]: toSummaryItem(session) };
    this.persistReadModel(sessions, event.eventName);
  }

  getState(): ProjectionState {
    return {
      name: this.name,
      status: this.status,
      lastAppliedAt: this.lastAppliedAt,
      version: this.version,
      lastEventType: this.lastEventType,
    };
  }

  getReadModel(): MissionControlSummaryReadModel {
    return this.getOrCreateReadModel();
  }

  private getOrCreateReadModel(): MissionControlSummaryReadModel {
    const existing = this.readModelRepo.findById(MISSION_CONTROL_SUMMARY_READ_MODEL_ID);
    if (existing && existing.id === MISSION_CONTROL_SUMMARY_READ_MODEL_ID) {
      return existing as MissionControlSummaryReadModel;
    }

    const empty: MissionControlSummaryReadModel = {
      id: MISSION_CONTROL_SUMMARY_READ_MODEL_ID,
      draft: 0,
      submitted: 0,
      approved: 0,
      rejected: 0,
      closed: 0,
      total: 0,
      sessions: {},
      recentSessions: [],
      lastProjectedAt: new Date().toISOString(),
      version: 0,
    };

    this.readModelRepo.create(empty);
    return empty;
  }

  private persistReadModel(
    sessions: Record<string, SessionSummaryItem>,
    eventType: string
  ): void {
    const counts = buildCounts(sessions);
    const now = new Date().toISOString();
    this.version += 1;
    this.lastAppliedAt = now;
    this.lastEventType = eventType;
    this.status = "active";

    const readModel: MissionControlSummaryReadModel = {
      id: MISSION_CONTROL_SUMMARY_READ_MODEL_ID,
      ...counts,
      sessions,
      recentSessions: buildRecentSessions(sessions),
      lastProjectedAt: now,
      version: this.version,
    };

    if (this.readModelRepo.exists(MISSION_CONTROL_SUMMARY_READ_MODEL_ID)) {
      this.readModelRepo.update(readModel);
    } else {
      this.readModelRepo.create(readModel);
    }
  }
}

export const missionControlSummaryProjection = new MissionControlSummaryProjection();
