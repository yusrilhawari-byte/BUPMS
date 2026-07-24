import type { Timestamp } from "@/lib/core/types/common";

export type HealthLevel = "green" | "yellow" | "orange" | "red";

export type OperationalStatus = "normal" | "attention" | "warning" | "critical";

export type StatusCardDomain =
  | "boiler"
  | "steam"
  | "combustion"
  | "fuel"
  | "water"
  | "safety";

export type OperatorStatusCard = {
  domain: StatusCardDomain;
  label: string;
  status: OperationalStatus;
  level: HealthLevel;
  headline: string;
  detail: string;
};

export type OperatorRecommendationItem = {
  id: string;
  title: string;
  description: string;
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  impact: string;
  category: string;
  action: string;
};

export type OperatorAlarmItem = {
  id: string;
  title: string;
  message: string;
  severity: "critical" | "high" | "medium" | "low";
  source: string;
};

export type OperatorTrendItem = {
  id: string;
  label: string;
  direction: "up" | "down" | "stable";
  value: string;
  status: OperationalStatus;
};

export type OperatorActionItem = {
  id: string;
  title: string;
  urgency: string;
  description: string;
};

export type OperatorAnalysisReport = {
  executionId: string;
  snapshotId: string;
  plantHealth: {
    score: number;
    level: HealthLevel;
    label: string;
    headline: string;
  };
  overallStatus: OperationalStatus;
  equipmentStatus: string;
  boilerEfficiency: string | null;
  steamProduction: string | null;
  steamPressureStatus: OperatorStatusCard;
  combustionStatus: OperatorStatusCard;
  fuelConsumptionStatus: OperatorStatusCard;
  waterTreatmentStatus: OperatorStatusCard;
  statusCards: OperatorStatusCard[];
  activeAlarms: OperatorAlarmItem[];
  warnings: string[];
  criticalFindings: OperatorActionItem[];
  topRecommendations: OperatorRecommendationItem[];
  immediateActions: OperatorActionItem[];
  confidenceScore: number;
  pipelineDurationMs: number;
  pipelineVersion: string;
  executionSuccess: boolean;
  lastUpdated: Timestamp;
  insights: string[];
  trends: OperatorTrendItem[];
};

export type OperatorDashboard = {
  report: OperatorAnalysisReport;
  healthCard: OperatorAnalysisReport["plantHealth"];
  statusCards: OperatorStatusCard[];
  recommendations: OperatorRecommendationItem[];
  alarms: OperatorAlarmItem[];
  trends: OperatorTrendItem[];
};

export type AnalysisBuildInput = {
  result: import("@/features/engineering-execution/types/execution-result").EngineeringExecutionResult;
  pipelineVersion?: string;
  pipelineDurationMs?: number;
  executionSuccess?: boolean;
};

export type AnalysisQuery = {
  executionId?: string;
  snapshotId?: string;
  checkpointId?: string;
  missionId?: string;
};
