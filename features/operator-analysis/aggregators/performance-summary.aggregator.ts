import type { EngineeringExecutionResult } from "@/features/engineering-execution/types/execution-result";
import type { OperatorStatusCard, OperationalStatus, StatusCardDomain } from "@/features/operator-analysis/types";
import { DOMAIN_LABELS } from "@/features/operator-analysis/constants";
import {
  calculationStatusToOperational,
  findCalculationValue,
  formatPercent,
  formatValue,
  scoreToHealthLevel,
  severityToOperationalStatus,
} from "@/features/operator-analysis/utils";

function domainFromKpi(domain: string): StatusCardDomain | null {
  const map: Record<string, StatusCardDomain> = {
    boiler: "boiler",
    combustion: "combustion",
    steam: "steam",
    water: "water",
    energy: "fuel",
    "heat-loss": "boiler",
  };
  return map[domain] ?? null;
}

function buildStatusCard(
  domain: StatusCardDomain,
  headline: string,
  detail: string,
  status: OperationalStatus
): OperatorStatusCard {
  const level =
    status === "critical"
      ? "red"
      : status === "warning"
        ? "orange"
        : status === "attention"
          ? "yellow"
          : "green";

  return {
    domain,
    label: DOMAIN_LABELS[domain] ?? domain,
    status,
    level,
    headline,
    detail,
  };
}

export type PerformanceSummary = {
  boilerEfficiency: string | null;
  steamProduction: string | null;
  steamPressureStatus: OperatorStatusCard;
  combustionStatus: OperatorStatusCard;
  fuelConsumptionStatus: OperatorStatusCard;
  waterTreatmentStatus: OperatorStatusCard;
  statusCards: OperatorStatusCard[];
  overallStatus: OperationalStatus;
};

export function aggregatePerformanceSummary(
  result: EngineeringExecutionResult
): PerformanceSummary {
  const calc = result.calculationReport?.results;
  const perf = result.performanceReport;

  const efficiency = findCalculationValue(calc, ["Boiler Efficiency", "Efficiency"]);
  const steam = findCalculationValue(calc, ["Steam Generation", "Steam Flow", "Steam"]);
  const stack = findCalculationValue(calc, ["Stack Loss"]);
  const excessAir = findCalculationValue(calc, ["Excess Air"]);
  const fuel = findCalculationValue(calc, ["Fuel Consumption", "Fuel"]);
  const blowdown = findCalculationValue(calc, ["Blowdown"]);

  const boilerEfficiency = efficiency ? formatPercent(efficiency.value) : null;
  const steamProduction = steam ? formatValue(steam.value, steam.unit) : null;

  const cards = new Map<StatusCardDomain, OperatorStatusCard>();

  if (perf?.kpis) {
    for (const kpi of perf.kpis) {
      const domain = domainFromKpi(kpi.domain);
      if (!domain || cards.has(domain)) continue;
      cards.set(
        domain,
        buildStatusCard(
          domain,
          kpi.name,
          `${kpi.value}${kpi.unit} — ${kpi.status}`,
          calculationStatusToOperational(kpi.status)
        )
      );
    }
  }

  const steamPressureStatus =
    cards.get("steam") ??
    buildStatusCard(
      "steam",
      steam ? "Steam Output" : "Steam System",
      steam ? formatValue(steam.value, steam.unit) ?? "No steam data" : "Awaiting readings",
      steam ? "normal" : "attention"
    );

  const combustionStatus =
    cards.get("combustion") ??
    buildStatusCard(
      "combustion",
      excessAir ? "Combustion Air" : "Combustion",
      excessAir
        ? `${excessAir.value}${excessAir.unit} excess air`
        : stack
          ? `Stack loss ${stack.value}${stack.unit}`
          : "Combustion within normal range",
      excessAir && excessAir.value > 15 ? "warning" : "normal"
    );

  const fuelConsumptionStatus =
    cards.get("fuel") ??
    buildStatusCard(
      "fuel",
      fuel ? "Fuel Use" : "Fuel System",
      fuel ? formatValue(fuel.value, fuel.unit) ?? "Fuel data available" : "Fuel use normal",
      "normal"
    );

  const waterTreatmentStatus =
    cards.get("water") ??
    buildStatusCard(
      "water",
      blowdown ? "Water Treatment" : "Boiler Water",
      blowdown
        ? `Blowdown ${blowdown.value}${blowdown.unit}`
        : "Water chemistry within range",
      blowdown && blowdown.value > 5 ? "attention" : "normal"
    );

  const boilerCard =
    cards.get("boiler") ??
    buildStatusCard(
      "boiler",
      "Boiler Performance",
      boilerEfficiency ? `${boilerEfficiency} efficiency` : "Boiler operating",
      perf ? calculationStatusToOperational(perf.overallStatus) : "normal"
    );

  cards.set("boiler", boilerCard);
  cards.set("steam", steamPressureStatus);
  cards.set("combustion", combustionStatus);
  cards.set("fuel", fuelConsumptionStatus);
  cards.set("water", waterTreatmentStatus);

  const safetyFinding = result.findingReport?.findings.find(
    (f) => f.category === "safety" || f.severity === "critical"
  );
  if (safetyFinding) {
    cards.set(
      "safety",
      buildStatusCard(
        "safety",
        "Safety Check",
        safetyFinding.title,
        severityToOperationalStatus(safetyFinding.severity)
      )
    );
  } else {
    cards.set(
      "safety",
      buildStatusCard("safety", "Safety", "No active safety concerns", "normal")
    );
  }

  const overallStatus =
    perf?.overallStatus === "CRITICAL"
      ? "critical"
      : perf?.overallStatus === "WARNING"
        ? "warning"
        : scoreToHealthLevel(perf?.healthScore ?? 100) === "red"
          ? "critical"
          : "normal";

  return {
    boilerEfficiency,
    steamProduction,
    steamPressureStatus,
    combustionStatus,
    fuelConsumptionStatus,
    waterTreatmentStatus,
    statusCards: Array.from(cards.values()),
    overallStatus,
  };
}
