import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import type {
  BusinessImpact,
  EnterpriseIntelligenceReport,
  EnterpriseIntelligenceSnapshot,
  ExecutiveKPI,
  InvestmentPriority,
  StrategicInsight,
} from "@/features/enterprise-intelligence/types/enterprise.types";
import { buildEnterpriseSnapshot } from "@/features/enterprise-intelligence/builders/enterprise.builder";
import { buildEnterpriseReport } from "@/features/enterprise-intelligence/builders/enterprise-report.builder";
import { generateExecutiveKPIs } from "@/features/enterprise-intelligence/executive-kpi/executive-kpi.engine";
import { generateStrategicInsights } from "@/features/enterprise-intelligence/strategy/strategic-insight.engine";
import { prioritizeInvestments } from "@/features/enterprise-intelligence/investment/investment-prioritization.engine";
import { generateEnterpriseOpportunities } from "@/features/enterprise-intelligence/opportunity/enterprise-opportunity.engine";
import { generateEnterpriseRisks } from "@/features/enterprise-intelligence/risk/enterprise-risk.engine";
import { estimateBusinessImpact } from "@/features/enterprise-intelligence/business-impact/business-impact.engine";
import { enterpriseRegistry } from "@/features/enterprise-intelligence/registry/enterprise-registry";
import { validateFleetIntelligenceReportInput } from "@/features/enterprise-intelligence/shared/fleet-extractor";

/**
 * Stateless enterprise intelligence service — consumes FleetIntelligenceReport only.
 * Transforms fleet intelligence into executive engineering intelligence.
 */
export class EnterpriseIntelligenceService {
  buildEnterprise(
    report: FleetIntelligenceReport
  ): Result<EnterpriseIntelligenceSnapshot> {
    const validation = validateFleetIntelligenceReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid fleet intelligence report.");
    }

    const snapshot = buildEnterpriseSnapshot(report);
    return ok(snapshot, "Enterprise intelligence snapshot built.");
  }

  buildEnterpriseReport(
    report: FleetIntelligenceReport
  ): Result<EnterpriseIntelligenceReport> {
    const validation = validateFleetIntelligenceReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid fleet intelligence report.");
    }

    const enterpriseReport = buildEnterpriseReport(report);
    return ok(enterpriseReport, "Enterprise intelligence report built.");
  }

  generateExecutiveKPIs(report: FleetIntelligenceReport): ExecutiveKPI[] {
    return generateExecutiveKPIs(report, enterpriseRegistry.list());
  }

  generateStrategicInsights(report: FleetIntelligenceReport): StrategicInsight[] {
    return generateStrategicInsights(report, enterpriseRegistry.list());
  }

  prioritizeInvestments(report: FleetIntelligenceReport): InvestmentPriority[] {
    const registry = enterpriseRegistry.list();
    const opportunities = generateEnterpriseOpportunities(report, registry);
    const risks = generateEnterpriseRisks(report, registry);
    return prioritizeInvestments(report, opportunities, risks, registry);
  }

  estimateBusinessImpact(report: FleetIntelligenceReport): BusinessImpact {
    const registry = enterpriseRegistry.list();
    const opportunities = generateEnterpriseOpportunities(report, registry);
    const risks = generateEnterpriseRisks(report, registry);
    return estimateBusinessImpact(report, opportunities, risks, registry);
  }

  summarize(report: FleetIntelligenceReport): string[] {
    const enterpriseReport = buildEnterpriseReport(report);
    return enterpriseReport.summary;
  }
}

export const enterpriseIntelligenceService = new EnterpriseIntelligenceService();

/** Convenience: build EnterpriseIntelligenceReport directly from fleet intelligence report. */
export function buildEnterpriseReportFromFleet(
  report: FleetIntelligenceReport
): Result<EnterpriseIntelligenceReport> {
  return enterpriseIntelligenceService.buildEnterpriseReport(report);
}
