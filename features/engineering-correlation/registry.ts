/**
 * Capability relationship registry.
 * Future capabilities register here — no engine modification required.
 */

export type CapabilityRegistryEntry = {
  id: string;
  title: string;
  relatedTo: string[];
};

export const CAPABILITY_REGISTRY: CapabilityRegistryEntry[] = [
  {
    id: "boiler-efficiency",
    title: "Boiler Efficiency",
    relatedTo: [
      "specific-gas",
      "feedwater",
      "combustion",
      "stack-temperature",
    ],
  },
  {
    id: "specific-gas",
    title: "Specific Gas Consumption",
    relatedTo: ["boiler-efficiency", "steam-load", "combustion"],
  },
  {
    id: "feedwater",
    title: "Feedwater Performance",
    relatedTo: ["boiler-efficiency", "blowdown", "water-treatment"],
  },
  {
    id: "combustion",
    title: "Combustion Performance",
    relatedTo: [
      "boiler-efficiency",
      "specific-gas",
      "stack-temperature",
      "excess-air",
    ],
  },
  {
    id: "stack-temperature",
    title: "Stack Temperature",
    relatedTo: ["boiler-efficiency", "combustion", "specific-gas"],
  },
  {
    id: "blowdown",
    title: "Blowdown Rate",
    relatedTo: ["feedwater", "boiler-efficiency", "water-treatment"],
  },
  {
    id: "condensate",
    title: "Condensate Return",
    relatedTo: ["feedwater", "steam-load", "boiler-efficiency"],
  },
  {
    id: "steam-load",
    title: "Steam Load",
    relatedTo: ["specific-gas", "boiler-efficiency"],
  },
  {
    id: "excess-air",
    title: "Excess Air",
    relatedTo: ["combustion", "specific-gas", "stack-temperature"],
  },
  {
    id: "water-treatment",
    title: "Water Treatment",
    relatedTo: ["feedwater", "blowdown"],
  },
];

export function getCapabilityRegistryEntry(
  capabilityId: string
): CapabilityRegistryEntry | undefined {
  return CAPABILITY_REGISTRY.find((entry) => entry.id === capabilityId);
}

export function getRelatedCapabilities(capabilityId: string): string[] {
  return getCapabilityRegistryEntry(capabilityId)?.relatedTo ?? [];
}

export function areCapabilitiesRelated(
  capabilityA: string,
  capabilityB: string
): boolean {
  const related = getRelatedCapabilities(capabilityA);
  return related.includes(capabilityB);
}
