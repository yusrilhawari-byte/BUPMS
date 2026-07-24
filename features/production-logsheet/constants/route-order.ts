import type { RouteCheckpointStatus } from "@/features/production-logsheet/types/route";

/** Equipment route order entry — registry-driven resolution against master data. */
export type RouteOrderEntry = {
  key: string;
  label: string;
  sequence: number;
  estimatedWalkingMinutes: number;
  estimatedInspectionMinutes: number;
  groupKey: string;
  groupLabel: string;
  match: {
    tagNumber?: string;
    nameIncludes?: string;
    typeId?: string;
  };
};

export const ROUTE_TEMPLATE_BOILER_HOUSE = "boiler-house-default";

export const BOILER_HOUSE_ROUTE_ORDER: RouteOrderEntry[] = [
  {
    key: "boiler-1",
    label: "Boiler #1",
    sequence: 1,
    estimatedWalkingMinutes: 0,
    estimatedInspectionMinutes: 15,
    groupKey: "boiler-hall",
    groupLabel: "Boiler Hall",
    match: { tagNumber: "BLR-001", typeId: "eq-type-boiler" },
  },
  {
    key: "boiler-2",
    label: "Boiler #2",
    sequence: 2,
    estimatedWalkingMinutes: 3,
    estimatedInspectionMinutes: 15,
    groupKey: "boiler-hall",
    groupLabel: "Boiler Hall",
    match: { tagNumber: "BLR-002", nameIncludes: "Boiler #2", typeId: "eq-type-boiler" },
  },
  {
    key: "boiler-3",
    label: "Boiler #3",
    sequence: 3,
    estimatedWalkingMinutes: 3,
    estimatedInspectionMinutes: 15,
    groupKey: "boiler-hall",
    groupLabel: "Boiler Hall",
    match: { tagNumber: "BLR-003", nameIncludes: "Boiler #3", typeId: "eq-type-boiler" },
  },
  {
    key: "economizer",
    label: "Economizer",
    sequence: 4,
    estimatedWalkingMinutes: 2,
    estimatedInspectionMinutes: 8,
    groupKey: "boiler-hall",
    groupLabel: "Boiler Hall",
    match: { tagNumber: "ECON-001", typeId: "eq-type-economizer" },
  },
  {
    key: "feedwater-pump",
    label: "Feedwater Pump",
    sequence: 5,
    estimatedWalkingMinutes: 4,
    estimatedInspectionMinutes: 10,
    groupKey: "water-system",
    groupLabel: "Water System",
    match: { tagNumber: "FWP-001", typeId: "eq-type-feedwater-pump" },
  },
  {
    key: "softener",
    label: "Softener",
    sequence: 6,
    estimatedWalkingMinutes: 3,
    estimatedInspectionMinutes: 12,
    groupKey: "water-system",
    groupLabel: "Water System",
    match: { nameIncludes: "Softener", tagNumber: "SFT-001" },
  },
  {
    key: "deaerator",
    label: "Deaerator",
    sequence: 7,
    estimatedWalkingMinutes: 2,
    estimatedInspectionMinutes: 10,
    groupKey: "water-system",
    groupLabel: "Water System",
    match: { nameIncludes: "Deaerator", tagNumber: "DA-001" },
  },
  {
    key: "steam-header",
    label: "Steam Header",
    sequence: 8,
    estimatedWalkingMinutes: 5,
    estimatedInspectionMinutes: 8,
    groupKey: "steam-distribution",
    groupLabel: "Steam Distribution",
    match: { tagNumber: "SH-001", typeId: "eq-type-steam-header" },
  },
  {
    key: "gas-regulator",
    label: "Gas Regulator",
    sequence: 9,
    estimatedWalkingMinutes: 4,
    estimatedInspectionMinutes: 8,
    groupKey: "fuel-system",
    groupLabel: "Fuel System",
    match: { nameIncludes: "Gas Regulator", tagNumber: "GR-001" },
  },
];

export const ROUTE_CHECKPOINT_STATUS_LABELS: Record<RouteCheckpointStatus, string> = {
  pending: "Pending",
  ready: "Ready",
  "in-progress": "In Progress",
  completed: "Completed",
  skipped: "Skipped",
  overdue: "Overdue",
};

export const ROUTE_CHECKPOINT_STATUS_COLORS: Record<RouteCheckpointStatus, string> = {
  pending: "bg-slate-100 text-slate-700 border-slate-200",
  ready: "bg-sky-100 text-sky-700 border-sky-200",
  "in-progress": "bg-blue-100 text-blue-700 border-blue-200",
  completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  skipped: "bg-amber-100 text-amber-700 border-amber-200",
  overdue: "bg-rose-100 text-rose-700 border-rose-200",
};

export const ROUTE_TEMPLATES: Record<string, { description: string; order: RouteOrderEntry[] }> = {
  [ROUTE_TEMPLATE_BOILER_HOUSE]: {
    description: "Standard boiler house inspection route — physical plant workflow.",
    order: BOILER_HOUSE_ROUTE_ORDER,
  },
};
