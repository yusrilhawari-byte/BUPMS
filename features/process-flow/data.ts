import type { IProcessEquipment } from "@/shared/interfaces";

export const PROCESS_FLOW_DATA: IProcessEquipment[] = [
  {
    id: "raw-water",
    label: "Raw Water",
    status: "healthy",
    metric: "Conductivity 320 µS",
  },
  {
    id: "softener",
    label: "Softener",
    status: "warning",
    metric: "Regen in 1.8 h",
  },
  {
    id: "deaerator",
    label: "Deaerator",
    status: "healthy",
    metric: "O₂ 7 ppb",
  },
  {
    id: "boiler",
    label: "Boiler",
    status: "warning",
    metric: "Efficiency 87.2%",
  },
  {
    id: "steam-header",
    label: "Steam Header",
    status: "healthy",
    metric: "42.8 t/h",
  },
  {
    id: "production",
    label: "Production",
    status: "healthy",
    metric: "Demand met",
  },
  {
    id: "condensate",
    label: "Condensate Return",
    status: "critical",
    metric: "Return 78%",
  },
];
