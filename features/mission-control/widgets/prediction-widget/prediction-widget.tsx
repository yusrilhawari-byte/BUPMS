"use client";

import { WidgetCard } from "@/features/mission-control/widgets/shared/widget-card";
import type { WidgetCardView } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

type PredictionWidgetProps = {
  data: WidgetCardView & { estimatedLoss: number };
  onView?: () => void;
};

export function PredictionWidget({ data, onView }: PredictionWidgetProps) {
  return <WidgetCard data={data} onAction={onView} />;
}
