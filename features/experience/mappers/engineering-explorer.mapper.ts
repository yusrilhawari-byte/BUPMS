import type { ExperienceStatusId } from "@/features/experience/constants/design-tokens";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import type { ExplorerNodeView } from "@/features/experience/types/investigation.types";
import { mapMiniPlantStatusMap } from "@/features/experience/mappers/executive-decision-center.mapper";

function statusToExperience(status: string): ExperienceStatusId {
  if (status === "critical") return "critical";
  if (status === "attention" || status === "healthy") return status === "healthy" ? "healthy" : "attention";
  if (status === "information") return "information";
  return "offline";
}

function operationalState(
  status: ExperienceStatusId
): ExplorerNodeView["operationalState"] {
  if (status === "critical") return "alarm";
  if (status === "offline") return "offline";
  if (status === "attention") return "standby";
  return "running";
}

function availability(status: ExperienceStatusId): string {
  if (status === "offline") return "0%";
  if (status === "critical") return "72%";
  if (status === "attention") return "91%";
  return "98%";
}

function withOps(status: ExperienceStatusId) {
  return {
    availability: availability(status),
    operationalState: operationalState(status),
  };
}

/** APP-007 Sprint 1 Part 4 — Engineering Explorer hierarchy. */
export function mapEngineeringExplorer(report: ExecutiveDashboardReport): ExplorerNodeView[] {
  const equipment = mapMiniPlantStatusMap(report);
  const alarmCount = report.liveDashboard.alarms?.length ?? 0;
  const recCount = report.recommendations.length;
  const rootStatus: ExperienceStatusId =
    report.plantHealth >= 85 ? "healthy" : report.plantHealth >= 70 ? "attention" : "critical";

  const root: ExplorerNodeView = {
    id: "plant-a",
    name: "Plant A",
    parentId: null,
    level: 0,
    status: rootStatus,
    healthScore: report.plantHealth,
    missionCount: report.liveDashboard.currentCheckpoint ? 1 : 0,
    recommendationCount: recCount,
    openAlerts: alarmCount,
    href: "/executive-dashboard",
    ...withOps(rootStatus),
    children: [],
  };

  const steamUtility: ExplorerNodeView = {
    id: "steam-utility",
    name: "Steam Utility",
    parentId: "plant-a",
    level: 1,
    status: root.status,
    healthScore: report.liveDashboard.plantHealth?.score ?? null,
    missionCount: root.missionCount,
    recommendationCount: recCount,
    openAlerts: alarmCount,
    href: "/mission-control",
    ...withOps(root.status),
    children: [],
  };

  const branches: ExplorerNodeView[] = [
    {
      id: "boilers",
      name: "Boilers",
      parentId: "steam-utility",
      level: 2,
      status: "attention",
      healthScore: null,
      missionCount: 0,
      recommendationCount: 0,
      openAlerts: 0,
      href: "/boiler?health=true",
      ...withOps("attention"),
      children: equipment
        .filter((e) => e.id.startsWith("blr"))
        .map((e) => {
          const status = statusToExperience(e.status);
          return {
            id: e.id,
            name: e.name,
            parentId: "boilers",
            level: 3,
            status,
            healthScore: null,
            missionCount: 0,
            recommendationCount: 0,
            openAlerts: e.status === "critical" ? 1 : 0,
            href: e.href,
            ...withOps(status),
          };
        }),
    },
    {
      id: "water-treatment",
      name: "Water Treatment",
      parentId: "steam-utility",
      level: 2,
      status: "information",
      healthScore: null,
      missionCount: 0,
      recommendationCount: 0,
      openAlerts: 0,
      href: "/boiler?discipline=water-treatment",
      ...withOps("information"),
    },
    {
      id: "feedwater",
      name: "Feedwater",
      parentId: "steam-utility",
      level: 2,
      status: "healthy",
      healthScore: null,
      missionCount: 0,
      recommendationCount: 0,
      openAlerts: 0,
      href: "/boiler?discipline=feedwater",
      ...withOps("healthy"),
    },
    {
      id: "steam-network",
      name: "Steam Network",
      parentId: "steam-utility",
      level: 2,
      status: "healthy",
      healthScore: null,
      missionCount: 0,
      recommendationCount: 0,
      openAlerts: 0,
      href: "/boiler?discipline=steam",
      ...withOps("healthy"),
    },
    {
      id: "combustion",
      name: "Combustion",
      parentId: "steam-utility",
      level: 2,
      status: "attention",
      healthScore: null,
      missionCount: 0,
      recommendationCount: 0,
      openAlerts: 0,
      href: "/boiler?discipline=combustion",
      ...withOps("attention"),
    },
    {
      id: "condensate",
      name: "Condensate",
      parentId: "steam-utility",
      level: 2,
      status: "healthy",
      healthScore: null,
      missionCount: 0,
      recommendationCount: 0,
      openAlerts: 0,
      href: "/boiler?discipline=steam",
      ...withOps("healthy"),
    },
    {
      id: "utilities",
      name: "Utilities",
      parentId: "steam-utility",
      level: 2,
      status: "healthy",
      healthScore: null,
      missionCount: 0,
      recommendationCount: 0,
      openAlerts: 0,
      href: "/master-data/utilities",
      ...withOps("healthy"),
    },
  ];

  steamUtility.children = branches;
  root.children = [steamUtility];

  return [root];
}

export function flattenExplorer(nodes: ExplorerNodeView[]): ExplorerNodeView[] {
  const result: ExplorerNodeView[] = [];
  function walk(node: ExplorerNodeView) {
    result.push(node);
    node.children?.forEach(walk);
  }
  nodes.forEach(walk);
  return result;
}
