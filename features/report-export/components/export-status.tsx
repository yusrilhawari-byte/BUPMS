import { Badge } from "@/components/ui/badge";
import type { ExportPackage } from "@/features/report-export/types";
import { cn } from "@/lib/utils";

type ExportStatusProps = {
  status: ExportPackage["status"];
  className?: string;
};

const STATUS_COLORS = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  ready: "bg-emerald-100 text-emerald-800 border-emerald-200",
  failed: "bg-rose-100 text-rose-800 border-rose-200",
};

export function ExportStatus({ status, className }: ExportStatusProps) {
  return (
    <Badge variant="outline" className={cn("font-medium capitalize", STATUS_COLORS[status], className)}>
      {status}
    </Badge>
  );
}
