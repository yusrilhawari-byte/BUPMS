import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OVERALL_STATUS_COLORS } from "@/features/system-validation/constants";
import type { SystemValidationReport } from "@/features/system-validation/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ValidationCardProps = {
  report: SystemValidationReport;
  onSelect?: (report: SystemValidationReport) => void;
  selected?: boolean;
};

export function ValidationCard({ report, onSelect, selected }: ValidationCardProps) {
  return (
    <Card
      className={cn(
        "rounded-xl border-border/60",
        onSelect && "cursor-pointer hover:border-primary/40",
        selected && "border-primary ring-1 ring-primary/30"
      )}
      onClick={() => onSelect?.(report)}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <CardTitle className="text-sm">Validation Run</CardTitle>
          <p className="text-xs text-muted-foreground">
            {new Date(report.timestamp).toLocaleString()}
          </p>
        </div>
        <Badge variant="outline" className={cn("font-medium", OVERALL_STATUS_COLORS[report.overallStatus])}>
          {report.overallScore}%
        </Badge>
      </CardHeader>
      <CardContent className="text-xs text-muted-foreground">
        <p>{report.overallStatus}</p>
        <p>{report.validatedModules.length} modules · {report.executionTime}ms</p>
      </CardContent>
    </Card>
  );
}
