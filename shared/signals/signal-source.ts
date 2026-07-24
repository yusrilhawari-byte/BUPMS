/**
 * Engineering Signal source identifiers.
 */

export type SignalSourceType =
  | "capability"
  | "correlation"
  | "system"
  | "alarm"
  | "prediction"
  | "manual";

export type SignalSource = {
  id: string;
  type: SignalSourceType;
  title: string;
  version: string;
};

export const SIGNAL_SOURCES: Record<string, SignalSource> = {
  "capability-provider": {
    id: "capability-provider",
    type: "capability",
    title: "Engineering Capability Provider",
    version: "1.0",
  },
  "correlation-provider": {
    id: "correlation-provider",
    type: "correlation",
    title: "Engineering Correlation Provider",
    version: "1.0",
  },
  "system-provider": {
    id: "system-provider",
    type: "system",
    title: "BUPMS System Provider",
    version: "1.0",
  },
};

export function getSignalSource(sourceId: string): SignalSource | undefined {
  return SIGNAL_SOURCES[sourceId];
}
