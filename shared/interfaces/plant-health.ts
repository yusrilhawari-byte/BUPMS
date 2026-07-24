import type { HealthStatus } from "./common";

export interface IPlantHealth {
  id: string;
  label: string;
  score: number;
  status: HealthStatus;
}
