import {
  EVR_EQUIPMENT_IDS,
  EVR_EQUIPMENT_TYPE_IDS,
} from "@/features/engineering-variable-registry/constants";
import type {
  EngineeringDiscipline,
  EngineeringVariableCollectionStrategy,
  EngineeringVariableRecord,
  VariableCategory,
  VariableDataType,
  VariableDependencyDomains,
  VariableLimits,
  VariableSource,
} from "@/features/engineering-variable-registry/types";
import { resolveCollectionStrategy } from "@/features/engineering-variable-registry/registry/collection-strategy-presets";
import { emptyDependencies, emptyLimits, nowIso } from "@/features/engineering-variable-registry/utils/query";
import { generateId } from "@/lib/core/utils/id";

export type VariableTemplate = {
  code: string;
  name: string;
  description: string;
  equipmentKey: keyof typeof EVR_EQUIPMENT_IDS;
  equipmentTypeKey: keyof typeof EVR_EQUIPMENT_TYPE_IDS;
  category: VariableCategory;
  subCategory: string;
  discipline: EngineeringDiscipline;
  unit: string;
  dataType: VariableDataType;
  source: VariableSource;
  formula?: string | null;
  limits?: Partial<VariableLimits>;
  dependencies?: Partial<VariableDependencyDomains>;
  displayPrecision?: number;
  samplingIntervalSeconds?: number;
  editable?: boolean;
  visible?: boolean;
  required?: boolean;
  metadata?: Record<string, string>;
  collectionStrategy?: Partial<EngineeringVariableCollectionStrategy>;
};

const CREATED_AT = "2026-07-01T08:00:00.000Z";
const UPDATED_AT = "2026-07-17T04:00:00.000Z";

function deps(partial: Partial<VariableDependencyDomains>): VariableDependencyDomains {
  return { ...emptyDependencies(), ...partial };
}

function lim(partial: Partial<VariableLimits>): VariableLimits {
  return { ...emptyLimits(), ...partial };
}

