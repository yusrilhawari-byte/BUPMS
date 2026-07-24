import { collectRbacIntegrity, collectSystemData } from "@/features/system-validation/collectors/system-data.collector";
import type { ModuleValidation, SystemDataSnapshot } from "@/features/system-validation/types";
import {
  elapsedMs,
  resolveModuleStatus,
  scoreFromChecks,
} from "@/features/system-validation/utils";

type CheckResult = { passed: boolean; warning?: string; error?: string };

function buildModuleResult(
  moduleName: string,
  start: number,
  checks: CheckResult[],
  recommendation: string | null
): ModuleValidation {
  const passed = checks.filter((c) => c.passed).length;
  const score = scoreFromChecks(passed, checks.length);
  const warnings = checks.filter((c) => c.warning).map((c) => c.warning!);
  const errors = checks.filter((c) => c.error).map((c) => c.error!);

  return {
    moduleName,
    status: resolveModuleStatus(score, errors),
    score,
    duration: elapsedMs(start),
    warnings,
    errors,
    recommendation,
  };
}

export function validateAuthenticationModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const rbac = collectRbacIntegrity();
  const checks: CheckResult[] = [
    { passed: data.userCount > 0, error: data.userCount === 0 ? "No users configured" : undefined },
    { passed: rbac.rolesConfigured >= 7, error: rbac.rolesConfigured < 7 ? "RBAC roles incomplete" : undefined },
    { passed: rbac.matrixComplete, error: !rbac.matrixComplete ? "Role permission matrix incomplete" : undefined },
    { passed: data.permissionCount >= 40, warning: data.permissionCount < 40 ? "Permission catalog may be incomplete" : undefined },
  ];
  return buildModuleResult(
    "Authentication",
    start,
    checks,
    data.userCount === 0 ? "Seed at least one active user for authentication validation." : null
  );
}

export function validateMasterDataModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    { passed: data.companyCount > 0, error: data.companyCount === 0 ? "No company records" : undefined },
    { passed: data.plantCount > 0, error: data.plantCount === 0 ? "No plant records" : undefined },
    { passed: data.areaCount > 0, error: data.areaCount === 0 ? "No area records" : undefined },
    { passed: data.equipmentCount > 0, error: data.equipmentCount === 0 ? "No equipment records" : undefined },
  ];
  return buildModuleResult(
    "Master Data",
    start,
    checks,
    data.equipmentCount === 0 ? "Register equipment in master data before running inspection routes." : null
  );
}

export function validateEvrModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    { passed: data.variableCount > 0, error: data.variableCount === 0 ? "No engineering variables registered" : undefined },
    {
      passed: data.variableCount >= 5,
      warning: data.variableCount < 5 ? "Limited variable coverage — add more EVR entries" : undefined,
    },
  ];
  return buildModuleResult(
    "Engineering Variable Registry",
    start,
    checks,
    data.variableCount === 0 ? "Create engineering variables in EVR before collection." : null
  );
}

export function validateCollectionStrategyModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    {
      passed: data.collectionStrategyCount > 0,
      error: data.collectionStrategyCount === 0 ? "No collection schedule entries" : undefined,
    },
    {
      passed: data.variableCount > 0,
      warning: data.variableCount === 0 ? "Variables required for collection strategy validation" : undefined,
    },
  ];
  return buildModuleResult(
    "Collection Strategy",
    start,
    checks,
    data.collectionStrategyCount === 0 ? "Configure collection frequencies and methods on EVR variables." : null
  );
}

export function validateLogsheetModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    { passed: data.missionCount > 0, warning: data.missionCount === 0 ? "No missions generated yet" : undefined },
    { passed: data.routeCount > 0, warning: data.routeCount === 0 ? "No inspection routes generated yet" : undefined },
    {
      passed: data.completedRouteCount > 0,
      warning: data.completedRouteCount === 0 ? "No completed inspection routes" : undefined,
    },
  ];
  return buildModuleResult(
    "Production Logsheet",
    start,
    checks,
    data.completedRouteCount === 0 ? "Complete a full inspection route on the production logsheet." : null
  );
}

