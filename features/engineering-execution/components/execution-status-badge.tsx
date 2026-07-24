import { Badge } from "@/components/ui/badge";
import {
  EXECUTION_STATUS_COLORS,
  EXECUTION_STATUS_LABELS,
} from "@/features/engineering-execution/constants";
import type { ExecutionStatus } from "@/features/engineering-execution/types";
import { cn } from "@/lib/utils";

type ExecutionStatusBadgeProps = {
  status: ExecutionStatus;
  className?: string;
};

export function ExecutionStatusBadge({ status, className }: ExecutionStatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-medium", EXECUTION_STATUS_COLORS[status], className)}>
      {EXECUTION_STATUS_LABELS[status]}
    </Badge>
  );
}
