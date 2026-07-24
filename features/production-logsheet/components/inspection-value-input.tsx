"use client";

import { InputField } from "@/components/ui/input-field";
import type { InspectionMissionItem } from "@/features/production-logsheet/types";

type InspectionValueInputProps = {
  item: InspectionMissionItem;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function InspectionValueInput({
  item,
  value,
  onChange,
  disabled,
}: InspectionValueInputProps) {
  if (!item.editable) {
    return (
      <p className="text-xs text-muted-foreground">
        Automatic collection via {item.collectionMethod}
      </p>
    );
  }

  return (
    <InputField
      id={`inspection-value-${item.id}`}
      label={`Value (${item.unit})${item.required ? " *" : ""}`}
      placeholder="Enter reading"
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  );
}
