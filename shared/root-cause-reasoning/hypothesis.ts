/**
 * Hypothesis engine and rule activation evaluators.
 * Registry-driven — generates and ranks root cause hypotheses.
 */

import type {
  EvidenceAttachment,
  NormalizedReasoningContext,
  ReasoningConfidenceLevel,
  RootCauseHypothesis,
  RootCauseReasoningRule,
} from "./types";
import { buildSupportingEvidence, buildContradictingEvidence } from "./evidence";
import { calculateHypothesisConfidence } from "./confidence";

export type ActivationResult = {
  ruleId: string;
  activated: boolean;
  activationReason: string;
};

type ActivationEvaluator = (
  context: NormalizedReasoningContext,
  rule: RootCauseReasoningRule
) => ActivationResult;

/** Cause label → supporting capability/signal/kpi mapping. */
const CAUSE_EVIDENCE_MAP: Record<
  string,
  { capabilities: string[]; signals: string[]; kpis: string[] }
> = {
  "Excess Air": {
    capabilities: ["excess-air"],
    signals: ["excess-air"],
    kpis: ["excess-air"],
  },
  "Burner Degradation": {
    capabilities: ["burner-performance"],
    signals: ["burner"],
    kpis: ["burner-performance"],
  },
  "Tube Scaling": {
    capabilities: ["water-hardness", "boiler-efficiency"],
    signals: ["hardness-breakthrough", "tube-scaling"],
    kpis: ["water-hardness", "boiler-efficiency"],
  },
  "Steam Leakage": {
    capabilities: ["steam-production", "steam-distribution"],
    signals: ["steam-production-low", "steam-distribution-loss"],
    kpis: ["steam-production"],
  },
  "Poor Blowdown": {
    capabilities: ["blowdown-optimization"],
    signals: ["blowdown-low"],
    kpis: ["blowdown-performance"],
  },
  "Low Heat Transfer": {
    capabilities: ["stack-loss", "water-hardness"],
    signals: ["stack-loss", "heat-transfer-loss"],
    kpis: ["stack-loss", "boiler-efficiency"],
  },
  Scale: {
    capabilities: ["water-hardness", "boiler-efficiency"],
    signals: ["hardness-breakthrough", "tube-scaling"],
    kpis: ["water-hardness"],
  },
  "Poor Combustion": {
    capabilities: ["combustion-efficiency", "burner-performance"],
    signals: ["combustion"],
    kpis: ["combustion-efficiency"],
  },
  "Steam Distribution Loss": {
    capabilities: ["steam-distribution", "steam-pressure"],
    signals: ["steam-distribution-loss"],
    kpis: ["steam-distribution"],
  },
  "High Stack Loss": {
    capabilities: ["stack-loss", "flue-gas-loss"],
    signals: ["stack-loss"],
    kpis: ["stack-loss"],
  },
  "Improper Blowdown": {
    capabilities: ["blowdown-optimization", "conductivity-management"],
    signals: ["blowdown-low", "conductivity-high"],
    kpis: ["blowdown-performance"],
  },
  "Low Blowdown": {
    capabilities: ["blowdown-optimization"],
    signals: ["blowdown-low"],
    kpis: ["blowdown-performance"],
  },
  "Analyzer Drift": {
    capabilities: ["conductivity-management"],
    signals: ["conductivity-high"],
    kpis: ["boiler-conductivity"],
  },
  "Chemical Imbalance": {
    capabilities: ["chemical-dosing", "ph-management"],
    signals: ["chemical"],
    kpis: ["chemical-dosing-health"],
  },
  "Poor Cycles Control": {
    capabilities: ["cycles-of-concentration"],
    signals: ["conductivity-high"],
    kpis: ["cycles-of-concentration"],
  },
  "Softener Failure": {
    capabilities: ["softener-performance"],
    signals: ["softener"],
    kpis: ["softener-health"],
  },
  "Resin Exhaustion": {
    capabilities: ["resin-health", "softener-performance"],
    signals: ["resin-exhausted"],
    kpis: ["resin-health"],
  },
  "Valve Leakage": {
    capabilities: ["softener-performance"],
    signals: ["hardness-breakthrough"],
    kpis: ["water-hardness"],
  },
  "Bypass Open": {
    capabilities: ["softener-performance"],
    signals: ["hardness-breakthrough"],
    kpis: ["water-hardness"],
  },
  "Sampling Error": {
    capabilities: ["water-hardness", "deaerator-water-quality"],
    signals: [],
    kpis: [],
  },
  "Steam Demand Spike": {
    capabilities: ["steam-demand"],
    signals: ["steam-demand"],
    kpis: ["steam-demand"],
  },
  "Distribution Restriction": {
    capabilities: ["steam-distribution"],
    signals: ["steam-distribution-loss"],
    kpis: ["steam-distribution"],
  },
  "Production Loss": {
    capabilities: ["steam-production"],
    signals: ["steam-production-low"],
    kpis: ["steam-production"],
  },
  "Control Valve": {
    capabilities: ["steam-pressure"],
    signals: ["steam-pressure-low"],
    kpis: ["steam-pressure"],
  },
  "Steam Leak": {
    capabilities: ["steam-distribution", "condensate-return"],
    signals: ["steam-distribution-loss", "condensate-loss"],
    kpis: ["steam-distribution"],
  },
  "Poor Deaerator": {
    capabilities: ["deaerator-water-quality", "deaerator-performance"],
    signals: ["deaerator-poor", "oxygen-high"],
    kpis: ["deaerator-water-quality"],
  },
  "Air Leakage": {
    capabilities: ["deaerator-performance"],
    signals: ["oxygen-high"],
    kpis: ["deaerator-water-quality"],
  },
  "Poor Venting": {
    capabilities: ["deaerator-performance"],
    signals: ["oxygen-high"],
    kpis: ["deaerator-water-quality"],
  },
  "Water Quality": {
    capabilities: ["water-hardness", "conductivity-management"],
    signals: ["hardness-breakthrough", "conductivity-high"],
    kpis: ["water-hardness"],
  },
  Overdosing: {
    capabilities: ["chemical-dosing"],
    signals: ["chemical-overdose"],
    kpis: ["chemical-dosing-health"],
  },
  "Controller Failure": {
    capabilities: ["chemical-dosing"],
    signals: ["chemical"],
    kpis: ["chemical-dosing-health"],
  },
  Leakage: {
    capabilities: ["chemical-dosing"],
    signals: ["chemical"],
    kpis: ["chemical-dosing-health"],
  },
  "Chemical Program": {
    capabilities: ["chemical-dosing", "ph-management"],
    signals: ["chemical"],
    kpis: ["chemical-dosing-health"],
  },
  "Flash Steam Loss": {
    capabilities: ["flash-tank-performance"],
    signals: ["condensate-loss"],
    kpis: ["condensate-return"],
  },
  "Drain Open": {
    capabilities: ["condensate-return"],
    signals: ["condensate-loss"],
    kpis: ["condensate-return"],
  },
  "Production Change": {
    capabilities: ["steam-demand", "makeup-water-ratio"],
    signals: ["steam-demand"],
    kpis: ["makeup-water-ratio"],
  },
  "Recovery Failure": {
    capabilities: ["condensate-return", "makeup-water-ratio"],
    signals: ["condensate-loss"],
    kpis: ["condensate-return"],
  },
};

