export type FlashTankPerformanceStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type FlashTankPerformanceThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<FlashTankPerformanceStatus, string>; };
export const FLASH_TANK_PERFORMANCE_THRESHOLDS: FlashTankPerformanceThresholds = {
  excellent: 90, healthy: 85, attention: 82, warning: 78, critical: 70,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
