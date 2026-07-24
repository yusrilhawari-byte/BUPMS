/**
 * Awareness level determination — registry driven.
 */

import { resolveAwarenessLevel } from "./registry";
import type {
  AwarenessLevel,
  OverallSituation,
  SituationRiskLevel,
  UrgencyLevel,
} from "./types";

export function determineAwarenessLevel(
  situation: OverallSituation,
  riskLevel: SituationRiskLevel,
  urgency: UrgencyLevel
): { level: AwarenessLevel; ruleId: string } {
  return resolveAwarenessLevel(situation, riskLevel, urgency);
}
