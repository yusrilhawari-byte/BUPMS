"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  BOILER_FLEET,
  type BoilerFleetKey,
  type BoilerWorkspaceTabId,
  isBoilerWorkspaceTab,
  normalizeEquipmentKey,
} from "@/features/boiler-health/constants/boiler-workspace-config";
import {
  isBoilerCompareMode,
  type BoilerCompareMode,
} from "@/features/boiler-health/data/boiler-fleet-pipeline";

export type BoilerWorkspaceUrlState = {
  equipmentKey: BoilerFleetKey;
  equipmentId: string;
  tab: BoilerWorkspaceTabId;
  issue: string | null;
  recommendation: string | null;
  compare: BoilerCompareMode;
  openEvidence: boolean;
  capability: string | null;
  correlation: string | null;
  health: boolean;
  discipline: string | null;
};

export type BoilerWorkspaceUrlPatch = Partial<{
  equipmentKey: BoilerFleetKey;
  tab: BoilerWorkspaceTabId;
  issue: string | null;
  recommendation: string | null;
  compare: BoilerCompareMode;
  openEvidence: boolean | null;
  capability: string | null;
  correlation: string | null;
  health: boolean | null;
  discipline: string | null;
}>;

export function useBoilerWorkspaceUrl() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const state = useMemo((): BoilerWorkspaceUrlState => {
    const equipmentParam =
      searchParams.get("equipment") ?? searchParams.get("equipmentId");
    const equipmentKey = normalizeEquipmentKey(equipmentParam);
    const tabParam = searchParams.get("tab");
    const compareParam = searchParams.get("compare");
    const issue =
      searchParams.get("issue") ??
      searchParams.get("issueId") ??
      null;

    return {
      equipmentKey,
      equipmentId: BOILER_FLEET[equipmentKey].equipmentId,
      tab: isBoilerWorkspaceTab(tabParam) ? tabParam : "overview",
      issue,
      recommendation: searchParams.get("recommendation"),
      compare: isBoilerCompareMode(compareParam) ? compareParam : "none",
      openEvidence: searchParams.get("openEvidence") === "true",
      capability: searchParams.get("capability"),
      correlation: searchParams.get("correlation"),
      health: searchParams.get("health") === "true",
      discipline: searchParams.get("discipline"),
    };
  }, [searchParams]);

  const setParams = useCallback(
    (patch: BoilerWorkspaceUrlPatch) => {
      const params = new URLSearchParams(searchParams.toString());

      if (patch.equipmentKey !== undefined) {
        params.set("equipment", BOILER_FLEET[patch.equipmentKey].equipmentId);
      }
      if (patch.tab !== undefined) {
        params.set("tab", patch.tab);
      }
      if (patch.issue !== undefined) {
        if (patch.issue) {
          params.set("issue", patch.issue);
          params.delete("issueId");
        } else {
          params.delete("issue");
          params.delete("issueId");
        }
      }
      if (patch.recommendation !== undefined) {
        if (patch.recommendation) {
          params.set("recommendation", patch.recommendation);
        } else {
          params.delete("recommendation");
        }
      }
      if (patch.compare !== undefined) {
        if (patch.compare === "none") {
          params.delete("compare");
        } else {
          params.set("compare", patch.compare);
        }
      }
      if (patch.openEvidence !== undefined) {
        if (patch.openEvidence) {
          params.set("openEvidence", "true");
        } else {
          params.delete("openEvidence");
        }
      }
      if (patch.capability !== undefined) {
        if (patch.capability) {
          params.set("capability", patch.capability);
        } else {
          params.delete("capability");
        }
      }
      if (patch.correlation !== undefined) {
        if (patch.correlation) {
          params.set("correlation", patch.correlation);
        } else {
          params.delete("correlation");
        }
      }
      if (patch.health !== undefined) {
        if (patch.health) {
          params.set("health", "true");
        } else {
          params.delete("health");
        }
      }
      if (patch.discipline !== undefined) {
        if (patch.discipline) {
          params.set("discipline", patch.discipline);
        } else {
          params.delete("discipline");
        }
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  return { state, setParams };
}
