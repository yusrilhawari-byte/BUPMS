import {
  DEFAULT_AREA_ID,
  DEFAULT_PLANT_ID,
  DEFAULT_SHIFT_ID,
  DEMO_CURRENT_USER_ID,
} from "@/features/identity";
import { resolveShiftLabel } from "@/features/identity/seeds/identity-seed";
import { authenticationService } from "@/features/identity/services/authentication-service";
import { getIdentityStore } from "@/features/identity/repository/identity-store";
import { DEMO_SUPERVISOR } from "@/features/engineering-session/constants/session-config";
import { createSession } from "@/features/engineering-session/application/create-session";
import { sessionService } from "@/features/engineering-session/services/session-service";
import type { EngineeringSession } from "@/features/engineering-session/types";
import type { LogsheetSubmittedEvent } from "@/features/platform-integration/events/platform-events";
import { platformEventPublisher } from "@/features/platform-integration/services/platform-event-publisher";

function resolveOperatorContext(operatorId?: string) {
  const store = getIdentityStore();
  const user =
    (operatorId ? store.users.findById(operatorId) : null) ??
    authenticationService.currentUser() ??
    store.users.findById(DEMO_CURRENT_USER_ID);

  if (!user) {
    return {
      operatorId: DEMO_CURRENT_USER_ID,
      operatorName: "Operator — Shift A",
      plantId: DEFAULT_PLANT_ID,
      areaId: DEFAULT_AREA_ID,
      shiftId: DEFAULT_SHIFT_ID,
      plant: "Plant A — Utility Boiler House",
      area: "Boiler House",
      shift: "Day Shift A",
    };
  }

  const plant = store.plants.findById(user.defaultPlantId);
  const area = store.areas.findById(user.defaultAreaId);
  const shift = store.shifts.findById(user.defaultShiftId);

  return {
    operatorId: user.id,
    operatorName: user.fullName,
    plantId: user.defaultPlantId,
    areaId: user.defaultAreaId,
    shiftId: user.defaultShiftId,
    plant: plant?.name ?? "Plant A — Utility Boiler House",
    area: area?.name ?? "Boiler House",
    shift: shift?.name ?? resolveShiftLabel(user.defaultShiftId),
  };
}

function findActiveSession(operatorName: string, plantId: string): EngineeringSession | null {
  return (
    sessionService
      .list(undefined, "updated-desc")
      .find(
        (session) =>
          session.operator === operatorName &&
          session.plantId === plantId &&
          (session.status === "draft" || session.status === "submitted")
      ) ?? null
  );
}

function upsertSessionFromLogsheet(event: LogsheetSubmittedEvent): EngineeringSession {
  const existing = findActiveSession(event.operatorName, event.plantId);

  if (existing) {
    const now = event.submittedAt;
    const updated: EngineeringSession = {
      ...existing,
      status: "submitted",
      updatedAt: now,
      submittedAt: now,
      logsheetId: event.logsheetId,
      templateId: event.templateId,
      rejectionReason: undefined,
      content: {
        ...existing.content,
        logsheet: {
          templateId: event.templateId,
          values: event.values,
          lastSavedAt: now,
        },
      },
    };

    const saved = sessionService.persist(updated);
    platformEventPublisher.publishSessionUpdated(saved.id, event.operatorId);
    return saved;
  }

  const created = createSession({
    plant: event.plant,
    area: event.area,
    boiler: String(event.values["boiler-unit"] ?? "Boiler B"),
    boilerId: "BLR-B-002",
    shift: event.shift,
    operator: event.operatorName,
    supervisor: DEMO_SUPERVISOR,
    plantId: event.plantId,
    areaId: event.areaId,
    shiftId: event.shiftId,
    logsheetId: event.logsheetId,
    templateId: event.templateId,
  });

  if (!created.success || !created.data) {
    throw new Error(created.message);
  }

  const now = event.submittedAt;
  const submitted: EngineeringSession = {
    ...created.data,
    status: "submitted",
    updatedAt: now,
    submittedAt: now,
    logsheetId: event.logsheetId,
    templateId: event.templateId,
    content: {
      ...created.data.content,
      logsheet: {
        templateId: event.templateId,
        values: event.values,
        lastSavedAt: now,
      },
    },
  };

  const saved = sessionService.persist(submitted);
  platformEventPublisher.publishSessionUpdated(saved.id, event.operatorId);
  return saved;
}

export function handleLogsheetSubmitted(event: LogsheetSubmittedEvent): void {
  upsertSessionFromLogsheet(event);
}

export function buildLogsheetSubmittedContext(operatorId?: string) {
  return resolveOperatorContext(operatorId);
}

export { resolveOperatorContext };
