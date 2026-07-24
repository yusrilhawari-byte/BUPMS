import { Badge } from "@/components/ui/badge";
import {
  OBSERVATION_STATUS_COLORS,
  OBSERVATION_STATUS_LABELS,
} from "@/features/engineering-observation/constants";
import type { ObservationStatus } from "@/features/engineering-observation/types";
import { cn } from "@/lib/utils";

type ObservationStatusBadgeProps = {
  status: ObservationStatus;
  className?: string;
};

export function ObservationStatusBadge({ status, className }: ObservationStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", OBSERVATION_STATUS_COLORS[status], className)}
    >
      {OBSERVATION_STATUS_LABELS[status]}
    </Badge>
  );
}
