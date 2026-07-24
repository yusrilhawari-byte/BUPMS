import { fail, type Result } from "@/lib/core/application/result";
import type {
  CalculationResult,
  FormulaCategory,
  FormulaModule,
  RegisteredFormula,
} from "@/features/engineering-calculation/types/calculation.types";
import { createFormulaExecutor } from "@/features/engineering-calculation/shared/formula.factory";

// Boiler
import { boilerEfficiencyFormula } from "@/features/engineering-calculation/boiler/boiler-efficiency.formula";
import { steamGenerationFormula } from "@/features/engineering-calculation/boiler/steam-generation.formula";
import { steamFuelRatioFormula } from "@/features/engineering-calculation/boiler/steam-fuel-ratio.formula";
import { equivalentEvaporationFormula } from "@/features/engineering-calculation/boiler/equivalent-evaporation.formula";
import { boilerLoadPercentageFormula } from "@/features/engineering-calculation/boiler/boiler-load-percentage.formula";

// Combustion
import { excessAirFormula } from "@/features/engineering-calculation/combustion/excess-air.formula";
import { combustionEfficiencyFormula } from "@/features/engineering-calculation/combustion/combustion-efficiency.formula";
import { airFuelRatioFormula } from "@/features/engineering-calculation/combustion/air-fuel-ratio.formula";

// Heat Transfer
import { stackLossFormula } from "@/features/engineering-calculation/heat-transfer/stack-loss.formula";
import { blowdownLossFormula } from "@/features/engineering-calculation/heat-transfer/blowdown-loss.formula";
import { radiationLossFormula } from "@/features/engineering-calculation/heat-transfer/radiation-loss.formula";
import { totalHeatLossFormula } from "@/features/engineering-calculation/heat-transfer/total-heat-loss.formula";

// Water
import { blowdownPercentageFormula } from "@/features/engineering-calculation/water/blowdown-percentage.formula";
import { cyclesOfConcentrationFormula } from "@/features/engineering-calculation/water/cycles-of-concentration.formula";

// Energy
import { fuelConsumptionFormula } from "@/features/engineering-calculation/energy/fuel-consumption.formula";
import { gasTotalizerConsumptionFormula } from "@/features/engineering-calculation/energy/gas-totalizer-consumption.formula";
import { gasAverageFlowFormula } from "@/features/engineering-calculation/energy/gas-average-flow.formula";
import { gasEquivalentNm3FlowFormula } from "@/features/engineering-calculation/energy/gas-equivalent-nm3-flow.formula";
import { steamCostFormula } from "@/features/engineering-calculation/energy/steam-cost.formula";
import { fuelCostFormula } from "@/features/engineering-calculation/energy/fuel-cost.formula";
import { dailyEnergyKpiFormula } from "@/features/engineering-calculation/energy/daily-energy-kpi.formula";
import { enpiFormula } from "@/features/engineering-calculation/energy/enpi.formula";

// Utilities
import { averageFormula } from "@/features/engineering-calculation/utilities/average.formula";
import { movingAverageFormula } from "@/features/engineering-calculation/utilities/moving-average.formula";
import { rollingAverageFormula } from "@/features/engineering-calculation/utilities/rolling-average.formula";
import { deltaFormula } from "@/features/engineering-calculation/utilities/delta.formula";
import { percentageFormula } from "@/features/engineering-calculation/utilities/percentage.formula";
import { trendFormula } from "@/features/engineering-calculation/utilities/trend.formula";

function registerModule<TInput extends Record<string, unknown>>(
  module: FormulaModule<TInput>
): RegisteredFormula {
  const executor = createFormulaExecutor(module);

  return {
    name: module.name,
    category: module.category,
    reference: module.reference,
    unit: module.unit,
    execute: (input) => executor(input as TInput),
  };
}

const ALL_FORMULAS: FormulaModule<Record<string, unknown>>[] = [
  boilerEfficiencyFormula,
  steamGenerationFormula,
  steamFuelRatioFormula,
  equivalentEvaporationFormula,
  boilerLoadPercentageFormula,
  excessAirFormula,
  combustionEfficiencyFormula,
  airFuelRatioFormula,
  stackLossFormula,
  blowdownLossFormula,
  radiationLossFormula,
  totalHeatLossFormula,
  blowdownPercentageFormula,
  cyclesOfConcentrationFormula,
  fuelConsumptionFormula,
  gasTotalizerConsumptionFormula,
  gasAverageFlowFormula,
  gasEquivalentNm3FlowFormula,
  steamCostFormula,
  fuelCostFormula,
  dailyEnergyKpiFormula,
  enpiFormula,
  averageFormula,
  movingAverageFormula,
  rollingAverageFormula,
  deltaFormula,
  percentageFormula,
  trendFormula,
];

/**
 * Central formula registry — all engineering formulas are registered here.
 * Future Rule Engine reads from this registry.
 */
export class FormulaRegistry {
  private readonly formulas = new Map<string, RegisteredFormula>();

  constructor() {
    this.registerAll();
  }

  register(formula: RegisteredFormula): void {
    this.formulas.set(formula.name, formula);
  }

  get(name: string): RegisteredFormula | null {
    return this.formulas.get(name) ?? null;
  }

  has(name: string): boolean {
    return this.formulas.has(name);
  }

  list(): RegisteredFormula[] {
    return Array.from(this.formulas.values());
  }

  listByCategory(category: FormulaCategory): RegisteredFormula[] {
    return this.list().filter((formula) => formula.category === category);
  }

  listNames(): string[] {
    return Array.from(this.formulas.keys());
  }

  count(): number {
    return this.formulas.size;
  }

  execute(name: string, input: Record<string, unknown>): Result<CalculationResult> {
    const formula = this.get(name);
    if (!formula) {
      return fail(`Formula "${name}" not found.`);
    }
    return formula.execute(input);
  }

  private registerAll(): void {
    for (const module of ALL_FORMULAS) {
      this.register(registerModule(module));
    }
  }
}

export const formulaRegistry = new FormulaRegistry();
