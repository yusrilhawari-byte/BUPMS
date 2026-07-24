import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import type { MissionControlOperationsReadModel } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import type { ExperienceStatusId } from "@/features/experience/constants/design-tokens";
import type {
  BusinessImpactView,
  DigitalTwinNodeView,
  EngineeringCopilotView,
  EngineeringIntelligenceView,
  EquipmentContextView,
  ExecutiveDecisionCenterView,
  ExecutiveHeroView,
  MiniPlantEquipmentView,
  PlantActivityView,
  PlantEquipmentStatus,
  PrimaryKpiView,
  QuickActionView,
} from "@/features/experience/types/executive-view.types";
import { BOILER_FLEET } from "@/features/boiler-health/constants/boiler-workspace-config";

const INTERNAL_KPI_IDS = new Set([
  "pipeline",
  "validation",
  "enterprise-health",
  "fleet-health",
  "confidence",
  "plant-health",
]);

function mapStatusColor(color: string): ExperienceStatusId {
  if (color === "green") return "healthy";
  if (color === "red") return "critical";
  if (color === "orange" || color === "yellow") return "attention";
  return "offline";
}

function mapHealthStatus(status: string): PlantEquipmentStatus {
  if (status === "HEALTHY" || status === "healthy") return "healthy";
  if (status === "WARNING" || status === "warning") return "attention";
  if (status === "CRITICAL" || status === "critical") return "critical";
  if (status === "INFO" || status === "information") return "information";
  return "offline";
}

function formatCurrency(value: number, currency = "IDR"): string {
  if (currency === "IDR") {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  }
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(value);
}

function greetingForHour(hour: number, userName?: string): string {
  const name = userName?.split(" ")[0] ?? "Engineer";
  if (hour < 12) return `Good Morning, ${name}.`;
  if (hour < 17) return `Good Afternoon, ${name}.`;
  return `Good Evening, ${name}.`;
}

function plantStatusFromScore(score: number): { status: ExperienceStatusId; label: string } {
  if (score >= 85) return { status: "healthy", label: "HEALTHY" };
  if (score >= 70) return { status: "attention", label: "ATTENTION" };
  if (score >= 50) return { status: "attention", label: "DEGRADED" };
  return { status: "critical", label: "CRITICAL" };
}

export function mapExecutiveQuickActions(): QuickActionView[] {
  return [
    { id: "investigate-boiler", label: "Investigate Boiler", href: "/boiler?health=true&openEvidence=true" },
    { id: "continue-mission", label: "Continue Mission", href: "/logsheet" },
    { id: "review-alarm", label: "Review Alarm", href: "/mission-control" },
    { id: "generate-report", label: "Generate Report", href: "/reports/export" },
  ];
}

