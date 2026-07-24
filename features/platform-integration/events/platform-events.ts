import { DomainEvent } from "@/lib/core/domain/domain-event";
import type { LogsheetValues } from "@/features/digital-logsheet/types";

/** Platform event name constants. */
export const PLATFORM_EVENT_NAMES = {
  draftSaved: "platform.draft.saved",
  logsheetSubmitted: "platform.logsheet.submitted",
  sessionCreated: "platform.session.created",
  sessionUpdated: "platform.session.updated",
  sessionApproved: "platform.session.approved",
  sessionRejected: "platform.session.rejected",
} as const;

export class DraftSavedEvent extends DomainEvent {
  readonly templateId: string;

  readonly logsheetId: string;

  readonly actorId: string;

  readonly actorName: string;

  constructor(
    logsheetId: string,
    templateId: string,
    actorId: string,
    actorName: string
  ) {
    super(logsheetId, PLATFORM_EVENT_NAMES.draftSaved);
    this.logsheetId = logsheetId;
    this.templateId = templateId;
    this.actorId = actorId;
    this.actorName = actorName;
  }
}

export class LogsheetSubmittedEvent extends DomainEvent {
  readonly logsheetId: string;

  readonly templateId: string;

  readonly values: LogsheetValues;

  readonly submittedAt: string;

  readonly operatorId: string;

  readonly operatorName: string;

  readonly plantId: string;

  readonly areaId: string;

  readonly shiftId: string;

  readonly plant: string;

  readonly area: string;

  readonly shift: string;

  constructor(input: {
    logsheetId: string;
    templateId: string;
    values: LogsheetValues;
    submittedAt: string;
    operatorId: string;
    operatorName: string;
    plantId: string;
    areaId: string;
    shiftId: string;
    plant: string;
    area: string;
    shift: string;
  }) {
    super(input.logsheetId, PLATFORM_EVENT_NAMES.logsheetSubmitted);
    this.logsheetId = input.logsheetId;
    this.templateId = input.templateId;
    this.values = input.values;
    this.submittedAt = input.submittedAt;
    this.operatorId = input.operatorId;
    this.operatorName = input.operatorName;
    this.plantId = input.plantId;
    this.areaId = input.areaId;
    this.shiftId = input.shiftId;
    this.plant = input.plant;
    this.area = input.area;
    this.shift = input.shift;
  }
}

export class SessionCreatedEvent extends DomainEvent {
  readonly sessionId: string;

  readonly operatorId: string;

  constructor(sessionId: string, operatorId: string) {
    super(sessionId, PLATFORM_EVENT_NAMES.sessionCreated);
    this.sessionId = sessionId;
    this.operatorId = operatorId;
  }
}

export class SessionUpdatedEvent extends DomainEvent {
  readonly sessionId: string;

  readonly operatorId: string;

  constructor(sessionId: string, operatorId: string) {
    super(sessionId, PLATFORM_EVENT_NAMES.sessionUpdated);
    this.sessionId = sessionId;
    this.operatorId = operatorId;
  }
}

export class SessionApprovedEvent extends DomainEvent {
  readonly sessionId: string;

  readonly approverId: string;

  constructor(sessionId: string, approverId: string) {
    super(sessionId, PLATFORM_EVENT_NAMES.sessionApproved);
    this.sessionId = sessionId;
    this.approverId = approverId;
  }
}

export class SessionRejectedEvent extends DomainEvent {
  readonly sessionId: string;

  readonly approverId: string;

  readonly reason: string;

  constructor(sessionId: string, approverId: string, reason: string) {
    super(sessionId, PLATFORM_EVENT_NAMES.sessionRejected);
    this.sessionId = sessionId;
    this.approverId = approverId;
    this.reason = reason;
  }
}
