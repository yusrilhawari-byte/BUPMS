import { enterpriseIntelligenceService } from "@/features/enterprise-intelligence";
import { fleetIntelligenceService } from "@/features/fleet-intelligence";
import { engineeringApprovalService } from "@/features/engineering-approval/services";
import { liveDashboardService } from "@/features/live-dashboard/services";
import { systemValidationService } from "@/features/system-validation/services";
import type { EnterpriseIntelligenceReport } from "@/features/enterprise-intelligence/types/enterprise.types";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import type { ExecutiveCollectedData } from "@/features/executive-dashboard/types";
import { isOk } from "@/lib/core/application/result";

function unwrapEnterprise(
  fleetReport: FleetIntelligenceReport
): EnterpriseIntelligenceReport | null {
  const result = enterpriseIntelligenceService.buildEnterpriseReport(fleetReport);
  return isOk(result) ? result.data : null;
}

function resolveEnterpriseFromLive(): {
  enterpriseReport: EnterpriseIntelligenceReport | null;
  fleetReport: FleetIntelligenceReport | null;
} {
  const live = liveDashboardService.getLatest();
  const executionResult = live.latestExecution?.result;

  if (executionResult?.enterpriseIntelligenceReport) {
    return {
      enterpriseReport: executionResult.enterpriseIntelligenceReport,
      fleetReport: executionResult.fleetIntelligenceReport ?? null,
    };
  }

  if (executionResult?.fleetIntelligenceReport) {
    return {
      enterpriseReport: unwrapEnterprise(executionResult.fleetIntelligenceReport),
      fleetReport: executionResult.fleetIntelligenceReport,
    };
  }

  if (executionResult?.digitalTwinReport) {
    const fleetResult = fleetIntelligenceService.buildFleetReport([
      executionResult.digitalTwinReport,
    ]);
    if (isOk(fleetResult)) {
      return {
        fleetReport: fleetResult.data,
        enterpriseReport: unwrapEnterprise(fleetResult.data),
      };
    }
  }

  return { enterpriseReport: null, fleetReport: null };
}

/** Collects executive data from approved public presentation services only. */
export function collectExecutiveData(): ExecutiveCollectedData {
  const liveDashboard = liveDashboardService.getLatest();
  const { enterpriseReport, fleetReport } = resolveEnterpriseFromLive();
  const latestValidation = systemValidationService.listReports()[0] ?? null;
  const latestApproval = engineeringApprovalService.listApprovals()[0] ?? null;

  return {
    liveDashboard,
    enterpriseReport,
    fleetReport,
    latestValidation,
    latestApproval,
  };
}
