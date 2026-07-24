import Link from "next/link";

import { VariableBadge } from "@/features/engineering-variable-registry/components/variable-badge";
import { EVR_ROUTES, SOURCE_LABELS } from "@/features/engineering-variable-registry/constants";
import type { EngineeringVariableRecord } from "@/features/engineering-variable-registry/types";

type VariableTableProps = {
  variables: EngineeringVariableRecord[];
};

export function VariableTable({ variables }: VariableTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-white">
      <table className="min-w-full text-sm">
        <thead className="bg-muted/30">
          <tr>
            <th className="px-4 py-3 text-left">Code</th>
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">Category</th>
            <th className="px-4 py-3 text-left">Unit</th>
            <th className="px-4 py-3 text-left">Source</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {variables.map((variable) => (
            <tr key={variable.id} className="hover:bg-muted/20">
              <td className="px-4 py-3 font-mono text-xs">{variable.code}</td>
              <td className="px-4 py-3 font-medium">{variable.name}</td>
              <td className="px-4 py-3">
                <VariableBadge category={variable.category} />
              </td>
              <td className="px-4 py-3 text-muted-foreground">{variable.unit}</td>
              <td className="px-4 py-3 text-muted-foreground">
                {SOURCE_LABELS[variable.source]}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={EVR_ROUTES.detail(variable.id)}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
