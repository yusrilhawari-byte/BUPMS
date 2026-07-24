/**
 * Relationship type definitions, labels, and strength ordering.
 */

import type {
  RelationshipDirection,
  RelationshipStrength,
  RelationshipType,
} from "./types";

export const RELATIONSHIP_TYPES: RelationshipType[] = [
  "CAUSES",
  "INFLUENCES",
  "DEPENDS_ON",
  "CORRELATES_WITH",
  "IMPROVES",
  "DEGRADES",
  "SUPPORTS",
  "LIMITS",
];

export const RELATIONSHIP_TYPE_LABELS: Record<RelationshipType, string> = {
  CAUSES: "Causes",
  INFLUENCES: "Influences",
  DEPENDS_ON: "Depends On",
  CORRELATES_WITH: "Correlates With",
  IMPROVES: "Improves",
  DEGRADES: "Degrades",
  SUPPORTS: "Supports",
  LIMITS: "Limits",
};

export const RELATIONSHIP_STRENGTHS: RelationshipStrength[] = [
  "weak",
  "medium",
  "strong",
  "critical",
];

export const RELATIONSHIP_STRENGTH_LABELS: Record<RelationshipStrength, string> = {
  weak: "Weak",
  medium: "Medium",
  strong: "Strong",
  critical: "Critical",
};

/** Numeric weight for path ranking — metadata only, not live calculation. */
export const RELATIONSHIP_STRENGTH_WEIGHT: Record<RelationshipStrength, number> = {
  weak: 1,
  medium: 2,
  strong: 3,
  critical: 4,
};

export const RELATIONSHIP_DIRECTIONS: RelationshipDirection[] = [
  "forward",
  "bidirectional",
  "reverse",
];

/** Upstream traversal types — source affects target. */
export const UPSTREAM_RELATIONSHIP_TYPES: RelationshipType[] = [
  "CAUSES",
  "INFLUENCES",
  "DEGRADES",
  "LIMITS",
];

/** Downstream traversal types — source improves or enables target. */
export const DOWNSTREAM_RELATIONSHIP_TYPES: RelationshipType[] = [
  "CAUSES",
  "INFLUENCES",
  "IMPROVES",
  "SUPPORTS",
  "DEPENDS_ON",
];

export function isRelationshipType(value: string): value is RelationshipType {
  return (RELATIONSHIP_TYPES as readonly string[]).includes(value);
}

export function compareRelationshipStrength(
  a: RelationshipStrength,
  b: RelationshipStrength
): number {
  return (
    RELATIONSHIP_STRENGTH_WEIGHT[a] - RELATIONSHIP_STRENGTH_WEIGHT[b]
  );
}

export function meetsMinimumStrength(
  strength: RelationshipStrength,
  minimum: RelationshipStrength
): boolean {
  return RELATIONSHIP_STRENGTH_WEIGHT[strength] >= RELATIONSHIP_STRENGTH_WEIGHT[minimum];
}
