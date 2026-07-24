/**
 * Reasoning graph relationship definitions.
 */

import type { ReasoningEdgeStrength, ReasoningEdgeType } from "./types";

export const REASONING_EDGE_TYPES: ReasoningEdgeType[] = [
  "causes",
  "influences",
  "depends-on",
  "supports",
  "contradicts",
  "produces",
  "consumes",
  "improves",
  "degrades",
];

export const REASONING_EDGE_TYPE_LABELS: Record<ReasoningEdgeType, string> = {
  causes: "Causes",
  influences: "Influences",
  "depends-on": "Depends On",
  supports: "Supports",
  contradicts: "Contradicts",
  produces: "Produces",
  consumes: "Consumes",
  improves: "Improves",
  degrades: "Degrades",
};

export const REASONING_EDGE_STRENGTHS: ReasoningEdgeStrength[] = [
  "weak",
  "medium",
  "strong",
  "critical",
];

export const REASONING_EDGE_STRENGTH_WEIGHT: Record<
  ReasoningEdgeStrength,
  number
> = {
  weak: 1,
  medium: 2,
  strong: 3,
  critical: 4,
};

export const UPSTREAM_EDGE_TYPES: ReasoningEdgeType[] = [
  "causes",
  "influences",
  "depends-on",
  "supports",
  "improves",
  "consumes",
  "degrades",
  "produces",
];

export const DOWNSTREAM_EDGE_TYPES: ReasoningEdgeType[] = [
  "causes",
  "influences",
  "produces",
  "degrades",
  "consumes",
];

const STRENGTH_ORDER: Record<ReasoningEdgeStrength, number> = {
  weak: 0,
  medium: 1,
  strong: 2,
  critical: 3,
};

export function compareEdgeStrength(
  a: ReasoningEdgeStrength,
  b: ReasoningEdgeStrength
): number {
  return STRENGTH_ORDER[a] - STRENGTH_ORDER[b];
}

export function meetsMinimumEdgeStrength(
  strength: ReasoningEdgeStrength,
  minimum: ReasoningEdgeStrength
): boolean {
  return STRENGTH_ORDER[strength] >= STRENGTH_ORDER[minimum];
}

export function pathStrengthFromEdges(
  edges: Array<{ strength: ReasoningEdgeStrength }>
): number {
  return edges.reduce(
    (sum, e) => sum + REASONING_EDGE_STRENGTH_WEIGHT[e.strength],
    0
  );
}
