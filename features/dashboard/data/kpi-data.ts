import type { IKpiCard } from "@/shared/interfaces";

export const KPI_DATA: IKpiCard[] = [
  {
    id: "steam-production",
    label: "Steam Production",
    value: "42.8 t/h",
    comparison: {
      value: "+2.4%",
      direction: "up",
      isPositive: true,
    },
    sparkline: [39, 40, 41, 40, 42, 43, 42.8],
    status: "healthy",
  },
  {
    id: "boiler-efficiency",
    label: "Boiler Efficiency",
    value: "87.2%",
    comparison: {
      value: "-0.8%",
      direction: "down",
      isPositive: false,
    },
    sparkline: [88.5, 88.1, 87.9, 87.6, 87.4, 87.1, 87.2],
    status: "warning",
  },
  {
    id: "fuel-per-ton",
    label: "Fuel per Ton Steam",
    value: "62.4 kg/t",
    comparison: {
      value: "+1.1%",
      direction: "up",
      isPositive: false,
    },
    sparkline: [60.8, 61.2, 61.5, 61.9, 62.1, 62.3, 62.4],
    status: "warning",
  },
  {
    id: "feedwater-temp",
    label: "Feedwater Temperature",
    value: "104°C",
    comparison: {
      value: "+1.0°C",
      direction: "up",
      isPositive: true,
    },
    sparkline: [101, 102, 102, 103, 103, 104, 104],
    status: "healthy",
  },
  {
    id: "condensate-return",
    label: "Condensate Return",
    value: "78%",
    comparison: {
      value: "-2.0%",
      direction: "down",
      isPositive: false,
    },
    sparkline: [82, 81, 80, 79, 79, 78, 78],
    status: "critical",
  },
];
