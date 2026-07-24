export const WIDGET_REGISTRY = [
  { id: "enterprise-health", title: "Enterprise Health", category: "health", kpiId: "enterprise-health" },
  { id: "fleet-health", title: "Fleet Health", category: "health", kpiId: "fleet-health" },
  { id: "plant-health", title: "Overall Plant Health", category: "health", kpiId: "plant-health" },
  { id: "steam-production", title: "Steam Production", category: "energy", kpiId: null },
  { id: "fuel-consumption", title: "Fuel Consumption", category: "energy", kpiId: null },
  { id: "fuel-cost", title: "Fuel Cost", category: "business", kpiId: null },
  { id: "boiler-efficiency", title: "Boiler Efficiency", category: "operational", kpiId: null },
  { id: "availability", title: "Availability", category: "reliability", kpiId: null },
  { id: "reliability", title: "Reliability", category: "reliability", kpiId: null },
  { id: "safety", title: "Safety", category: "safety", kpiId: null },
  { id: "optimization", title: "Optimization Index", category: "engineering", kpiId: null },
  { id: "confidence", title: "Engineering Confidence", category: "engineering", kpiId: "confidence" },
] as const;
