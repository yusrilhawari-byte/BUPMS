"use client";

import { WidgetCard } from "@/features/mission-control/widgets/shared/widget-card";
import type { WidgetCardView } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

type PlantHealthWidgetProps = {
  data: WidgetCardView;
  onView?: () => void;
};

export function PlantHealthWidget({ data, onView }: PlantHealthWidgetProps) {
  return <WidgetCard data={data} onAction={onView} />;
}
