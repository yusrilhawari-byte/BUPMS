import type { DependencyMatrixEntry } from "@/features/engineering-variable-registry/types";
import { DEPENDENCY_DOMAIN_LABELS } from "@/features/engineering-variable-registry/constants";

type DependencyMatrixProps = {
  entries: DependencyMatrixEntry[];
};

export function DependencyMatrix({ entries }: DependencyMatrixProps) {
  if (entries.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border/60 px-4 py-8 text-center text-sm text-muted-foreground">
        No dependency mappings registered.
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-white">
      <table className="min-w-full text-sm">
        <thead className="bg-muted/30">
          <tr>
            <th className="px-4 py-3 text-left">Variable</th>
            <th className="px-4 py-3 text-left">Domain</th>
            <th className="px-4 py-3 text-left">Dependencies</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {entries.map((entry) => (
            <tr key={`${entry.variableId}-${entry.domain}`}>
              <td className="px-4 py-3">
                <p className="font-medium">{entry.variableName}</p>
                <p className="font-mono text-xs text-muted-foreground">{entry.variableCode}</p>
              </td>
              <td className="px-4 py-3">
                {DEPENDENCY_DOMAIN_LABELS[entry.domain] ?? entry.domain}
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1">
                  {entry.dependencyIds.map((id) => (
                    <span key={id} className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      {id}
                    </span>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
