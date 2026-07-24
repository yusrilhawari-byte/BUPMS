/** Lifecycle status for registry records. */
export type VariableRegistryStatus = "active" | "inactive" | "deactivated" | "archived";

export type VariableCategory =
  | "pressure"
  | "temperature"
  | "flow"
  | "level"
  | "combustion"
  | "steam"
  | "water-quality"
  | "electrical"
  | "mechanical"
  | "energy"
  | "performance"
  | "efficiency"
  | "safety"
  | "environment"
  | "fuel"
  | "alarm"
  | "status"
  | "calculation"
  | "derived";

export type VariableDataType =
  | "number"
  | "integer"
  | "boolean"
  | "text"
  | "enum"
  | "percentage"
  | "calculated";

export type VariableSource = "manual" | "plc" | "scada" | "iot" | "api" | "formula";

export type EngineeringDiscipline =
  | "operations"
  | "mechanical"
  | "electrical"
  | "instrumentation"
  | "combustion"
  | "water-treatment"
  | "performance"
  | "environmental"
  | "safety";

export type VariableDependencyDomains = {
  calculation: string[];
  performance: string[];
  rule: string[];
  finding: string[];
  recommendation: string[];
  prediction: string[];
  decision: string[];
  dashboard: string[];
  digitalTwin: string[];
  report: string[];
};

export type VariableLimits = {
  target: number | null;
  minimum: number | null;
  maximum: number | null;
  warningLow: number | null;
  warningHigh: number | null;
  alarmLow: number | null;
  alarmHigh: number | null;
};

export type EngineeringVariableRecord = {
  id: string;
  code: string;
  name: string;
  description: string;
  plantId: string;
  equipmentId: string;
  equipmentTypeId: string;
  category: VariableCategory;
  subCategory: string;
  discipline: EngineeringDiscipline;
  unit: string;
  dataType: VariableDataType;
  source: VariableSource;
  formula: string | null;
  dependencies: VariableDependencyDomains;
  limits: VariableLimits;
  displayPrecision: number;
  samplingIntervalSeconds: number;
  editable: boolean;
  visible: boolean;
  required: boolean;
  active: boolean;
  rolePermissions: string[];
  metadata: Record<string, string>;
  status: VariableRegistryStatus;
  /** APP-002B: how/when/who/where to collect (optional for backward compatibility). */
  collectionStrategy?: EngineeringVariableCollectionStrategy;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string | null;
};

export type EngineeringVariableDetailView = EngineeringVariableRecord & {
  plantName: string;
  equipmentName: string;
  equipmentTag: string;
  equipmentTypeName: string;
  categoryLabel: string;
  collectionStrategy: EngineeringVariableCollectionStrategy;
};

export type VariableRegistrySnapshot = {
  variables: EngineeringVariableRecord[];
};

export type VariableListQuery = {
  search?: string;
  status?: VariableRegistryStatus | "all";
  plantId?: string;
  equipmentId?: string;
  category?: VariableCategory | "all";
  dataType?: VariableDataType | "all";
  source?: VariableSource | "all";
  dependencyDomain?: keyof VariableDependencyDomains;
  dependencyId?: string;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: "asc" | "desc";
};

export type PaginatedVariableList = {
  items: EngineeringVariableRecord[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type HierarchyNode = {
  id: string;
  type: "plant" | "equipment" | "category" | "variable";
  label: string;
  code: string;
  children: HierarchyNode[];
};

export type DependencyMatrixEntry = {
  variableId: string;
  variableCode: string;
  variableName: string;
  domain: keyof VariableDependencyDomains;
  dependencyIds: string[];
};

export type VariableSearchResult = {
  id: string;
  code: string;
  name: string;
  equipmentId: string;
  category: VariableCategory;
  path: string;
};

export type CollectionMethod =
  | "plc"
  | "scada"
  | "iot"
  | "manual"
  | "laboratory"
  | "calculated"
  | "imported"
  | "estimated";

export type CollectionFrequency =
  | "continuous"
  | "every-2-hours"
  | "every-4-hours"
  | "every-shift"
  | "daily"
  | "weekly"
  | "monthly"
  | "on-demand";

export type SamplingStrategy =
  | "routine-inspection"
  | "operator-patrol"
  | "laboratory-analysis"
  | "automatic-collection"
  | "calculated";

export type CollectionDueLogic =
  | "specific-hours"
  | "shift-start"
  | "shift-end"
  | "continuous"
  | "custom-schedule";

export type ResponsibleRole =
  | "operator"
  | "supervisor"
  | "engineer"
  | "laboratory"
  | "automation";

export type ShiftType = "morning" | "afternoon" | "night" | "custom";

/** Defines how, when, who, and where a variable should be collected. */
export type EngineeringVariableCollectionStrategy = {
  collectionMethod: CollectionMethod;
  collectionFrequency: CollectionFrequency;
  samplingStrategy: SamplingStrategy;
  dueLogic: CollectionDueLogic;
  editable: boolean;
  required: boolean;
  displayOrder: number;
  estimatedCollectionMinutes: number;
  estimatedSamplingMinutes: number;
  responsibleRole: ResponsibleRole;
  shifts: ShiftType[];
  /** Hours (0–23) when dueLogic is specific-hours or custom-schedule. */
  customScheduleHours: number[];
};

export type VariableWithCollectionStrategy = EngineeringVariableRecord & {
  collectionStrategy: EngineeringVariableCollectionStrategy;
};

export type CollectionScheduleEntry = {
  variableId: string;
  variableCode: string;
  variableName: string;
  equipmentId: string;
  dueAt: string;
  shift: ShiftType;
  collectionStrategy: EngineeringVariableCollectionStrategy;
};

export type CollectionQuery = {
  shift?: ShiftType;
  at?: Date;
  plantId?: string;
  equipmentId?: string;
  responsibleRole?: ResponsibleRole;
};
