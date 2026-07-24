/**
 * Engineering KPI Dependency Graph — core type contracts.
 * Metadata only — no calculations.
 */

import type { KPICategory } from "../kpi/categories";
import type { KPIDiscipline, KPIImportance } from "../kpi/types";

/** Graph node representing one KPI in the dependency network. */
export type EngineeringKPINode = {
  id: string;
  kpiId: string;
  discipline: KPIDiscipline;
  title: string;
  description: string;
  importance: KPIImportance;
  businessCritical: boolean;
  category: KPICategory;
};

/** Causal and correlational relationship between two graph nodes. */
export type EngineeringRelationship = {
  id: string;
  source: string;
  target: string;
  relationshipType: RelationshipType;
  strength: RelationshipStrength;
  /** Model confidence 0–100 — metadata only, not computed from live data. */
  confidence: number;
  direction: RelationshipDirection;
  description: string;
  metadata: RelationshipCapabilityMetadata;
  /** Optional equipment scope for multi-plant graphs. */
  applicableEquipment?: string[];
};

export type RelationshipType =
  | "CAUSES"
  | "INFLUENCES"
  | "DEPENDS_ON"
  | "CORRELATES_WITH"
  | "IMPROVES"
  | "DEGRADES"
  | "SUPPORTS"
  | "LIMITS";

export type RelationshipStrength = "weak" | "medium" | "strong" | "critical";

export type RelationshipDirection = "forward" | "bidirectional" | "reverse";

/** Platform capability flags for downstream graph consumers. */
export type RelationshipCapabilityMetadata = {
  historianSupported: boolean;
  digitalTwinSupported: boolean;
  aiReasoningSupported: boolean;
  reportSupported: boolean;
};

/** Complete KPI dependency graph definition. */
export type EngineeringKPIGraph = {
  id: string;
  title: string;
  description: string;
  version: string;
  nodes: EngineeringKPINode[];
  edges: EngineeringRelationship[];
  /** Multi-plant scope — empty means all equipment types. */
  applicableEquipment?: string[];
};

export type GraphQueryOptions = {
  /** Maximum traversal depth (default 10). */
  maxDepth?: number;
  /** Filter edges by relationship type. */
  relationshipTypes?: RelationshipType[];
  /** Minimum edge confidence 0–100. */
  minConfidence?: number;
  /** Minimum edge strength. */
  minStrength?: RelationshipStrength;
};

export type GraphPath = {
  nodes: EngineeringKPINode[];
  edges: EngineeringRelationship[];
  /** Sum of strength weights along the path — metadata ranking only. */
  pathStrength: number;
};

export type DependencyQueryResult = {
  kpiId: string;
  node: EngineeringKPINode | undefined;
  direct: EngineeringRelationship[];
  transitive: EngineeringRelationship[];
  relatedNodes: EngineeringKPINode[];
};

export type AffectedKpisResult = {
  kpiId: string;
  node: EngineeringKPINode | undefined;
  direct: EngineeringKPINode[];
  transitive: EngineeringKPINode[];
  paths: GraphPath[];
};

export type RootCandidateResult = {
  kpiId: string;
  candidates: EngineeringKPINode[];
  paths: GraphPath[];
};

export type BusinessCriticalPathResult = {
  kpiId: string;
  targetNode: EngineeringKPINode | undefined;
  paths: GraphPath[];
  businessCriticalNodes: EngineeringKPINode[];
};
