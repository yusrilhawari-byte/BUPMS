import {
  buildEngineeringShiftReport,
  buildShiftReportExportModel,
} from "@/features/shift-report/builders/shift-report.builder";
import { collectShiftReportInput } from "@/features/shift-report/collectors/shift-input.collector";
import { applySupervisorApproval } from "@/features/shift-report/aggregators/signature.builder";
import { getShiftReportStore } from "@/features/shift-report/repositories";
import type {
  EngineeringShiftReport,
  ShiftReportBuildInput,
  ShiftReportExportModel,
  ShiftReportQuery,
} from "@/features/shift-report/types";
import type { InspectionRoute } from "@/features/production-logsheet/types/route";

class EngineeringShiftReportService {
  private get repository() {
    return getShiftReportStore().reports;
  }

  private persist() {
    getShiftReportStore().persist();
  }

  buildReport(input: ShiftReportBuildInput): EngineeringShiftReport {
    const existing = this.listReports({ routeId: input.route.id })[0];
    if (existing) return existing;

    const report = buildEngineeringShiftReport(input);
    this.repository.create(report);
    this.persist();
    return report;
  }

  buildReportFromRoute(route: InspectionRoute): EngineeringShiftReport | null {
    const input = collectShiftReportInput(route);
    if (!input) return null;
    return this.buildReport(input);
  }

  buildSummary(reportId: string): EngineeringShiftReport["summary"] | null {
    const report = this.findReport(reportId);
    return report?.summary ?? null;
  }

  findReport(reportId: string): EngineeringShiftReport | null {
    return (
      this.repository.findById(reportId) ??
      this.repository.findAll().find((r) => r.reportId === reportId) ??
      null
    );
  }

  listReports(query: ShiftReportQuery = {}): EngineeringShiftReport[] {
    let items = this.repository.findAll();

    if (query.plantId) items = items.filter((r) => r.plantId === query.plantId);
    if (query.areaId) items = items.filter((r) => r.areaId === query.areaId);
    if (query.shift) items = items.filter((r) => r.shift === query.shift);
    if (query.shiftDate) items = items.filter((r) => r.shiftDate === query.shiftDate);
    if (query.operatorId) items = items.filter((r) => r.operatorId === query.operatorId);
    if (query.routeId) items = items.filter((r) => r.routeId === query.routeId);
    if (query.status && query.status !== "all") {
      items = items.filter((r) => r.status === query.status);
    }

    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  findByShift(shift: string, shiftDate: string): EngineeringShiftReport[] {
    return this.listReports({ shift: shift as EngineeringShiftReport["shift"], shiftDate });
  }

  findByDate(shiftDate: string): EngineeringShiftReport[] {
    return this.listReports({ shiftDate });
  }

  exportReport(reportId: string): ShiftReportExportModel | null {
    const report = this.findReport(reportId);
    if (!report) return null;
    return buildShiftReportExportModel(report);
  }

  submitForApproval(reportId: string): EngineeringShiftReport {
    const report = this.requireReport(reportId);
    const updated: EngineeringShiftReport = {
      ...report,
      status: "pending-approval",
      updatedAt: new Date().toISOString(),
    };
    this.repository.update(updated);
    this.persist();
    return updated;
  }

  approveReport(reportId: string, supervisorName: string): EngineeringShiftReport {
    const report = this.requireReport(reportId);
    const updated: EngineeringShiftReport = {
      ...report,
      status: "approved",
      supervisor: supervisorName,
      signatures: applySupervisorApproval(report.signatures, supervisorName),
      updatedAt: new Date().toISOString(),
    };
    this.repository.update(updated);
    this.persist();
    return updated;
  }

  private requireReport(id: string): EngineeringShiftReport {
    const report = this.findReport(id);
    if (!report) throw new Error("Shift report not found.");
    return report;
  }
}

export const engineeringShiftReportService = new EngineeringShiftReportService();