export function mapEquipmentContext(
  report: ExecutiveDashboardReport,
  userName?: string
): EquipmentContextView {
  const live = report.liveDashboard;
  const topInsight = report.insights[0];
  const equipmentFromInsight = topInsight?.title.match(/Boiler\s*#?\d|[A-Z]{3}-[A-Z0-9-]+/i)?.[0] ?? null;

  return {
    plantLabel: "Plant A",
    areaLabel: "Steam Utility Area",
    equipmentLabel: equipmentFromInsight ?? live.currentRoute ?? "Steam Header",
    missionLabel: live.currentCheckpoint ? `Mission ${live.currentCheckpoint}` : null,
    shiftLabel: live.currentShift ?? userName ?? null,
  };
}

export function mapExecutiveHero(
  report: ExecutiveDashboardReport,
  operations: MissionControlOperationsReadModel | null,
  userName?: string
): ExecutiveHeroView {
  const live = report.liveDashboard;
  const plantScore = live.plantHealth?.score ?? report.plantHealth ?? 0;
  const plantStatus = plantStatusFromScore(plantScore);
  const topInsight = report.insights[0];
  const topRecommendation = report.recommendations[0];
  const jarvis = operations?.jarvis;
  const enterpriseRec = report.enterpriseReport?.executiveRecommendations?.[0];

  const whatHappened =
    topInsight?.title ??
    live.plantHealth?.headline ??
    operations?.plantHealth.insight.line1 ??
    "Plant operating within monitored parameters.";

  const affectedEquipment = topInsight
    ? [topInsight.category, ...(topInsight.description.match(/Boiler\s*#?\d/gi) ?? [])].filter(Boolean)
    : live.warnings.length
      ? live.warnings.slice(0, 2)
      : ["Steam Header"];

  const probableCause = jarvis?.cause ?? topInsight?.description ?? "Under engineering review";
  const recommendedAction =
    jarvis?.action ?? topRecommendation?.title ?? enterpriseRec?.title ?? "Review plant performance";
  const potentialImpact =
    jarvis?.benefit ??
    (report.businessImpact
      ? `${formatCurrency(report.businessImpact.annualCostSaving / 365, report.businessImpact.currency)}/day`
      : operations?.recommendations.estimatedSaving
        ? formatCurrency(operations.recommendations.estimatedSaving)
        : "Impact under assessment");

  const metrics = report.executiveKPIs
    .filter((kpi) => !INTERNAL_KPI_IDS.has(kpi.id))
    .slice(0, 2)
    .map((kpi) => ({
      label: kpi.label,
      value: kpi.value,
      trend: kpi.status === "green" ? ("up" as const) : kpi.status === "orange" ? ("down" as const) : ("flat" as const),
    }));

  if (metrics.length === 0 && operations?.kpis.length) {
    operations.kpis.slice(0, 2).forEach((kpi) => {
      metrics.push({
        label: kpi.label,
        value: kpi.value,
        trend: kpi.comparison?.includes("▼") ? "down" : kpi.comparison?.includes("▲") ? "up" : "flat",
      });
    });
  }

  return {
    greeting: greetingForHour(new Date().getHours(), userName),
    shiftLabel: live.currentShift ? `${live.currentShift} Shift` : "Current Shift",
    plantStatus: plantStatus.status,
    plantStatusLabel: plantStatus.label,
    headline: live.plantHealth?.label ?? plantStatus.label,
    whatHappened,
    affectedEquipment: [...new Set(affectedEquipment.map(String))],
    probableCause,
    recommendedAction,
    potentialImpact,
    investigateHref: "/boiler?health=true&openEvidence=true",
    investigateLabel: affectedEquipment[0]?.toString().includes("Boiler")
      ? `Investigate ${affectedEquipment.find((e) => /boiler/i.test(String(e))) ?? "Boiler #2"}`
      : "Investigate Equipment",
    metrics,
  };
}

export function mapEngineeringCopilot(
  report: ExecutiveDashboardReport,
  operations: MissionControlOperationsReadModel | null
): EngineeringCopilotView {
  const jarvis = operations?.jarvis;
  const topInsight = report.insights[0];
  const topRec = report.recommendations[0];
  const enterpriseRec = report.enterpriseReport?.executiveRecommendations?.[0];

  return {
    todaySummary:
      report.liveDashboard.plantHealth?.headline ??
      operations?.plantHealth.insight.line1 ??
      "Plant condition stable with monitored engineering signals.",
    mostImportantChange: topInsight?.title ?? jarvis?.problem ?? "No significant change detected",
    mostAffectedEquipment:
      topInsight?.category ?? operations?.findings.insight.line1 ?? "Steam Utility Area",
    mostProbableCause: jarvis?.cause ?? topInsight?.description ?? "Awaiting correlation analysis",
    recommendedAction: jarvis?.action ?? topRec?.title ?? enterpriseRec?.title ?? "Continue monitoring",
    expectedSaving:
      jarvis?.benefit ??
      (report.businessImpact
        ? formatCurrency(report.businessImpact.annualCostSaving, report.businessImpact.currency)
        : operations?.recommendations.estimatedSaving
          ? formatCurrency(operations.recommendations.estimatedSaving)
          : "—"),
    confidence: jarvis?.confidence ?? report.liveDashboard.executionSummary?.confidence ?? 0.72,
    investigationHref: "/boiler?health=true&openEvidence=true",
  };
}

function kpiPriority(status: string, label: string): PrimaryKpiView["priority"] {
  const lower = label.toLowerCase();
  if (status === "red" || lower.includes("critical") || lower.includes("alarm")) return "critical";
  if (status === "orange" || status === "yellow" || lower.includes("efficiency") || lower.includes("gas"))
    return "warning";
  if (status === "gray") return "informational";
  return "normal";
}

export function mapPrimaryKpis(report: ExecutiveDashboardReport): PrimaryKpiView[] {
  const kpis = report.executiveKPIs
    .filter((kpi) => !INTERNAL_KPI_IDS.has(kpi.id))
    .map((kpi) => ({
      id: kpi.id,
      label: kpi.label,
      value: kpi.value,
      unit: kpi.unit,
      priority: kpiPriority(kpi.status, kpi.label),
      status: mapStatusColor(kpi.status),
    }));

  const priorityOrder = { critical: 0, warning: 1, normal: 2, informational: 3 };
  return kpis.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}

export function mapBusinessImpact(report: ExecutiveDashboardReport): BusinessImpactView {
  const impact = report.businessImpact;
  const enterprise = report.enterpriseReport?.businessImpact;
  const currency = impact?.currency ?? enterprise?.currency ?? "IDR";
  const saving = impact?.annualCostSaving ?? enterprise?.annualCostSaving ?? 0;
  const topRisk = report.risks[0];

  return {
    expectedSaving: saving ? formatCurrency(saving, currency) : "—",
    fuelLoss: topRisk?.title.includes("Fuel") ? topRisk.title : "Monitored via correlation engine",
    productionRisk: topRisk?.severity === "CRITICAL" ? topRisk.title : "Low — within tolerance",
    availabilityRisk: impact ? `${impact.availabilityGainPercent.toFixed(1)}% gain potential` : "Stable",
    maintenanceRisk: impact ? `${impact.reliabilityGainPercent.toFixed(1)}% reliability gain` : "Scheduled",
    priority: report.recommendations[0]?.priority ?? "MEDIUM",
  };
}

export function mapEngineeringIntelligence(
  report: ExecutiveDashboardReport,
  operations: MissionControlOperationsReadModel | null
): EngineeringIntelligenceView {
  const jarvis = operations?.jarvis;
  const topInsight = report.insights[0];

  return {
    problem: jarvis?.problem ?? topInsight?.title ?? "No active engineering problem",
    reason: jarvis?.cause ?? topInsight?.description ?? "Root cause under analysis",
    impact: jarvis?.benefit ?? operations?.predictions.insight.line1 ?? "Business impact being quantified",
    action: jarvis?.action ?? report.recommendations[0]?.title ?? "Monitor and validate",
    expectedSaving:
      operations?.recommendations.estimatedSaving
        ? formatCurrency(operations.recommendations.estimatedSaving)
        : report.businessImpact
          ? formatCurrency(report.businessImpact.annualCostSaving, report.businessImpact.currency)
          : "—",
    confidence: jarvis?.confidence ?? report.liveDashboard.executionSummary?.confidence ?? 0.7,
    investigationHref: "/boiler?health=true&openEvidence=true",
  };
}

export function mapPlantActivity(report: ExecutiveDashboardReport): PlantActivityView[] {
  return report.timeline.slice(0, 10).map((entry) => ({
    id: entry.id,
    label: entry.label,
    timestamp: entry.timestamp,
    status: mapStatusColor(entry.status),
    detail: entry.detail,
  }));
}

export function mapMiniPlantStatusMap(report: ExecutiveDashboardReport): MiniPlantEquipmentView[] {
  const plantScore = report.liveDashboard.plantHealth?.score ?? report.plantHealth;
  const defaultStatus = plantScore >= 85 ? "healthy" : plantScore >= 70 ? "attention" : "critical";

  const equipment: MiniPlantEquipmentView[] = [
    { id: "blr-a", name: "Boiler #1", status: mapHealthStatus(BOILER_FLEET["blr-a"].status ?? defaultStatus), href: "/boiler?equipment=blr-a" },
    { id: "blr-b", name: "Boiler #2", status: mapHealthStatus(BOILER_FLEET["blr-b"].status ?? defaultStatus), href: "/boiler?equipment=blr-b&health=true" },
    { id: "blr-c", name: "Boiler #3", status: mapHealthStatus(BOILER_FLEET["blr-c"].status ?? defaultStatus), href: "/boiler?equipment=blr-c" },
    { id: "softener", name: "Softener", status: "information", href: "/boiler?discipline=water-treatment" },
    { id: "deaerator", name: "Deaerator", status: defaultStatus, href: "/boiler?discipline=feedwater" },
    { id: "steam-header", name: "Steam Header", status: defaultStatus, href: "/boiler?discipline=steam" },
    { id: "condensate", name: "Condensate", status: "healthy", href: "/boiler?discipline=steam" },
    { id: "flash-tank", name: "Flash Tank", status: "healthy", href: "/boiler" },
    { id: "feedwater", name: "Feedwater", status: defaultStatus, href: "/boiler?discipline=feedwater" },
  ];

  if (report.liveDashboard.alarms?.length) {
    const alarm = report.liveDashboard.alarms[0];
    const source = alarm?.source?.toLowerCase() ?? "";
    const target = equipment.find(
      (e) => source.includes(e.id) || source.includes(e.name.toLowerCase().replace(/\s/g, ""))
    );
    if (target) target.status = "critical";
  }

  return equipment;
}

export function mapDigitalTwinNodes(report: ExecutiveDashboardReport): DigitalTwinNodeView[] {
  const mini = mapMiniPlantStatusMap(report);
  const hierarchy = [
    { id: "steam-header", name: "Steam Header", level: 0 },
    { id: "blr-a", name: "Boiler 1", level: 1 },
    { id: "blr-b", name: "Boiler 2", level: 1 },
    { id: "blr-c", name: "Boiler 3", level: 1 },
    { id: "economizer", name: "Economizer", level: 2 },
    { id: "feedwater", name: "Feedwater", level: 3 },
    { id: "deaerator", name: "Deaerator", level: 4 },
    { id: "softener", name: "Softener", level: 5 },
    { id: "condensate", name: "Condensate Tank", level: 6 },
    { id: "flash-tank", name: "Flash Tank", level: 7 },
    { id: "gas-regulator", name: "Gas Regulator", level: 8 },
    { id: "stack", name: "Stack", level: 9 },
  ];

  return hierarchy.map((node) => {
    const match = mini.find((e) => e.id === node.id || e.name.toLowerCase().includes(node.name.toLowerCase()));
    const status = match?.status ?? "healthy";
    const operationalState =
      status === "critical"
        ? ("alarm" as const)
        : status === "attention"
          ? ("standby" as const)
          : status === "offline"
            ? ("offline" as const)
            : ("running" as const);

    return {
      id: node.id,
      name: node.name,
      status,
      operationalState,
      href: match?.href ?? `/boiler?equipment=${node.id}`,
      level: node.level,
    };
  });
}

export function mapCriticalAlerts(report: ExecutiveDashboardReport) {
  const alerts = report.liveDashboard.alarms?.slice(0, 5).map((alarm) => ({
    id: alarm.id,
    title: alarm.title,
    severity: mapStatusColor(alarm.severity === "critical" ? "red" : "orange"),
    detail: alarm.message,
  })) ?? [];

  report.risks
    .filter((r) => r.severity === "CRITICAL" || r.severity === "HIGH")
    .slice(0, 3)
    .forEach((risk) => {
      alerts.push({
        id: risk.id,
        title: risk.title,
        severity: risk.severity === "CRITICAL" ? "critical" : "attention",
        detail: risk.severity,
      });
    });

  return alerts.slice(0, 5);
}

export function mapExecutiveDecisionCenter(
  report: ExecutiveDashboardReport,
  operations: MissionControlOperationsReadModel | null,
  userName?: string
): ExecutiveDecisionCenterView {
  return {
    hero: mapExecutiveHero(report, operations, userName),
    copilot: mapEngineeringCopilot(report, operations),
    quickActions: mapExecutiveQuickActions(),
    context: mapEquipmentContext(report, userName),
    criticalAlerts: mapCriticalAlerts(report),
    primaryKpis: mapPrimaryKpis(report),
    businessImpact: mapBusinessImpact(report),
    intelligence: mapEngineeringIntelligence(report, operations),
    activity: mapPlantActivity(report),
    miniMap: mapMiniPlantStatusMap(report),
    digitalTwin: mapDigitalTwinNodes(report),
  };
}
