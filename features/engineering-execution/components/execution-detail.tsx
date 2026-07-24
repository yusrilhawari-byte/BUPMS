import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExecutionStatusBadge } from "@/features/engineering-execution/components/execution-status-badge";
import type { EngineeringExecution } from "@/features/engineering-execution/types";

type ExecutionDetailProps = {
  execution: EngineeringExecution;
};

export function ExecutionDetail({ execution }: ExecutionDetailProps) {
  const { context } = execution;

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className="text-base">Execution Detail</CardTitle>
          <p className="text-xs text-muted-foreground">{execution.id}</p>
        </div>
        <ExecutionStatusBadge status={execution.status} />
      </CardHeader>
      <CardContent className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <DetailField label="Plant" value={context.plantName} />
        <DetailField label="Area" value={context.areaName} />
        <DetailField label="Equipment" value={context.equipmentName} />
        <DetailField label="Equipment Type" value={context.equipmentType} />
        <DetailField label="Mission" value={context.missionId} />
        <DetailField label="Route" value={context.routeId ?? "—"} />
        <DetailField label="Checkpoint" value={context.checkpointId ?? "—"} />
        <DetailField label="Shift" value={context.shiftLabel} />
        <DetailField label="Operator" value={context.operatorName} />
        <DetailField label="Operational Mode" value={context.operationalMode} />
        <DetailField label="Production State" value={context.productionState} />
        <DetailField label="Maintenance State" value={context.maintenanceState} />
        <DetailField label="Timestamp" value={new Date(context.timestamp).toLocaleString()} />
      </CardContent>
    </Card>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium break-all">{value}</p>
    </div>
  );
}
