"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  YAxis,
} from "@/lib/charts";
import type { ITrendPoint } from "@/shared/interfaces";
import { cn } from "@/lib/utils";

type TrendSparklineProps = {
  data: number[] | ITrendPoint[];
  color?: string;
  height?: number;
  className?: string;
  title?: string;
  unit?: string;
};

function normalizeTrendData(data: number[] | ITrendPoint[]) {
  if (data.length === 0) {
    return [];
  }

  if (typeof data[0] === "number") {
    return (data as number[]).map((value, index) => ({ index, value }));
  }

  return (data as ITrendPoint[]).map((point, index) => ({
    index,
    value: point.value,
  }));
}

export function TrendSparkline({
  data,
  color = "var(--primary)",
  height = 40,
  className,
  title,
  unit,
}: TrendSparklineProps) {
  const chartData = normalizeTrendData(data);
  const ariaLabel = title
    ? `${title}${unit ? ` (${unit})` : ""} trend sparkline`
    : "Trend sparkline";

  return (
    <div
      className={cn("w-full", className)}
      style={{ height }}
      role="img"
      aria-label={ariaLabel}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
        >
          <YAxis domain={["dataMin", "dataMax"]} hide />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/** @deprecated Use TrendSparkline */
export const Sparkline = TrendSparkline;
