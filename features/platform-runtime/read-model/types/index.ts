export type {
  MissionControlSummaryReadModel,
  SessionSummaryItem,
} from "@/features/platform-runtime/read-model/types/mission-control-summary.read-model";

export { MISSION_CONTROL_SUMMARY_READ_MODEL_ID } from "@/features/platform-runtime/read-model/types/mission-control-summary.read-model";

export type {
  MissionControlOperationsReadModel,
  WidgetCardView,
  WidgetInsight,
  JarvisSummaryView,
  KpiSummaryView,
  TimelineEventView,
  OperatorActivityView,
} from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

export { MISSION_CONTROL_OPERATIONS_READ_MODEL_ID } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

import type { MissionControlSummaryReadModel } from "@/features/platform-runtime/read-model/types/mission-control-summary.read-model";
import type { MissionControlOperationsReadModel } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

export type ReadModelRecord = MissionControlSummaryReadModel | MissionControlOperationsReadModel;
