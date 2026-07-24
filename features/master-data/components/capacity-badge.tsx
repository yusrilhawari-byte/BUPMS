import { Badge } from "@/components/ui/badge";

type CapacityBadgeProps = {
  capacity: number;
  unit: string;
};

export function CapacityBadge({ capacity, unit }: CapacityBadgeProps) {
  return (
    <Badge variant="secondary" className="font-mono text-[11px]">
      {capacity} {unit}
    </Badge>
  );
}
