/**
 * Engineering Opportunity Engine orchestrator.
 * Proactive optimization — consumes engineering outputs only.
 */

import { applyExecutionWindows } from "./action-window";
import {
  buildEstimatedBusinessValue,
  collectBusinessImpacts,
  formatPotentialSaving,
  formatROI,
} from "./business-opportunity";
import {
  countHealthyCapabilities,
  normalizeOpportunityInput,
} from "./mapping";
import { ENGINEERING_OPPORTUNITY_MODULE_METADATA } from "./metadata";
import {
  classifyOpportunity,
  isOpportunityCandidate,
  splitOpportunityQueue,
} from "./opportunity-category";
import {
  buildWeightTrace,
  calculateOpportunityScore,
  deriveOpportunityConfidence,
  deriveOpportunityStatus,
  scoreBusinessValue,
  scorePayback,
  scorePotentialSaving,
} from "./opportunity-score";
import { assignOpportunityOwner, buildOwnerAssignments } from "./owner";
import {
  getMergeGroupByKeyword,
  getOpportunityPatterns,
  getScoreWeights,
  OPPORTUNITY_PATTERN_REGISTRY,
} from "./registry";
import type {
  EngineeringOpportunityInput,
  EngineeringOpportunityResult,
  OpportunityAiMetadata,
  OpportunityExecutiveSummary,
  OpportunityHistorianMetadata,
  OpportunityDigitalTwinMetadata,
  OpportunityItem,
  OpportunityPlannerMetadata,
  OpportunityRegistryEntry,
} from "./types";

let itemCounter = 0;

function nextId(): string {
  itemCounter += 1;
  return `eng-opp-${itemCounter}`;
}

function isStableContext(
  context: ReturnType<typeof normalizeOpportunityInput>
): boolean {
  return (
    context.healthScore >= 65 &&
    context.operationalStatus !== "CRITICAL" &&
    context.operationalStatus !== "HIGH RISK" &&
    context.trendDirection !== "rapid-decline"
  );
}

function buildItemFromPattern(
  pattern: OpportunityRegistryEntry,
  context: ReturnType<typeof normalizeOpportunityInput>,
  businessImpacts: ReturnType<typeof collectBusinessImpacts>
): OpportunityItem | null {
  if (context.healthScore < pattern.requiredHealthMin) return null;

  const impact =
    businessImpacts.find((i) =>
      pattern.matchKeywords.some((kw) =>
        i.summary.toLowerCase().includes(kw)
      )
    ) ?? businessImpacts[0] ?? null;

  const businessValueScore = scoreBusinessValue(impact);
  const potentialSaving = formatPotentialSaving(
    impact,
    pattern.potentialSavingTemplate
  );
  const roi = formatROI(impact, pattern.roiTemplate);

  const partial: OpportunityItem = {
    id: nextId(),
    title: pattern.title,
    category: pattern.category,
    discipline: pattern.discipline,
    description: pattern.description,
    reason: `Registry pattern: ${pattern.id} — stable operation improvement opportunity.`,
    potentialSaving,
    businessValue: impact,
    confidence: context.healthConfidence,
    estimatedROI: roi,
    recommendedAction: pattern.recommendedAction,
    owner: "Utility Supervisor",
    executionWindow: "This Week",
    relatedKPIs: pattern.relatedKPIs,
    relatedCapabilities: pattern.relatedCapabilities,
    relatedSignals: [],
    relatedEvidence: [],
    opportunityScore: 0,
  };

  const score = calculateOpportunityScore({
    potentialSavingScore: scorePotentialSaving(potentialSaving, businessValueScore),
    businessValueScore,
    confidence: partial.confidence,
    category: pattern.category,
    operationalRiskInverse: isStableContext(context) ? 85 : 40,
    implementationCostInverse: 70,
    paybackScore: scorePayback(roi),
    context,
  });

  const owner = assignOpportunityOwner(partial);
  return { ...partial, opportunityScore: score, owner };
}

