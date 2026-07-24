import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ApprovalSignatures } from "@/features/engineering-approval/types";

type SignatureCardProps = {
  signatures: ApprovalSignatures;
};

export function SignatureCard({ signatures }: SignatureCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Digital Signatures</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm sm:grid-cols-2">
        <SigField label="Operator" value={signatures.operatorSignature} />
        <SigField label="Supervisor" value={signatures.supervisorSignature} />
        <SigField label="Engineering" value={signatures.engineeringSignature} />
        <SigField
          label="Approved At"
          value={
            signatures.approvedTimestamp
              ? new Date(signatures.approvedTimestamp).toLocaleString()
              : null
          }
        />
        {signatures.digitalApprovalId ? (
          <div className="sm:col-span-2">
            <p className="text-muted-foreground">Digital Approval ID</p>
            <p className="font-mono text-xs">{signatures.digitalApprovalId}</p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

function SigField({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className="font-medium">{value ?? "—"}</p>
    </div>
  );
}