function capDegraded(
  context: NormalizedReasoningContext,
  capabilityId: string
): boolean {
  return context.degradedCapabilities.some(
    (c) => c.capabilityId === capabilityId
  );
}

function hasSignal(context: NormalizedReasoningContext, code: string): boolean {
  return context.signalCodes.some(
    (s) => s === code || s.includes(code)
  );
}

function hasCorrelation(
  context: NormalizedReasoningContext,
  keywords: string[]
): boolean {
  return context.correlationFindings.some((f) =>
    keywords.some(
      (k) =>
        f.title.toLowerCase().includes(k) ||
        f.rootCauseLabel.toLowerCase().includes(k) ||
        f.ruleId.includes(k)
    )
  );
}

function buildActivation(
  rule: RootCauseReasoningRule,
  activated: boolean,
  reason: string
): ActivationResult {
  return { ruleId: rule.id, activated, activationReason: reason };
}

const activateFuelConsumptionHigh: ActivationEvaluator = (ctx, rule) => {
  const activated =
    capDegraded(ctx, "specific-gas") ||
    capDegraded(ctx, "excess-air") ||
    hasSignal(ctx, "fuel-waste") ||
    hasCorrelation(ctx, ["fuel-waste", "fuel"]);
  return buildActivation(
    rule,
    activated,
    activated
      ? "Fuel consumption elevated — specific gas, excess air, or fuel-waste correlation active."
      : "No fuel consumption degradation detected."
  );
};

