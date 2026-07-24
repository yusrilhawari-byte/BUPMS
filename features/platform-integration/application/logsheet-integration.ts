import {
  buildLogsheetSubmittedContext,
} from "@/features/platform-integration/services/logsheet-session-bridge.service";
import { platformEventPublisher } from "@/features/platform-integration/services/platform-event-publisher";
import { initializePlatformIntegration } from "@/features/platform-integration/subscribers/platform-subscribers";
import { initializePlatformRuntime } from "@/features/platform-runtime/subscribers/runtime-subscribers";
import type { LogsheetValues } from "@/features/digital-logsheet/types";

function ensurePlatformIntegration(): void {
  initializePlatformIntegration();
  initializePlatformRuntime();
}

export function publishDraftSaved(input: {
  logsheetId: string;
  templateId: string;
  actorId?: string;
  actorName?: string;
}): void {
  ensurePlatformIntegration();
  const context = buildLogsheetSubmittedContext(input.actorId);
  platformEventPublisher.publishDraftSaved({
    logsheetId: input.logsheetId,
    templateId: input.templateId,
    actorId: input.actorId ?? context.operatorId,
    actorName: input.actorName ?? context.operatorName,
  });
}

export function publishLogsheetSubmitted(input: {
  logsheetId: string;
  templateId: string;
  values: LogsheetValues;
  submittedAt: string;
  actorId?: string;
}): void {
  ensurePlatformIntegration();
  const context = buildLogsheetSubmittedContext(input.actorId);
  platformEventPublisher.publishLogsheetSubmitted({
    logsheetId: input.logsheetId,
    templateId: input.templateId,
    values: input.values,
    submittedAt: input.submittedAt,
    operatorId: context.operatorId,
    operatorName: context.operatorName,
    plantId: context.plantId,
    areaId: context.areaId,
    shiftId: context.shiftId,
    plant: context.plant,
    area: context.area,
    shift: context.shift,
  });
}
