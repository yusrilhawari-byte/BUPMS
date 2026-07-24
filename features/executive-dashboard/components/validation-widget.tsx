import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OVERALL_STATUS_COLORS } from "@/features/system-validation/constants";
import type { SystemValidationReport } from "@/features/system-validation/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ValidationWidgetProps = {
  validation: SystemValidationReport | null;
  systemStatus: string;
};

export function ValidationWidget({ validation, systemStatus }: ValidationWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">System Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p className="font-medium">{systemStatus}</p>
        {validation ? (
          <>
            <Badge
              variant="outline"
              className={cn("font-medium", OVERALL_STATUS_COLORS[validation.overallStatus])}
            >
              {validation.overallStatus} · {validation.overallScore}%
            </Badge>
            <p className="text-xs text-muted-foreground">{validation.summary}</p>
          </>
        ) : (
          <p className="text-xs text-muted-foreground">Run system validation for readiness status.</p>
        )}
      </CardContent>
    </Card>
  );
}
