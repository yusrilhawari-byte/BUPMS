import {
  mapTimelineToEvidenceTrend,
  runBoilerHealthTimeline,
} from "@/features/engineering-health/history";
import { BOILER_HEALTH_INDEX } from "./jarvis-data";

export const TREND_DATA = mapTimelineToEvidenceTrend(
  runBoilerHealthTimeline(BOILER_HEALTH_INDEX, { range: "7-days" })
);
