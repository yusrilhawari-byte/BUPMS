import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { REJECTION_CATEGORY_LABELS } from "@/features/engineering-approval/constants";
import type { EngineeringApprovalReport } from "@/features/engineering-approval/types";

type RevisionCardProps = {
  approval: EngineeringApprovalReport;
};

export function RevisionCard({ approval }: RevisionCardProps) {
  if (!approval.rejection && !approval.revisionInstructions) return null;

  const rejection = approval.rejection;

  return (
    <Card className="rounded-xl border-orange-200 bg-orange-50/40">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-orange-900">Revision Required</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {rejection ? (
          <>
            <Field label="Reason" value={rejection.reason} />
            <Field label="Category" value={REJECTION_CATEGORY_LABELS[rejection.category]} />
            <Field label="Priority" value={rejection.priority} />
            <Field label="Comment" value={rejection.comment} />
            <Field label="Revision Instructions" value={rejection.revisionInstructions} />
          </>
        ) : (
          <Field label="Revision Instructions" value={approval.revisionInstructions ?? "—"} />
        )}
        <p className="text-xs text-muted-foreground">
          Original shift report remains immutable. Operator may revise only designated revision
          fields.
        </p>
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
