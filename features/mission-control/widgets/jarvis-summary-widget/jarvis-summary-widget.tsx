"use client";

import { Button } from "@/components/ui/button";
import type { JarvisSummaryView } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

type JarvisSummaryWidgetProps = {
  data: JarvisSummaryView;
  onView?: () => void;
};

const FIELDS: Array<{ key: keyof JarvisSummaryView; label: string }> = [
  { key: "problem", label: "Problem" },
  { key: "cause", label: "Cause" },
  { key: "action", label: "Action" },
  { key: "benefit", label: "Benefit" },
];

/** JARVIS summary card — Problem / Cause / Action / Benefit / Confidence. */
export function JarvisSummaryWidget({ data, onView }: JarvisSummaryWidgetProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border/70 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-medium text-muted-foreground">JARVIS Summary</h3>

      <div className="mt-2 flex items-baseline justify-between">
        <p className="text-3xl font-semibold tracking-tight">{data.confidence}%</p>
        <span className="text-xs font-medium text-primary">Confidence</span>
      </div>

      <dl className="mt-3 flex-1 space-y-2">
        {FIELDS.map(({ key, label }) => (
          <div key={key}>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-0.5 line-clamp-1 text-sm">{data[key] as string}</dd>
          </div>
        ))}
      </dl>

      <Button variant="default" size="sm" className="mt-4 w-full" onClick={onView}>
        View Evidence
      </Button>
    </article>
  );
}
