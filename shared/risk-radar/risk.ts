/**
 * Emerging risk collection — consumes deterministic outputs only.
 */

import { findRiskPattern, getMonitoringTemplate } from "./registry";
import { calculateEmergingScore, determineProbability } from "./probability";
import { assignRiskOwner } from "./owner";
import { determineSeverity, severityToLevel } from "./severity";
import { resolveTimeWindow } from "./registry";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { ExecutiveDecisionCard } from "../executive-decision-card";
import type { OperationalPriorityResult } from "../operational-priority";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type { SituationAwarenessResult } from "../situation-awareness";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type { EngineeringSignal } from "@/shared/signals";
import type {
  EmergingRisk,
  NormalizedRiskContext,
  RadarTimeWindow,
} from "./types";

let riskCounter = 0;

function nextId(): string {
  riskCounter += 1;
  return `risk-radar-${riskCounter}`;
}

function buildRisk(
  partial: Omit<
    EmergingRisk,
    "id" | "emergingScore" | "riskLevel" | "registryRuleId"
  > & { registryRuleId?: string | null },
  context: NormalizedRiskContext
): EmergingRisk {
  const pattern = partial.registryRuleId
    ? undefined
    : findRiskPattern(`${partial.title} ${partial.description}`, partial.source);

  const severity = determineSeverity(
    partial.severity,
    pattern?.baseSeverity
  );
  const { probability } = determineProbability(
    context,
    pattern?.baseProbability
  );
  const emergingScore = calculateEmergingScore(
    severity,
    probability,
    partial.confidence,
    context.trendDirection,
    context.forecastStatus
  );

  return {
    ...partial,
    id: nextId(),
    severity,
    probability,
    riskLevel: severityToLevel(severity),
    emergingScore,
    registryRuleId: partial.registryRuleId ?? pattern?.id ?? null,
    recommendedOwner: assignRiskOwner(
      partial.discipline,
      partial.title,
      partial.description,
      partial.recommendedOwner
    ),
    estimatedWindow: partial.estimatedWindow,
  };
}

export function collectFromPriority(
  operationalPriority: OperationalPriorityResult,
  context: NormalizedRiskContext
): EmergingRisk[] {
  return operationalPriority.priorityQueue
    .filter((i) => i.riskLevel === "high" || i.riskLevel === "critical" || i.priority === "P1" || i.priority === "P2")
    .slice(0, 8)
    .map((item) => {
      const { window } = resolveTimeWindow(
        item.priority,
        item.category,
        context.operationalStatus
      );
      return buildRisk(
        {
          title: item.title,
          description: item.description,
          source: "priority",
          discipline: item.discipline,
          severity: item.riskLevel as EmergingRisk["severity"],
          probability: "possible",
          businessImpact: item.businessImpact,
          estimatedWindow: window,
          recommendedOwner: item.owner,
          recommendedAction: item.recommendedAction,
          supportingSignals: item.relatedSignals,
          supportingDisciplines: [item.discipline],
          confidence: item.confidence,
        },
        context
      );
    });
}

export function collectFromSituation(
  situation: SituationAwarenessResult,
  context: NormalizedRiskContext
): EmergingRisk[] {
  return situation.attentionArea
    .filter((a) => a.severity === "high" || a.severity === "critical")
    .slice(0, 6)
    .map((area) => {
      const { window } = resolveTimeWindow("P3", "next-shift", context.operationalStatus);
      return buildRisk(
        {
          title: area.label,
          description: area.reason,
          source: "situation",
          discipline: "plant",
          severity: area.severity,
          probability: "possible",
          businessImpact: null,
          estimatedWindow: window,
          recommendedOwner: "Utility Supervisor",
          recommendedAction: `Address attention area: ${area.label}`,
          supportingSignals: [],
          supportingDisciplines: [],
          confidence: situation.confidence,
        },
        context
      );
    });
}

export function collectFromRootCause(
  rootCause: RootCauseReasoningResult | undefined,
  context: NormalizedRiskContext
): EmergingRisk[] {
  if (!rootCause || rootCause.overallRootCause === "none") return [];

  return rootCause.reasoningChains.slice(0, 4).map((chain) => {
    const { window } = resolveTimeWindow("P2", "today", context.operationalStatus);
    return buildRisk(
      {
        title: chain.observedProblem,
        description: chain.mostProbableCause,
        source: "root-cause",
        discipline: chain.relatedDisciplines[0] ?? "plant",
        severity: chain.confidence >= 75 ? "high" : "medium",
        probability: "likely",
        businessImpact: chain.businessImpact,
        estimatedWindow: window,
        recommendedOwner: "Reliability Engineer",
        recommendedAction: chain.engineeringRecommendation,
        supportingSignals: [],
        supportingDisciplines: chain.relatedDisciplines,
        confidence: chain.confidence,
      },
      context
    );
  });
}

