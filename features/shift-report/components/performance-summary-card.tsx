import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ShiftEngineeringSummary, ShiftPerformanceSummary } from "@/features/shift-report/types";

type PerformanceSummaryCardProps = {
  engineering: ShiftEngineeringSummary;
  performance: ShiftPerformanceSummary;
};

export function PerformanceSummaryCard({ engineering, performance }: PerformanceSummaryCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Performance Summary</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Avg Plant Health" value={String(engineering.averagePlantHealth)} />
        <Field label="Avg Boiler Efficiency" value={engineering.averageBoilerEfficiency ? `${engineering.averageBoilerEfficiency}%` : "—"} />
        <Field label="Avg Steam Pressure" value={engineering.averageSteamPressure ?? "—"} />
        <Field label="Avg Steam Temperature" value={engineering.averageSteamTemperature ?? "—"} />
        <Field label="Avg Fuel Consumption" value={engineering.averageFuelConsumption ?? "—"} />
        <Field label="Avg Water Quality" value={engineering.averageWaterQuality ?? "—"} />
        <Field label="Steam Production" value={performance.steamProduction ?? "—"} />
        <Field label="Fuel Usage" value={performance.fuelUsage ?? "—"} />
        <Field label="Efficiency Trend" value={performance.efficiencyTrend} />
        <Field label="Combustion" value={performance.combustionStatus} />
        <Field label="Water Treatment" value={performance.waterTreatmentStatus} />
        <Field label="Avg Confidence" value={`${Math.round(engineering.averageConfidence * 100)}%`} />
      </CardContent>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
