"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";

import { BoilerComparePanel } from "@/features/boiler-health/components/boiler-compare-panel";
import { BoilerEngineeringSummaryCard } from "@/features/boiler-health/components/boiler-engineering-summary-card";
import { BoilerHealthSummary } from "@/features/boiler-health/components/boiler-health-summary";
import { BoilerIssueDetail } from "@/features/boiler-health/components/boiler-issue-detail";
import { BoilerRecommendationPanel } from "@/features/boiler-health/components/boiler-recommendation-panel";
import {
  printBoilerWorkspaceReport,
  type BoilerExportType,
} from "@/features/boiler-health/components/boiler-workspace-export";
import {
  BOILER_FLEET,
  BOILER_WORKSPACE_TABS,
  type BoilerFleetKey,
  type BoilerWorkspaceTabId,
} from "@/features/boiler-health/constants/boiler-workspace-config";
import {
  BOILER_EFFICIENCY_CAPABILITY,
  BOILER_HEALTH_DATA,
  BOILER_HEALTH_INDEX,
  BOILER_HEALTH_TIMELINE,
  FEEDWATER_INTELLIGENCE,
  STEAM_INTELLIGENCE,
  WATER_TREATMENT_INTELLIGENCE,
  SPECIFIC_GAS_CAPABILITY,
} from "@/features/boiler-health/data/boiler-health-data";
import {
  BOILER_COMPARE_OPTIONS,
  extractBoilerComparisonMetrics,
  getBoilerWorkspacePipeline,
  resolveCompareBoilers,
  type BoilerCompareMode,
} from "@/features/boiler-health/data/boiler-fleet-pipeline";
import { mapBoilerEfficiencyToDrawerEvidence } from "@/features/engineering-capabilities/boiler-efficiency";
import { mapSpecificGasToDrawerEvidence } from "@/features/engineering-capabilities/specific-gas";
import {
  mapCorrelationToDrawerEvidence,
  runEngineeringCorrelationEngine,
} from "@/features/engineering-correlation";
import { mapCombustionToDrawerEvidence } from "@/features/engineering-disciplines/combustion";
import { runCombustionIntelligence } from "@/features/engineering-disciplines/combustion";
import { mapFeedwaterToDrawerEvidence } from "@/features/engineering-disciplines/feedwater";
import { mapSteamToDrawerEvidence } from "@/features/engineering-disciplines/steam";
import { mapWaterTreatmentToDrawerEvidence } from "@/features/engineering-disciplines/water-treatment";
import { mapBoilerHealthToDrawerEvidence } from "@/features/engineering-health/boiler-health";
import { mapHealthStatusToUiStatus } from "@/features/engineering-health/boiler-health/health-badge";
import { enrichHealthDrawerEvidence } from "@/features/engineering-health/history";
import { useBoilerWorkspaceUrl } from "@/features/boiler-health/hooks/use-boiler-workspace-url";
import {
  getMissionControlLastUpdate,
  type MissionControlPipelineResult,
} from "@/features/dashboard/data/mission-control-pipeline";
import { BoilerExperienceChrome } from "@/features/experience/components/engineering/boiler-experience-chrome";
import { recordBenchmark, startBenchmark } from "@/lib/dev/performance-benchmark";
import { EngineeringPipelinePanel } from "@/features/workspace/components/engineering-pipeline-panel";
import { WorkspaceLayout } from "@/features/workspace/components/workspace-layout";
import type { WorkspaceViewState } from "@/features/workspace/types";
import { MISSION_CONTROL_ROUTE } from "@/lib/constants/investigation-routes";
import {
  EvidenceDrawer,
  getInvestigationByIssueId,
  type EvidenceDrawerContent,
} from "@/shared/evidence";

const BoilerEvidencePanel = dynamic(
  () =>
    import("@/features/boiler-health/components/boiler-evidence-panel").then(
      (m) => m.BoilerEvidencePanel
    ),
  { ssr: false, loading: () => <div className="mb-6 h-48 animate-pulse rounded-xl bg-muted/30" /> }
);

type CapabilityId = "boiler-efficiency" | "specific-gas";
type EvidenceSource =
  | "investigation"
  | "capability"
  | "correlation"
  | "discipline"
  | "feedwater"
  | "steam"
  | "water-treatment"
  | "health";

