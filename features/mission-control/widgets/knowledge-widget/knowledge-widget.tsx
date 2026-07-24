"use client";

import { WidgetCard } from "@/features/mission-control/widgets/shared/widget-card";
import type { WidgetCardView } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

type KnowledgeWidgetProps = {
  data: WidgetCardView;
  onView?: () => void;
};

export function KnowledgeWidget({ data, onView }: KnowledgeWidgetProps) {
  return <WidgetCard data={data} onAction={onView} />;
}
