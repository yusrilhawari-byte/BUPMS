/**
 * Cross Discipline Correlation rule evaluators.
 * Registry-driven evaluation functions — deterministic only.
 */

import type {
  CrossDisciplineCorrelationRule,
  NormalizedCrossDisciplineContext,
  RuleEvaluationResult,
} from "./types";

type RuleEvaluator = (
  context: NormalizedCrossDisciplineContext,
  rule: CrossDisciplineCorrelationRule
) => RuleEvaluationResult;

function cap(
  context: NormalizedCrossDisciplineContext,
  disciplineId: string,
  capabilityId: string
) {
  return context.allCapabilities.find(
    (c) => c.disciplineId === disciplineId && c.capabilityId === capabilityId
  );
}

function discipline(
  context: NormalizedCrossDisciplineContext,
  disciplineId: string
) {
  return context.disciplines.find((d) => d.disciplineId === disciplineId);
}

function hasSignal(context: NormalizedCrossDisciplineContext, code: string): boolean {
  return context.allSignalCodes.some(
    (s) => s === code || s.includes(code)
  );
}

function buildResult(
  rule: CrossDisciplineCorrelationRule,
  matched: boolean,
  matchReason: string,
  supportingDisciplines: RuleEvaluationResult["supportingDisciplines"],
  supportingCapabilities: string[],
  supportingSignals: string[],
  supportingKpis: string[]
): RuleEvaluationResult {
  return {
    ruleId: rule.id,
    matched,
    matchReason,
    supportingDisciplines,
    supportingCapabilities,
    supportingSignals,
    supportingKpis,
  };
}

const evalHeatTransferLoss: RuleEvaluator = (context, rule) => {
  const hardness = cap(context, "water-treatment", "water-hardness");
  const stackLoss = cap(context, "combustion", "stack-loss");
  const matched =
    hardness?.signal === "degraded" && stackLoss?.signal === "degraded";
  return buildResult(
    rule,
    matched,
    matched
      ? "Water hardness degraded with elevated stack loss confirms heat transfer loss."
      : "Rule not matched — hardness or stack loss not concurrently degraded.",
    ["water-treatment", "combustion"],
    ["water-hardness", "stack-loss"],
    ["hardness-breakthrough", "stack-loss"].filter((s) => hasSignal(context, s)),
    rule.requiredKPIs
  );
};

const evalFuelWaste: RuleEvaluator = (context, rule) => {
  const specificGas = cap(context, "combustion", "specific-gas");
  const steamProd = cap(context, "steam", "steam-production");
  const matched =
    specificGas?.signal === "degraded" && steamProd?.signal === "degraded";
  return buildResult(
    rule,
    matched,
    matched
      ? "Specific gas elevated with steam production low indicates fuel waste."
      : "Rule not matched — specific gas or steam production not degraded.",
    ["combustion", "steam"],
    ["specific-gas", "steam-production"],
    ["steam-production-low"].filter((s) => hasSignal(context, s)),
    rule.requiredKPIs
  );
};

const evalSteamDistributionProblem: RuleEvaluator = (context, rule) => {
  const steamPressure = cap(context, "steam", "steam-pressure");
  const feedwater = discipline(context, "feedwater");
  const matched =
    steamPressure?.signal === "degraded" && feedwater?.isHealthy === true;
  return buildResult(
    rule,
    matched,
    matched
      ? "Steam pressure low with healthy feedwater isolates steam distribution restriction."
      : "Rule not matched — steam pressure not low or feedwater not healthy.",
    ["steam", "feedwater"],
    ["steam-pressure"],
    ["steam-pressure-low"].filter((s) => hasSignal(context, s)),
    rule.requiredKPIs
  );
};

const evalTubeScaling: RuleEvaluator = (context, rule) => {
  const efficiency = cap(context, "combustion", "boiler-efficiency");
  const hardness = cap(context, "water-treatment", "water-hardness");
  const matched =
    efficiency?.signal === "degraded" && hardness?.signal === "degraded";
  return buildResult(
    rule,
    matched,
    matched
      ? "Boiler efficiency low with high hardness indicates tube scaling."
      : "Rule not matched — efficiency or hardness not concurrently degraded.",
    ["combustion", "water-treatment"],
    ["boiler-efficiency", "water-hardness"],
    ["hardness-breakthrough"].filter((s) => hasSignal(context, s)),
    rule.requiredKPIs
  );
};

const evalBlowdownOptimizationRequired: RuleEvaluator = (context, rule) => {
  const conductivity = cap(context, "water-treatment", "conductivity-management");
  const blowdown = cap(context, "water-treatment", "blowdown-optimization");
  const matched =
    conductivity?.signal === "degraded" && blowdown?.signal === "degraded";
  return buildResult(
    rule,
    matched,
    matched
      ? "High conductivity with insufficient blowdown requires blowdown optimization."
      : "Rule not matched — conductivity or blowdown not degraded.",
    ["water-treatment"],
    ["conductivity-management", "blowdown-optimization"],
    ["conductivity-high", "blowdown-low"].filter((s) => hasSignal(context, s)),
    rule.requiredKPIs
  );
};