const CAPABILITY_KPI_MAP: Record<string, CapabilityId> = {
  "boiler-efficiency": "boiler-efficiency",
  "specific-gas": "specific-gas",
  "fuel-per-ton": "specific-gas",
};

function isCapabilityId(value: string | null): value is CapabilityId {
  return value === "boiler-efficiency" || value === "specific-gas";
}

function resolveEvidenceSource(params: {
  discipline: string | null;
  health: boolean;
  correlation: string | null;
  capability: string | null;
}): EvidenceSource {
  if (params.discipline === "water-treatment") return "water-treatment";
  if (params.discipline === "steam") return "steam";
  if (params.discipline === "feedwater") return "feedwater";
  if (params.discipline === "combustion") return "discipline";
  if (params.health) return "health";
  if (params.correlation) return "correlation";
  if (isCapabilityId(params.capability)) return "capability";
  return "investigation";
}

function buildBoilerHref(
  equipmentKey: BoilerFleetKey,
  tab?: BoilerWorkspaceTabId,
  issue?: string | null
) {
  const fleet = BOILER_FLEET[equipmentKey];
  const params = new URLSearchParams({ equipment: fleet.equipmentId });
  if (tab && tab !== "overview") params.set("tab", tab);
  if (issue) params.set("issue", issue);
  return `/boiler?${params.toString()}`;
}

