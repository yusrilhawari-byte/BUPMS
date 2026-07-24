import type { ShiftReportSignatures } from "@/features/shift-report/types";

export function buildShiftSignatures(
  operatorName: string,
  status: "draft" | "pending-approval" | "approved" | "rejected"
): ShiftReportSignatures {
  return {
    operator: operatorName,
    supervisor: null,
    engineering: null,
    approvedAt: status === "approved" ? new Date().toISOString() : null,
  };
}

export function applySupervisorApproval(
  signatures: ShiftReportSignatures,
  supervisorName: string
): ShiftReportSignatures {
  return {
    ...signatures,
    supervisor: supervisorName,
    approvedAt: new Date().toISOString(),
  };
}
