import { sessionService } from "@/features/engineering-session/services/session-service";
import type {
  EngineeringSession,
  RecentActivityItem,
  SessionHistoryResult,
  SessionListFilter,
  SessionListSort,
} from "@/features/engineering-session/types";

export class HistoryService {
  loadHistory(
    filter?: SessionListFilter,
    sort: SessionListSort = "updated-desc"
  ): SessionHistoryResult {
    const sessions = sessionService.list(filter, sort);
    return { sessions, total: sessions.length };
  }

  getRecentActivity(limit = 10): RecentActivityItem[] {
    const sessions = sessionService.list(undefined, "updated-desc");
    const events = sessions.flatMap((session) =>
      session.content.timeline.map((event) => ({
        sessionId: session.id,
        boiler: session.boiler,
        event: event.label,
        timestamp: event.timestamp,
        actor: event.actor,
      }))
    );

    return events
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
      .slice(0, limit);
  }

  getAuditTrail(session: EngineeringSession) {
    return session.auditTrail.sort((a, b) =>
      b.timestamp.localeCompare(a.timestamp)
    );
  }
}

export const historyService = new HistoryService();
