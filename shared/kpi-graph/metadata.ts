/**
 * Relationship capability metadata for downstream engines.
 * Flags only — no implementation.
 */

import type { RelationshipCapabilityMetadata } from "./types";

/** Full platform support — causal engineering relationships. */
export const FULL_RELATIONSHIP_CAPABILITIES: RelationshipCapabilityMetadata = {
  historianSupported: true,
  digitalTwinSupported: true,
  aiReasoningSupported: true,
  reportSupported: true,
};

/** Correlational / observational relationships. */
export const CORRELATION_RELATIONSHIP_CAPABILITIES: RelationshipCapabilityMetadata = {
  historianSupported: true,
  digitalTwinSupported: true,
  aiReasoningSupported: true,
  reportSupported: true,
};

/** Business outcome relationships — report and AI reasoning focused. */
export const BUSINESS_RELATIONSHIP_CAPABILITIES: RelationshipCapabilityMetadata = {
  historianSupported: true,
  digitalTwinSupported: false,
  aiReasoningSupported: true,
  reportSupported: true,
};

/** Planned / lower-confidence relationships. */
export const PLANNED_RELATIONSHIP_CAPABILITIES: RelationshipCapabilityMetadata = {
  historianSupported: true,
  digitalTwinSupported: true,
  aiReasoningSupported: false,
  reportSupported: true,
};
