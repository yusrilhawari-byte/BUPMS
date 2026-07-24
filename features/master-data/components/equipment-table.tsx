"use client";

import Link from "next/link";

import { CapacityBadge } from "@/features/master-data/components/capacity-badge";
import { StatusBadge } from "@/features/master-data/components/status-badge";
import { MASTER_DATA_ROUTES, EQUIPMENT_STATUS_LABELS } from "@/features/master-data/constants";
import type { EquipmentRecord } from "@/features/master-data/types";

type EquipmentTableProps = {
  equipment: EquipmentRecord[];
  canManage?: boolean;
};

export function EquipmentTable({ equipment, canManage = false }: EquipmentTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-white">
      <table className="min-w-full divide-y divide-border/60 text-sm">
        <thead className="bg-muted/30">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Tag</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Capacity</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Lifecycle</th>
            <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {equipment.map((item) => (
            <tr key={item.id} className="hover:bg-muted/20">
              <td className="px-4 py-3 font-mono text-xs">{item.tagNumber}</td>
              <td className="px-4 py-3">
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.location}</p>
              </td>
              <td className="px-4 py-3">
                <CapacityBadge capacity={item.capacity} unit={item.unit} />
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {EQUIPMENT_STATUS_LABELS[item.equipmentStatus] ?? item.equipmentStatus}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={item.status} />
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={MASTER_DATA_ROUTES.equipmentDetail(item.id)}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {canManage ? (
        <div className="border-t border-border/60 px-4 py-3">
          <Link
            href={MASTER_DATA_ROUTES.equipmentNew}
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Add Equipment
          </Link>
        </div>
      ) : null}
    </div>
  );
}
