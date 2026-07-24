import { Badge } from "@/components/ui/badge";
import { SESSION_STATUS_LABELS } from "@/features/engineering-session/constants/session-config";
import type { EngineeringSessionStatus } from "@/features/engineering-session/types";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<EngineeringSessionStatus, string> = {
  draft: "bg-muted text-muted-foreground",
  submitted: "bg-amber-500/10 text-amber-800",
  approved: "bg-emerald-500/10 text-emerald-800",
  closed: "bg-slate-500/10 text-slate-700",
};

type SessionStatusBadgeProps = {
  status: EngineeringSessionStatus;
  className?: string;
};

export function SessionStatusBadge({ status, className }: SessionStatusBadgeProps) {
  return (
    <Badge className={cn(STATUS_STYLES[status], className)} variant="secondary">
      {SESSION_STATUS_LABELS[status]}
    </Badge>
  );
}