function collectFromRecommendations(
  input: EngineeringOpportunityInput,
  context: ReturnType<typeof normalizeOpportunityInput>
): OpportunityItem[] {
  const items: OpportunityItem[] = [];
  const priorityTitles = new Set(
    input.operationalPriority?.priorityQueue
      .filter((i) => i.priority === "P1" || i.priority === "P2")
      .map((i) => i.title.toLowerCase()) ?? []
  );

  for (const rec of input.recommendations) {
    if (
      !isOpportunityCandidate(
        rec.severity,
        rec.priority,
        rec.executionCategory
      )
    ) {
      continue;
    }

    const text = `${rec.title} ${rec.description}`;
    if (
      priorityTitles.has(rec.title.toLowerCase()) &&
      rec.severity === "high"
    ) {
      continue;
    }

    const isStable = isStableContext(context);
    const mergeGroup = getMergeGroupByKeyword(text, isStable);
    const category = mergeGroup?.category ?? classifyOpportunity(text, "efficiency-improvement");
    const businessValueScore = scoreBusinessValue(rec.estimatedBusinessImpact);
    const potentialSaving =
      rec.estimatedEnergySaving ??
      rec.estimatedCostSaving ??
      formatPotentialSaving(rec.estimatedBusinessImpact, null);
    const roi = formatROI(rec.estimatedBusinessImpact, null);

    const partial: OpportunityItem = {
      id: nextId(),
      title: mergeGroup?.mergedTitle ?? rec.title,
      category,
      discipline: rec.discipline,
      description: mergeGroup?.mergedDescription ?? rec.description,
      reason: `Improvement opportunity from recommendation — ${rec.reason}`,
      potentialSaving,
      businessValue: rec.estimatedBusinessImpact,
      confidence: rec.confidence,
      estimatedROI: roi,
      recommendedAction: mergeGroup?.mergedAction ?? rec.description,
      owner: "Utility Supervisor",
      executionWindow: "This Week",
      relatedKPIs: [],
      relatedCapabilities: rec.relatedEvidence,
      relatedSignals: rec.relatedSignals,
      relatedEvidence: rec.relatedEvidence,
      opportunityScore: 0,
    };

    const score = calculateOpportunityScore({
      potentialSavingScore: scorePotentialSaving(potentialSaving, businessValueScore),
      businessValueScore,
      confidence: rec.confidence,
      category,
      operationalRiskInverse: isStable ? 80 : 35,
      implementationCostInverse: 65,
      paybackScore: scorePayback(roi),
      context,
    });

    partial.opportunityScore = score;
    partial.owner = assignOpportunityOwner(partial);
    items.push(partial);
  }

  return items;
}

function collectFromRegistryPatterns(
  context: ReturnType<typeof normalizeOpportunityInput>,
  businessImpacts: ReturnType<typeof collectBusinessImpacts>
): OpportunityItem[] {
  if (!isStableContext(context)) return [];

  return OPPORTUNITY_PATTERN_REGISTRY.map((pattern) =>
    buildItemFromPattern(pattern, context, businessImpacts)
  ).filter((item): item is OpportunityItem => item !== null);
}

function collectFromHealthyDisciplines(
  input: EngineeringOpportunityInput,
  context: ReturnType<typeof normalizeOpportunityInput>
): OpportunityItem[] {
  const items: OpportunityItem[] = [];

  for (const disc of input.boilerHealth.disciplineScores) {
    if (disc.score < 80) continue;
    if (disc.status !== "healthy" && disc.status !== "excellent") continue;

    const text = `${disc.title} stable optimization`;
    const category = classifyOpportunity(disc.disciplineId, "efficiency-improvement");

    const partial: OpportunityItem = {
      id: nextId(),
      title: `${disc.title} Optimization`,
      category,
      discipline: disc.disciplineId,
      description: `${disc.title} operating stably at score ${disc.score} — continuous improvement opportunity.`,
      reason: `Healthy discipline (${disc.score}) with optimization headroom.`,
      potentialSaving: "Efficiency gain potential (placeholder)",
      businessValue: null,
      confidence: disc.confidence,
      estimatedROI: "Payback < 12 months (placeholder)",
      recommendedAction: `Review ${disc.title} optimization opportunities during normal operation.`,
      owner: "Utility Supervisor",
      executionWindow: "This Week",
      relatedKPIs: [],
      relatedCapabilities: [],
      relatedSignals: [],
      relatedEvidence: [],
      opportunityScore: 0,
    };

    const score = calculateOpportunityScore({
      potentialSavingScore: 45,
      businessValueScore: 40,
      confidence: disc.confidence,
      category,
      operationalRiskInverse: 90,
      implementationCostInverse: 75,
      paybackScore: 50,
      context,
    });

    partial.opportunityScore = score;
    partial.owner = assignOpportunityOwner(partial);
    items.push(partial);
  }

  return items;
}

