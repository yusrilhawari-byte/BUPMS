import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import type { KpiDomain, KpiItem } from "@/features/engineering-performance/types/performance.types";
import {
  FORMULA_NAMES,
  KPI_TARGETS,
} from "@/features/engineering-performance/constants/performance-config";
import { computeDeviation } from "@/features/engineering-performance/shared/score.helper";

const DOMAIN_FORMULAS: Record<KpiDomain, string[]> = {
  boiler: [
    FORMULA_NAMES.boilerEfficiency,
    FORMULA_NAMES.steamGeneration,
    FORMULA_NAMES.steamFuelRatio,
    FORMULA_NAMES.equivalentEvaporation,
    FORMULA_NAMES.boilerLoadPercentage,
  ],
  combustion: [
    FORMULA_NAMES.excessAir,
    FORMULA_NAMES.combustionEfficiency,
    FORMULA_NAMES.airFuelRatio,
  ],
  "heat-loss": [
    FORMULA_NAMES.stackLoss,
    FORMULA_NAMES.blowdownLoss,
    FORMULA_NAMES.radiationLoss,
    FORMULA_NAMES.totalHeatLoss,
  ],
  water: [FORMULA_NAMES.blowdownPercentage, FORMULA_NAMES.cyclesOfConcentration],
  energy: [
    FORMULA_NAMES.fuelConsumption,
    FORMULA_NAMES.steamCost,
    FORMULA_NAMES.fuelCost,
    FORMULA_NAMES.dailyEnergyKpi,
    FORMULA_NAMES.enpi,
  ],
  utilities: [],
};

function toKpiItem(result: CalculationResult, domain: KpiDomain): KpiItem {
  const target = KPI_TARGETS[result.formulaName as keyof typeof KPI_TARGETS] ?? 0;

  return {
    name: result.formulaName,
    domain,
    value: result.value,
    unit: result.unit,
    status: result.status,
    rating: result.rating,
    target,
    deviation: computeDeviation(result.value, target),
    formulaName: result.formulaName,
  };
}

function evaluateDomain(
  results: CalculationResult[],
  domain: KpiDomain,
  formulaNames: string[]
): KpiItem[] {
  const kpis: KpiItem[] = [];

  for (const formulaName of formulaNames) {
    const result = results.find((r) => r.formulaName === formulaName);
    if (result) kpis.push(toKpiItem(result, domain));
  }

  return kpis;
}

export function evaluateBoilerKpi(results: CalculationResult[]): KpiItem[] {
  return evaluateDomain(results, "boiler", DOMAIN_FORMULAS.boiler);
}

export function evaluateCombustionKpi(results: CalculationResult[]): KpiItem[] {
  return evaluateDomain(results, "combustion", DOMAIN_FORMULAS.combustion);
}

export function evaluateHeatLossKpi(results: CalculationResult[]): KpiItem[] {
  return evaluateDomain(results, "heat-loss", DOMAIN_FORMULAS["heat-loss"]);
}

export function evaluateWaterKpi(results: CalculationResult[]): KpiItem[] {
  return evaluateDomain(results, "water", DOMAIN_FORMULAS.water);
}

export function evaluateEnergyKpi(results: CalculationResult[]): KpiItem[] {
  return evaluateDomain(results, "energy", DOMAIN_FORMULAS.energy);
}

export function evaluateUtilitiesKpi(results: CalculationResult[]): KpiItem[] {
  return results
    .filter((r) => {
      const known = Object.values(DOMAIN_FORMULAS).flat();
      return !known.includes(r.formulaName);
    })
    .map((r) => toKpiItem(r, "utilities"));
}

/** Evaluates all KPI domains from CalculationResult input. */
export function evaluateAllKpis(results: CalculationResult[]): KpiItem[] {
  return [
    ...evaluateBoilerKpi(results),
    ...evaluateCombustionKpi(results),
    ...evaluateHeatLossKpi(results),
    ...evaluateWaterKpi(results),
    ...evaluateEnergyKpi(results),
    ...evaluateUtilitiesKpi(results),
  ];
}
