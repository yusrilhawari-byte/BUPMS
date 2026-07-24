/**
 * Signal History contracts.
 * Future Timeline, Trending, AI, Prediction — no storage implementation.
 */

import type { EngineeringSignal } from "./types";
import type { SignalSeverity } from "./severity";
import type { SignalStatus } from "./signal-status";

export type SignalHistoryEntry = {
  id: string;
  signalId: string;
  signalCode: string;
  equipmentId: string;
  capabilityId: string;
  severity: SignalSeverity;
  status: SignalStatus;
  value: number;
  unit: string;
  timestamp: string;
  snapshot: EngineeringSignal;
};

export type SignalHistorySequence = {
  signalCode: string;
  equipmentId: string;
  entries: SignalHistoryEntry[];
  timeRange: { start: string; end: string };
};

export type SignalTrendPoint = {
  timestamp: string;
  value: number;
  severity: SignalSeverity;
};

export type SignalTrend = {
  signalCode: string;
  equipmentId: string;
  unit: string;
  points: SignalTrendPoint[];
  direction: "rising" | "falling" | "stable" | "unknown";
};

export type SignalHistoryProvider = {
  id: string;
  title: string;
  /** Future: retrieve signal history */
  getHistory?: (
    signalCode: string,
    equipmentId: string
  ) => SignalHistorySequence | null;
  /** Future: retrieve signal trend */
  getTrend?: (signalCode: string, equipmentId: string) => SignalTrend | null;
};

export type SignalPredictionContract = {
  signalCode: string;
  equipmentId: string;
  predictedValue: number;
  predictedSeverity: SignalSeverity;
  confidence: number;
  horizonHours: number;
  generatedAt: string;
};
