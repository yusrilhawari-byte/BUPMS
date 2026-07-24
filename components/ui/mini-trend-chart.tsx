"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "@/lib/charts";
import type { ITrendSeries } from "@/shared/interfaces";
import { cn } from "@/lib/utils";

type TrendChartProps = {
  series: ITrendSeries[];
  className?: string;
  height?: number;
  showGrid?: boolean;
  showTooltip?: boolean;
  title?: string;
};

function mergeTrendSeries(series: ITrendSeries[]) {
  return series[0]?.data.map((point, index) => {
    const row: Record<string, string | number> = { label: point.label };

    for (const item of series) {
      row[item.key] = item.data[index]?.value ?? 0;
    }

    return row;
  });
}

export function TrendChart({
  series,
  className,
  height = 176,
  showGrid = true,
  showTooltip = true,
  title,
}: TrendChartProps) {
  const mergedData = mergeTrendSeries(series);

  return (
    <div
      className={cn("w-full", className)}
      style={{ height }}
      role="img"
      aria-label={title ?? "Trend chart"}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={mergedData}
          margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
        >
          {showGrid ? (
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 250)" />
          ) : null}
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: "oklch(0.52 0.02 250)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "oklch(0.52 0.02 250)" }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          {showTooltip ? (
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid oklch(0.91 0.01 250)",
                fontSize: "12px",
              }}
            />
          ) : null}
          {series.map((item) => (
            <Line
              key={item.key}
              type="monotone"
              dataKey={item.key}
              name={item.label}
              stroke={item.color}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/** @deprecated Use TrendChart */
export const MiniTrendChart = TrendChart;
