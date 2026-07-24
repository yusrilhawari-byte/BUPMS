import type { IBoilerRanking } from "@/shared/interfaces";

import { BOILER_HEALTH_INDEX } from "./jarvis-data";

export const RANKING_DATA: IBoilerRanking[] = [
  { id: "boiler-a", name: "Boiler A", efficiency: 89.4, rank: 1 },
  { id: "boiler-c", name: "Boiler C", efficiency: 87.8, rank: 2 },
  {
    id: "boiler-b",
    name: "Boiler B",
    efficiency: BOILER_HEALTH_INDEX.overallHealthScore,
    rank: 3,
  },
];
