import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HEALTH_LEVEL_BG, OPERATIONAL_STATUS_LABELS } from "@/features/operator-analysis/constants";
import type { OperatorStatusCard } from "@/features/operator-analysis/types";
import { cn } from "@/lib/utils";

type EquipmentHealthCardProps = {
  card: OperatorStatusCard;
};

export function EquipmentHealthCard({ card }: EquipmentHealthCardProps) {
  return (
    <Card className={cn("rounded-xl border", HEALTH_LEVEL_BG[card.level])}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">{card.label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1 text-sm">
        <p className="font-medium">{card.headline}</p>
        <p className="text-xs opacity-80">{card.detail}</p>
        <p className="text-xs font-medium">{OPERATIONAL_STATUS_LABELS[card.status]}</p>
      </CardContent>
    </Card>
  );
}

export function PerformanceCard({ card }: EquipmentHealthCardProps) {
  return <EquipmentHealthCard card={card} />;
}
