/**
 * Sustainability / ESG foundation interfaces.
 * Contracts only — no ESG module implementation.
 */

export type FuelImpact = {
  additionalConsumption: number;
  unit: string;
  period: "hourly" | "daily" | "annual";
  description: string;
};

export type CO2Impact = {
  additionalEmission: number;
  unit: string;
  period: "hourly" | "daily" | "annual";
  emissionFactor?: number;
  description: string;
};

export type WaterImpact = {
  additionalConsumption: number;
  unit: string;
  period: "hourly" | "daily" | "annual";
  description: string;
};

export type EmissionImpact = {
  type: "co2" | "nox" | "sox" | "particulate" | "other";
  additionalEmission: number;
  unit: string;
  period: "hourly" | "daily" | "annual";
  description: string;
};

export type SustainabilityImpact = {
  fuel?: FuelImpact;
  co2?: CO2Impact;
  water?: WaterImpact;
  emissions?: EmissionImpact[];
  summary: string;
  esgCategory?: "energy" | "emissions" | "water" | "waste";
};

export type SustainabilityProvider = {
  id: string;
  title: string;
  supportedCapabilityIds: string[];
  /** Future: returns sustainability impact analysis */
  provide?: (capabilityIds: string[]) => SustainabilityImpact | null;
};
