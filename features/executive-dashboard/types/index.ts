import type { EnterpriseIntelligenceReport } from "@/features/enterprise-intelligence/types/enterprise.types";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import type { EngineeringApprovalReport } from "@/features/engineering-approval/types";
import type { LiveDashboardReport } from "@/features/live-dashboard/types";
import type { SystemValidationReport } from "@/features/system-validation/types";

export type ExecutiveStatusColor = "green" | "yellow" | "orange" | "red" | "gray";

export type ExecutiveKPIWidget = {
  id: string;
  label: string;
  value: string;
  status: ExecutiveStatusColor;
  unit: string | null;
};

export type ExecutiveScorecard = {
  id: string;
  title: string;
  score: number;
  status: ExecutiveStatusColor;
  detail: string;
};

export type ExecutiveInsight = {
  id: string;
  category: string;
  title: string;
  description: string;
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
};

export type ExecutiveTimelineEntry = {
  id: string;
  type: "execution" | "shift-report" | "approval" | "validation" | "recommendation";
  label: string;
  timestamp: string;
  status: ExecutiveStatusColor;
  detail: string;
};

export type ExecutiveDashboardReport = {
  id: string;
  dashboardId: string;
  timestamp: string;
  enterpriseHealth: number;
  fleetHealth: number;
  plantHealth: number;
  executiveKPIs: ExecutiveKPIWidget[];
  scorecards: ExecutiveScorecard[];
  insights: ExecutiveInsight[];
  businessImpact: {
    annualCostSaving: number;
    co2ReductionTons: number;
    reliabilityGainPercent: number;
    availabilityGainPercent: number;
    currency: string;
  } | null;
  investmentPriorities: Array<{ id: string; title: string; priorityScore: number; roi: number }>;
  recommendations: Array<{ id: string; title: string; priority: string; horizon: string }>;
  risks: Array<{ id: string; title: string; severity: string }>;
  timeline: ExecutiveTimelineEntry[];
  systemStatus: string;
  enterpriseReport: EnterpriseIntelligenceReport | null;
  fleetReport: FleetIntelligenceReport | null;
  liveDashboard: LiveDashboardReport;
  latestValidation: SystemValidationReport | null;
  latestApproval: EngineeringApprovalReport | null;
  metadata: {
    source: string;
    hasEnterpriseIntelligence: boolean;
    plantCount: number;
  };
};

export type ExecutiveStoreSnapshot = {
  dashboards: ExecutiveDashboardReport[];
};

export type ExecutiveCollectedData = {
  liveDashboard: LiveDashboardReport;
  enterpriseReport: EnterpriseIntelligenceReport | null;
  fleetReport: FleetIntelligenceReport | null;
  latestValidation: SystemValidationReport | null;
  latestApproval: EngineeringApprovalReport | null;
};
