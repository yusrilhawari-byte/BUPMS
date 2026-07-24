"use client";

import type { PlantRecord } from "@/features/master-data/types";
import { cn } from "@/lib/utils";

type PlantSelectorProps = {
  plants: PlantRecord[];
  value: string;
  onChange: (plantId: string) => void;
  className?: string;
};

export function PlantSelector({ plants, value, onChange, className }: PlantSelectorProps) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={cn(
        "flex h-10 w-full max-w-xs rounded-md border border-input bg-background px-3 py-2 text-sm",
        className
      )}
      aria-label="Select plant"
    >
      <option value="">All Plants</option>
      {plants.map((plant) => (
        <option key={plant.id} value={plant.id}>
          {plant.name}
        </option>
      ))}
    </select>
  );
}
