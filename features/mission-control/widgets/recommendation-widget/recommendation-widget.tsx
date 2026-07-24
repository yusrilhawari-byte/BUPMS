"use client";

import { WidgetCard } from "@/features/mission-control/widgets/shared/widget-card";
import type { WidgetCardView } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

type RecommendationWidgetProps = {
  data: WidgetCardView & { estimatedSaving: number };
  onView?: () => void;
};

export function RecommendationWidget({ data, onView }: RecommendationWidgetProps) {
  return <WidgetCard data={data} onAction={onView} />;
}
