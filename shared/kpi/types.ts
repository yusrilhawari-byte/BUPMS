/**
 * Engineering KPI Registry — core type contracts.
 * Foundation only — no calculations.
 */

import type { KPIBenchmarkBands } from "./benchmark";
import type { KPICategory } from "./categories";
import type { EngineeringKpiCapabilityFlags } from "./metadata";
import type { KPIUnitSymbol } from "./units";

/** Engineering discipline that owns or primarily sources the KPI. */
export type KPIDiscipline =
  | "combustion"
  | "feedwater"
  | "steam"
  | "water-treatment"
  | "health-index"
  | "plant"
  | "business"
  | "cross-discipline";

/** How the KPI value should be interpreted for health and benchmarking. */
export type KPIDirection =
  | "higher-is-better"
  | "lower-is-better"
  | "target-band"
  | "neutral";

/** Relative importance for engineering and business prioritization. */
export type KPIImportance = "critical" | "high" | "medium" | "low";

/**
 * Central Engineering KPI definition.
 * Single source of truth for all platform consumers.
 */
export type EngineeringKPI = {
  id: string;
  title: string;
  description: string;
  discipline: KPIDiscipline;
  category: KPICategory;
  unit: KPIUnitSymbol;
  direction: KPIDirection;
  engineeringImportance: KPIImportance;
  businessImportance: KPIImportance;
  benchmarkAvailable: boolean;
  trendAvailable: boolean;
  historianReady: boolean;
  aiReady: boolean;
  dashboardVisible: boolean;
  workspaceVisible: boolean;
  reportVisible: boolean;
  evidenceVisible: boolean;
  /** Optional benchmark band metadata — no calculations. */
  benchmark?: KPIBenchmarkBands;
  /** Platform capability flags for downstream engines. */
  capabilities: EngineeringKpiCapabilityFlags;
  /** Optional aliases used by legacy modules (e.g. fuel-per-ton → specific-gas). */
  aliases?: string[];
  /** Multi-plant scope — equipment types this KPI applies to. */
  applicableEquipment?: string[];
};

export type EngineeringKPIRegistryEntry = EngineeringKPI;

export type KPIVisibilityFilter = {
  dashboard?: boolean;
  workspace?: boolean;
  report?: boolean;
  evidence?: boolean;
  historian?: boolean;
  ai?: boolean;
};