/** Kenuo WNS Fire Tube Boiler + Riello RLS-EV + FGR parameter library. */
export const BOILER_VARIABLE_TEMPLATES: VariableTemplate[] = [
  // ── Steam ──
  { code: "BLR.STEAM.PRESS", name: "Steam Pressure", description: "Main steam outlet pressure.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "steam", subCategory: "outlet", discipline: "operations", unit: "MPa", dataType: "number", source: "scada", limits: lim({ target: 1.25, minimum: 0, maximum: 1.6, warningLow: 1.0, warningHigh: 1.45, alarmLow: 0.8, alarmHigh: 1.55 }), dependencies: deps({ calculation: ["calc-steam-mass-balance"], performance: ["perf-steam-output"], rule: ["rule-steam-pressure"], dashboard: ["dash-boiler-overview"], digitalTwin: ["dt-boiler-steam"], report: ["rpt-daily-steam"] }), required: true },
  { code: "BLR.STEAM.TEMP", name: "Steam Temperature", description: "Main steam outlet temperature.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "steam", subCategory: "outlet", discipline: "operations", unit: "°C", dataType: "number", source: "scada", limits: lim({ target: 194, minimum: 0, maximum: 250, warningLow: 180, warningHigh: 210, alarmLow: 160, alarmHigh: 230 }), dependencies: deps({ performance: ["perf-steam-quality"], dashboard: ["dash-boiler-overview"] }) },
  { code: "BLR.STEAM.FLOW", name: "Steam Flow", description: "Main steam mass flow rate.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "steam", subCategory: "flow", discipline: "performance", unit: "t/h", dataType: "number", source: "scada", limits: lim({ target: 45, minimum: 0, maximum: 50, warningHigh: 48, alarmHigh: 49.5 }), dependencies: deps({ calculation: ["calc-steam-mass-balance"], performance: ["perf-load-factor"], dashboard: ["dash-boiler-overview"], report: ["rpt-daily-steam"] }) },
  { code: "BLR.STEAM.DEMAND", name: "Steam Demand", description: "Plant steam demand setpoint.", equipmentKey: "steamHeader1", equipmentTypeKey: "steamHeader", category: "steam", subCategory: "demand", discipline: "operations", unit: "t/h", dataType: "number", source: "scada", limits: lim({ target: 42, minimum: 0, maximum: 50 }) },
  { code: "SH.PRESS", name: "Steam Header Pressure", description: "Main steam header pressure.", equipmentKey: "steamHeader1", equipmentTypeKey: "steamHeader", category: "pressure", subCategory: "header", discipline: "operations", unit: "MPa", dataType: "number", source: "scada", limits: lim({ target: 1.2, minimum: 0, maximum: 1.6, alarmLow: 0.9, alarmHigh: 1.5 }), dependencies: deps({ rule: ["rule-header-pressure"], dashboard: ["dash-steam-system"] }) },
  { code: "SH.TEMP", name: "Steam Header Temperature", description: "Main steam header temperature.", equipmentKey: "steamHeader1", equipmentTypeKey: "steamHeader", category: "temperature", subCategory: "header", discipline: "operations", unit: "°C", dataType: "number", source: "scada", limits: lim({ target: 192, minimum: 0, maximum: 250 }) },

  // ── Feedwater ──
  { code: "BLR.FW.FLOW", name: "Feedwater Flow", description: "Boiler feedwater flow rate.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "flow", subCategory: "feedwater", discipline: "water-treatment", unit: "m3/h", dataType: "number", source: "scada", limits: lim({ target: 48, minimum: 0, maximum: 60, alarmLow: 5 }), dependencies: deps({ calculation: ["calc-water-balance"], performance: ["perf-water-consumption"] }) },
  { code: "BLR.FW.TEMP", name: "Feedwater Temperature", description: "Feedwater temperature at economizer inlet.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "temperature", subCategory: "feedwater", discipline: "water-treatment", unit: "°C", dataType: "number", source: "scada", limits: lim({ target: 105, minimum: 20, maximum: 150, warningLow: 80, alarmLow: 60 }) },
  { code: "BLR.FW.PRESS", name: "Feedwater Pressure", description: "Feedwater pressure at boiler inlet.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "pressure", subCategory: "feedwater", discipline: "operations", unit: "MPa", dataType: "number", source: "scada", limits: lim({ target: 1.4, minimum: 0, maximum: 2.0 }) },
  { code: "FWP.CURRENT", name: "Feedwater Pump Current", description: "Feedwater pump motor current.", equipmentKey: "feedwaterPump1", equipmentTypeKey: "feedwaterPump", category: "electrical", subCategory: "motor", discipline: "electrical", unit: "A", dataType: "number", source: "plc", limits: lim({ target: 45, maximum: 60, alarmHigh: 58 }) },
  { code: "FWP.FREQ", name: "Feedwater Pump Frequency", description: "VFD output frequency.", equipmentKey: "feedwaterPump1", equipmentTypeKey: "feedwaterPump", category: "electrical", subCategory: "vfd", discipline: "electrical", unit: "Hz", dataType: "number", source: "plc", limits: lim({ minimum: 0, maximum: 50 }) },
  { code: "FWP.RUN", name: "Feedwater Pump Running", description: "Feedwater pump run status.", equipmentKey: "feedwaterPump1", equipmentTypeKey: "feedwaterPump", category: "status", subCategory: "run", discipline: "operations", unit: "-", dataType: "boolean", source: "plc", editable: false },

  // ── Boiler water ──
  { code: "BLR.WL.LEVEL", name: "Boiler Water Level", description: "Drum water level.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "level", subCategory: "drum", discipline: "operations", unit: "mm", dataType: "number", source: "scada", limits: lim({ target: 0, minimum: -100, maximum: 100, warningLow: -30, warningHigh: 30, alarmLow: -50, alarmHigh: 50 }), required: true, dependencies: deps({ rule: ["rule-drum-level"], finding: ["find-low-water"], dashboard: ["dash-boiler-overview"] }) },
  { code: "BLR.WQ.COND", name: "Conductivity", description: "Boiler water conductivity.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "water-quality", subCategory: "conductivity", discipline: "water-treatment", unit: "μS/cm", dataType: "number", source: "manual", limits: lim({ target: 3000, maximum: 5000, alarmHigh: 4800 }), dependencies: deps({ rule: ["rule-conductivity"], recommendation: ["rec-blowdown"] }) },
  { code: "BLR.WQ.TDS", name: "TDS", description: "Total dissolved solids in boiler water.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "water-quality", subCategory: "tds", discipline: "water-treatment", unit: "ppm", dataType: "number", source: "manual", limits: lim({ target: 2500, maximum: 3500, alarmHigh: 3200 }) },
  { code: "BLR.BD.RATE", name: "Blowdown Rate", description: "Continuous blowdown flow rate.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "flow", subCategory: "blowdown", discipline: "water-treatment", unit: "m3/h", dataType: "number", source: "scada", limits: lim({ target: 1.2, maximum: 3.0, alarmHigh: 2.8 }) },

  // ── Performance / Efficiency ──
  { code: "BLR.EFF.GROSS", name: "Boiler Efficiency", description: "Gross boiler thermal efficiency.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "efficiency", subCategory: "thermal", discipline: "performance", unit: "%", dataType: "calculated", source: "formula", formula: "(steam_energy_output / fuel_energy_input) * 100", limits: lim({ target: 92, minimum: 70, maximum: 100, warningLow: 88, alarmLow: 85 }), dependencies: deps({ calculation: ["calc-boiler-efficiency"], performance: ["perf-efficiency-trend"], dashboard: ["dash-efficiency"], report: ["rpt-efficiency"] }) },
  { code: "BLR.LOAD", name: "Burner Load", description: "Burner firing rate as percentage of MCR.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "performance", subCategory: "load", discipline: "combustion", unit: "%", dataType: "percentage", source: "scada", limits: lim({ target: 85, minimum: 0, maximum: 110, alarmHigh: 105 }) },
  { code: "BLR.ENERGY.OUTPUT", name: "Steam Energy Output", description: "Calculated steam energy output.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "energy", subCategory: "output", discipline: "performance", unit: "MW", dataType: "calculated", source: "formula", formula: "steam_flow * enthalpy_delta" },

  // ── Fuel / Combustion ──
  { code: "BLR.FUEL.FLOW", name: "Fuel Flow (Instantaneous)", description: "Instantaneous base volume flow from miniELCOR converter (Sm³/h @ base conditions). Interval consumption is derived from GAS.METER.TOTALIZER.VB via Fuel Consumption Engine.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "fuel", subCategory: "flow", discipline: "combustion", unit: "Sm3/h", dataType: "number", source: "scada", limits: lim({ target: 3200, minimum: 0, maximum: 4000 }), metadata: { measurementBasis: "base-volume", volumeConverter: "miniELCOR", conversionStandard: "AGA8-G2" }, dependencies: deps({ calculation: ["calc-fuel-consumption"], performance: ["perf-fuel-intensity"] }) },
  { code: "BLR.FUEL.PRESS", name: "Fuel Pressure", description: "Fuel gas pressure at burner.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "fuel", subCategory: "pressure", discipline: "combustion", unit: "kPa", dataType: "number", source: "scada", limits: lim({ target: 25, minimum: 5, maximum: 40, alarmLow: 10, alarmHigh: 35 }) },
  { code: "BLR.FUEL.VALVE", name: "Fuel Valve Position", description: "Main fuel control valve position.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "mechanical", subCategory: "valve", discipline: "combustion", unit: "%", dataType: "percentage", source: "plc" },
  { code: "BLR.AIR.DAMPER", name: "Air Damper Position", description: "Combustion air damper position.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "mechanical", subCategory: "damper", discipline: "combustion", unit: "%", dataType: "percentage", source: "plc" },
  { code: "BLR.FGR.DAMPER", name: "FGR Damper Position", description: "Flue gas recirculation damper position.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "mechanical", subCategory: "fgr", discipline: "combustion", unit: "%", dataType: "percentage", source: "plc", metadata: { burner: "Riello RLS-EV", feature: "FGR" } },
  { code: "BLR.O2", name: "O2", description: "Flue gas oxygen content.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "combustion", subCategory: "flue-gas", discipline: "combustion", unit: "%", dataType: "number", source: "scada", limits: lim({ target: 3.5, minimum: 0, maximum: 10, warningHigh: 5, alarmHigh: 7 }), dependencies: deps({ rule: ["rule-combustion-o2"], finding: ["find-incomplete-combustion"] }) },
  { code: "BLR.CO2", name: "CO2", description: "Flue gas carbon dioxide content.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "combustion", subCategory: "flue-gas", discipline: "combustion", unit: "%", dataType: "number", source: "scada", limits: lim({ target: 9.5, minimum: 0, maximum: 15 }) },
  { code: "BLR.CO", name: "CO", description: "Flue gas carbon monoxide content.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "combustion", subCategory: "flue-gas", discipline: "combustion", unit: "ppm", dataType: "number", source: "scada", limits: lim({ target: 50, maximum: 200, alarmHigh: 150 }), dependencies: deps({ rule: ["rule-co-limit"] }) },
  { code: "BLR.NOx", name: "NOx", description: "Flue gas nitrogen oxides.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "environment", subCategory: "emissions", discipline: "environmental", unit: "ppm", dataType: "number", source: "scada", limits: lim({ target: 80, maximum: 150, alarmHigh: 130 }), dependencies: deps({ rule: ["rule-nox-limit"], report: ["rpt-emissions"] }) },
  { code: "BLR.STACK.TEMP", name: "Stack Temperature", description: "Flue gas stack temperature.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "temperature", subCategory: "stack", discipline: "combustion", unit: "°C", dataType: "number", source: "scada", limits: lim({ target: 165, minimum: 50, maximum: 250, alarmHigh: 220 }), dependencies: deps({ performance: ["perf-stack-loss"], finding: ["find-high-stack-temp"] }) },

  // ── Economizer ──
  { code: "ECON.IN.TEMP", name: "Economizer Inlet Temp", description: "Flue gas temperature at economizer inlet.", equipmentKey: "economizer1", equipmentTypeKey: "economizer", category: "temperature", subCategory: "inlet", discipline: "mechanical", unit: "°C", dataType: "number", source: "scada", limits: lim({ target: 280, maximum: 350, alarmHigh: 330 }) },
  { code: "ECON.OUT.TEMP", name: "Economizer Outlet Temp", description: "Flue gas temperature at economizer outlet.", equipmentKey: "economizer1", equipmentTypeKey: "economizer", category: "temperature", subCategory: "outlet", discipline: "mechanical", unit: "°C", dataType: "number", source: "scada", limits: lim({ target: 140, minimum: 80, maximum: 200, alarmHigh: 180 }) },
  { code: "ECON.FW.OUT.TEMP", name: "Economizer FW Outlet Temp", description: "Feedwater temperature leaving economizer.", equipmentKey: "economizer1", equipmentTypeKey: "economizer", category: "temperature", subCategory: "feedwater", discipline: "water-treatment", unit: "°C", dataType: "number", source: "scada", limits: lim({ target: 130, maximum: 160 }) },

  // ── Condensate / Water treatment ──
  { code: "COND.TEMP", name: "Condensate Temperature", description: "Return condensate temperature.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "temperature", subCategory: "condensate", discipline: "water-treatment", unit: "°C", dataType: "number", source: "scada", limits: lim({ target: 95, minimum: 40, maximum: 120 }) },
  { code: "SFT.HARDNESS", name: "Softener Hardness", description: "Softened water hardness.", equipmentKey: "softener1", equipmentTypeKey: "softener", category: "water-quality", subCategory: "softener", discipline: "water-treatment", unit: "ppm", dataType: "number", source: "manual", limits: lim({ target: 0.5, maximum: 2, alarmHigh: 1.5 }) },
  { code: "SFT.SERVICE.FLOW", name: "Softener Service Flow", description: "Softener service flow rate.", equipmentKey: "softener1", equipmentTypeKey: "softener", category: "flow", subCategory: "softener", discipline: "water-treatment", unit: "m3/h", dataType: "number", source: "scada" },
  { code: "SFT.SALT.LEVEL", name: "Salt Tank Level", description: "Brine salt tank level.", equipmentKey: "softener1", equipmentTypeKey: "softener", category: "level", subCategory: "softener", discipline: "water-treatment", unit: "%", dataType: "percentage", source: "manual" },
  { code: "DA.PRESS", name: "Deaerator Pressure", description: "Deaerator operating pressure.", equipmentKey: "deaerator1", equipmentTypeKey: "deaerator", category: "pressure", subCategory: "deaerator", discipline: "water-treatment", unit: "kPa", dataType: "number", source: "scada", limits: lim({ target: 20, minimum: 5, maximum: 50 }) },
  { code: "DA.TEMP", name: "Deaerator Temperature", description: "Deaerator water temperature.", equipmentKey: "deaerator1", equipmentTypeKey: "deaerator", category: "temperature", subCategory: "deaerator", discipline: "water-treatment", unit: "°C", dataType: "number", source: "scada", limits: lim({ target: 104, minimum: 80, maximum: 110 }) },

  // ── Fans ──
  { code: "FDF.FREQ", name: "FD Fan Frequency", description: "Forced draft fan VFD frequency.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "mechanical", subCategory: "fan", discipline: "mechanical", unit: "Hz", dataType: "number", source: "plc", limits: lim({ minimum: 0, maximum: 50 }) },
  { code: "IDF.FREQ", name: "ID Fan Frequency", description: "Induced draft fan VFD frequency.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "mechanical", subCategory: "fan", discipline: "mechanical", unit: "Hz", dataType: "number", source: "plc", limits: lim({ minimum: 0, maximum: 50 }) },
  { code: "FDF.RUN", name: "FD Fan Running", description: "FD fan run status.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "status", subCategory: "fan", discipline: "operations", unit: "-", dataType: "boolean", source: "plc" },
  { code: "IDF.RUN", name: "ID Fan Running", description: "ID fan run status.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "status", subCategory: "fan", discipline: "operations", unit: "-", dataType: "boolean", source: "plc" },

  // ── Gas regulator ──
  { code: "GREG.IN.PRESS", name: "Gas Regulator Inlet Pressure", description: "Fuel gas pressure upstream of regulator.", equipmentKey: "gasRegulator1", equipmentTypeKey: "gasRegulator", category: "fuel", subCategory: "regulator", discipline: "combustion", unit: "kPa", dataType: "number", source: "scada", limits: lim({ target: 35, minimum: 10, maximum: 60 }) },
  { code: "GREG.OUT.PRESS", name: "Gas Regulator Outlet Pressure", description: "Fuel gas pressure downstream of regulator.", equipmentKey: "gasRegulator1", equipmentTypeKey: "gasRegulator", category: "fuel", subCategory: "regulator", discipline: "combustion", unit: "kPa", dataType: "number", source: "scada", limits: lim({ target: 25, minimum: 5, maximum: 40, alarmLow: 10 }) },

  // ── Gas measurement (Dresser G650 / miniELCOR) ──
  { code: "GAS.METER.TOTALIZER.VB", name: "Base Totalizer (Vb)", description: "Cumulative base volume from Dresser G650 meter corrected by miniELCOR AGA8-G2 (Sm³ @ base conditions). Operator enters reading only.", equipmentKey: "gasRegulator1", equipmentTypeKey: "gasRegulator", category: "fuel", subCategory: "totalizer", discipline: "combustion", unit: "Sm3", dataType: "number", source: "manual", required: true, metadata: { meterModel: "Dresser G650", converterModel: "miniELCOR" } },
  { code: "BLR.CALC.GAS.USAGE", name: "Gas Usage", description: "Interval gas consumption from base totalizer delta.", equipmentKey: "gasRegulator1", equipmentTypeKey: "gasRegulator", category: "calculation", subCategory: "fuel", discipline: "combustion", unit: "Sm3", dataType: "calculated", source: "formula", formula: "CurrentTotalizer − PreviousTotalizer", editable: false },
  { code: "BLR.CALC.GAS.FLOW.SM3", name: "Average Sm³/h", description: "Average base volume flow over observation interval.", equipmentKey: "gasRegulator1", equipmentTypeKey: "gasRegulator", category: "calculation", subCategory: "fuel", discipline: "combustion", unit: "Sm3/h", dataType: "calculated", source: "formula", formula: "GasUsage / IntervalHours", editable: false },
  { code: "BLR.CALC.GAS.FLOW.NM3", name: "Equivalent Nm³/h", description: "Base flow converted to normal volume basis via Volume Conversion Engine.", equipmentKey: "gasRegulator1", equipmentTypeKey: "gasRegulator", category: "calculation", subCategory: "fuel", discipline: "combustion", unit: "Nm3/h", dataType: "calculated", source: "formula", formula: "Sm³ → Nm³ (configurable T/P/Z)", editable: false },
  { code: "BLR.CALC.FUEL.ENERGY", name: "Fuel Energy", description: "Fuel energy content from base volume and configured heating value.", equipmentKey: "gasRegulator1", equipmentTypeKey: "gasRegulator", category: "energy", subCategory: "fuel", discipline: "performance", unit: "MMBTU", dataType: "calculated", source: "formula", formula: "Vb × HHV", editable: false },
  { code: "BLR.CALC.SFC", name: "Specific Fuel Consumption", description: "Gas usage per unit steam production.", equipmentKey: "gasRegulator1", equipmentTypeKey: "gasRegulator", category: "performance", subCategory: "fuel", discipline: "performance", unit: "Sm3/t", dataType: "calculated", source: "formula", formula: "GasUsage / SteamProduction", editable: false },

  // ── Safety / Alarms / Status ──
  { code: "BLR.ALM.TRIP", name: "Boiler Trip Alarm", description: "Boiler safety trip active.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "alarm", subCategory: "safety", discipline: "safety", unit: "-", dataType: "boolean", source: "plc", editable: false, dependencies: deps({ rule: ["rule-safety-trip"], decision: ["dec-shutdown"] }) },
  { code: "BLR.ALM.FLAME", name: "Flame Failure Alarm", description: "Burner flame failure alarm.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "alarm", subCategory: "combustion", discipline: "safety", unit: "-", dataType: "boolean", source: "plc", editable: false },
  { code: "BLR.ALM.LOW.WATER", name: "Low Water Alarm", description: "Low drum water level alarm.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "alarm", subCategory: "level", discipline: "safety", unit: "-", dataType: "boolean", source: "plc", editable: false, dependencies: deps({ finding: ["find-low-water"], decision: ["dec-shutdown"] }) },
  { code: "BLR.STATUS.RUN", name: "Boiler Running", description: "Boiler operational run status.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "status", subCategory: "run", discipline: "operations", unit: "-", dataType: "boolean", source: "plc", editable: false, dependencies: deps({ dashboard: ["dash-boiler-overview"], digitalTwin: ["dt-boiler-state"] }) },
  { code: "BLR.STATUS.READY", name: "Boiler Ready", description: "Boiler ready for firing.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "status", subCategory: "ready", discipline: "operations", unit: "-", dataType: "boolean", source: "plc" },

  // ── Derived / Calculation ──
  { code: "BLR.DER.EXCESS.AIR", name: "Excess Air", description: "Calculated excess combustion air.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "derived", subCategory: "combustion", discipline: "combustion", unit: "%", dataType: "calculated", source: "formula", formula: "f(o2_content)", dependencies: deps({ calculation: ["calc-excess-air"] }) },
  { code: "BLR.DER.STACK.LOSS", name: "Stack Heat Loss", description: "Estimated stack heat loss percentage.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "derived", subCategory: "efficiency", discipline: "performance", unit: "%", dataType: "calculated", source: "formula", formula: "f(stack_temp, flue_gas_flow)" },
  { code: "BLR.CALC.FUEL.HEAT", name: "Fuel Heat Input", description: "Calculated fuel energy input.", equipmentKey: "boiler1", equipmentTypeKey: "boiler", category: "calculation", subCategory: "energy", discipline: "performance", unit: "MW", dataType: "calculated", source: "formula", formula: "fuel_flow * calorific_value" },

  // ── Instrumentation on header ──
  { code: "PI.HEADER.PRESS", name: "Header Pressure Indicator", description: "Local header pressure gauge reading.", equipmentKey: "pressureGauge1", equipmentTypeKey: "pressureGauge", category: "pressure", subCategory: "instrument", discipline: "instrumentation", unit: "kPa", dataType: "number", source: "manual" },
];

const BOILER_UNIT_KEYS = ["boiler1", "boiler2", "boiler3"] as const;

type BoilerUnitKey = (typeof BOILER_UNIT_KEYS)[number];

const BOILER_UNIT_CODE_PREFIX: Record<BoilerUnitKey, string> = {
  boiler1: "BLR",
  boiler2: "BLR2",
  boiler3: "BLR3",
};

function expandBoilerUnitCode(baseCode: string, unitKey: BoilerUnitKey): string {
  if (unitKey === "boiler1" || !baseCode.startsWith("BLR.")) {
    return baseCode;
  }
  return baseCode.replace(/^BLR\./, `${BOILER_UNIT_CODE_PREFIX[unitKey]}.`);
}

export function expandVariableTemplate(template: VariableTemplate): EngineeringVariableRecord {
  const equipmentId = EVR_EQUIPMENT_IDS[template.equipmentKey];
  const equipmentTypeId = EVR_EQUIPMENT_TYPE_IDS[template.equipmentTypeKey];

  return {
    id: generateId("evr"),
    code: template.code,
    name: template.name,
    description: template.description,
    plantId: EVR_EQUIPMENT_IDS.plantA,
    equipmentId,
    equipmentTypeId,
    category: template.category,
    subCategory: template.subCategory,
    discipline: template.discipline,
    unit: template.unit,
    dataType: template.dataType,
    source: template.source,
    formula: template.formula ?? null,
    dependencies: deps(template.dependencies ?? {}),
    limits: lim(template.limits ?? {}),
    displayPrecision: template.displayPrecision ?? 2,
    samplingIntervalSeconds: template.samplingIntervalSeconds ?? 60,
    editable: template.editable ?? true,
    visible: template.visible ?? true,
    required: template.required ?? false,
    active: true,
    rolePermissions: ["auth-role-operator", "auth-role-supervisor", "auth-role-administrator"],
    metadata: {
      library: "kenuo-wns-fire-tube",
      burner: "Riello RLS-EV",
      ...template.metadata,
    },
    collectionStrategy: resolveCollectionStrategy({
      code: template.code,
      source: template.source,
      dataType: template.dataType,
      editable: template.editable ?? true,
      required: template.required ?? false,
      collectionStrategy: template.collectionStrategy
        ? {
            ...resolveCollectionStrategy({
              code: template.code,
              source: template.source,
              dataType: template.dataType,
              editable: template.editable ?? true,
              required: template.required ?? false,
            }),
            ...template.collectionStrategy,
          }
        : undefined,
    }),
    status: "active",
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
    archivedAt: null,
  };
}

export function buildBoilerVariableLibrary(): EngineeringVariableRecord[] {
  const records: EngineeringVariableRecord[] = [];

  for (const template of BOILER_VARIABLE_TEMPLATES) {
    if (
      template.equipmentKey === "boiler1" &&
      template.equipmentTypeKey === "boiler" &&
      template.code.startsWith("BLR.")
    ) {
      for (const unitKey of BOILER_UNIT_KEYS) {
        records.push(
          expandVariableTemplate({
            ...template,
            equipmentKey: unitKey,
            code: expandBoilerUnitCode(template.code, unitKey),
          })
        );
      }
      continue;
    }

    records.push(expandVariableTemplate(template));
  }

  return records;
}

export const BOILER_LIBRARY_ID = "kenuo-wns-fire-tube";

export const BOILER_LIBRARY_META = {
  id: BOILER_LIBRARY_ID,
  name: "Kenuo WNS Fire Tube Boiler",
  description:
    "Complete engineering variable library for Kenuo WNS fire tube boiler with Riello RLS-EV burner and FGR.",
  equipmentIds: [
    EVR_EQUIPMENT_IDS.boiler1,
    EVR_EQUIPMENT_IDS.boiler2,
    EVR_EQUIPMENT_IDS.boiler3,
    EVR_EQUIPMENT_IDS.economizer1,
    EVR_EQUIPMENT_IDS.feedwaterPump1,
    EVR_EQUIPMENT_IDS.softener1,
    EVR_EQUIPMENT_IDS.deaerator1,
    EVR_EQUIPMENT_IDS.steamHeader1,
    EVR_EQUIPMENT_IDS.gasRegulator1,
    EVR_EQUIPMENT_IDS.pressureGauge1,
  ],
  variableCount: buildBoilerVariableLibrary().length,
} as const;
