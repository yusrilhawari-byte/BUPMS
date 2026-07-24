/**
 * Engineering Signal severity levels.
 */

export const SIGNAL_SEVERITIES = [
  "normal",
  "low",
  "medium",
  "high",
  "critical",
  "unknown",
] as const;

export type SignalSeverity = (typeof SIGNAL_SEVERITIES)[number];

export const SIGNAL_SEVERITY_LABELS: Record<SignalSeverity, string> = {
  normal: "NORMAL",
  low: "LOW",
  medium: "MEDIUM",
  high: "HIGH",
  critical: "CRITICAL",
  unknown: "UNKNOWN",
};

export const SIGNAL_SEVERITY_RANK: Record<SignalSeverity, number> = {
  normal: 0,
  low: 1,
  medium: 2,
  high: 3,
  critical: 4,
  unknown: -1,
};
