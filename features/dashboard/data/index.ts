import type { MissionControlData } from "@/features/dashboard/types";
import { PROCESS_FLOW_DATA } from "@/features/process-flow/data";

import { ALARM_DATA } from "./alarm-data";
import { DASHBOARD_META } from "./meta-data";
import { JARVIS_DATA } from "./jarvis-data";
import { KPI_DATA } from "./kpi-data";
import { PLANT_HEALTH_DATA } from "./plant-health-data";
import { QUICK_ACTION_DATA } from "./quick-action-data";
import { RANKING_DATA } from "./ranking-data";
import { TREND_DATA } from "./trend-data";

export { ALARM_DATA } from "./alarm-data";
export { DASHBOARD_META } from "./meta-data";
export {
  JARVIS_DATA,
  ENGINEERING_CORRELATION_RESULT,
  ENGINEERING_SIGNALS,
  SIGNAL_BUS_RESULT,
  BOILER_HEALTH_INDEX,
  BOILER_HEALTH_TIMELINE,
} from "./jarvis-data";
export { KPI_DATA } from "./kpi-data";
export { PLANT_HEALTH_DATA } from "./plant-health-data";
export { QUICK_ACTION_DATA } from "./quick-action-data";
export type { QuickActionItem } from "./quick-action-data";
export { RANKING_DATA } from "./ranking-data";
export { TREND_DATA } from "./trend-data";
export {
  getMissionControlPipeline,
  refreshMissionControlPipeline,
  getMissionControlLastUpdate,
} from "./mission-control-pipeline";
export type {
  MissionControlPipelineResult,
  MissionControlEvidenceTab,
} from "./mission-control-pipeline";

export const MISSION_CONTROL_DATA: MissionControlData = {
  ...DASHBOARD_META,
  plantHealth: PLANT_HEALTH_DATA,
  executiveKpis: KPI_DATA,
  activeIssues: ALARM_DATA,
  jarvisRecommendation: JARVIS_DATA,
  evidenceTrend: TREND_DATA,
  processFlow: PROCESS_FLOW_DATA,
  boilerRanking: RANKING_DATA,
  quickActions: QUICK_ACTION_DATA,
};
