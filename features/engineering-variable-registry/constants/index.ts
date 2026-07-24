import type {
  EngineeringDiscipline,
  VariableCategory,
  VariableDataType,
  VariableSource,
} from "@/features/engineering-variable-registry/types";

export const EVR_STORAGE_KEY = "bupms-evr-store-v4";

export * from "./collection-strategy";

export const EVR_ROUTES = {
  hub: "/engineering-variables",
  library: "/engineering-variables/library",
  new: "/engineering-variables/new",
  detail: (id: string) => `/engineering-variables/${id}`,
  edit: (id: string) => `/engineering-variables/${id}/edit`,
} as const;

export const EVR_PERMISSIONS = {
  read: "evr.read",
  create: "evr.create",
  update: "evr.update",
  archive: "evr.archive",
  restore: "evr.restore",
  clone: "evr.clone",
} as const;

export const DEFAULT_PAGE_SIZE = 25;

export const VARIABLE_CATEGORIES: VariableCategory[] = [
  "pressure",
  "temperature",
  "flow",
  "level",
  "combustion",
  "steam",
  "water-quality",
  "electrical",
  "mechanical",
  "energy",
  "performance",
  "efficiency",
  "safety",
  "environment",
  "fuel",
  "alarm",
  "status",
  "calculation",
  "derived",
];

export const CATEGORY_LABELS: Record<VariableCategory, string> = {
  pressure: "Pressure",
  temperature: "Temperature",
  flow: "Flow",
  level: "Level",
  combustion: "Combustion",
  steam: "Steam",
  "water-quality": "Water Quality",
  electrical: "Electrical",
  mechanical: "Mechanical",
  energy: "Energy",
  performance: "Performance",
  efficiency: "Efficiency",
  safety: "Safety",
  environment: "Environment",
  fuel: "Fuel",
  alarm: "Alarm",
  status: "Status",
  calculation: "Calculation",
  derived: "Derived",
};

export const DATA_TYPES: VariableDataType[] = [
  "number",
  "integer",
  "boolean",
  "text",
  "enum",
  "percentage",
  "calculated",
];

export const DATA_TYPE_LABELS: Record<VariableDataType, string> = {
  number: "Number",
  integer: "Integer",
  boolean: "Boolean",
  text: "Text",
  enum: "Enum",
  percentage: "Percentage",
  calculated: "Calculated",
};

export const VARIABLE_SOURCES: VariableSource[] = [
  "manual",
  "plc",
  "scada",
  "iot",
  "api",
  "formula",
];

export const SOURCE_LABELS: Record<VariableSource, string> = {
  manual: "Manual",
  plc: "PLC",
  scada: "SCADA",
  iot: "IoT",
  api: "API",
  formula: "Formula",
};

export const SUPPORTED_UNITS = [
  "MPa",
  "bar",
  "kPa",
  "°C",
  "°F",
  "kg/h",
  "t/h",
  "Nm3/h",
  "m3/h",
  "%",
  "ppm",
  "ppb",
  "Hz",
  "A",
  "V",
  "kWh",
  "MW",
  "rpm",
  "mm",
  "L",
  "mS/cm",
  "μS/cm",
  "pH",
  "-",
] as const;

export type SupportedUnit = (typeof SUPPORTED_UNITS)[number];

export const ENGINEERING_DISCIPLINES: EngineeringDiscipline[] = [
  "operations",
  "mechanical",
  "electrical",
  "instrumentation",
  "combustion",
  "water-treatment",
  "performance",
  "environmental",
  "safety",
];

export const DISCIPLINE_LABELS: Record<EngineeringDiscipline, string> = {
  operations: "Operations",
  mechanical: "Mechanical",
  electrical: "Electrical",
  instrumentation: "Instrumentation",
  combustion: "Combustion",
  "water-treatment": "Water Treatment",
  performance: "Performance",
  environmental: "Environmental",
  safety: "Safety",
};

export const DEPENDENCY_DOMAINS = [
  "calculation",
  "performance",
  "rule",
  "finding",
  "recommendation",
  "prediction",
  "decision",
  "dashboard",
  "digitalTwin",
  "report",
] as const;

export const DEPENDENCY_DOMAIN_LABELS: Record<(typeof DEPENDENCY_DOMAINS)[number], string> = {
  calculation: "Calculation",
  performance: "Performance",
  rule: "Rule",
  finding: "Finding",
  recommendation: "Recommendation",
  prediction: "Prediction",
  decision: "Decision",
  dashboard: "Dashboard",
  digitalTwin: "Digital Twin",
  report: "Report",
};

/** Master-data equipment IDs used by EVR seed. */
export const EVR_EQUIPMENT_IDS = {
  plantA: "plant-a-utility",
  boiler1: "eq-boiler-001",
  boiler2: "eq-boiler-002",
  boiler3: "eq-boiler-003",
  economizer1: "eq-economizer-001",
  feedwaterPump1: "eq-feedwater-pump-001",
  softener1: "eq-softener-001",
  deaerator1: "eq-deaerator-001",
  steamHeader1: "eq-steam-header-001",
  gasRegulator1: "eq-gas-regulator-001",
  pressureGauge1: "eq-pressure-gauge-001",
} as const;

export const EVR_EQUIPMENT_TYPE_IDS = {
  boiler: "eq-type-boiler",
  economizer: "eq-type-economizer",
  feedwaterPump: "eq-type-feedwater-pump",
  softener: "eq-type-softener",
  deaerator: "eq-type-deaerator",
  steamHeader: "eq-type-steam-header",
  gasRegulator: "eq-type-gas-regulator",
  pressureGauge: "eq-type-pressure-gauge",
} as const;
