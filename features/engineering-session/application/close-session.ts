import { approvalService } from "@/features/engineering-session/services/approval-service";
import { sessionService } from "@/features/engineering-session/services/session-service";
import type {
  ApplicationResult,
  CloseSessionInput,
  EngineeringSession,
} from "@/features/engineering-session/types";
import { DEMO_CURRENT_USER_ID } from "@/features/identity";
import { platformEventPublisher } from "@/features/platform-integration/services/platform-event-publisher";
import { sessionAuthorizationService } from "@/features/platform-integration/services/session-authorization.service";

export function closeSession(
  input: CloseSessionInput & { userId?: string }
): ApplicationResult<EngineeringSession> {
  const userId = input.userId ?? DEMO_CURRENT_USER_ID;

  if (!sessionAuthorizationService.canClose(userId)) {
    return { success: false, message: "Unauthorized — close permission required." };
  }

  const session = sessionService.getById(input.sessionId);

  if (!session) {
    return { success: false, message: "Session not found." };
  }

  try {
    const closed = approvalService.close(session, input.actor, input.reason);
    const saved = sessionService.persist(closed);
    platformEventPublisher.publishSessionUpdated(saved.id, userId);

    return {
      success: true,
      data: saved,
      message: "Session closed.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Close failed.",
    };
  }
}
