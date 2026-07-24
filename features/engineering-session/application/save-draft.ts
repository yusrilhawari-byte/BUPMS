import { sessionService } from "@/features/engineering-session/services/session-service";
import type {
  ApplicationResult,
  EngineeringSession,
  SaveDraftInput,
} from "@/features/engineering-session/types";
import { canEditSession } from "@/features/engineering-session/utils/session-utils";
import { platformEventPublisher } from "@/features/platform-integration/services/platform-event-publisher";
import { sessionAuthorizationService } from "@/features/platform-integration/services/session-authorization.service";
import { DEMO_CURRENT_USER_ID } from "@/features/identity";

export function saveDraft(
  input: SaveDraftInput & { userId?: string }
): ApplicationResult<EngineeringSession> {
  const userId = input.userId ?? DEMO_CURRENT_USER_ID;

  if (!sessionAuthorizationService.canSaveDraft(userId)) {
    return { success: false, message: "Unauthorized — edit permission required." };
  }

  const session = sessionService.getById(input.sessionId);

  if (!session) {
    return { success: false, message: "Session not found." };
  }

  if (!canEditSession(session)) {
    return { success: false, message: "Session is locked — cannot save draft." };
  }

  const now = new Date().toISOString();

  const updated: EngineeringSession = {
    ...session,
    updatedAt: now,
    content: {
      ...session.content,
      logsheet: {
        templateId: session.content.logsheet?.templateId ?? "boiler-daily-logsheet",
        values: input.logsheetValues,
        lastSavedAt: now,
      },
      engineerNotes: input.operatorNotes ?? session.content.engineerNotes,
    },
  };

  const saved = sessionService.persist(updated);
  platformEventPublisher.publishSessionUpdated(saved.id, userId);

  return {
    success: true,
    data: saved,
    message: "Draft saved.",
  };
}
