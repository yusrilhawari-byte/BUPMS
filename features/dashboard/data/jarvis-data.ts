import { runSignalBusPipeline } from "@/features/engineering-correlation/signal-bus-bridge";
import { FEEDWATER_INTELLIGENCE } from "@/features/boiler-health/data/boiler-health-data";
import { STEAM_INTELLIGENCE } from "@/features/boiler-health/data/boiler-health-data";
import { WATER_TREATMENT_INTELLIGENCE } from "@/features/boiler-health/data/boiler-health-data";
import { mapFeedwaterToDashboardSummary } from "@/features/engineering-disciplines/feedwater";
import { mapSteamToDashboardSummary } from "@/features/engineering-disciplines/steam";
import { mapWaterTreatmentToDashboardSummary } from "@/features/engineering-disciplines/water-treatment";
import {
  mapBoilerHealthToJarvisRecommendation,
  runBoilerHealthIndex,
} from "@/features/engineering-health/boiler-health";
import {
  runBoilerHealthTimeline,
} from "@/features/engineering-health/history";
import type { IRecommendation } from "@/shared/interfaces";

/**
 * Engineering Signal Bus pipeline output.
 * Capabilities → Signals → Correlation → JARVIS recommendation.
 */
export const SIGNAL_BUS_RESULT = runSignalBusPipeline();

export const ENGINEERING_CORRELATION_RESULT = SIGNAL_BUS_RESULT.correlation;

/** Boiler Health Index — highest engineering abstraction for Mission Control. */
export const BOILER_HEALTH_INDEX = runBoilerHealthIndex({
  equipmentId: "BLR-B-002",
  boilerName: "Boiler B",
});

/** Health timeline and forecast foundation. */
export const BOILER_HEALTH_TIMELINE = runBoilerHealthTimeline(
  BOILER_HEALTH_INDEX,
  { range: "7-days" }
);

export const JARVIS_DATA: IRecommendation = {
  ...mapBoilerHealthToJarvisRecommendation(BOILER_HEALTH_INDEX),
  observation: [
    mapBoilerHealthToJarvisRecommendation(BOILER_HEALTH_INDEX).observation,
    BOILER_HEALTH_TIMELINE.summary.headline,
    BOILER_HEALTH_TIMELINE.trend.interpretation,
  ].join(" "),
};

export const FEEDWATER_DASHBOARD = mapFeedwaterToDashboardSummary(FEEDWATER_INTELLIGENCE);
export const STEAM_DASHBOARD = mapSteamToDashboardSummary(STEAM_INTELLIGENCE);
export const WATER_TREATMENT_DASHBOARD = mapWaterTreatmentToDashboardSummary(
  WATER_TREATMENT_INTELLIGENCE
);

export const ENGINEERING_SIGNALS = BOILER_HEALTH_INDEX.signals;
