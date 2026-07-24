import type { ExperienceStatusId } from "@/features/experience/constants/design-tokens";

export type InvestigationDiscipline =
  | "steam"
  | "feedwater"
  | "water-treatment"
  | "combustion"
  | "condensate"
  | "utilities"
  | null;

export type InvestigationContextState = {
  plantId: string | null;
  plantLabel: string;
  areaId: string | null;
  areaLabel: string | null;
  equipmentId: string | null;
  equipmentLabel: string | null;
  missionId: string | null;
  missionLabel: string | null;
  shiftLabel: string | null;
  dateLabel: string | null;
  discipline: InvestigationDiscipline;
  inspectionId: string | null;
  recommendationId: string | null;
  evidenceSelectionId: string | null;
  timelineSelectionId: string | null;
  currentView: string | null;
  currentWorkspace: WorkspaceTabId;
};

export type InvestigationContextActions = {
  setInvestigation: (patch: Partial<InvestigationContextState>) => void;
  selectEquipment: (equipmentId: string, equipmentLabel: string) => void;
  selectTimelineEvent: (eventId: string | null) => void;
  selectEvidence: (evidenceId: string | null) => void;
  clearInvestigation: () => void;
  setCurrentView: (view: string | null) => void;
  setCurrentWorkspace: (workspace: WorkspaceTabId) => void;
  workspaceMemory: WorkspaceMemory;
  setActiveTab: (tab: WorkspaceTabId) => void;
};

export type InvestigationContextValue = InvestigationContextState & InvestigationContextActions;

export type WorkspaceTabId =
  | "overview"
  | "mission"
  | "analysis"
  | "evidence"
  | "logsheet"
  | "timeline";

export type WorkspaceMemory = {
  activeTab: WorkspaceTabId;
  scrollPositions: Record<string, number>;
  expandedSections: string[];
  lastEquipmentId?: string | null;
  lastEquipmentLabel?: string | null;
  lastRoute?: string | null;
};

export type DecisionCardView = {
  greeting: string;
  shiftLabel: string;
  plantStatus: ExperienceStatusId;
  plantStatusLabel: string;
  whatHappened: string;
  affectedEquipment: string[];
  probableCause: string;
  recommendedAction: string;
  potentialImpact: string;
  businessImpact: string;
  estimatedSaving: string;
  priority: string;
  investigateHref: string;
  investigateLabel: string;
  metrics: Array<{ label: string; value: string; trend?: "up" | "down" | "flat" }>;
};

export type ExplorerNodeView = {
  id: string;
  name: string;
  parentId: string | null;
  level: number;
  status: ExperienceStatusId;
  healthScore: number | null;
  missionCount: number;
  recommendationCount: number;
  openAlerts: number;
  availability: string;
  operationalState: "running" | "standby" | "offline" | "maintenance" | "alarm";
  href: string;
  children?: ExplorerNodeView[];
};

export type TimelineEventView = {
  id: string;
  type:
    | "mission"
    | "recommendation"
    | "operator"
    | "alarm"
    | "logsheet"
    | "validation"
    | "execution"
    | "snapshot"
    | "evidence";
  label: string;
  timestamp: string;
  status: ExperienceStatusId;
  detail: string;
};

export type EquipmentQuickCardV2View = {
  equipmentId: string;
  equipmentName: string;
  equipmentCode: string;
  status: ExperienceStatusId;
  healthScore: number | null;
  availability: string;
  efficiency: string | null;
  currentRecommendation: string | null;
  currentMission: string | null;
  lastInspection: string | null;
  trend: string | null;
  estimatedLoss: string | null;
  expectedSaving: string | null;
  latestAlarm: string | null;
  dashboardHref: string;
  logsheetHref: string;
  timelineHref: string;
  evidenceHref: string;
  investigationHref: string;
};

export type DigitalTwinNodeV2View = {
  id: string;
  name: string;
  level: number;
  status: ExperienceStatusId;
  operationalState: "running" | "standby" | "alarm" | "offline" | "maintenance";
  healthScore: number | null;
  missionBadge: number;
  alarmCount: number;
  recommendationCount: number;
  trendDirection: "up" | "down" | "flat";
  href: string;
  isSelected: boolean;
  isInvestigationTarget: boolean;
};

/** Universal page section slots — enforced order (APP-007 Sprint 1 Part 1). */
export type ExperiencePageSections = {
  quickActions?: React.ReactNode;
  context?: React.ReactNode;
  hero?: React.ReactNode;
  criticalAlerts?: React.ReactNode;
  copilot?: React.ReactNode;
  primaryKpi?: React.ReactNode;
  engineeringPanels?: React.ReactNode;
  timeline?: React.ReactNode;
  activity?: React.ReactNode;
  explorer?: React.ReactNode;
  digitalTwin?: React.ReactNode;
  evidence?: React.ReactNode;
  internals?: React.ReactNode;
  workspace?: React.ReactNode;
};
