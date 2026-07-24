import "@/features/platform-integration/subscribers/platform-subscribers";
import { initializePlatformRuntime } from "@/features/platform-runtime/subscribers/runtime-subscribers";

initializePlatformRuntime();

export {
  PLATFORM_EVENT_NAMES,
  DraftSavedEvent,
  LogsheetSubmittedEvent,
  SessionCreatedEvent,
  SessionUpdatedEvent,
  SessionApprovedEvent,
  SessionRejectedEvent,
} from "@/features/platform-integration/events/platform-events";

export {
  platformAuditService,
  PlatformAuditService,
  mapDomainEventToAudit,
} from "@/features/platform-integration/services/platform-audit.service";

export {
  platformEventPublisher,
  platformEventBus,
} from "@/features/platform-integration/services/platform-event-publisher";

export {
  sessionAuthorizationService,
  SessionAuthorizationService,
} from "@/features/platform-integration/services/session-authorization.service";

export {
  handleLogsheetSubmitted,
  buildLogsheetSubmittedContext,
  resolveOperatorContext,
} from "@/features/platform-integration/services/logsheet-session-bridge.service";

export {
  getSessionWorkflowSummary,
  type SessionWorkflowSummary,
} from "@/features/platform-integration/services/session-workflow-summary.service";

export {
  getMissionControlOperations,
  refreshMissionControlOperations,
} from "@/features/platform-integration/services/mission-control-operations.service";

export {
  getMissionControlEvidenceSnapshot,
  type MissionControlPipelineResult,
  type MissionControlEvidenceTab,
} from "@/features/platform-integration/services/mission-control-pipeline-orchestrator.service";

export { MissionControlSessionSummary } from "@/features/platform-integration/components/mission-control-session-summary";

export {
  publishDraftSaved,
  publishLogsheetSubmitted,
} from "@/features/platform-integration/application/logsheet-integration";

export {
  getSessionTimelineFromAudit,
  getSessionAuditTrailFromPlatform,
} from "@/features/platform-integration/application/session-timeline-integration";

export { initializePlatformIntegration } from "@/features/platform-integration/subscribers/platform-subscribers";