function mergeOpportunities(
  items: OpportunityItem[],
  isStable: boolean
): { merged: OpportunityItem[]; mergeTrace: string[] } {
  const mergeTrace: string[] = [];
  const groups = new Map<string, OpportunityItem[]>();

  for (const item of items) {
    const text = `${item.title} ${item.description} ${item.relatedSignals.join(" ")}`;
    const group = getMergeGroupByKeyword(text, isStable);
    const key = group?.id ?? item.title.toLowerCase().slice(0, 40);
    const existing = groups.get(key) ?? [];
    existing.push(item);
    groups.set(key, existing);
  }

  const merged: OpportunityItem[] = [];

  for (const [key, groupItems] of groups) {
    if (groupItems.length === 1) {
      merged.push(groupItems[0]);
      continue;
    }

    const registryGroup = getMergeGroupByKeyword(
      groupItems.map((i) => i.title).join(" "),
      isStable
    );
    const sorted = [...groupItems].sort(
      (a, b) => b.opportunityScore - a.opportunityScore
    );
    const primary = sorted[0];
    const mergedIds = groupItems.map((i) => i.id);

    mergeTrace.push(
      `Merged ${groupItems.length} opportunities into "${registryGroup?.mergedTitle ?? primary.title}"`
    );

    const mergedItem: OpportunityItem = {
      ...primary,
      id: nextId(),
      title: registryGroup?.mergedTitle ?? primary.title,
      description: registryGroup?.mergedDescription ?? primary.description,
      recommendedAction: registryGroup?.mergedAction ?? primary.recommendedAction,
      category: registryGroup?.category ?? primary.category,
      discipline: registryGroup?.primaryDiscipline ?? primary.discipline,
      relatedSignals: [...new Set(groupItems.flatMap((i) => i.relatedSignals))],
      relatedCapabilities: [
        ...new Set(groupItems.flatMap((i) => i.relatedCapabilities)),
      ],
      relatedEvidence: [...new Set(groupItems.flatMap((i) => i.relatedEvidence))],
      opportunityScore: Math.max(...groupItems.map((i) => i.opportunityScore)),
      confidence: Math.round(
        groupItems.reduce((s, i) => s + i.confidence, 0) / groupItems.length
      ),
      mergedFrom: mergedIds,
    };

    mergedItem.owner = assignOpportunityOwner(mergedItem);
    merged.push(mergedItem);
  }

  return { merged, mergeTrace };
}

function buildExecutiveSummary(
  top: OpportunityItem | null,
  status: import("./types").OpportunityStatus,
  context: ReturnType<typeof normalizeOpportunityInput>,
  businessValue: ReturnType<typeof buildEstimatedBusinessValue>
): OpportunityExecutiveSummary {
  if (!top) {
    return {
      headline: `Opportunity Status: ${status}`,
      narrative: `Boiler operates at health score ${context.healthScore}. No significant optimization opportunities detected at this time.`,
      largestOpportunity: "None identified",
      recommendedTiming: "Continue monitoring",
      opportunityStatus: status,
    };
  }

  const savingText = top.potentialSaving ?? businessValue.summary;
  const narrative = `Current largest opportunity is ${top.title}. Current boiler operates safely${context.healthScore >= 75 ? "" : " with attention"}, however ${top.description.toLowerCase().slice(0, 80)} resulting in estimated saving opportunity of ${savingText}. Recommended during normal operation (${top.executionWindow}).`;

  return {
    headline: `Opportunity Status: ${status} — ${top.title}`,
    narrative,
    largestOpportunity: top.title,
    recommendedTiming: top.executionWindow,
    opportunityStatus: status,
  };
}