export function BoilerWorkspace() {
  const { state: urlState, setParams } = useBoilerWorkspaceUrl();
  const data = BOILER_HEALTH_DATA;
  const fleetEntry = BOILER_FLEET[urlState.equipmentKey];

  const [viewState, setViewState] = useState<WorkspaceViewState>("loading");
  const [pipeline, setPipeline] = useState<MissionControlPipelineResult | null>(
    null
  );
  const [drawerOpen, setDrawerOpen] = useState(urlState.openEvidence);
  const [evidenceSource, setEvidenceSource] = useState<EvidenceSource>(() =>
    resolveEvidenceSource(urlState)
  );
  const [activeCapabilityId, setActiveCapabilityId] = useState<CapabilityId>(
    isCapabilityId(urlState.capability) ? urlState.capability : "boiler-efficiency"
  );
  const [selectedShift, setSelectedShift] = useState("day-a");
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const activeIssueId = urlState.issue ?? data.priorityIssue.id;

  const loadPipeline = useCallback(
    (refresh = false) => {
      const benchStart = startBenchmark();
      setViewState("loading");
      try {
        const result = getBoilerWorkspacePipeline(urlState.equipmentKey, refresh);
        setPipeline(result);
        setViewState("content");
        setLoadError(null);
        recordBenchmark(
          refresh ? "Workspace refresh" : "Workspace load",
          benchStart
        );
      } catch (error) {
        setLoadError(
          error instanceof Error ? error.message : "Failed to load engineering data"
        );
        setViewState("error");
      }
    },
    [urlState.equipmentKey]
  );

  useEffect(() => {
    loadPipeline(false);
  }, [loadPipeline]);

  const comparePair = useMemo(
    () => resolveCompareBoilers(urlState.compare),
    [urlState.compare]
  );

  const compareMetrics = useMemo(() => {
    if (!comparePair) return null;
    const [leftKey, rightKey] = comparePair;
    return {
      left: extractBoilerComparisonMetrics(
        getBoilerWorkspacePipeline(leftKey),
        leftKey
      ),
      right: extractBoilerComparisonMetrics(
        getBoilerWorkspacePipeline(rightKey),
        rightKey
      ),
    };
  }, [comparePair]);

  useEffect(() => {
    setEvidenceSource(resolveEvidenceSource(urlState));
    if (isCapabilityId(urlState.capability)) {
      setActiveCapabilityId(urlState.capability);
    }
    setDrawerOpen(urlState.openEvidence);
  }, [urlState]);

  useEffect(() => {
    if (!urlState.recommendation || urlState.tab !== "recommendation") return;
    const timer = window.setTimeout(() => {
      document
        .getElementById(`rec-${urlState.recommendation}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
    return () => window.clearTimeout(timer);
  }, [urlState.recommendation, urlState.tab]);

  const correlationResult = useMemo(
    () =>
      runEngineeringCorrelationEngine({
        boilerEfficiency: BOILER_EFFICIENCY_CAPABILITY,
        specificGas: SPECIFIC_GAS_CAPABILITY,
      }),
    []
  );

  const boilerEfficiencyEvidence = useMemo(
    () =>
      mapBoilerEfficiencyToDrawerEvidence(
        BOILER_EFFICIENCY_CAPABILITY,
        fleetEntry.name,
        data.identity.lastUpdated
      ),
    [data.identity.lastUpdated, fleetEntry.name]
  );

  const specificGasEvidence = useMemo(
    () =>
      mapSpecificGasToDrawerEvidence(
        SPECIFIC_GAS_CAPABILITY,
        fleetEntry.name,
        data.identity.lastUpdated
      ),
    [data.identity.lastUpdated, fleetEntry.name]
  );

  const combustionIntelligence = useMemo(
    () => runCombustionIntelligence({ equipmentId: fleetEntry.equipmentId }),
    [fleetEntry.equipmentId]
  );

  const healthEvidence = useMemo(() => {
    const base = mapBoilerHealthToDrawerEvidence(
      BOILER_HEALTH_INDEX,
      data.identity.lastUpdated
    );
    return {
      ...base,
      observation: enrichHealthDrawerEvidence(
        base.observation,
        BOILER_HEALTH_TIMELINE
      ),
    };
  }, [data.identity.lastUpdated]);

  const combustionEvidence = useMemo(
    () =>
      mapCombustionToDrawerEvidence(
        combustionIntelligence,
        fleetEntry.name,
        data.identity.lastUpdated
      ),
    [combustionIntelligence, data.identity.lastUpdated, fleetEntry.name]
  );

  const feedwaterEvidence = useMemo(
    () =>
      mapFeedwaterToDrawerEvidence(
        FEEDWATER_INTELLIGENCE,
        fleetEntry.name,
        data.identity.lastUpdated
      ),
    [data.identity.lastUpdated, fleetEntry.name]
  );

  const steamEvidence = useMemo(
    () =>
      mapSteamToDrawerEvidence(
        STEAM_INTELLIGENCE,
        fleetEntry.name,
        data.identity.lastUpdated
      ),
    [data.identity.lastUpdated, fleetEntry.name]
  );

  const waterTreatmentEvidence = useMemo(
    () =>
      mapWaterTreatmentToDrawerEvidence(
        WATER_TREATMENT_INTELLIGENCE,
        fleetEntry.name,
        data.identity.lastUpdated
      ),
    [data.identity.lastUpdated, fleetEntry.name]
  );

  const correlationEvidence = useMemo(
    () =>
      mapCorrelationToDrawerEvidence(
        correlationResult,
        fleetEntry.name,
        data.identity.lastUpdated
      ),
    [correlationResult, data.identity.lastUpdated, fleetEntry.name]
  );

  const capabilityEvidenceMap: Record<CapabilityId, EvidenceDrawerContent> = {
    "boiler-efficiency": boilerEfficiencyEvidence,
    "specific-gas": specificGasEvidence,
  };

  const investigation = activeIssueId
    ? getInvestigationByIssueId(activeIssueId)
    : undefined;

  const drawerEvidence: EvidenceDrawerContent | null =
    evidenceSource === "health"
      ? healthEvidence
      : evidenceSource === "water-treatment"
        ? waterTreatmentEvidence
        : evidenceSource === "steam"
          ? steamEvidence
          : evidenceSource === "feedwater"
            ? feedwaterEvidence
            : evidenceSource === "discipline"
              ? combustionEvidence
              : evidenceSource === "correlation"
                ? correlationEvidence
                : evidenceSource === "capability"
                  ? capabilityEvidenceMap[activeCapabilityId]
                  : investigation ?? healthEvidence;

  function handleTabChange(tab: string) {
    const benchStart = startBenchmark();
    setParams({ tab: tab as BoilerWorkspaceTabId });
    recordBenchmark("Tab switching", benchStart);
  }

  function handleIssueSelect(issueId: string) {
    const benchStart = startBenchmark();
    setParams({ issue: issueId, tab: urlState.tab });
    recordBenchmark("Issue switching", benchStart);
  }

  function handleCloseIssue() {
    setParams({ issue: null });
  }

  function handleEquipmentChange(equipmentKey: string) {
    const benchStart = startBenchmark();
    setParams({ equipmentKey: equipmentKey as BoilerFleetKey });
    recordBenchmark("Fleet switching", benchStart);
  }

  function handleCompareChange(compareId: string) {
    setParams({ compare: compareId as BoilerCompareMode });
  }

  function openDrawer(source: EvidenceSource, capabilityId?: CapabilityId) {
    if (capabilityId) setActiveCapabilityId(capabilityId);
    setEvidenceSource(source);
    setDrawerOpen(true);
    setParams({ openEvidence: true });
    setExportMessage(null);
  }

  function handleDrawerOpenChange(open: boolean) {
    const benchStart = startBenchmark();
    setDrawerOpen(open);
    setParams({ openEvidence: open ? true : null });
    if (open) {
      recordBenchmark("Drawer open", benchStart);
    }
  }

  function handleKpiAnalysis(kpiId: string) {
    const capabilityId = CAPABILITY_KPI_MAP[kpiId];
    if (capabilityId) {
      openDrawer("capability", capabilityId);
    }
  }

  function handleQuickAction(actionId: string) {
    const tabActions: Partial<Record<string, BoilerWorkspaceTabId>> = {
      performance: "timeline",
      trend: "timeline",
      export: "executive-summary",
      combustion: "correlation",
      "water-treatment": "health",
      feedwater: "health",
    };

    const tab = tabActions[actionId];
    if (tab) {
      setParams({ tab });
      return;
    }

    if (actionId === "view-evidence") {
      openDrawer("investigation");
    }
  }

  function handleExport(type: BoilerExportType = "executive-summary") {
    if (!pipeline) {
      setExportMessage("Export unavailable — no engineering pipeline loaded.");
      return;
    }
    printBoilerWorkspaceReport({
      type,
      pipeline,
      investigation: investigation ?? undefined,
      equipmentName: fleetEntry.name,
      issueTitle: investigation?.title,
    });
    setExportMessage(`Print dialog opened for ${type.replace("-", " ")}.`);
  }

  function renderTabContent() {
    if (!pipeline) return null;

    const comparePanel =
      compareMetrics && urlState.compare !== "none" ? (
        <BoilerComparePanel
          mode={urlState.compare}
          left={compareMetrics.left}
          right={compareMetrics.right}
        />
      ) : null;

    if (urlState.tab === "overview") {
      return (
        <div className="space-y-6">
          {comparePanel}
          {activeIssueId && investigation ? (
            <BoilerIssueDetail
              issueId={activeIssueId}
              investigation={investigation}
              pipeline={pipeline}
              equipmentName={fleetEntry.name}
              onClose={handleCloseIssue}
              onOpenEvidence={() => openDrawer("investigation")}
            />
          ) : null}
          <BoilerHealthSummary
            data={data}
            activeIssueId={activeIssueId}
            onViewEvidence={() => openDrawer("investigation")}
            onQuickAction={handleQuickAction}
            onKpiAnalysis={handleKpiAnalysis}
            onIssueSelect={handleIssueSelect}
          />
          <BoilerEvidencePanel pipeline={pipeline} />
        </div>
      );
    }

    if (urlState.tab === "recommendation") {
      return (
        <div className="space-y-6">
          {comparePanel}
          <EngineeringPipelinePanel
            pipeline={pipeline}
            tab={urlState.tab}
            highlightRecommendationId={urlState.recommendation}
          />
          <BoilerRecommendationPanel pipeline={pipeline} />
        </div>
      );
    }

    if (
      urlState.tab === "timeline" ||
      urlState.tab === "forecast" ||
      urlState.tab === "correlation"
    ) {
      return (
        <div className="space-y-6">
          {comparePanel}
          <EngineeringPipelinePanel pipeline={pipeline} tab={urlState.tab} />
          <BoilerEvidencePanel pipeline={pipeline} />
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {comparePanel}
        <EngineeringPipelinePanel
          pipeline={pipeline}
          tab={urlState.tab}
          highlightRecommendationId={urlState.recommendation}
        />
      </div>
    );
  }

  const breadcrumb = [
    { label: "Mission Control", href: MISSION_CONTROL_ROUTE },
    { label: "Boiler", href: "/boiler" },
    {
      label: fleetEntry.name,
      href: buildBoilerHref(urlState.equipmentKey, urlState.tab),
    },
    ...(activeIssueId && investigation
      ? [
          {
            label: investigation.title,
            href: buildBoilerHref(
              urlState.equipmentKey,
              urlState.tab,
              activeIssueId
            ),
          },
        ]
      : []),
  ];

  const headerStatus = pipeline
    ? mapHealthStatusToUiStatus(pipeline.boilerHealth.healthStatus)
    : fleetEntry.status ?? "healthy";

  const statusMessage =
    exportMessage ??
    (pipeline
      ? `${fleetEntry.name}: ${pipeline.executiveDecisionCard.headline}${
          fleetEntry.dataSource === "demo" ? " (demo data)" : ""
        }`
      : `${fleetEntry.name}: Loading engineering data…`);

  return (
    <>
      <WorkspaceLayout
        breadcrumb={breadcrumb}
        header={{
          moduleName: "Boiler Workspace",
          equipmentName: fleetEntry.name,
          status: headerStatus,
          statusLabel: pipeline?.boilerHealth.healthStatus,
          shift: selectedShift === "day-a" ? "Day Shift A" : "Day Shift B",
          lastUpdate: pipeline
            ? getMissionControlLastUpdate(pipeline)
            : data.identity.lastUpdated,
          healthScore: pipeline?.boilerHealth.overallHealthScore ?? fleetEntry.healthScore,
          riskLevel: pipeline?.riskRadar.riskLevel,
          owner: pipeline?.executiveDecisionCard.recommendedOwner ?? undefined,
          confidence: pipeline?.executiveDecisionCard.overallConfidence,
          quickActions: [
            { id: "view-evidence", label: "View Evidence" },
            { id: "open-analysis", label: "Open Analysis" },
          ],
        }}
        toolbar={{
          dateLabel: "11 Jul 2026",
          shiftOptions: [
            { id: "day-a", label: "Day Shift A" },
            { id: "day-b", label: "Day Shift B" },
          ],
          selectedShift,
          equipmentOptions: Object.values(BOILER_FLEET).map((entry) => ({
            id: entry.key,
            label: entry.name,
          })),
          selectedEquipment: urlState.equipmentKey,
          compareOptions: BOILER_COMPARE_OPTIONS.map((option) => ({
            id: option.id,
            label: option.label,
          })),
          selectedCompare: urlState.compare,
        }}
        statusBar={{
          connectionStatus: "connected",
          dataQuality:
            fleetEntry.dataSource === "live"
              ? "Good — 97.8% tags available"
              : "Demo — deterministic fleet snapshot",
          activeAlarms: fleetEntry.dataSource === "live" ? 1 : 0,
          message: statusMessage,
        }}
        activeTab={urlState.tab}
        onTabChange={handleTabChange}
        tabs={[...BOILER_WORKSPACE_TABS]}
        viewState={viewState}
        errorState={
          viewState === "error"
            ? {
                title: "Workspace Error",
                reason: loadError ?? "Unable to load engineering pipeline.",
                onRetry: () => loadPipeline(true),
              }
            : undefined
        }
        onQuickAction={(actionId) => {
          if (actionId === "view-evidence") {
            openDrawer("investigation");
            return;
          }
          if (actionId === "open-analysis") {
            setParams({ tab: "root-cause", openEvidence: true });
            openDrawer("investigation");
            return;
          }
          handleQuickAction(actionId);
        }}
        onRefresh={() => loadPipeline(true)}
        onExport={() => handleExport("executive-summary")}
        onFilter={() => setParams({ tab: "risk" })}
        onEquipmentChange={handleEquipmentChange}
        onShiftChange={setSelectedShift}
        onCompareChange={handleCompareChange}
        persistentContent={
          pipeline ? (
            <BoilerEngineeringSummaryCard
              pipeline={pipeline}
              onNavigateTab={handleTabChange}
            />
          ) : null
        }
      >
        <BoilerExperienceChrome discipline={urlState.discipline}>
          {renderTabContent()}
        </BoilerExperienceChrome>
      </WorkspaceLayout>

      {drawerEvidence ? (
        <EvidenceDrawer
          open={drawerOpen}
          onOpenChange={handleDrawerOpenChange}
          evidence={drawerEvidence}
          onExportInvestigation={() => handleExport("investigation-report")}
        />
      ) : null}
    </>
  );
}