export function validateObservationModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    { passed: data.observationCount > 0, warning: data.observationCount === 0 ? "No observations created" : undefined },
    {
      passed: data.committedObservationCount > 0,
      warning: data.committedObservationCount === 0 ? "No committed observations" : undefined,
    },
  ];
  return buildModuleResult(
    "Observation",
    start,
    checks,
    data.committedObservationCount === 0 ? "Commit observations at each checkpoint before snapshot creation." : null
  );
}

export function validateSnapshotModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    { passed: data.snapshotCount > 0, warning: data.snapshotCount === 0 ? "No snapshots created" : undefined },
    {
      passed: data.committedSnapshotCount > 0,
      warning: data.committedSnapshotCount === 0 ? "No committed snapshots" : undefined,
    },
  ];
  return buildModuleResult(
    "Snapshot",
    start,
    checks,
    data.committedSnapshotCount === 0 ? "Validate and commit snapshots to trigger pipeline execution." : null
  );
}

export function validateExecutionModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    { passed: data.executionCount > 0, warning: data.executionCount === 0 ? "No executions created" : undefined },
    {
      passed: data.completedExecutionCount > 0,
      warning: data.completedExecutionCount === 0 ? "No completed executions" : undefined,
    },
  ];
  return buildModuleResult(
    "Execution",
    start,
    checks,
    data.completedExecutionCount === 0 ? "Commit a snapshot to auto-create and run an execution." : null
  );
}

export function validateAnalysisModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    {
      passed: data.completedExecutionCount > 0,
      warning: data.completedExecutionCount === 0 ? "Executions required for analysis" : undefined,
    },
    {
      passed: data.analysisCount > 0,
      warning: data.analysisCount === 0 ? "No analysis reports generated from executions" : undefined,
    },
  ];
  return buildModuleResult(
    "Operator Analysis",
    start,
    checks,
    data.analysisCount === 0 ? "Complete an execution to generate operator analysis." : null
  );
}

export function validateShiftReportModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    {
      passed: data.completedRouteCount > 0,
      warning: data.completedRouteCount === 0 ? "Completed routes required for shift reports" : undefined,
    },
    {
      passed: data.shiftReportCount > 0,
      warning: data.shiftReportCount === 0 ? "No shift reports generated" : undefined,
    },
  ];
  return buildModuleResult(
    "Shift Report",
    start,
    checks,
    data.shiftReportCount === 0 ? "Complete a full inspection route to auto-generate a shift report." : null
  );
}

export function validateApprovalModule(data: SystemDataSnapshot): ModuleValidation {
  const start = Date.now();
  const checks: CheckResult[] = [
    {
      passed: data.shiftReportCount > 0,
      warning: data.shiftReportCount === 0 ? "Shift reports required for approval workflow" : undefined,
    },
    {
      passed: data.approvalCount > 0,
      warning: data.approvalCount === 0 ? "No approval records created" : undefined,
    },
    {
      passed: data.archivedApprovalCount >= 0,
      warning:
        data.approvalCount > 0 && data.archivedApprovalCount === 0
          ? "No archived approvals — lifecycle not fully closed"
          : undefined,
    },
  ];
  return buildModuleResult(
    "Approval",
    start,
    checks,
    data.approvalCount === 0 ? "Shift report completion should auto-create an approval record." : null
  );
}

export function runAllModuleValidations(data?: SystemDataSnapshot): ModuleValidation[] {
  const snapshot = data ?? collectSystemData();
  return [
    validateAuthenticationModule(snapshot),
    validateMasterDataModule(snapshot),
    validateEvrModule(snapshot),
    validateCollectionStrategyModule(snapshot),
    validateLogsheetModule(snapshot),
    validateObservationModule(snapshot),
    validateSnapshotModule(snapshot),
    validateExecutionModule(snapshot),
    validateAnalysisModule(snapshot),
    validateShiftReportModule(snapshot),
    validateApprovalModule(snapshot),
  ];
}
