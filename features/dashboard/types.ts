import type {
  IAlarm,
  IBoilerRanking,
  IEvidenceTrend,
  IKpiCard,
  IPlantHealth,
  IProcessEquipment,
  IRecommendation,
} from "@/shared/interfaces";

import type { QuickActionItem } from "./data/quick-action-data";

export type {
  IAlarm as ActiveIssue,
  IBoilerRanking as BoilerRankingItem,
  IKpiCard as ExecutiveKpi,
  IPlantHealth as PlantHealthMetric,
  IProcessEquipment as ProcessEquipment,
  IRecommendation as JarvisRecommendation,
  IEvidenceTrend,
  ITrendPoint,
  ITrendSeries,
} from "@/shared/interfaces";

export type MissionControlData = {
  lastUpdate: string;
  shift: string;
  userName: string;
  plantHealth: IPlantHealth[];
  executiveKpis: IKpiCard[];
  activeIssues: IAlarm[];
  jarvisRecommendation: IRecommendation;
  evidenceTrend: IEvidenceTrend;
  processFlow: IProcessEquipment[];
  boilerRanking: IBoilerRanking[];
  quickActions: QuickActionItem[];
};
