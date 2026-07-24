"use client";

import Link from "next/link";

import { AppShell } from "@/components/layout/app-shell";
import { InputField } from "@/components/ui/input-field";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { DependencyMatrix } from "@/features/engineering-variable-registry/components/dependency-matrix";
import { EquipmentVariableExplorer } from "@/features/engineering-variable-registry/components/equipment-variable-explorer";
import { VariableTable } from "@/features/engineering-variable-registry/components/variable-table";
import { EVR_ROUTES, VARIABLE_CATEGORIES, CATEGORY_LABELS } from "@/features/engineering-variable-registry/constants";
import { engineeringVariableService } from "@/features/engineering-variable-registry/services";
import { useGlobalVariableSearch, useVariableSearch } from "@/features/engineering-variable-registry/hooks";

export function EvrHubPage() {
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const { results, setSearch, setCategoryFilter, setPage, query } = useVariableSearch();
  const { term, setTerm, results: searchHits } = useGlobalVariableSearch();
  const matrix = engineeringVariableService.getDependencyMatrix();

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.evrRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading engineering variables…" />
      ) : (
        <AppShell
          title="Engineering Variable Registry"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-6">
            <div className="flex flex-wrap gap-3">
              <NavLink href={EVR_ROUTES.library} label="Parameter Library" />
              {hasPermission(AUTH_PERMISSIONS.evrCreate) ? (
                <NavLink href={EVR_ROUTES.new} label="New Variable" />
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InputField
                id="variableSearch"
                label="Search Variables"
                placeholder="Code, name, description…"
                value={query.search ?? ""}
                onChange={setSearch}
              />
              <InputField
                id="globalSearch"
                label="Global Search"
                placeholder="Quick lookup…"
                value={term}
                onChange={setTerm}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <FilterChip label="All" active={!query.category} onClick={() => setCategoryFilter("all")} />
              {VARIABLE_CATEGORIES.slice(0, 8).map((category) => (
                <FilterChip
                  key={category}
                  label={CATEGORY_LABELS[category]}
                  active={query.category === category}
                  onClick={() => setCategoryFilter(category)}
                />
              ))}
            </div>

            {searchHits.length > 0 ? (
              <div className="rounded-xl border border-border/60 bg-white p-4">
                <h3 className="mb-2 text-sm font-medium">Global Results</h3>
                <ul className="space-y-1 text-sm">
                  {searchHits.map((hit) => (
                    <li key={hit.id}>
                      <Link href={hit.path} className="hover:underline">
                        {hit.name} <span className="font-mono text-muted-foreground">({hit.code})</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <VariableTable variables={results.items} />

            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>
                Page {results.page} of {results.totalPages} ({results.total} variables)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={results.page <= 1}
                  className="rounded-md border px-3 py-1 disabled:opacity-50"
                  onClick={() => setPage(results.page - 1)}
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={results.page >= results.totalPages}
                  className="rounded-md border px-3 py-1 disabled:opacity-50"
                  onClick={() => setPage(results.page + 1)}
                >
                  Next
                </button>
              </div>
            </div>

            <EquipmentVariableExplorer />

            <section>
              <h3 className="mb-3 text-sm font-medium">Dependency Matrix</h3>
              <DependencyMatrix entries={matrix.slice(0, 20)} />
            </section>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-lg border border-border/60 bg-white px-4 py-2 text-sm font-medium shadow-sm hover:shadow-md"
    >
      {label}
    </Link>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs ${active ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}
    >
      {label}
    </button>
  );
}
