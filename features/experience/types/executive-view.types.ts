import type { ExperienceStatusId } from "@/features/experience/constants/design-tokens";

export type ExecutiveHeroView = {
  greeting: string;
  shiftLabel: string;
  plantStatus: ExperienceStatusId;
  plantStatusLabel: string;
  headline: string;
  whatHappened: string;
  affectedEquipment: string[];
  probableCause: string;
  recommendedAction: string;
  potentialImpact: string;
  investigateHref: string;
  investigateLabel: string;
  metrics: Array<{ label: string; value: string; trend?: "up" | "down" | "flat" }>;
};

export type EngineeringCopilotView = {
  todaySummary: string;
  mostImportantChange: string;
  mostAffectedEquipment: string;
  mostProbableCause: string;
  recommendedAction: string;
  expectedSaving: string;
  confidence: number;
  investigationHref: string;
};

export type QuickActionView = {
  id: string;
  label: string;
  href: string;
};

export type PrimaryKpiView = {
  id: string;
  label: string;
  value: string;
  unit: string | null;
  priority: "critical" | "warning" | "normal" | "informational";
  status: ExperienceStatusId;
  comparison?: string;
};

export type BusinessImpactView = {
  expectedSaving: string;
  fuelLoss: string;
  productionRisk: string;
  availabilityRisk: string;
  maintenanceRisk: string;
  priority: string;
};

export type EngineeringIntelligenceView = {
  problem: string;
  reason: string;
  impact: string;
  action: string;
  expectedSaving: string;
  confidence: number;
  investigationHref: string;
};

export type PlantActivityView = {
  id: string;
  label: string;
  timestamp: string;
  status: ExperienceStatusId;
  detail: string;
  category?:
    | "mission"
    | "execution"
    | "recommendation"
    | "logsheet"
    | "equipment"
    | "validation"
    | "alarm"
    | "operator";
};

export type PlantEquipmentStatus = "healthy" | "attention" | "information" | "offline" | "critical";

export type MiniPlantEquipmentView = {
  id: string;
  name: string;
  status: PlantEquipmentStatus;
  href: string;
};

export type DigitalTwinNodeView = {
  id: string;
  name: string;
  status: PlantEquipmentStatus;
  operationalState: "running" | "standby" | "alarm" | "offline" | "maintenance";
  href: string;
  level: number;
};

export type EquipmentQuickCardView = {
  equipmentId: string;
  equipmentName: string;
  equipmentCode: string;
  operationalStatus: PlantEquipmentStatus;
  operationalState: DigitalTwinNodeView["operationalState"];
  currentMission: string | null;
  latestRecommendation: string | null;
  lastInspection: string | null;
  latestAlarm: string | null;
  dashboardHref: string;
  logsheetHref: string;
  timelineHref: string;
  evidenceHref: string;
};

export type EquipmentContextView = {
  plantLabel: string;
  areaLabel: string | null;
  equipmentLabel: string | null;
  missionLabel: string | null;
  shiftLabel: string | null;
};

export type ExecutiveDecisionCenterView = {
  hero: ExecutiveHeroView;
  copilot: EngineeringCopilotView;
  quickActions: QuickActionView[];
  context: EquipmentContextView;
  criticalAlerts: Array<{ id: string; title: string; severity: ExperienceStatusId; detail: string }>;
  primaryKpis: PrimaryKpiView[];
  businessImpact: BusinessImpactView;
  intelligence: EngineeringIntelligenceView;
  activity: PlantActivityView[];
  miniMap: MiniPlantEquipmentView[];
  digitalTwin: DigitalTwinNodeView[];
};
