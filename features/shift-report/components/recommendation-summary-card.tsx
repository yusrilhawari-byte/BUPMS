import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ShiftFindingsSummary } from "@/features/shift-report/types";

type RecommendationSummaryCardProps = {
  findings: ShiftFindingsSummary;
};

export function RecommendationSummaryCard({ findings }: RecommendationSummaryCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Recommendations & Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <Section title="Top Recommendations" items={findings.topRecommendations.map((r) => `${r.title} (${r.priority})`)} />
        <Section title="Priority Actions" items={findings.priorityActions.map((a) => `${a.title} — ${a.urgency}`)} />
      </CardContent>
    </Card>
  );
}

type FindingSummaryCardProps = {
  findings: ShiftFindingsSummary;
};

export function FindingSummaryCard({ findings }: FindingSummaryCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Findings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <Section title="Top Findings" items={findings.topFindings.map((f) => `${f.title} (${f.severity})`)} />
        <Section title="Recurring Issues" items={findings.recurringIssues} />
        {findings.operatorNotes.length > 0 ? (
          <Section title="Operator Notes" items={findings.operatorNotes} />
        ) : null}
      </CardContent>
    </Card>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) {
    return (
      <div>
        <p className="text-xs font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">None recorded.</p>
      </div>
    );
  }
  return (
    <div>
      <p className="text-xs font-medium">{title}</p>
      <ul className="mt-1 list-inside list-disc space-y-1 text-xs text-muted-foreground">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
