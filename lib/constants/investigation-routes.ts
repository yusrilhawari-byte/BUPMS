export function buildBoilerInvestigationRoute(issueId: string, openEvidence = true) {
  const params = new URLSearchParams({ issue: issueId, equipment: "BLR-B-002" });
  if (openEvidence) {
    params.set("openEvidence", "true");
  }
  return `/boiler?${params.toString()}`;
}

export function buildBoilerWorkspaceTabRoute(
  tab: string,
  equipmentId = "BLR-B-002"
) {
  return `/boiler?equipment=${equipmentId}&tab=${tab}`;
}

/**
 * Route to Boiler Workspace with Boiler Efficiency capability evidence open.
 */
export function buildBoilerEfficiencyCapabilityRoute(openEvidence = true) {
  const params = new URLSearchParams({ capability: "boiler-efficiency" });
  if (openEvidence) {
    params.set("openEvidence", "true");
  }
  return `/boiler?${params.toString()}`;
}

/**
 * Route to Boiler Workspace with Specific Gas Consumption capability evidence open.
 */
export function buildSpecificGasCapabilityRoute(openEvidence = true) {
  const params = new URLSearchParams({ capability: "specific-gas" });
  if (openEvidence) {
    params.set("openEvidence", "true");
  }
  return `/boiler?${params.toString()}`;
}

/**
 * Route to Boiler Workspace with Boiler Health Index evidence open.
 */
export function buildBoilerHealthRoute(openEvidence = true) {
  const params = new URLSearchParams({ health: "true" });
  if (openEvidence) {
    params.set("openEvidence", "true");
  }
  return `/boiler?${params.toString()}`;
}

/**
 * Route to Boiler Workspace with Engineering Correlation evidence open.
 */
export function buildCorrelationEvidenceRoute(openEvidence = true) {
  const params = new URLSearchParams({ correlation: "boiler-house" });
  if (openEvidence) {
    params.set("openEvidence", "true");
  }
  return `/boiler?${params.toString()}`;
}

export const MISSION_CONTROL_ROUTE = "/mission-control";

const EQUIPMENT_WORKSPACE_ROUTES: Record<string, string> = {
  "raw-water": "/boiler?discipline=feedwater&openEvidence=true",
  softener: "/boiler?discipline=water-treatment&openEvidence=true",
  deaerator: "/boiler?discipline=feedwater&openEvidence=true",
  boiler: "/boiler?health=true&openEvidence=true",
  economizer: "/boiler?capability=boiler-efficiency&openEvidence=true",
  "steam-header": "/boiler?discipline=steam&openEvidence=true",
  production: "/boiler?discipline=steam&openEvidence=true",
  condensate: "/boiler?discipline=steam&openEvidence=true",
};

export function buildEquipmentWorkspaceRoute(equipmentId: string) {
  return EQUIPMENT_WORKSPACE_ROUTES[equipmentId] ?? buildBoilerHealthRoute();
}

export function buildBoilerRankingRoute(boilerId: string) {
  const equipmentMap: Record<string, string> = {
    "boiler-a": "BLR-A-001",
    "boiler-b": "BLR-B-002",
    "boiler-c": "BLR-C-001",
  };
  const equipment = equipmentMap[boilerId] ?? "BLR-B-002";
  return `/boiler?equipment=${equipment}`;
}
