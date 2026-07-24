"use client";

import { memo } from "react";

import { Badge } from "@/components/ui/badge";
import { SectionCard } from "@/components/ui/section-card";
import type {
  BoilerComparisonMetrics,
  BoilerCompareMode,
} from "@/features/boiler-health/data/boiler-fleet-pipeline";
import { cn } from "@/lib/utils";

type BoilerComparePanelProps = {
  mode: BoilerCompareMode;
  left: BoilerComparisonMetrics;
  right: BoilerComparisonMetrics;
};

type MetricRow = {
  label: string;
  left: string | number;
  right: string | number;
  unit?: string;
  higherIsBetter?: boolean;
};

function formatMetric(value: string | number, unit?: string): string {
  return unit ? `${value} ${unit}` : String(value);
}

function CompareMetricRow({
  label,
  left,
  right,
  unit,
  higherIsBetter = true,
}: MetricRow) {
  const leftNum = typeof left === "number" ? left : parseFloat(String(left));
  const rightNum = typeof right === "number" ? right : parseFloat(String(right));
  const leftBetter =
    Number.isFinite(leftNum) && Number.isFinite(rightNum)
      ? higherIsBetter
        ? leftNum >= rightNum
        : leftNum <= rightNum
      : false;

  return (
    <div className="grid grid-cols-[1fr_1fr_1fr] gap-3 border-b border-border/60 py-3 text-sm last:border-b-0">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span
        className={cn(
          "rounded-md px-2 py-1 text-center font-semibold",
          leftBetter ? "bg-emerald-500/10 text-emerald-800" : "bg-muted/30"
        )}
      >
        {formatMetric(left, unit)}
      </span>
      <span
        className={cn(
          "rounded-md px-2 py-1 text-center font-semibold",
          !leftBetter ? "bg-emerald-500/10 text-emerald-800" : "bg-muted/30"
        )}
      >
        {formatMetric(right, unit)}
      </span>
    </div>
  );
}

function BoilerComparePanelInner({ mode, left, right }: BoilerComparePanelProps) {
  const rows: MetricRow[] = [
    { label: "Health", left: left.health, right: right.health, unit: "/100" },
    { label: "Efficiency", left: left.efficiency, right: right.efficiency, unit: "%" },
    {
      label: "Steam Production",
      left: left.steamProduction,
      right: right.steamProduction,
      unit: "t/h",
    },
    {
      label: "Fuel Consumption",
      left: left.fuelConsumption,
      right: right.fuelConsumption,
      unit: "t/h",
      higherIsBetter: false,
    },
    {
      label: "Specific Gas",
      left: left.specificGas,
      right: right.specificGas,
      unit: "Nm³/ton",
      higherIsBetter: false,
    },
    {
      label: "O₂",
      left: left.excessO2,
      right: right.excessO2,
      unit: "%",
      higherIsBetter: false,
    },
    {
      label: "Stack Temperature",
      left: left.stackTemperature,
      right: right.stackTemperature,
      unit: "°C",
      higherIsBetter: false,
    },
  ];

  return (
    <SectionCard
      title="Compare Mode"
      description={`Side-by-side comparison — ${mode.replace("-", " ").toUpperCase()}`}
      className="mb-6"
    >
      <div className="mb-4 grid grid-cols-[1fr_1fr_1fr] gap-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        <span>Metric</span>
        <span className="text-center">{left.equipmentName}</span>
        <span className="text-center">{right.equipmentName}</span>
      </div>

      {rows.map((row) => (
        <CompareMetricRow key={row.label} {...row} />
      ))}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-border/70 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Badge variant="outline">Timeline Trend</Badge>
            <span className="text-xs text-muted-foreground">{left.equipmentName}</span>
          </div>
          <p className="text-sm">{left.timelineTrend}</p>
        </div>
        <div className="rounded-lg border border-border/70 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Badge variant="outline">Timeline Trend</Badge>
            <span className="text-xs text-muted-foreground">{right.equipmentName}</span>
          </div>
          <p className="text-sm">{right.timelineTrend}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-border/70 p-4">
          <p className="text-xs font-medium text-muted-foreground uppercase">
            Root Cause — {left.equipmentName}
          </p>
          <p className="mt-2 text-sm">{left.rootCause}</p>
        </div>
        <div className="rounded-lg border border-border/70 p-4">
          <p className="text-xs font-medium text-muted-foreground uppercase">
            Root Cause — {right.equipmentName}
          </p>
          <p className="mt-2 text-sm">{right.rootCause}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
          <p className="text-xs font-medium text-primary uppercase">
            Recommendation — {left.equipmentName}
          </p>
          <p className="mt-2 text-sm">{left.recommendation}</p>
        </div>
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
          <p className="text-xs font-medium text-primary uppercase">
            Recommendation — {right.equipmentName}
          </p>
          <p className="mt-2 text-sm">{right.recommendation}</p>
        </div>
      </div>
    </SectionCard>
  );
}

export const BoilerComparePanel = memo(BoilerComparePanelInner);
