import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CapacityBadge } from "@/features/master-data/components/capacity-badge";
import { StatusBadge } from "@/features/master-data/components/status-badge";
import { MASTER_DATA_ROUTES, EQUIPMENT_STATUS_LABELS } from "@/features/master-data/constants";
import type { EquipmentRecord } from "@/features/master-data/types";

type EquipmentCardProps = {
  equipment: EquipmentRecord;
};

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  return (
    <Card className="rounded-xl border-border/60 shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base">{equipment.name}</CardTitle>
            <p className="font-mono text-xs text-muted-foreground">{equipment.tagNumber}</p>
          </div>
          <StatusBadge status={equipment.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Capacity</span>
          <CapacityBadge capacity={equipment.capacity} unit={equipment.unit} />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Operational</span>
          <span>{EQUIPMENT_STATUS_LABELS[equipment.equipmentStatus] ?? equipment.equipmentStatus}</span>
        </div>
        <p className="text-xs text-muted-foreground">{equipment.location}</p>
        <Link
          href={MASTER_DATA_ROUTES.equipmentDetail(equipment.id)}
          className="inline-flex text-sm font-medium text-primary hover:underline"
        >
          View details
        </Link>
      </CardContent>
    </Card>
  );
}
