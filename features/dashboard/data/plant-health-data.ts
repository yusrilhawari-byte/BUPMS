import {
  mapBoilerHealthToPlantHealthEntry,
  runBoilerHealthIndex,
} from "@/features/engineering-health/boiler-health";
import {
  enrichPlantHealthLabel,
  runBoilerHealthTimeline,
} from "@/features/engineering-health/history";
import type { IPlantHealth } from "@/shared/interfaces";

const BOILER_HEALTH = runBoilerHealthIndex({
  equipmentId: "BLR-B-002",
  boilerName: "Boiler B",
});

const BOILER_TIMELINE = runBoilerHealthTimeline(BOILER_HEALTH, {
  range: "7-days",
});

const baseBoilerHealth = mapBoilerHealthToPlantHealthEntry(BOILER_HEALTH);

export const PLANT_HEALTH_DATA: IPlantHealth[] = [
  { id: "overall", label: "Overall Plant", score: 86, status: "healthy" },
  {
    ...baseBoilerHealth,
    label: enrichPlantHealthLabel(baseBoilerHealth.label, BOILER_TIMELINE),
  },
  { id: "water", label: "Water Treatment", score: 91, status: "healthy" },
  { id: "emission", label: "Emission", score: 88, status: "healthy" },
  { id: "utility", label: "Utility", score: 79, status: "warning" },
];
