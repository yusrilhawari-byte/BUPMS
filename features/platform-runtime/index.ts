import "@/features/platform-runtime/subscribers/runtime-subscribers";

export type { EventJournalEntry } from "@/features/platform-runtime/event-journal/types/event-journal-entry";

export {
  EventJournalService,
  eventJournalService,
} from "@/features/platform-runtime/event-journal/services/event-journal.service";

export { mapDomainEventToJournalEntry } from "@/features/platform-runtime/event-journal/utils/domain-event-mapper";

export type {
  MissionControlSummaryReadModel,
  SessionSummaryItem,
  MissionControlOperationsReadModel,
  WidgetCardView,
  JarvisSummaryView,
  KpiSummaryView,
  TimelineEventView,
  OperatorActivityView,
  ReadModelRecord,
} from "@/features/platform-runtime/read-model/types/index";

export {
  MISSION_CONTROL_SUMMARY_READ_MODEL_ID,
  MISSION_CONTROL_OPERATIONS_READ_MODEL_ID,
} from "@/features/platform-runtime/read-model/types/index";

export { getReadModelRepository } from "@/features/platform-runtime/read-model/repository/read-model.repository";

export type {
  Projection,
  ProjectionState,
  ProjectionStatus,
} from "@/features/platform-runtime/projection-engine/types/projection.types";

export {
  ProjectionEngineService,
  projectionEngineService,
} from "@/features/platform-runtime/projection-engine/services/projection-engine.service";

export {
  MissionControlSummaryProjection,
  missionControlSummaryProjection,
} from "@/features/platform-runtime/projection-engine/projections/mission-control-summary.projection";

export {
  MissionControlOperationsProjection,
  missionControlOperationsProjection,
} from "@/features/platform-runtime/projection-engine/projections/mission-control-operations.projection";

export type {
  NotificationRecord,
  NotificationPriority,
} from "@/features/platform-runtime/notification-engine/types/notification.types";

export {
  NotificationService,
  notificationService,
} from "@/features/platform-runtime/notification-engine/services/notification.service";

export type {
  ScheduledJob,
  JobStatus,
  JobScheduler,
} from "@/features/platform-runtime/background-jobs/types/job.types";

export {
  MemoryJobScheduler,
  memoryJobScheduler,
} from "@/features/platform-runtime/background-jobs/services/memory-job-scheduler.service";

export type { RuntimeDashboardMetrics } from "@/features/platform-runtime/runtime-dashboard/services/runtime-dashboard.service";

export {
  RuntimeDashboardService,
  runtimeDashboardService,
} from "@/features/platform-runtime/runtime-dashboard/services/runtime-dashboard.service";

export { initializePlatformRuntime } from "@/features/platform-runtime/subscribers/runtime-subscribers";

export { runtimeSubscriberRegistry } from "@/features/platform-runtime/subscribers/runtime-subscriber-registry";
