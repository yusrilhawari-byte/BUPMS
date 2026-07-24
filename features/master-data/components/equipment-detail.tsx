"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CapacityBadge } from "@/features/master-data/components/capacity-badge";
import { MasterBreadcrumb } from "@/features/master-data/components/master-breadcrumb";
import { StatusBadge } from "@/features/master-data/components/status-badge";
import { buildBreadcrumb } from "@/features/master-data/builders/master-data-builder";
import { EQUIPMENT_STATUS_LABELS, MASTER_DATA_ROUTES } from "@/features/master-data/constants";
import type { EquipmentDetailView } from "@/features/master-data/types";

type EquipmentDetailProps = {
  equipment: EquipmentDetailView;
  canManage?: boolean;
  onArchive?: () => void;
  onRestore?: () => void;
};

export function EquipmentDetail({
  equipment,
  canManage = false,
  onArchive,
  onRestore,
}: EquipmentDetailProps) {
  return (
    <div className="space-y-6">
      <MasterBreadcrumb items={buildBreadcrumb(equipment)} />

      <Card className="rounded-2xl border-border/60 shadow-sm">
        <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
          <div>
            <CardTitle className="text-xl">{equipment.name}</CardTitle>
            <p className="font-mono text-sm text-muted-foreground">{equipment.tagNumber}</p>
          </div>
          <div className="flex gap-2">
            <StatusBadge status={equipment.status} />
            <CapacityBadge capacity={equipment.capacity} unit={equipment.unit} />
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <DetailField label="Type" value={equipment.typeName} />
          <DetailField label="Category" value={equipment.categoryName} />
          <DetailField label="Plant" value={equipment.plantName} />
          <DetailField label="Area" value={equipment.areaName} />
          <DetailField label="Department" value={equipment.departmentName} />
          <DetailField label="Utility" value={equipment.utilityName} />
          <DetailField label="System" value={equipment.systemName} />
          <DetailField label="Manufacturer" value={equipment.manufacturer} />
          <DetailField label="Model" value={equipment.model} />
          <DetailField label="Serial Number" value={equipment.serialNumber} />
          <DetailField label="Commissioning" value={equipment.commissioningDate} />
          <DetailField label="Location" value={equipment.location} />
          <DetailField
            label="Operational Status"
            value={EQUIPMENT_STATUS_LABELS[equipment.equipmentStatus] ?? equipment.equipmentStatus}
          />
        </CardContent>
      </Card>

      {equipment.tags.length > 0 ? (
        <Card className="rounded-xl border-border/60">
          <CardHeader>
            <CardTitle className="text-sm">Equipment Tags</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {equipment.tags.map((tag) => (
              <span
                key={tag.id}
                className="rounded-md bg-muted px-2 py-1 font-mono text-xs"
              >
                {tag.tagNumber}
              </span>
            ))}
          </CardContent>
        </Card>
      ) : null}

      {canManage ? (
        <div className="flex gap-2">
          <Link
            href={MASTER_DATA_ROUTES.equipmentEdit(equipment.id)}
            className="inline-flex h-9 items-center justify-center rounded-md bg-secondary px-4 text-sm font-medium hover:bg-secondary/80"
          >
            Edit
          </Link>
          {equipment.status === "archived" ? (
            <Button type="button" variant="outline" onClick={onRestore}>
              Restore
            </Button>
          ) : (
            <Button type="button" variant="outline" onClick={onArchive}>
              Archive
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/30 px-3 py-2">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
