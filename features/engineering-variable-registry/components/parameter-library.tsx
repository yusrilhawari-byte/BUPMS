"use client";

import { BOILER_LIBRARY_META } from "@/features/engineering-variable-registry/registry";
import { engineeringVariableService } from "@/features/engineering-variable-registry/services";
import { groupVariablesByCategory } from "@/features/engineering-variable-registry/builders";
import { VariableBadge } from "@/features/engineering-variable-registry/components/variable-badge";
import { EVR_EQUIPMENT_IDS } from "@/features/engineering-variable-registry/constants";

export function ParameterLibrary() {
  const variables = engineeringVariableService
    .findByEquipment(EVR_EQUIPMENT_IDS.boiler1, { pageSize: 200 })
    .items;
  const grouped = groupVariablesByCategory(variables);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border/60 bg-white p-6">
        <h2 className="text-lg font-semibold">{BOILER_LIBRARY_META.name}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{BOILER_LIBRARY_META.description}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          {BOILER_LIBRARY_META.variableCount} variables · Library ID: {BOILER_LIBRARY_META.id}
        </p>
      </div>

      {Object.entries(grouped).map(([category, items]) => (
        <section key={category} className="rounded-xl border border-border/60 bg-white p-4">
          <div className="mb-3 flex items-center gap-2">
            <VariableBadge category={items[0].category} />
            <span className="text-sm text-muted-foreground">{items.length} variables</span>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {items.map((variable) => (
              <li
                key={variable.id}
                className="rounded-lg bg-muted/30 px-3 py-2 text-sm"
              >
                <p className="font-medium">{variable.name}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {variable.code} · {variable.unit}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
