/**
 * Timeline foundation interfaces.
 * Contracts only — no timeline engine implementation.
 */

export type TimelineEventType =
  | "measurement"
  | "threshold-breach"
  | "correlation-detected"
  | "recommendation-issued"
  | "action-taken"
  | "status-change";

export type TimelineEvent = {
  id: string;
  timestamp: string;
  type: TimelineEventType;
  capabilityId?: string;
  title: string;
  description: string;
  value?: number;
  unit?: string;
  severity?: "low" | "medium" | "high" | "critical";
};

export type TimelineSequence = {
  id: string;
  capabilityId: string;
  title: string;
  timeRange: { start: string; end: string };
  events: TimelineEvent[];
  summary?: string;
};

export type TimelineEvidence = {
  sequenceId: string;
  supportingEvents: TimelineEvent[];
  narrative: string;
  dataQuality?: "good" | "partial" | "estimated";
};

export type TimelineConfidence = {
  score: number;
  eventCount: number;
  coveragePercent: number;
  explanation: string;
};

export type TimelineProviderResult = {
  sequences: TimelineSequence[];
  evidence?: TimelineEvidence;
  confidence?: TimelineConfidence;
};

export type TimelineProvider = {
  id: string;
  title: string;
  supportedCapabilityIds: string[];
  /** Future: returns timeline data for a capability context */
  provide?: (capabilityIds: string[]) => TimelineProviderResult | null;
};
