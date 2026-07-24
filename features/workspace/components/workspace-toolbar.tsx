"use client";

import {
  Calendar,
  Download,
  Filter,
  GitCompare,
  RefreshCw,
  Settings2,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { WorkspaceToolbarData } from "@/features/workspace/types";
import { cn } from "@/lib/utils";

type WorkspaceToolbarProps = {
  data: WorkspaceToolbarData;
  onRefresh?: () => void;
  onExport?: () => void;
  onFilter?: () => void;
  onEquipmentChange?: (equipmentId: string) => void;
  onShiftChange?: (shiftId: string) => void;
  onCompareChange?: (compareId: string) => void;
  className?: string;
};

function ToolbarSelect({
  label,
  value,
  options,
  icon: Icon,
  onChange,
}: {
  label: string;
  value: string;
  options: { id: string; label: string }[];
  icon: React.ComponentType<{ className?: string }>;
  onChange?: (value: string) => void;
}) {
  const selected = options.find((opt) => opt.id === value);

  return (
    <div className="flex min-w-0 flex-col gap-1">
      <label className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </label>
      <div className="flex h-8 items-center gap-2 rounded-lg border border-border/70 bg-white px-2.5 text-sm">
        <Icon className="size-3.5 shrink-0 text-muted-foreground" />
        <select
          className="w-full min-w-0 cursor-pointer bg-transparent text-sm outline-none disabled:cursor-default disabled:opacity-70"
          value={value}
          disabled={!onChange}
          aria-label={label}
          onChange={(event) => onChange?.(event.target.value)}
        >
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <span className="sr-only">
        {label}: {selected?.label}
      </span>
    </div>
  );
}

export function WorkspaceToolbar({
  data,
  onRefresh,
  onExport,
  onFilter,
  onEquipmentChange,
  onShiftChange,
  onCompareChange,
  className,
}: WorkspaceToolbarProps) {
  return (
    <div
      className={cn(
        "border-b border-border/70 bg-muted/20 px-4 py-3 sm:px-6",
        className
      )}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid flex-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <ToolbarSelect
            label="Date"
            value={data.dateLabel}
            options={[{ id: data.dateLabel, label: data.dateLabel }]}
            icon={Calendar}
          />
          <ToolbarSelect
            label="Shift"
            value={data.selectedShift}
            options={data.shiftOptions}
            icon={Settings2}
            onChange={onShiftChange}
          />
          <ToolbarSelect
            label="Equipment"
            value={data.selectedEquipment}
            options={data.equipmentOptions}
            icon={Wrench}
            onChange={onEquipmentChange}
          />
          <ToolbarSelect
            label="Compare"
            value={data.selectedCompare}
            options={data.compareOptions}
            icon={GitCompare}
            onChange={onCompareChange}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={onRefresh}>
            <RefreshCw />
            Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={onExport}>
            <Download />
            Export
          </Button>
          <Button variant="outline" size="sm" onClick={onFilter}>
            <Filter />
            Filter
          </Button>
        </div>
      </div>
    </div>
  );
}