const activateBoilerEfficiencyLow: ActivationEvaluator = (ctx, rule) => {
  const activated =
    capDegraded(ctx, "boiler-efficiency") ||
    capDegraded(ctx, "combustion-efficiency") ||
    hasCorrelation(ctx, ["heat-transfer", "efficiency", "tube-scaling"]);
  return buildActivation(
    rule,
    activated,
    activated
      ? "Boiler efficiency degraded or heat-transfer correlation active."
      : "Boiler efficiency within acceptable range."
  );
};

const activateHighConductivity: ActivationEvaluator = (ctx, rule) => {
  const activated =
    capDegraded(ctx, "conductivity-management") ||
    hasSignal(ctx, "conductivity-high") ||
    hasCorrelation(ctx, ["blowdown"]);
  return buildActivation(
    rule,
    activated,
    activated
      ? "Conductivity management degraded or blowdown correlation active."
      : "Conductivity within control limits."
  );
};

const activateHighHardness: ActivationEvaluator = (ctx, rule) => {
  const activated =
    capDegraded(ctx, "water-hardness") ||
    capDegraded(ctx, "softener-performance") ||
    hasSignal(ctx, "hardness") ||
    hasCorrelation(ctx, ["tube-scaling", "water-side"]);
  return buildActivation(
    rule,
    activated,
    activated
      ? "Water hardness or softener performance degraded."
      : "Water hardness within acceptable limits."
  );
};

const activateSteamPressureLow: ActivationEvaluator = (ctx, rule) => {
  const activated =
    capDegraded(ctx, "steam-pressure") ||
    hasSignal(ctx, "steam-pressure-low") ||
    hasCorrelation(ctx, ["steam-distribution"]);
  return buildActivation(
    rule,
    activated,
    activated
      ? "Steam pressure degraded or distribution correlation active."
      : "Steam pressure within setpoint."
  );
};

const activateHighOxygen: ActivationEvaluator = (ctx, rule) => {
  const activated =
    capDegraded(ctx, "deaerator-water-quality") ||
    capDegraded(ctx, "deaerator-performance") ||
    hasSignal(ctx, "oxygen") ||
    hasCorrelation(ctx, ["deaeration", "poor-deaeration"]);
  return buildActivation(
    rule,
    activated,
    activated
      ? "Deaerator water quality degraded or oxygen signal active."
      : "Dissolved oxygen within acceptable limits."
  );
};

const activateHighChemicalConsumption: ActivationEvaluator = (ctx, rule) => {
  const activated =
    capDegraded(ctx, "chemical-dosing") || hasSignal(ctx, "chemical");
  return buildActivation(
    rule,
    activated,
    activated
      ? "Chemical dosing capability degraded."
      : "Chemical consumption within baseline."
  );
};

const activateLowCondensateReturn: ActivationEvaluator = (ctx, rule) => {
  const activated =
    capDegraded(ctx, "condensate-return") ||
    capDegraded(ctx, "makeup-water-ratio") ||
    hasSignal(ctx, "condensate") ||
    hasCorrelation(ctx, ["condensate-recovery"]);
  return buildActivation(
    rule,
    activated,
    activated
      ? "Condensate return or makeup ratio degraded."
      : "Condensate recovery within target."
  );
};

export const ACTIVATION_EVALUATORS: Record<string, ActivationEvaluator> = {
  activateFuelConsumptionHigh,
  activateBoilerEfficiencyLow,
  activateHighConductivity,
  activateHighHardness,
  activateSteamPressureLow,
  activateHighOxygen,
  activateHighChemicalConsumption,
  activateLowCondensateReturn,
};

