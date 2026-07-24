/**
 * Engineering connection model.
 * Represents physical or logical links between assets.
 */

import type { ConnectionType, FlowDirection } from "./connection-type";

export type PlantConnection = {
  id: string;
  source: string;
  target: string;
  connectionType: ConnectionType;
  medium: string;
  direction: FlowDirection;
  description: string;
};
