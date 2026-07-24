import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApprovalStatusBadge } from "@/features/engineering-approval/components/approval-status-badge";
import type { EngineeringApprovalReport } from "@/features/engineering-approval/types";

type ApprovalCardProps = {
  approval: EngineeringApprovalReport;
  onSelect?: (approval: EngineeringApprovalReport) => void;
  selected?: boolean;
};

export function ApprovalCard({ approval, onSelect, selected }: ApprovalCardProps) {
  const report = approval.shiftReportSnapshot;

  return (
    <Card
      className={`rounded-xl border-border/60 ${onSelect ? "cursor-pointer hover:border-primary/40" : ""} ${selected ? "border-primary ring-1 ring-primary/30" : ""}`}
      onClick={() => onSelect?.(approval)}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <CardTitle className="text-sm">
            {report.plantName} — {report.shiftLabel}
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            {report.shiftDate} · {report.areaName}
          </p>
        </div>
        <ApprovalStatusBadge status={approval.approvalStatus} />
      </CardHeader>
      <CardContent className="grid gap-2 text-xs sm:grid-cols-2">
        <Field label="Operator" value={report.operator} />
        <Field label="Reviewer" value={approval.reviewer ?? "Unassigned"} />
        <Field
          label="Checklist"
          value={approval.checklistComplete ? "Complete" : "Incomplete"}
        />
        <Field label="Pipeline" value={`${report.summary.pipelineSuccessRate}%`} />
      </CardContent>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
