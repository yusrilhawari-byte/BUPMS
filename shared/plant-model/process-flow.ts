/**
 * Process flow representation.
 * Flow objects only — no calculations.
 */

import type { ConnectionType } from "./connection-type";

export type ProcessFlowStep = {
  id: string;
  sequence: number;
  assetId: string;
  label: string;
  medium: ConnectionType;
  description: string;
};

export type ProcessFlow = {
  id: string;
  name: string;
  system: string;
  description: string;
  steps: ProcessFlowStep[];
};

export type ProcessFlowSegment = {
  fromAssetId: string;
  toAssetId: string;
  medium: ConnectionType;
  label: string;
};
