/**
 * Engineering Signal categories.
 */

export const SIGNAL_CATEGORIES = [
  "performance",
  "efficiency",
  "combustion",
  "steam",
  "feedwater",
  "water-treatment",
  "gas",
  "energy",
  "alarm",
  "maintenance",
  "prediction",
  "health",
  "environment",
  "utility",
  "system",
] as const;

export type SignalCategory = (typeof SIGNAL_CATEGORIES)[number];

export const SIGNAL_CATEGORY_LABELS: Record<SignalCategory, string> = {
  performance: "Performance",
  efficiency: "Efficiency",
  combustion: "Combustion",
  steam: "Steam",
  feedwater: "Feedwater",
  "water-treatment": "Water Treatment",
  gas: "Gas",
  energy: "Energy",
  alarm: "Alarm",
  maintenance: "Maintenance",
  prediction: "Prediction",
  health: "Health",
  environment: "Environment",
  utility: "Utility",
  system: "System",
};
