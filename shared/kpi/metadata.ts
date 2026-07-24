/**
 * Engineering KPI platform capability metadata.
 * Flags for downstream engine compatibility — no implementation.
 */

export type EngineeringKpiCapabilityFlags = {
  formulaTraceSupported: boolean;
  historianSupported: boolean;
  forecastSupported: boolean;
  digitalTwinSupported: boolean;
  reportSupported: boolean;
  rankingSupported: boolean;
};

/** Full platform support — discipline capabilities and health index KPIs. */
export const FULL_KPI_CAPABILITIES: EngineeringKpiCapabilityFlags = {
  formulaTraceSupported: true,
  historianSupported: true,
  forecastSupported: true,
  digitalTwinSupported: true,
  reportSupported: true,
  rankingSupported: true,
};

/** Standard engineering capability support. */
export const ENGINEERING_KPI_CAPABILITIES: EngineeringKpiCapabilityFlags = {
  formulaTraceSupported: true,
  historianSupported: true,
  forecastSupported: true,
  digitalTwinSupported: true,
  reportSupported: true,
  rankingSupported: true,
};

/** Aggregated / executive KPI support. */
export const EXECUTIVE_KPI_CAPABILITIES: EngineeringKpiCapabilityFlags = {
  formulaTraceSupported: false,
  historianSupported: true,
  forecastSupported: true,
  digitalTwinSupported: false,
  reportSupported: true,
  rankingSupported: true,
};

/** Business and economics KPI support. */
export const BUSINESS_KPI_CAPABILITIES: EngineeringKpiCapabilityFlags = {
  formulaTraceSupported: false,
  historianSupported: true,
  forecastSupported: true,
  digitalTwinSupported: false,
  reportSupported: true,
  rankingSupported: false,
};

/** Planned / water-treatment KPI support. */
export const PLANNED_KPI_CAPABILITIES: EngineeringKpiCapabilityFlags = {
  formulaTraceSupported: true,
  historianSupported: true,
  forecastSupported: false,
  digitalTwinSupported: true,
  reportSupported: true,
  rankingSupported: false,
};
