import { Badge } from "@/components/ui/badge";
import {
  SHIFT_REPORT_STATUS_COLORS,
  SHIFT_REPORT_STATUS_LABELS,
} from "@/features/shift-report/constants";
import type { ShiftReportStatus } from "@/features/shift-report/types";
import { cn } from "@/lib/utils";

type ReportStatusBadgeProps = {
  status: ShiftReportStatus;
  className?: string;
};

export function ReportStatusBadge({ status, className }: ReportStatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-medium", SHIFT_REPORT_STATUS_COLORS[status], className)}>
      {SHIFT_REPORT_STATUS_LABELS[status]}
    </Badge>
  );
}

type ApprovalStatusBadgeProps = {
  status: ShiftReportStatus;
};

export function ApprovalStatusBadge({ status }: ApprovalStatusBadgeProps) {
  const label =
    status === "approved"
      ? "Approved"
      : status === "rejected"
        ? "Rejected"
        : "Awaiting Supervisor";
  return (
    <Badge variant="outline" className={cn("font-medium", SHIFT_REPORT_STATUS_COLORS[status])}>
      {label}
    </Badge>
  );
}
