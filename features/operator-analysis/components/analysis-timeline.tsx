import type { OperatorAnalysisReport } from "@/features/operator-analysis/types";

type AnalysisTimelineProps = {
  report: OperatorAnalysisReport;
};

export function AnalysisTimeline({ report }: AnalysisTimelineProps) {
  const events = [
    { label: "Health assessed", detail: report.plantHealth.headline },
    ...report.warnings.slice(0, 2).map((w) => ({ label: "Warning", detail: w })),
    ...report.immediateActions.slice(0, 2).map((a) => ({ label: "Action required", detail: a.title })),
    ...report.topRecommendations.slice(0, 2).map((r) => ({ label: "Recommendation", detail: r.title })),
  ].slice(0, 6);

  return (
    <div className="rounded-xl border border-border/60 p-4">
      <h3 className="mb-3 text-sm font-medium">Engineering Insight Timeline</h3>
      <ol className="space-y-3 border-l border-border/60 pl-4">
        {events.map((event, index) => (
          <li key={`${event.label}-${index}`} className="relative">
            <span className="absolute -left-[1.35rem] top-1.5 h-2 w-2 rounded-full bg-primary" />
            <p className="text-xs font-medium">{event.label}</p>
            <p className="text-xs text-muted-foreground">{event.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
