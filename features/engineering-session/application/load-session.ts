import { sessionService } from "@/features/engineering-session/services/session-service";
import type {
  ApplicationResult,
  EngineeringSession,
} from "@/features/engineering-session/types";

export function loadSession(sessionId: string): ApplicationResult<EngineeringSession> {
  const session = sessionService.getById(sessionId);

  if (!session) {
    return {
      success: false,
      message: `Session ${sessionId} not found.`,
    };
  }

  return {
    success: true,
    data: session,
    message: "Session loaded.",
  };
}

export function loadCurrentSession(): ApplicationResult<EngineeringSession | null> {
  const sessions = sessionService.list({ status: "draft" }, "updated-desc");
  const active = sessions[0] ?? sessionService.list(undefined, "updated-desc")[0] ?? null;

  return {
    success: true,
    data: active,
    message: active ? "Current session resolved." : "No active session.",
  };
}
