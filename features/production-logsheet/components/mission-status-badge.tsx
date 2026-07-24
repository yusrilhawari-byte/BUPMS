import { Badge } from "@/components/ui/badge";
import {
  MISSION_STATUS_COLORS,
  MISSION_STATUS_LABELS,
} from "@/features/production-logsheet/constants";
import type { MissionStatus } from "@/features/production-logsheet/types";
import { cn } from "@/lib/utils";

type MissionStatusBadgeProps = {
  status: MissionStatus;
  className?: string;
};

export function MissionStatusBadge({ status, className }: MissionStatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-medium", MISSION_STATUS_COLORS[status], className)}>
      {MISSION_STATUS_LABELS[status]}
    </Badge>
  );
}