export function collectFromCorrelation(
  correlation: CrossDisciplineCorrelationResult | undefined,
  context: NormalizedRiskContext
): EmergingRisk[] {
  if (!correlation) return [];

  return correlation.findings.slice(0, 5).map((finding) => {
    const severity =
      finding.priority === "immediate"
        ? "critical"
        : finding.priority === "high"
          ? "high"
          : "medium";
    const { window } = resolveTimeWindow(
      finding.priority === "immediate" ? "P1" : "P3",
      finding.priority === "immediate" ? "immediate" : "next-shift",
      context.operationalStatus
    );
    return buildRisk(
      {
        title: finding.title,
        description: finding.finding,
        source: "correlation",
        discipline: finding.supportingDisciplines[0] ?? "plant",
        severity,
        probability: "likely",
        businessImpact: finding.businessImpact,
        estimatedWindow: window,
        recommendedOwner: "Utility Supervisor",
        recommendedAction: finding.recommendedAction,
        supportingSignals: finding.supportingSignals,
        supportingDisciplines: finding.supportingDisciplines,
        confidence: finding.confidence,
      },
      context
    );
  });
}

export function collectFromSignals(
  signals: EngineeringSignal[],
  context: NormalizedRiskContext
): EmergingRisk[] {
  return signals
    .filter((s) => s.severity === "critical" || s.severity === "high")
    .slice(0, 6)
    .map((signal) => {
      const { window } = resolveTimeWindow(
        signal.severity === "critical" ? "P1" : "P3",
        signal.severity === "critical" ? "immediate" : "today",
        context.operationalStatus
      );
      return buildRisk(
        {
          title: signal.title,
          description: signal.description,
          source: "signal",
          discipline: signal.capabilityId.split("-")[0] ?? "plant",
          severity: signal.severity as EmergingRisk["severity"],
          probability: "likely",
          businessImpact: null,
          estimatedWindow: window,
          recommendedOwner: "Operator",
          recommendedAction: signal.recommendedAction,
          supportingSignals: [signal.signalCode],
          supportingDisciplines: [],
          confidence: signal.confidence,
        },
        context
      );
    });
}

export function collectFromTimelineForecast(
  context: NormalizedRiskContext
): EmergingRisk[] {
  const risks: EmergingRisk[] = [];

  if (
    context.trendDirection === "declining" ||
    context.trendDirection === "rapid-decline"
  ) {
    const { window } = resolveTimeWindow("P3", "observe", context.operationalStatus);
    risks.push(
      buildRisk(
        {
          title: "Health Trend Degradation",
          description: `Health trend ${context.trendLabel} — emerging degradation risk.`,
          source: "timeline",
          discipline: "plant",
          severity: context.trendDirection === "rapid-decline" ? "critical" : "high",
          probability: "likely",
          businessImpact: null,
          estimatedWindow: window as RadarTimeWindow,
          recommendedOwner: "Utility Supervisor",
          recommendedAction: "Investigate declining health trend and verify discipline scores.",
          supportingSignals: [],
          supportingDisciplines: [],
          confidence: context.confidence,
        },
        context
      )
    );
  }

  if (
    context.forecastStatus === "degrading" ||
    context.forecastStatus === "critical-risk"
  ) {
    const { window } = resolveTimeWindow("P4", "observe", context.operationalStatus);
    risks.push(
      buildRisk(
        {
          title: "Forecast Degradation Risk",
          description: context.forecastInterpretation.slice(0, 120),
          source: "forecast",
          discipline: "plant",
          severity: context.forecastStatus === "critical-risk" ? "critical" : "medium",
          probability: "likely",
          businessImpact: null,
          estimatedWindow: window,
          recommendedOwner: "Reliability Engineer",
          recommendedAction: "Review forecast trajectory and schedule preventive action.",
          supportingSignals: [],
          supportingDisciplines: [],
          confidence: context.confidence,
          registryRuleId: "pattern-forecast-degrade",
        },
        context
      )
    );
  }

  return risks;
}

