/**
 * Fleet Intelligence registry.
 * ALL ranking weights, status rules, thresholds — engine reads registry only.
 */

import type {
  BoilerOperatingStatus,
  FleetRankingWeights,
  FleetStatus,
  FleetStatusRule,
  OperatingStatusRule,
} from "./types";

export const FLEET_RANKING_WEIGHTS: FleetRankingWeights = {
  health: 0.2,
  efficiency: 0.12,
  risk: 0.18,
  availability: 0.1,
  opportunity: 0.08,
  production: 0.12,
  businessImpact: 0.1,
  priority: 0.1,
};

export const RISK_LEVEL_SCORES: Record<string, number> = {
  Minimal: 95,
  Low: 85,
  Moderate: 65,
  High: 40,
  "Very High": 25,
  Critical: 10,
};

export const SITUATION_AVAILABILITY_SCORES: Record<string, number> = {
  Stable: 95,
  "Stable With Opportunity": 90,
  Recovering: 85,
  "Attention Required": 65,
  Degrading: 45,
  "High Risk": 30,
  Critical: 15,
  Emergency: 5,
};

export const OPPORTUNITY_STATUS_SCORES: Record<string, number> = {
  NONE: 20,
  LOW: 40,
  MEDIUM: 60,
  HIGH: 75,
  EXCELLENT: 90,
};

export const BUSINESS_SEVERITY_SCORES: Record<string, number> = {
  Low: 80,
  Moderate: 60,
  High: 35,
  Critical: 15,
};

export const PRIORITY_LEVEL_SCORES: Record<string, number> = {
  P1: 15,
  P2: 30,
  P3: 50,
  P4: 65,
  P5: 80,
  P6: 90,
};

export const FLEET_STATUS_REGISTRY: FleetStatusRule[] = [
  {
    id: "fleet-critical",
    criticalBoilerCountMin: 1,
    highRiskBoilerCountMin: 0,
    attentionBoilerCountMin: 0,
    capacityUtilizationMin: 0,
    fleetStatus: "Critical",
    priority: 100,
  },
  {
    id: "fleet-high-risk",
    criticalBoilerCountMin: 0,
    highRiskBoilerCountMin: 1,
    attentionBoilerCountMin: 0,
    capacityUtilizationMin: 0,
    fleetStatus: "High Risk",
    priority: 90,
  },
  {
    id: "fleet-capacity-limited",
    criticalBoilerCountMin: 0,
    highRiskBoilerCountMin: 0,
    attentionBoilerCountMin: 0,
    capacityUtilizationMin: 90,
    fleetStatus: "Capacity Limited",
    priority: 85,
  },
  {
    id: "fleet-high-load",
    criticalBoilerCountMin: 0,
    highRiskBoilerCountMin: 0,
    attentionBoilerCountMin: 1,
    capacityUtilizationMin: 75,
    fleetStatus: "High Load",
    priority: 80,
  },
  {
    id: "fleet-attention",
    criticalBoilerCountMin: 0,
    highRiskBoilerCountMin: 0,
    attentionBoilerCountMin: 1,
    capacityUtilizationMin: 0,
    fleetStatus: "Attention Required",
    priority: 70,
  },
  {
    id: "fleet-good",
    criticalBoilerCountMin: 0,
    highRiskBoilerCountMin: 0,
    attentionBoilerCountMin: 0,
    capacityUtilizationMin: 0,
    fleetStatus: "Good",
    priority: 50,
  },
  {
    id: "fleet-healthy",
    criticalBoilerCountMin: 0,
    highRiskBoilerCountMin: 0,
    attentionBoilerCountMin: 0,
    capacityUtilizationMin: 0,
    fleetStatus: "Healthy",
    priority: 10,
  },
];

export const OPERATING_STATUS_REGISTRY: OperatingStatusRule[] = [
  {
    id: "op-maintenance",
    situationTypes: ["Emergency", "Critical"],
    actionCenterStatuses: ["CRITICAL"],
    operationalStatuses: ["CRITICAL"],
    operatingStatus: "maintenance",
    priority: 100,
  },
  {
    id: "op-offline",
    situationTypes: ["Critical", "Emergency"],
    actionCenterStatuses: ["CRITICAL", "HIGH LOAD"],
    operationalStatuses: ["CRITICAL", "HIGH RISK"],
    operatingStatus: "offline",
    priority: 90,
  },
  {
    id: "op-standby",
    situationTypes: ["Stable", "Recovering", "Stable With Opportunity"],
    actionCenterStatuses: ["NORMAL"],
    operationalStatuses: ["NORMAL"],
    operatingStatus: "standby",
    priority: 30,
  },
  {
    id: "op-operating",
    situationTypes: ["*"],
    actionCenterStatuses: ["*"],
    operationalStatuses: ["*"],
    operatingStatus: "operating",
    priority: 10,
  },
];

export const CAPACITY_UTILIZATION_THRESHOLDS = {
  limited: 90,
  highLoad: 75,
  healthy: 60,
} as const;

export const DEFAULT_CAPACITY_UNIT = "t/h";

export const FLEET_HEADLINE_TEMPLATES: Record<FleetStatus, string> = {
  Healthy: "Boiler fleet operating normally with available capacity.",
  Good: "Boiler fleet in good condition with optimization opportunities.",
  "Attention Required": "Boiler fleet requires attention — review priority boilers.",
  "High Load": "Boiler fleet under high operational load.",
  "Capacity Limited": "Boiler fleet approaching capacity limit.",
  "High Risk": "Boiler fleet has elevated operational risk.",
  Critical: "Boiler fleet requires immediate executive attention.",
};

function matchesWildcard(values: string[], actual: string): boolean {
  return values.includes("*") || values.includes(actual);
}

export function resolveFleetStatus(
  criticalCount: number,
  highRiskCount: number,
  attentionCount: number,
  capacityUtilization: number
): { status: FleetStatus; ruleId: string } {
  const sorted = [...FLEET_STATUS_REGISTRY].sort((a, b) => b.priority - a.priority);

  for (const rule of sorted) {
    if (
      criticalCount >= rule.criticalBoilerCountMin &&
      highRiskCount >= rule.highRiskBoilerCountMin &&
      attentionCount >= rule.attentionBoilerCountMin &&
      capacityUtilization >= rule.capacityUtilizationMin
    ) {
      return { status: rule.fleetStatus, ruleId: rule.id };
    }
  }

  return { status: "Good", ruleId: "fleet-good-fallback" };
}

export function resolveOperatingStatus(
  situation: string,
  actionCenterStatus: string,
  operationalStatus: string,
  explicit?: BoilerOperatingStatus
): BoilerOperatingStatus {
  if (explicit) return explicit;

  const sorted = [...OPERATING_STATUS_REGISTRY].sort(
    (a, b) => b.priority - a.priority
  );

  for (const rule of sorted) {
    if (
      matchesWildcard(rule.situationTypes, situation) &&
      matchesWildcard(rule.actionCenterStatuses, actionCenterStatus) &&
      matchesWildcard(rule.operationalStatuses, operationalStatus)
    ) {
      return rule.operatingStatus;
    }
  }

  return "operating";
}

export function getRankingWeights(): FleetRankingWeights {
  return { ...FLEET_RANKING_WEIGHTS };
}

export function parseCapacityValue(capacity: string | null | undefined): number | null {
  if (!capacity) return null;
  const match = capacity.match(/([\d.]+)/);
  return match ? parseFloat(match[1]) : null;
}
