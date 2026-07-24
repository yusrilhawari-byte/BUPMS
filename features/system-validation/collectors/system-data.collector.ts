import { AUTH_PERMISSIONS, ROLE_PERMISSION_MATRIX } from "@/features/auth/constants/permissions";
import { AUTH_ROLE_IDS } from "@/features/auth/constants/roles";
import { userService } from "@/features/auth/services";
import { engineeringApprovalService } from "@/features/engineering-approval/services";
import { engineeringExecutionService } from "@/features/engineering-execution/services";
import { engineeringObservationService } from "@/features/engineering-observation/services";
import { engineeringSnapshotService } from "@/features/engineering-snapshot/services";
import {
  engineeringVariableCollectionService,
  engineeringVariableService,
} from "@/features/engineering-variable-registry/services";
import {
  areaService,
  companyService,
  equipmentService,
  plantService,
} from "@/features/master-data/services";
import { operatorAnalysisService } from "@/features/operator-analysis/services";
import {
  inspectionRouteService,
  productionLogsheetService,
} from "@/features/production-logsheet/services";
import { engineeringShiftReportService } from "@/features/shift-report/services";
import type { SystemDataSnapshot } from "@/features/system-validation/types";

/** Collects read-only counts from existing public service APIs. */
export function collectSystemData(): SystemDataSnapshot {
  const users = userService.listUsers();
  const companies = companyService.list().items;
  const plants = plantService.list().items;
  const areas = areaService.list().items;
  const equipment = equipmentService.list().items;
  const variables = engineeringVariableService.list().items;
  const missions = productionLogsheetService.listMissions();
  const routes = inspectionRouteService.listRoutes();
  const observations = engineeringObservationService.listObservations();
  const snapshots = engineeringSnapshotService.listSnapshots();
  const executions = engineeringExecutionService.listExecutions();
  const shiftReports = engineeringShiftReportService.listReports();
  const approvals = engineeringApprovalService.listApprovals();

  const collectionSchedule = engineeringVariableCollectionService.findCollectionSchedule("morning");
  const committedObservations = observations.filter((o) => o.status === "committed");
  const committedSnapshots = snapshots.filter((s) => s.status === "committed");
  const completedExecutions = executions.filter(
    (e) => e.status === "completed" || e.status === "completed-with-warning"
  );
  const completedRoutes = routes.filter((r) => r.status === "completed");
  const archivedApprovals = approvals.filter((a) => a.approvalStatus === "archived");

  let analysisCount = 0;
  for (const execution of completedExecutions.slice(0, 20)) {
    const report = operatorAnalysisService.buildAnalysisFromQuery({
      executionId: execution.id,
    });
    if (report) analysisCount += 1;
  }

  return {
    userCount: users.length,
    roleCount: Object.keys(AUTH_ROLE_IDS).length,
    permissionCount: Object.keys(AUTH_PERMISSIONS).length,
    companyCount: companies.length,
    plantCount: plants.length,
    areaCount: areas.length,
    equipmentCount: equipment.length,
    variableCount: variables.length,
    collectionStrategyCount: collectionSchedule.length,
    missionCount: missions.length,
    routeCount: routes.length,
    completedRouteCount: completedRoutes.length,
    observationCount: observations.length,
    committedObservationCount: committedObservations.length,
    snapshotCount: snapshots.length,
    committedSnapshotCount: committedSnapshots.length,
    executionCount: executions.length,
    completedExecutionCount: completedExecutions.length,
    analysisCount,
    shiftReportCount: shiftReports.length,
    approvalCount: approvals.length,
    archivedApprovalCount: archivedApprovals.length,
    latestExecutionId: completedExecutions[0]?.id ?? null,
  };
}

export function collectRbacIntegrity(): { rolesConfigured: number; matrixComplete: boolean } {
  const rolesConfigured = Object.keys(AUTH_ROLE_IDS).length;
  const matrixComplete = Object.values(AUTH_ROLE_IDS).every(
    (roleId) => (ROLE_PERMISSION_MATRIX[roleId]?.length ?? 0) > 0
  );
  return { rolesConfigured, matrixComplete };
}
