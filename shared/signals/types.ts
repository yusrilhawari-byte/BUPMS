/**
 * Engineering Signal — core type definition.
 * Single source of engineering communication across BUPMS.
 */

import type { SignalCategory } from "./categories";
import type { SignalSeverity } from "./severity";
import type { SignalStatus } from "./signal-status";

export type EngineeringSignal = {
  id: string;
  equipmentId: string;
  capabilityId: string;
  category: SignalCategory;
  signalCode: string;
  title: string;
  description: string;
  severity: SignalSeverity;
  confidence: number;
  status: SignalStatus;
  currentValue: number;
  targetValue: number;
  deviation: number;
  unit: string;
  timestamp: string;
  businessImpact: string;
  recommendedAction: string;
  correlationTags: string[];
  metadata: Record<string, string | number | boolean>;
};

export type EngineeringSignalBatch = {
  sourceId: string;
  equipmentId: string;
  publishedAt: string;
  signals: EngineeringSignal[];
};

export type SignalPublishResult = {
  batch: EngineeringSignalBatch;
  signalCount: number;
};

/** Normalized capability output consumed by correlation and other engines. */
export type NormalizedCapabilityOutput = {
  capabilityId: string;
  title: string;
  status: "healthy" | "warning" | "critical" | "excellent" | "normal";
  direction: "higher-is-better" | "lower-is-better";
  metricValue: number;
  metricUnit: string;
  deviation: number;
  signal: "degraded" | "improved" | "stable" | "unknown";
  severity: "low" | "medium" | "high";
  observation: string;
  engineeringMeaning: string;
  recommendation: string;
  possibleCauses: string[];
  engineeringReference: string;
};
