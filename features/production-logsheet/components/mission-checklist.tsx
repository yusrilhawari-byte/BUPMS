import { InspectionStatusBadge } from "@/features/production-logsheet/components/inspection-status-badge";
import type { InspectionMissionItem } from "@/features/production-logsheet/types";

type MissionChecklistProps = {
  items: InspectionMissionItem[];
  activeItemId?: string;
  onSelect?: (itemId: string) => void;
};

export function MissionChecklist({ items, activeItemId, onSelect }: MissionChecklistProps) {
  const sorted = [...items].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="rounded-xl border border-border/60 bg-white">
      <div className="border-b px-4 py-3">
        <h3 className="text-sm font-medium">Mission Checklist</h3>
        <p className="text-xs text-muted-foreground">{items.length} items · auto-sorted</p>
      </div>
      <ul className="max-h-96 divide-y overflow-y-auto">
        {sorted.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect?.(item.id)}
              className={`flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm hover:bg-muted/40 ${
                activeItemId === item.id ? "bg-blue-50" : ""
              }`}
            >
              <span className="min-w-0 truncate">
                <span className="font-medium">{item.variableName}</span>
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  {item.variableCode}
                </span>
              </span>
              <InspectionStatusBadge status={item.status} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
