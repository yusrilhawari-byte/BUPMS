import { defaultCollectionStrategy } from "@/features/engineering-variable-registry/constants/collection-strategy";
import type {
  EngineeringVariableCollectionStrategy,
  EngineeringVariableRecord,
  VariableSource,
} from "@/features/engineering-variable-registry/types";

type StrategyOverride = Partial<EngineeringVariableCollectionStrategy>;

/** Ticket-specified overrides for Kenuo WNS boiler library variables. */
export const BOILER_COLLECTION_OVERRIDES: Record<string, StrategyOverride> = {
  "BLR.STEAM.PRESS": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    required: true,
    displayOrder: 10,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.STEAM.TEMP": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 11,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.STEAM.FLOW": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 12,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.FUEL.FLOW": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 20,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.WQ.COND": {
    collectionMethod: "manual",
    collectionFrequency: "every-4-hours",
    samplingStrategy: "operator-patrol",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 30,
    customScheduleHours: [6, 10, 14, 18, 22],
  },
  "SFT.HARDNESS": {
    collectionMethod: "laboratory",
    collectionFrequency: "every-shift",
    samplingStrategy: "laboratory-analysis",
    dueLogic: "shift-start",
    responsibleRole: "laboratory",
    displayOrder: 31,
    estimatedCollectionMinutes: 15,
    estimatedSamplingMinutes: 10,
  },
  "BLR.LOAD": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 21,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.AIR.DAMPER": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 22,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.FGR.DAMPER": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 23,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.EFF.GROSS": {
    collectionMethod: "calculated",
    collectionFrequency: "continuous",
    samplingStrategy: "automatic-collection",
    dueLogic: "continuous",
    responsibleRole: "automation",
    editable: false,
    displayOrder: 40,
    estimatedCollectionMinutes: 0,
    estimatedSamplingMinutes: 0,
  },
  "BLR.WL.LEVEL": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    required: true,
    displayOrder: 5,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.O2": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 24,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.STACK.TEMP": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 25,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "ECON.IN.TEMP": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 50,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "ECON.OUT.TEMP": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 51,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "ECON.FW.OUT.TEMP": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 52,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "FWP.CURRENT": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 60,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "FWP.FREQ": {
    collectionMethod: "plc",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 61,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "SH.PRESS": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 70,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "SH.TEMP": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 71,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "BLR.STEAM.DEMAND": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 72,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "SFT.SERVICE.FLOW": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 80,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "SFT.SALT.LEVEL": {
    collectionMethod: "manual",
    collectionFrequency: "every-shift",
    samplingStrategy: "operator-patrol",
    dueLogic: "shift-start",
    responsibleRole: "operator",
    displayOrder: 81,
  },
  "DA.PRESS": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 90,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "DA.TEMP": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 91,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "GREG.IN.PRESS": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 100,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "GREG.OUT.PRESS": {
    collectionMethod: "scada",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "routine-inspection",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    displayOrder: 101,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "GAS.METER.TOTALIZER.VB": {
    collectionMethod: "manual",
    collectionFrequency: "every-2-hours",
    samplingStrategy: "operator-patrol",
    dueLogic: "specific-hours",
    responsibleRole: "operator",
    required: true,
    displayOrder: 1,
    customScheduleHours: [6, 8, 10, 12, 14, 16, 18, 20, 22],
  },
  "PI.HEADER.PRESS": {
    collectionMethod: "manual",
    collectionFrequency: "every-shift",
    samplingStrategy: "operator-patrol",
    dueLogic: "shift-start",
    responsibleRole: "operator",
    displayOrder: 73,
  },
};

function lookupBoilerCollectionOverride(code: string): StrategyOverride | undefined {
  if (BOILER_COLLECTION_OVERRIDES[code]) {
    return BOILER_COLLECTION_OVERRIDES[code];
  }

  const canonical = code.replace(/^BLR\d+\./, "BLR.");
  return BOILER_COLLECTION_OVERRIDES[canonical];
}

function inferFromSource(
  source: VariableSource,
  dataType: EngineeringVariableRecord["dataType"]
): StrategyOverride {
  if (dataType === "calculated" || source === "formula") {
    return {
      collectionMethod: "calculated",
      collectionFrequency: "continuous",
      samplingStrategy: "calculated",
      dueLogic: "continuous",
      responsibleRole: "automation",
      editable: false,
    };
  }
  if (source === "plc" || source === "scada") {
    return {
      collectionMethod: source === "plc" ? "plc" : "scada",
      collectionFrequency: "every-2-hours",
      samplingStrategy: "automatic-collection",
      dueLogic: "continuous",
      responsibleRole: "automation",
      editable: false,
    };
  }
  if (source === "manual") {
    return {
      collectionMethod: "manual",
      collectionFrequency: "every-shift",
      samplingStrategy: "operator-patrol",
      dueLogic: "shift-start",
      responsibleRole: "operator",
    };
  }
  if (source === "iot") {
    return {
      collectionMethod: "iot",
      collectionFrequency: "continuous",
      samplingStrategy: "automatic-collection",
      dueLogic: "continuous",
      responsibleRole: "automation",
    };
  }
  return {};
}

export function resolveCollectionStrategy(
  variable: Pick<
    EngineeringVariableRecord,
    "code" | "source" | "dataType" | "editable" | "required" | "collectionStrategy"
  >
): EngineeringVariableCollectionStrategy {
  if (variable.collectionStrategy) {
    return variable.collectionStrategy;
  }

  const base = defaultCollectionStrategy();
  const override =
    lookupBoilerCollectionOverride(variable.code) ??
    inferFromSource(variable.source, variable.dataType);

  return {
    ...base,
    ...override,
    editable: override.editable ?? variable.editable ?? base.editable,
    required: override.required ?? variable.required ?? base.required,
    shifts: override.shifts ?? base.shifts,
    customScheduleHours: override.customScheduleHours ?? base.customScheduleHours,
  };
}

export function withCollectionStrategy(
  variable: EngineeringVariableRecord
): EngineeringVariableRecord & { collectionStrategy: EngineeringVariableCollectionStrategy } {
  return {
    ...variable,
    collectionStrategy: resolveCollectionStrategy(variable),
  };
}
