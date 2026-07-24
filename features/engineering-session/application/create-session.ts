import {
  DEFAULT_AREA,
  DEFAULT_AREA_ID,
  DEFAULT_PLANT,
  DEFAULT_PLANT_ID,
  DEFAULT_SHIFT_ID,
  DEMO_OPERATOR,
  DEMO_SUPERVISOR,
} from "@/features/engineering-session/constants/session-config";
import { sessionService } from "@/features/engineering-session/services/session-service";
import { platformEventPublisher } from "@/features/platform-integration/services/platform-event-publisher";
import type {
  ApplicationResult,
  CreateSessionInput,
  EngineeringSession,
} from "@/features/engineering-session/types";

export function createSession(
  input?: Partial<CreateSessionInput>
): ApplicationResult<EngineeringSession> {
  try {
    const session = sessionService.create({
      plant: input?.plant ?? DEFAULT_PLANT,
      area: input?.area ?? DEFAULT_AREA,
      boiler: input?.boiler ?? "Boiler B",
      boilerId: input?.boilerId ?? "BLR-B-002",
      shift: input?.shift ?? "Day Shift A",
      operator: input?.operator ?? DEMO_OPERATOR,
      supervisor: input?.supervisor ?? DEMO_SUPERVISOR,
      plantId: input?.plantId ?? DEFAULT_PLANT_ID,
      areaId: input?.areaId ?? DEFAULT_AREA_ID,
      shiftId: input?.shiftId ?? DEFAULT_SHIFT_ID,
      logsheetId: input?.logsheetId,
      templateId: input?.templateId,
    });

    platformEventPublisher.publishSessionCreated(session.id, input?.operator ?? DEMO_OPERATOR);

    return {
      success: true,
      data: session,
      message: "Engineering session created.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to create session.",
    };
  }
}
