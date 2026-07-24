import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/features/executive-dashboard/utils";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";

type BusinessImpactWidgetProps = {
  report: ExecutiveDashboardReport;
};

export function BusinessImpactWidget({ report }: BusinessImpactWidgetProps) {
  const impact = report.businessImpact;

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Business Impact</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2">
        {!impact ? (
          <p className="text-sm text-muted-foreground sm:col-span-2">
            Complete an enterprise intelligence pipeline run to view business impact.
          </p>
        ) : (
          <>
            <Field label="Annual Cost Saving" value={formatCurrency(impact.annualCostSaving, impact.currency)} />
            <Field label="CO₂ Reduction" value={`${impact.co2ReductionTons.toLocaleString()} tons`} />
            <Field label="Reliability Gain" value={`${impact.reliabilityGainPercent}%`} />
            <Field label="Availability Gain" value={`${impact.availabilityGainPercent}%`} />
          </>
        )}
      </CardContent>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold">{value}</p>
    </div>
  );
}
