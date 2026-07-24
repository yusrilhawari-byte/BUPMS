import { validateLogsheet } from "@/features/digital-logsheet/validation";
import { BOILER_DAILY_LOGSHEET_TEMPLATE } from "@/features/digital-logsheet/templates";
import { sessionService } from "@/features/engineering-session/services/session-service";
import type {
  ApplicationResult,
  EngineeringSession,
  SubmitLogsheetInput,
} from "@/features/engineering-session/types";
import { canSubmitSession } from "@/features/engineering-session/utils/session-utils";
import { platformEventPublisher } from "@/features/platform-integration/services/platform-event-publisher";
import { sessionAuthorizationService } from "@/features/platform-integration/services/session-authorization.service";
import { DEMO_CURRENT_USER_ID } from "@/features/identity";

export function submitLogsheet(
  input: SubmitLogsheetInput & { userId?: string }
): ApplicationResult<EngineeringSession> {
  const userId = input.userId ?? DEMO_CURRENT_USER_ID;

  if (!sessionAuthorizationService.canSubmit(userId)) {
    return { success: false, message: "Unauthorized — submit permission required." };
  }

  const session = sessionService.getById(input.sessionId);

  if (!session) {
    return { success: false, message: "Session not found." };
  }

  if (!canSubmitSession(session)) {
    return { success: false, message: "Session cannot be submitted in current status." };
  }

  const validation = validateLogsheet(
    BOILER_DAILY_LOGSHEET_TEMPLATE,
    input.logsheetValues
  );

  if (!validation.isValid) {
    return {
      success: false,
      message: `Logsheet validation failed — ${validation.errors.length} error(s).`,
    };
  }

  const now = new Date().toISOString();

  const updated: EngineeringSession = {
    ...session,
    status: "submitted",
    updatedAt: now,
    submittedAt: now,
    rejectionReason: undefined,
    templateId: BOILER_DAILY_LOGSHEET_TEMPLATE.id,
    content: {
      ...session.content,
      logsheet: {
        templateId: BOILER_DAILY_LOGSHEET_TEMPLATE.id,
        values: input.logsheetValues,
        lastSavedAt: now,
      },
    },
  };

  const saved = sessionService.persist(updated);
  platformEventPublisher.publishSessionUpdated(saved.id, userId);

  return {
    success: true,
    data: saved,
    message: "Session submitted for supervisor approval.",
  };
}
