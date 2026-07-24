import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApprovalStatusBadge } from "@/features/shift-report/components/report-status-badge";
import type { EngineeringShiftReport } from "@/features/shift-report/types";

type SignatureCardProps = {
  report: EngineeringShiftReport;
  onApprove?: () => void;
  canApprove?: boolean;
};

export function SignatureCard({ report, onApprove, canApprove }: SignatureCardProps) {
  const { signatures } = report;

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Signatures</CardTitle>
        <ApprovalStatusBadge status={report.status} />
      </CardHeader>
      <CardContent className="grid gap-3 text-sm sm:grid-cols-3">
        <SigField label="Operator" value={signatures.operator} />
        <SigField label="Supervisor" value={signatures.supervisor} />
        <SigField label="Engineering" value={signatures.engineering} />
        {signatures.approvedAt ? (
          <p className="col-span-full text-xs text-muted-foreground">
            Approved {new Date(signatures.approvedAt).toLocaleString()}
          </p>
        ) : null}
        {canApprove && report.status === "pending-approval" && onApprove ? (
          <button
            type="button"
            className="col-span-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            onClick={onApprove}
          >
            Approve Shift Report
          </button>
        ) : null}
      </CardContent>
    </Card>
  );
}

function SigField({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value ?? "Pending"}</p>
    </div>
  );
}
