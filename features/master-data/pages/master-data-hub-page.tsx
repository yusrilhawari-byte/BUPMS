"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { InputField } from "@/components/ui/input-field";
import { HierarchyExplorer } from "@/features/master-data/components/hierarchy-explorer";
import { PlantTree } from "@/features/master-data/components/plant-tree";
import { buildHierarchyTree } from "@/features/master-data/builders/master-data-builder";
import { MASTER_DATA_ROUTES } from "@/features/master-data/constants";
import { useGlobalMasterSearch } from "@/features/master-data/hooks/use-master-data";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { useMemo } from "react";

export function MasterDataHubPage() {
  const router = useRouter();
  const { user, isLoading } = useUser();
  const hierarchy = useMemo(() => buildHierarchyTree(), []);
  const { term, setTerm, results } = useGlobalMasterSearch();

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.masterDataRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading master data…" />
      ) : (
        <AppShell
          title="Plant & Asset Master"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-6">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <NavCard href={MASTER_DATA_ROUTES.company} label="Company" />
              <NavCard href={MASTER_DATA_ROUTES.plants} label="Plants" />
              <NavCard href={MASTER_DATA_ROUTES.areas} label="Areas" />
              <NavCard href={MASTER_DATA_ROUTES.utilities} label="Utilities" />
              <NavCard href={MASTER_DATA_ROUTES.equipment} label="Equipment" />
            </div>

            <InputField
              id="globalSearch"
              label="Global Search"
              placeholder="Search plants, utilities, equipment tags…"
              value={term}
              onChange={setTerm}
            />

            {results.length > 0 ? (
              <div className="rounded-xl border border-border/60 bg-white p-4">
                <h3 className="mb-2 text-sm font-medium">Search Results</h3>
                <ul className="space-y-2">
                  {results.map((result) => (
                    <li key={`${result.entityType}-${result.id}`}>
                      <Link
                        href={result.path}
                        className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-muted/50"
                      >
                        <span>
                          {result.label}{" "}
                          <span className="text-muted-foreground">({result.code})</span>
                        </span>
                        <span className="text-xs capitalize text-muted-foreground">
                          {result.entityType}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="grid gap-6 lg:grid-cols-2">
              <PlantTree nodes={hierarchy} />
              <HierarchyExplorer
                nodes={hierarchy}
                onSelect={(node) => {
                  if (node.type === "equipment") {
                    router.push(MASTER_DATA_ROUTES.equipmentDetail(node.id));
                  }
                }}
              />
            </div>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}

function NavCard({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-border/60 bg-white px-4 py-5 text-sm font-medium shadow-sm transition-shadow hover:shadow-md"
    >
      {label}
    </Link>
  );
}
