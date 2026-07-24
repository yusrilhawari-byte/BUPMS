import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SystemValidationReport } from "@/features/system-validation/types";

type ValidationSummaryProps = {
  report: SystemValidationReport;
};

export function ValidationSummary({ report }: ValidationSummaryProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Validation Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>{report.summary}</p>
        <div className="grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
          <p>Validated: {report.validatedModules.length} modules</p>
          <p>Failed: {report.failedModules.length}</p>
          <p>Warnings: {report.warnings.length}</p>
          <p>Errors: {report.errors.length}</p>
          <p>Execution time: {report.executionTime}ms</p>
          <p>Report ID: {report.validationId}</p>
        </div>
      </CardContent>
    </Card>
  );
}
