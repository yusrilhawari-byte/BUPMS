/**
 * Supported connection mediums and types.
 */

export const CONNECTION_TYPES = [
  "water",
  "steam",
  "gas",
  "condensate",
  "electrical",
  "signal",
  "control",
  "thermal-oil",
  "compressed-air",
  "future",
] as const;

export type ConnectionType = (typeof CONNECTION_TYPES)[number];

export const CONNECTION_TYPE_LABELS: Record<ConnectionType, string> = {
  water: "Water",
  steam: "Steam",
  gas: "Gas",
  condensate: "Condensate",
  electrical: "Electrical",
  signal: "Signal",
  control: "Control",
  "thermal-oil": "Thermal Oil",
  "compressed-air": "Compressed Air",
  future: "Future",
};

export type FlowDirection = "forward" | "reverse" | "bidirectional";
