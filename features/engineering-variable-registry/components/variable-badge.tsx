import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS } from "@/features/engineering-variable-registry/constants";
import type { VariableCategory } from "@/features/engineering-variable-registry/types";
import { cn } from "@/lib/utils";

const CATEGORY_COLORS: Partial<Record<VariableCategory, string>> = {
  pressure: "bg-blue-50 text-blue-700 border-blue-200",
  temperature: "bg-orange-50 text-orange-700 border-orange-200",
  flow: "bg-cyan-50 text-cyan-700 border-cyan-200",
  combustion: "bg-red-50 text-red-700 border-red-200",
  steam: "bg-slate-50 text-slate-700 border-slate-200",
  efficiency: "bg-emerald-50 text-emerald-700 border-emerald-200",
  alarm: "bg-rose-50 text-rose-700 border-rose-200",
  status: "bg-violet-50 text-violet-700 border-violet-200",
  derived: "bg-amber-50 text-amber-700 border-amber-200",
};

type VariableBadgeProps = {
  category: VariableCategory;
  className?: string;
};

export function VariableBadge({ category, className }: VariableBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-medium", CATEGORY_COLORS[category], className)}>
      {CATEGORY_LABELS[category]}
    </Badge>
  );
}
