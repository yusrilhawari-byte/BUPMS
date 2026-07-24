export type ValidationModuleStatus = "pass" | "warn" | "fail";

export type OverallReadinessStatus =
  | "NOT READY"
  | "PARTIALLY READY"
  | "READY"
  | "PRODUCTION READY";

export type ModuleValidation = {
  moduleName: string;
  status: ValidationModuleStatus;
  score: number;
  duration: number;
  warnings: string[];
  errors: string[];
  recommendation: string | null;
};

export type PipelineStageValidation = {
  stage: string;
  status: ValidationModuleStatus;
  duration: number;
  executed: boolean;
  success: boolean;
  warning: string | null;
};

export type ValidationTimelineEntry = {
  id: string;
  moduleName: string;
  status: ValidationModuleStatus;
  score: number;
  timestamp: string;
  message: string;
};

export type SystemValidationReport = {
  id: string;
  validationId: string;
  timestamp: string;
  overallScore: number;
  overallStatus: OverallReadinessStatus;
  moduleResults: ModuleValidation[];
  pipelineResults: PipelineStageValidation[];
  warnings: string[];
  errors: string[];
  recommendations: string[];
  executionTime: number;
  validatedModules: string[];
  failedModules: string[];
  summary: string;
};

export type SystemDataSnapshot = {
  userCount: number;
  roleCount: number;
  permissionCount: number;
  companyCount: number;
  plantCount: number;
  areaCount: number;
  equipmentCount: number;
  variableCount: number;
  collectionStrategyCount: number;
  missionCount: number;
  routeCount: number;
  completedRouteCount: number;
  observationCount: number;
  committedObservationCount: number;
  snapshotCount: number;
  committedSnapshotCount: number;
  executionCount: number;
  completedExecutionCount: number;
  analysisCount: number;
  shiftReportCount: number;
  approvalCount: number;
  archivedApprovalCount: number;
  latestExecutionId: string | null;
};

export type ValidationStoreSnapshot = {
  reports: SystemValidationReport[];
};

export type ValidationQuery = {
  status?: OverallReadinessStatus | "all";
};

export type RunValidationInput = {
  triggeredBy?: string;
};
