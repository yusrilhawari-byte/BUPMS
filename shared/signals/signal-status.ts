/**
 * Engineering Signal status values.
 */

export const SIGNAL_STATUSES = [
  "active",
  "cleared",
  "suppressed",
  "acknowledged",
  "unknown",
] as const;

export type SignalStatus = (typeof SIGNAL_STATUSES)[number];

export const SIGNAL_STATUS_LABELS: Record<SignalStatus, string> = {
  active: "ACTIVE",
  cleared: "CLEARED",
  suppressed: "SUPPRESSED",
  acknowledged: "ACKNOWLEDGED",
  unknown: "UNKNOWN",
};
