import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MODULE_STATUS_COLORS } from "@/features/system-validation/constants";
import type { ModuleValidation } from "@/features/system-validation/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type ModuleValidationCardProps = {
  module: ModuleValidation;
};

export function ModuleValidationCard({ module }: ModuleValidationCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <CardTitle className="text-sm">{module.moduleName}</CardTitle>
        <Badge variant="outline" className={cn("font-medium", MODULE_STATUS_COLORS[module.status])}>
          {module.status.toUpperCase()} · {module.score}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-2 text-xs">
        <p className="text-muted-foreground">Duration: {module.duration}ms</p>
        {module.warnings.map((w) => (
          <p key={w} className="text-amber-700">
            ⚠ {w}
          </p>
        ))}
        {module.errors.map((e) => (
          <p key={e} className="text-rose-700">
            ✕ {e}
          </p>
        ))}
        {module.recommendation ? (
          <p className="text-muted-foreground">→ {module.recommendation}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
