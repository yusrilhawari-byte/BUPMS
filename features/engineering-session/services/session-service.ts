import { getSessionRepository } from "@/features/engineering-session/repository/mock-session-repository";
import type {
  CreateSessionInput,
  EngineeringSession,
  SessionListFilter,
  SessionListSort,
} from "@/features/engineering-session/types";
import { createEmptySession } from "@/features/engineering-session/repository/mock-session-repository";

export class SessionService {
  private readonly repo = getSessionRepository();

  list(filter?: SessionListFilter, sort: SessionListSort = "updated-desc"): EngineeringSession[] {
    let sessions = this.repo.findAll();

    if (filter?.status && filter.status !== "all") {
      sessions = sessions.filter((s) => s.status === filter.status);
    }
    if (filter?.boilerId) {
      sessions = sessions.filter((s) => s.boilerId === filter.boilerId);
    }
    if (filter?.shift) {
      sessions = sessions.filter((s) => s.shift === filter.shift);
    }
    if (filter?.query) {
      const q = filter.query.toLowerCase();
      sessions = sessions.filter(
        (s) =>
          s.id.toLowerCase().includes(q) ||
          s.boiler.toLowerCase().includes(q) ||
          s.operator.toLowerCase().includes(q) ||
          s.supervisor.toLowerCase().includes(q)
      );
    }

    sessions.sort((a, b) => {
      switch (sort) {
        case "updated-asc":
          return a.updatedAt.localeCompare(b.updatedAt);
        case "created-desc":
          return b.createdAt.localeCompare(a.createdAt);
        case "status":
          return a.status.localeCompare(b.status);
        case "updated-desc":
        default:
          return b.updatedAt.localeCompare(a.updatedAt);
      }
    });

    return sessions;
  }

  getById(id: string): EngineeringSession | null {
    return this.repo.findById(id);
  }

  create(input: CreateSessionInput): EngineeringSession {
    const session = createEmptySession(input);
    return this.repo.save(session);
  }

  persist(session: EngineeringSession): EngineeringSession {
    return this.repo.save({ ...session, updatedAt: new Date().toISOString() });
  }
}

export const sessionService = new SessionService();
