import { engineeringApprovalService } from "@/features/engineering-approval/services";
import type { EngineeringShiftReport } from "@/features/shift-report/types";

/** Auto-create governance approval when a shift report is generated. */
export function triggerApprovalFromShiftReport(shiftReport: EngineeringShiftReport): void {
  engineeringApprovalService.createApproval({ shiftReport });
}