const evalPoorDeaeration: RuleEvaluator = (context, rule) => {
  const deaerator = cap(context, "water-treatment", "deaerator-water-quality");
  const chemical = cap(context, "water-treatment", "chemical-dosing");
  const matched =
    deaerator?.signal === "degraded" && chemical?.signal === "degraded";
  return buildResult(
    rule,
    matched,
    matched
      ? "Poor deaerator performance with high chemical consumption indicates oxygen ingress."
      : "Rule not matched — deaerator or chemical dosing not degraded.",
    ["water-treatment"],
    ["deaerator-water-quality", "chemical-dosing"],
    ["oxygen-high", "chemical-overdose"].filter((s) => hasSignal(context, s)),
    rule.requiredKPIs
  );
};

const evalCondensateRecoveryLoss: RuleEvaluator = (context, rule) => {
  const condensate = cap(context, "feedwater", "condensate-return");
  const makeup = cap(context, "feedwater", "makeup-water-ratio");
  const matched =
    condensate?.signal === "degraded" && makeup?.signal === "degraded";
  return buildResult(
    rule,
    matched,
    matched
      ? "Low condensate return with high makeup water indicates condensate recovery loss."
      : "Rule not matched — condensate or makeup not degraded.",
    ["feedwater"],
    ["condensate-return", "makeup-water-ratio"],
    rule.requiredSignals.filter((s) => hasSignal(context, s)),
    rule.requiredKPIs
  );
};

const evalWaterSideProblem: RuleEvaluator = (context, rule) => {
  const burner = cap(context, "combustion", "burner-performance");
  const efficiency = cap(context, "combustion", "boiler-efficiency");
  const matched =
    burner?.signal !== "degraded" &&
    burner?.signal !== "unknown" &&
    efficiency?.signal === "degraded";
  return buildResult(
    rule,
    matched,
    matched
      ? "Healthy burner with low boiler efficiency isolates water-side degradation."
      : "Rule not matched — burner degraded or efficiency not low.",
    ["combustion", "water-treatment"],
    ["burner-performance", "boiler-efficiency"],
    [],
    rule.requiredKPIs
  );
};

const evalCombustionSideProblem: RuleEvaluator = (context, rule) => {
  const waterTreatment = discipline(context, "water-treatment");
  const efficiency = cap(context, "combustion", "boiler-efficiency");
  const matched =
    waterTreatment?.isHealthy === true && efficiency?.signal === "degraded";
  return buildResult(
    rule,
    matched,
    matched
      ? "Healthy water treatment with low boiler efficiency isolates combustion-side degradation."
      : "Rule not matched — water treatment not healthy or efficiency not low.",
    ["combustion", "water-treatment"],
    ["boiler-efficiency"],
    [],
    rule.requiredKPIs
  );
};

const evalCombustionOptimizationRequired: RuleEvaluator = (context, rule) => {
  const steam = discipline(context, "steam");
  const specificGas = cap(context, "combustion", "specific-gas");
  const matched =
    steam?.isHealthy === true && specificGas?.signal === "degraded";
  return buildResult(
    rule,
    matched,
    matched
      ? "Healthy steam with elevated specific gas indicates combustion optimization required."
      : "Rule not matched — steam not healthy or specific gas not elevated.",
    ["combustion", "steam"],
    ["specific-gas"],
    [],
    rule.requiredKPIs
  );
};

export const RULE_EVALUATORS: Record<string, RuleEvaluator> = {
  evalHeatTransferLoss,
  evalFuelWaste,
  evalSteamDistributionProblem,
  evalTubeScaling,
  evalBlowdownOptimizationRequired,
  evalPoorDeaeration,
  evalCondensateRecoveryLoss,
  evalWaterSideProblem,
  evalCombustionSideProblem,
  evalCombustionOptimizationRequired,
};

export function evaluateCorrelationRule(
  context: NormalizedCrossDisciplineContext,
  rule: CrossDisciplineCorrelationRule
): RuleEvaluationResult {
  const evaluator = RULE_EVALUATORS[rule.evaluationFunction];
  if (!evaluator) {
    return buildResult(
      rule,
      false,
      `No evaluator registered for function: ${rule.evaluationFunction}`,
      [],
      [],
      [],
      []
    );
  }
  return evaluator(context, rule);
}

export function evaluateAllCorrelationRules(
  context: NormalizedCrossDisciplineContext,
  rules: CrossDisciplineCorrelationRule[]
): RuleEvaluationResult[] {
  return rules.map((rule) => evaluateCorrelationRule(context, rule));
}
