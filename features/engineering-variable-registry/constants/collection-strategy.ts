import type {
  CollectionDueLogic,
  CollectionFrequency,
  CollectionMethod,
  EngineeringVariableCollectionStrategy,
  ResponsibleRole,
  SamplingStrategy,
  ShiftType,
} from "@/features/engineering-variable-registry/types";

export const COLLECTION_METHODS: CollectionMethod[] = [
  "plc",
  "scada",
  "iot",
  "manual",
  "laboratory",
  "calculated",
  "imported",
  "estimated",
];

export const COLLECTION_METHOD_LABELS: Record<CollectionMethod, string> = {
  plc: "PLC",
  scada: "SCADA",
  iot: "IoT",
  manual: "Manual",
  laboratory: "Laboratory",
  calculated: "Calculated",
  imported: "Imported",
  estimated: "Estimated",
};

export const COLLECTION_FREQUENCIES: CollectionFrequency[] = [
  "continuous",
  "every-2-hours",
  "every-4-hours",
  "every-shift",
  "daily",
  "weekly",
  "monthly",
  "on-demand",
];

export const COLLECTION_FREQUENCY_LABELS: Record<CollectionFrequency, string> = {
  continuous: "Continuous",
  "every-2-hours": "Every 2 Hours",
  "every-4-hours": "Every 4 Hours",
  "every-shift": "Every Shift",
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
  "on-demand": "On Demand",
};

/** Frequency interval in minutes (null = shift-bound or on-demand). */
export const FREQUENCY_INTERVAL_MINUTES: Record<CollectionFrequency, number | null> = {
  continuous: 0,
  "every-2-hours": 120,
  "every-4-hours": 240,
  "every-shift": null,
  daily: 1440,
  weekly: 10080,
  monthly: 43200,
  "on-demand": null,
};

export const SAMPLING_STRATEGIES: SamplingStrategy[] = [
  "routine-inspection",
  "operator-patrol",
  "laboratory-analysis",
  "automatic-collection",
  "calculated",
];

export const SAMPLING_STRATEGY_LABELS: Record<SamplingStrategy, string> = {
  "routine-inspection": "Routine Inspection",
  "operator-patrol": "Operator Patrol",
  "laboratory-analysis": "Laboratory Analysis",
  "automatic-collection": "Automatic Collection",
  calculated: "Calculated",
};

export const DUE_LOGIC_OPTIONS: CollectionDueLogic[] = [
  "specific-hours",
  "shift-start",
  "shift-end",
  "continuous",
  "custom-schedule",
];

export const DUE_LOGIC_LABELS: Record<CollectionDueLogic, string> = {
  "specific-hours": "Specific Hours",
  "shift-start": "Shift Start",
  "shift-end": "Shift End",
  continuous: "Continuous",
  "custom-schedule": "Custom Schedule",
};

export const RESPONSIBLE_ROLES: ResponsibleRole[] = [
  "operator",
  "supervisor",
  "engineer",
  "laboratory",
  "automation",
];

export const RESPONSIBLE_ROLE_LABELS: Record<ResponsibleRole, string> = {
  operator: "Operator",
  supervisor: "Supervisor",
  engineer: "Engineer",
  laboratory: "Laboratory",
  automation: "Automation",
};

export const SHIFT_TYPES: ShiftType[] = [
  "morning",
  "afternoon",
  "night",
  "custom",
];

export const SHIFT_LABELS: Record<ShiftType, string> = {
  morning: "Morning Shift",
  afternoon: "Afternoon Shift",
  night: "Night Shift",
  custom: "Custom Shift",
};

/** Shift windows in local plant time (24h). */
export const SHIFT_WINDOWS: Record<
  Exclude<ShiftType, "custom">,
  { startHour: number; endHour: number }
> = {
  morning: { startHour: 6, endHour: 14 },
  afternoon: { startHour: 14, endHour: 22 },
  night: { startHour: 22, endHour: 6 },
};

export function defaultCollectionStrategy(): EngineeringVariableCollectionStrategy {
  return {
    collectionMethod: "manual",
    collectionFrequency: "every-shift",
    samplingStrategy: "operator-patrol",
    dueLogic: "shift-start",
    editable: true,
    required: false,
    displayOrder: 100,
    estimatedCollectionMinutes: 2,
    estimatedSamplingMinutes: 1,
    responsibleRole: "operator",
    shifts: ["morning", "afternoon", "night"],
    customScheduleHours: [],
  };
}
