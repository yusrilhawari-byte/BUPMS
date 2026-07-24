import { approvalService } from "@/features/engineering-session/services/approval-service";
import { sessionService } from "@/features/engineering-session/services/session-service";
import type {
  ApplicationResult,
  EngineeringSession,
  RejectInput,
} from "@/features/engineering-session/types";
import { platformEventPublisher } from "@/features/platform-integration/services/platform-event-publisher";
import { sessionAuthorizationService } from "@/features/platform-integration/services/session-authorization.service";
import { DEMO_CURRENT_USER_ID } from "@/features/identity";

export function rejectSession(
  input: RejectInput & { userId?: string }
): ApplicationResult<EngineeringSession> {
  const userId = input.userId ?? DEMO_CURRENT_USER_ID;

  if (!sessionAuthorizationService.canReject(userId)) {
    return { success: false, message: "Unauthorized — reject permission required." };
  }

  const session = sessionService.getById(input.sessionId);

  if (!session) {
    return { success: false, message: "Session not found." };
  }

  if (!input.reason.trim()) {
    return { success: false, message: "Rejection reason is required." };
  }

  try {
    const rejected = approvalService.reject(session, input.actor, input.reason);
    const saved = sessionService.persist(rejected);
    platformEventPublisher.publishSessionRejected(saved.id, userId, input.reason);

    return {
      success: true,
      data: saved,
      message: "Session rejected — returned to draft for operator edits.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Rejection failed.",
    };
  }
}
