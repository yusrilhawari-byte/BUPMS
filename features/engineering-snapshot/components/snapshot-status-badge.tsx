import { Badge } from "@/components/ui/badge";
import {
  SNAPSHOT_STATUS_COLORS,
  SNAPSHOT_STATUS_LABELS,
} from "@/features/engineering-snapshot/constants";
import type { SnapshotStatus } from "@/features/engineering-snapshot/types";
import { cn } from "@/lib/utils";

type SnapshotStatusBadgeProps = {
  status: SnapshotStatus;
  className?: string;
};

export function SnapshotStatusBadge({ status, className }: SnapshotStatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-medium", SNAPSHOT_STATUS_COLORS[status], className)}>
      {SNAPSHOT_STATUS_LABELS[status]}
    </Badge>
  );
}
