import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ROUTE_CHECKPOINT_STATUS_COLORS,
  ROUTE_CHECKPOINT_STATUS_LABELS,
} from "@/features/production-logsheet/constants/route-order";
import type { RouteCheckpointStatus } from "@/features/production-logsheet/types/route";
import { cn } from "@/lib/utils";

type CheckpointStatusBadgeProps = {
  status: RouteCheckpointStatus;
  className?: string;
};

export function CheckpointStatusBadge({ status, className }: CheckpointStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", ROUTE_CHECKPOINT_STATUS_COLORS[status], className)}
    >
      {ROUTE_CHECKPOINT_STATUS_LABELS[status]}
    </Badge>
  );
}