export function evaluateRuleActivation(
  context: NormalizedReasoningContext,
  rule: RootCauseReasoningRule
): ActivationResult {
  const evaluator = ACTIVATION_EVALUATORS[rule.activationFunction];
  if (!evaluator) {
    return buildActivation(
      rule,
      false,
      `No activation evaluator registered for ${rule.activationFunction}.`
    );
  }
  return evaluator(context, rule);
}

export function evaluateAllActivations(
  context: NormalizedReasoningContext,
  rules: RootCauseReasoningRule[]
): ActivationResult[] {
  return rules.map((rule) => evaluateRuleActivation(context, rule));
}

function scoreCauseEvidence(
  context: NormalizedReasoningContext,
  causeLabel: string,
  rule: RootCauseReasoningRule
): {
  supporting: EvidenceAttachment[];
  contradicting: EvidenceAttachment[];
  rawScore: number;
} {
  const mapping = CAUSE_EVIDENCE_MAP[causeLabel] ?? {
    capabilities: [],
    signals: [],
    kpis: [],
  };

  const supporting = buildSupportingEvidence(context, rule, {
    capabilities: mapping.capabilities,
    signals: mapping.signals,
    kpis: mapping.kpis,
  });

  const contradicting = buildContradictingEvidence(context, {
    capabilities: mapping.capabilities,
    signals: mapping.signals,
  });

  const capHits = mapping.capabilities.filter((c) => capDegraded(context, c)).length;
  const signalHits = mapping.signals.filter((s) => hasSignal(context, s)).length;
  const correlationHit = context.correlationRootCauses.some((r) =>
    r.toLowerCase().includes(causeLabel.toLowerCase().split(" ")[0] ?? "")
  );

  const rawScore =
    capHits * 25 +
    signalHits * 15 +
    (correlationHit ? 20 : 0) +
    (supporting.length > 0 ? 10 : 0) -
    contradicting.length * 10;

  return { supporting, contradicting, rawScore: Math.max(0, rawScore) };
}

export function generateHypotheses(
  context: NormalizedReasoningContext,
  rule: RootCauseReasoningRule,
  historicalConsistency = 50
): RootCauseHypothesis[] {
  const hypotheses = rule.possibleCauses.map((causeLabel, index) => {
    const { supporting, contradicting, rawScore } = scoreCauseEvidence(
      context,
      causeLabel,
      rule
    );

    const { score, level } = calculateHypothesisConfidence(
      rawScore,
      supporting.length,
      contradicting.length,
      rule.supportingDisciplines,
      context,
      historicalConsistency
    );

    const reasoning =
      supporting.length > 0
        ? `${causeLabel}: ${supporting.length} supporting evidence items, ${contradicting.length} contradicting.`
        : `${causeLabel}: insufficient direct evidence — candidate from registry pattern.`;

    return {
      id: `hyp-${rule.id}-${index}`,
      ruleId: rule.id,
      problemTitle: rule.title,
      causeLabel,
      confidence: score,
      confidenceLevel: level,
      supportingEvidence: supporting,
      contradictingEvidence: contradicting,
      reasoning,
      rank: 0,
    };
  });

  const sorted = [...hypotheses].sort((a, b) => b.confidence - a.confidence);
  return sorted.map((h, i) => ({ ...h, rank: i + 1 }));
}

export function rankHypotheses(
  hypotheses: RootCauseHypothesis[]
): RootCauseHypothesis[] {
  return [...hypotheses]
    .sort((a, b) => b.confidence - a.confidence)
    .map((h, i) => ({ ...h, rank: i + 1 }));
}

export function getMostProbableHypothesis(
  hypotheses: RootCauseHypothesis[]
): RootCauseHypothesis | null {
  const ranked = rankHypotheses(hypotheses);
  return ranked[0] ?? null;
}

export function deriveConfidenceLevel(
  score: number
): ReasoningConfidenceLevel {
  if (score <= 0) return "unknown";
  if (score >= 90) return "very-high";
  if (score >= 75) return "high";
  if (score >= 55) return "medium";
  return "low";
}
