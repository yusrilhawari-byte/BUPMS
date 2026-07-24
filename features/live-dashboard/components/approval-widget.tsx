import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APPROVAL_STATUS_LABELS } from "@/features/engineering-approval/constants";
import type { EngineeringApprovalReport } from "@/features/engineering-approval/types";

type ApprovalWidgetProps = {
  approval: EngineeringApprovalReport | null;
};

export function ApprovalWidget({ approval }: ApprovalWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Latest Approval Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {!approval ? (
          <p className="text-muted-foreground">No approval records yet.</p>
        ) : (
          <>
            <Field
              label="Status"
              value={APPROVAL_STATUS_LABELS[approval.approvalStatus]}
            />
            <Field label="Reviewer" value={approval.reviewer ?? "Unassigned"} />
            <Field label="Report" value={approval.reportId} />
            <Field
              label="Updated"
              value={new Date(approval.updatedAt).toLocaleString()}
            />
          </>
        )}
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
