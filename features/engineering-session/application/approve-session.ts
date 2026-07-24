import { approvalService } from "@/features/engineering-session/services/approval-service";
import { sessionService } from "@/features/engineering-session/services/session-service";
import type {
  ApplicationResult,
  ApprovalInput,
  EngineeringSession,
} from "@/features/engineering-session/types";
import { platformEventPublisher } from "@/features/platform-integration/services/platform-event-publisher";
import { sessionAuthorizationService } from "@/features/platform-integration/services/session-authorization.service";
import { DEMO_CURRENT_USER_ID } from "@/features/identity";

export function approveSession(
  input: ApprovalInput & { userId?: string }
): ApplicationResult<EngineeringSession> {
  const userId = input.userId ?? DEMO_CURRENT_USER_ID;

  if (!sessionAuthorizationService.canApprove(userId)) {
    return { success: false, message: "Unauthorized — approve permission required." };
  }

  const session = sessionService.getById(input.sessionId);

  if (!session) {
    return { success: false, message: "Session not found." };
  }

  try {
    const approved = approvalService.approve(session, input.actor, input.reason);
    const saved = sessionService.persist(approved);
    platformEventPublisher.publishSessionApproved(saved.id, userId);

    return {
      success: true,
      data: saved,
      message: "Session approved and locked.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Approval failed.",
    };
  }
}
