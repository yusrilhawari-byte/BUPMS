import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import type {
  EngineeringVerification,
  VerificationReport,
} from "@/features/engineering-verification/types/verification.types";
import {
  buildVerificationsFromMonitoring,
  rankVerifications,
} from "@/features/engineering-verification/builders/verification.builder";
import { buildVerificationReport } from "@/features/engineering-verification/builders/verification-report.builder";
import { validateMonitoringReportInput } from "@/features/engineering-verification/shared/validation.helper";

/**
 * Stateless verification service — consumes MonitoringReport only.
 */
export class VerificationService {
  buildVerification(report: MonitoringReport): Result<EngineeringVerification[]> {
    const validation = validateMonitoringReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid monitoring report.");
    }

    if (report.runtimeHealth.totalInstances === 0 && report.alerts.length === 0) {
      return ok([], "No monitoring data — no verifications generated.");
    }

    const verifications = rankVerifications(buildVerificationsFromMonitoring(report));
    return ok(verifications, `${verifications.length} verification(s) built.`);
  }

  buildVerificationReport(report: MonitoringReport): Result<VerificationReport> {
    const validation = validateMonitoringReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid monitoring report.");
    }

    const verificationReport = buildVerificationReport(report);
    return ok(verificationReport, "Verification report built.");
  }

  rank(verifications: EngineeringVerification[]): EngineeringVerification[] {
    return rankVerifications(verifications);
  }

  summarize(report: MonitoringReport): string[] {
    const verificationReport = buildVerificationReport(report);
    return verificationReport.summary;
  }
}

export const verificationService = new VerificationService();

/** Convenience: build VerificationReport directly from MonitoringReport. */
export function buildVerificationReportFromMonitoring(
  report: MonitoringReport
): Result<VerificationReport> {
  return verificationService.buildVerificationReport(report);
}
