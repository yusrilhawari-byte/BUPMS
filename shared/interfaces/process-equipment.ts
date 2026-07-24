import type { HealthStatus } from "./common";

export interface IProcessEquipment {
  id: string;
  label: string;
  status: HealthStatus;
  metric: string;
}