export function collectFromHealth(
  boilerHealth: BoilerHealthResult,
  context: NormalizedRiskContext
): EmergingRisk[] {
  if (
    boilerHealth.highestRisk.level !== "high" &&
    boilerHealth.highestRisk.level !== "critical"
  ) {
    return [];
  }

  const { window } = resolveTimeWindow("P2", "today", context.operationalStatus);
  return [
    buildRisk(
      {
        title: `${boilerHealth.highestRisk.category} Risk`,
        description: boilerHealth.highestRisk.summary,
        source: "health",
        discipline: "plant",
        severity: boilerHealth.highestRisk.level as EmergingRisk["severity"],
        probability: "possible",
        businessImpact: boilerHealth.businessImpactSummary,
        estimatedWindow: window,
        recommendedOwner: "Utility Supervisor",
        recommendedAction:
          boilerHealth.priorityActions[0]?.action ??
          "Review highest risk assessment and take corrective action.",
        supportingSignals: boilerHealth.signals
          .slice(0, 3)
          .map((s) => s.signalCode),
        supportingDisciplines: boilerHealth.disciplineScores
          .filter((d) => d.status === "warning" || d.status === "critical")
          .map((d) => d.disciplineId),
        confidence: boilerHealth.confidenceScore,
      },
      context
    ),
  ];
}

export function collectFromExecutive(
  executive: ExecutiveDecisionCard,
  context: NormalizedRiskContext
): EmergingRisk[] {
  if (!executive.topRisk) return [];

  const { window } = resolveTimeWindow("P2", "today", context.operationalStatus);
  return [
    buildRisk(
      {
        title: executive.topRisk,
        description: executive.executiveSummary.slice(0, 120),
        source: "executive",
        discipline: "plant",
        severity:
          executive.overallStatus === "CRITICAL" || executive.overallStatus === "HIGH RISK"
            ? "critical"
            : "high",
        probability: "likely",
        businessImpact: null,
        estimatedWindow: window,
        recommendedOwner: executive.recommendedOwner ?? "Utility Supervisor",
        recommendedAction:
          executive.recommendedTodayAction ?? "Follow executive decision card guidance.",
        supportingSignals: executive.keySignals.slice(0, 4),
        supportingDisciplines: [],
        confidence: executive.overallConfidence,
      },
      context
    ),
  ];
}

export function mergeDuplicateRisks(risks: EmergingRisk[]): EmergingRisk[] {
  const groups = new Map<string, EmergingRisk[]>();

  for (const risk of risks) {
    const key = risk.title.toLowerCase().slice(0, 40);
    const existing = groups.get(key) ?? [];
    existing.push(risk);
    groups.set(key, existing);
  }

  const merged: EmergingRisk[] = [];
  for (const group of groups.values()) {
    if (group.length === 1) {
      merged.push(group[0]);
      continue;
    }
    const primary = [...group].sort((a, b) => b.emergingScore - a.emergingScore)[0];
    merged.push({
      ...primary,
      supportingSignals: [...new Set(group.flatMap((r) => r.supportingSignals))],
      supportingDisciplines: [
        ...new Set(group.flatMap((r) => r.supportingDisciplines)),
      ],
      emergingScore: Math.max(...group.map((r) => r.emergingScore)),
    });
  }

  return merged;
}

export function buildMonitoringItems(risks: EmergingRisk[]): string[] {
  const items: string[] = [];
  for (const risk of risks.slice(0, 6)) {
    items.push(
      getMonitoringTemplate(risk.registryRuleId) +
        (risk.title ? ` — ${risk.title}` : "")
    );
  }
  if (items.length === 0) {
    items.push(getMonitoringTemplate(null));
  }
  return [...new Set(items)].slice(0, 8);
}

export function buildExecutiveNarrative(
  riskLevel: import("./types").RadarRiskLevel,
  highest: EmergingRisk | null,
  context: NormalizedRiskContext,
  window: RadarTimeWindow
): string {
  if (!highest) {
    return `${context.boilerName} operational risk is ${riskLevel}. No significant emerging risks detected. Continue routine monitoring.`;
  }
  return (
    `${context.boilerName} overall risk level is ${riskLevel}. ` +
    `Highest emerging risk: ${highest.title} (${highest.severity}, ${highest.probability}). ` +
    `Estimated impact window: ${window}. ` +
    `Recommended action: ${highest.recommendedAction}`
  );
}
