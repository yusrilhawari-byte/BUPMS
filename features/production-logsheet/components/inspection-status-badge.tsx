import { Badge } from "@/components/ui/badge";
import {
  ITEM_STATUS_COLORS,
  ITEM_STATUS_LABELS,
} from "@/features/production-logsheet/constants";
import type { InspectionItemStatus } from "@/features/production-logsheet/types";
import { cn } from "@/lib/utils";

type InspectionStatusBadgeProps = {
  status: InspectionItemStatus;
  className?: string;
};

export function InspectionStatusBadge({ status, className }: InspectionStatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-medium", ITEM_STATUS_COLORS[status], className)}>
      {ITEM_STATUS_LABELS[status]}
    </Badge>
  );
}
