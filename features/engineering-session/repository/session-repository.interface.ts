import type { EngineeringSession } from "@/features/engineering-session/types";

export interface SessionRepository {
  findAll(): EngineeringSession[];
  findById(id: string): EngineeringSession | null;
  save(session: EngineeringSession): EngineeringSession;
  delete(id: string): void;
}
