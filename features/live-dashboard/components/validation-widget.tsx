import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OVERALL_STATUS_COLORS } from "@/features/system-validation/constants";
import type { SystemValidationReport } from "@/features/system-validation/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ValidationWidgetProps = {
  validation: SystemValidationReport | null;
};

export function ValidationWidget({ validation }: ValidationWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">System Validation Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {!validation ? (
          <p className="text-muted-foreground">No validation report — run system validation.</p>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={cn("font-medium", OVERALL_STATUS_COLORS[validation.overallStatus])}
              >
                {validation.overallStatus}
              </Badge>
              <span className="text-2xl font-bold">{validation.overallScore}%</span>
            </div>
            <p className="text-xs text-muted-foreground">{validation.summary}</p>
            <p className="text-xs text-muted-foreground">
              {validation.validatedModules.length} modules · {new Date(validation.timestamp).toLocaleString()}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
