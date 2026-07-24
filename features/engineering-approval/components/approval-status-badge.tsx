import { Badge } from "@/components/ui/badge";
import {
  APPROVAL_STATUS_COLORS,
  APPROVAL_STATUS_LABELS,
} from "@/features/engineering-approval/constants";
import type { ApprovalStatus } from "@/features/engineering-approval/types";
import { cn } from "@/lib/utils";

type ApprovalStatusBadgeProps = {
  status: ApprovalStatus;
  className?: string;
};

export function ApprovalStatusBadge({ status, className }: ApprovalStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", APPROVAL_STATUS_COLORS[status], className)}
    >
      {APPROVAL_STATUS_LABELS[status]}
    </Badge>
  );
}
