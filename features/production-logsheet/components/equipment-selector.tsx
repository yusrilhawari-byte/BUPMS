import { InputField } from "@/components/ui/input-field";
import type { EquipmentRecord } from "@/features/master-data/types";
import type { AreaRecord } from "@/features/master-data/types";

type EquipmentSelectorProps = {
  equipment: EquipmentRecord[];
  areas: AreaRecord[];
  selectedId: string;
  areaFilter: string;
  search: string;
  onSelect: (id: string) => void;
  onAreaFilter: (areaId: string) => void;
  onSearch: (term: string) => void;
};

export function EquipmentSelector({
  equipment,
  areas,
  selectedId,
  areaFilter,
  search,
  onSelect,
  onAreaFilter,
  onSearch,
}: EquipmentSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          id="equipmentSearch"
          label="Search Equipment"
          placeholder="Tag, name…"
          value={search}
          onChange={onSearch}
        />
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium">Filter Area</span>
          <select
            className="rounded-lg border border-input bg-background px-3 py-2 text-sm"
            value={areaFilter}
            onChange={(e) => onAreaFilter(e.target.value)}
          >
            <option value="all">All Areas</option>
            {areas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {equipment.map((eq) => (
          <button
            key={eq.id}
            type="button"
            onClick={() => onSelect(eq.id)}
            className={`rounded-xl border p-3 text-left text-sm transition-colors ${
              selectedId === eq.id
                ? "border-blue-500 bg-blue-50 ring-1 ring-blue-200"
                : "border-border/60 bg-white hover:bg-muted/50"
            }`}
          >
            <p className="font-medium">{eq.name}</p>
            <p className="text-xs text-muted-foreground">{eq.tagNumber}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
