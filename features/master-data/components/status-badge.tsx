import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { MasterDataStatus } from "@/features/master-data/types";

const STATUS_VARIANTS: Record<MasterDataStatus, string> = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  inactive: "bg-slate-50 text-slate-600 border-slate-200",
  deactivated: "bg-amber-50 text-amber-700 border-amber-200",
  archived: "bg-red-50 text-red-700 border-red-200",
};

type StatusBadgeProps = {
  status: MasterDataStatus | string;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const key = status as MasterDataStatus;
  return (
    <Badge variant="outline" className={cn("capitalize", STATUS_VARIANTS[key], className)}>
      {status}
    </Badge>
  );
}