export function runEngineeringOpportunity(
  input: EngineeringOpportunityInput
): EngineeringOpportunityResult {
  const generatedAt = input.boilerHealth.timestamp ?? new Date().toISOString();
  let context = normalizeOpportunityInput(input);
  context = {
    ...context,
    healthyCapabilityCount: countHealthyCapabilities(input),
  };

  const businessImpacts = collectBusinessImpacts(input);
  const isStable = isStableContext(context);

  const rawItems = [
    ...collectFromRegistryPatterns(context, businessImpacts),
    ...collectFromRecommendations(input, context),
    ...collectFromHealthyDisciplines(input, context),
  ];

  const { merged, mergeTrace } = mergeOpportunities(rawItems, isStable);
  let queue = merged.sort((a, b) => b.opportunityScore - a.opportunityScore);
  queue = applyExecutionWindows(queue);

  const split = splitOpportunityQueue(queue);
  const topOpportunity = queue[0] ?? null;
  const overallOpportunityStatus = deriveOpportunityStatus(
    topOpportunity?.opportunityScore ?? 0,
    queue.length
  );

  const estimatedBusinessValue = buildEstimatedBusinessValue(
    queue,
    businessImpacts
  );
  const confidence = topOpportunity
    ? deriveOpportunityConfidence(context, topOpportunity.confidence)
    : context.healthConfidence;

  const executiveSummary = buildExecutiveSummary(
    topOpportunity,
    overallOpportunityStatus,
    context,
    estimatedBusinessValue
  );

  const ownerAssignments = buildOwnerAssignments(queue);
  const weights = getScoreWeights();

  const aiMetadata: OpportunityAiMetadata = {
    assumptions: [
      "Opportunity engine identifies improvements — not operational problems.",
      "Recommendation = Fix Problems. Operational Priority = Decide What To Do. Opportunity = Improve What Is Already Good.",
      "Ranking weights defined exclusively in registry.ts.",
      "Business value reuses shared/business — no duplicated estimation.",
    ],
    formulaTrace: [
      "No formulas evaluated — opportunity detection from engineering outputs only.",
    ],
    rankingTrace: queue.slice(0, 5).map(
      (i) => `${i.title}: score=${i.opportunityScore} category=${i.category}`
    ),
    mergeTrace,
    weightTrace: buildWeightTrace(weights),
  };

  const historianMetadata: OpportunityHistorianMetadata = {
    timestamp: generatedAt,
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    opportunityCount: queue.length,
    opportunityStatus: overallOpportunityStatus,
  };

  const digitalTwinMetadata: OpportunityDigitalTwinMetadata = {
    assetContext: context.boilerName,
    optimizationDisciplines: [
      ...new Set(queue.map((i) => i.discipline)),
    ],
    stableCapabilityCount: context.healthyCapabilityCount,
  };

  const plannerMetadata: OpportunityPlannerMetadata = {
    plannerReady: queue.length > 0,
    optimizationCount: queue.length,
    shutdownCandidates: queue.filter((i) => i.executionWindow === "Shutdown")
      .length,
    estimatedPaybackSummary: topOpportunity?.estimatedROI ?? "N/A",
  };

  return {
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    overallOpportunityStatus,
    topOpportunity,
    opportunityQueue: queue,
    fuelSavingOpportunities: split.fuel,
    steamSavingOpportunities: split.steam,
    waterSavingOpportunities: split.water,
    chemicalSavingOpportunities: split.chemical,
    maintenanceOpportunities: split.maintenance,
    availabilityOpportunities: split.availability,
    reliabilityOpportunities: split.reliability,
    futureOptimization: split.future,
    estimatedBusinessValue,
    confidence,
    ownerAssignments,
    executiveSummary,
    generatedAt,
    historianMetadata,
    digitalTwinMetadata,
    plannerMetadata,
    aiMetadata,
  };
}

export { ENGINEERING_OPPORTUNITY_MODULE_METADATA, getOpportunityPatterns };
