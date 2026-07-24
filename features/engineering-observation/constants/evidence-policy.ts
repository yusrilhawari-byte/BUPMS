/**
 * Engineering Evidence Policy (APP-004L-R1)
 *
 * Evidence requirement is determined by observation classification,
 * not by collection method. Numeric process values are evidence themselves.
 */

export type ObservationClassification =
  | "NUMERIC_READING"
  | "VISUAL_CONDITION"
  | "STATUS"
  | "ABNORMAL_EVENT";

/** Explicit numeric-reading overrides (manual patrol values). */
const NUMERIC_READING_CODES = new Set([
  "SFT.SALT.LEVEL",
  "GAS.METER.TOTALIZER.VB",
  "SFT.HARDNESS",
  "BLR.WQ.COND",
  "BLR.WQ.TDS",
  "PI.HEADER.PRESS",
]);

const NUMERIC_DATA_TYPES = new Set([
  "number",
  "integer",
  "percentage",
  "calculated",
]);

const NUMERIC_CATEGORIES = new Set([
  "pressure",
  "temperature",
  "flow",
  "level",
  "water-quality",
  "combustion",
  "fuel",
  "steam",
  "electrical",
  "mechanical",
  "energy",
  "performance",
  "efficiency",
  "environment",
  "derived",
  "calculation",
]);

const VISUAL_CONDITION_PATTERNS = [
  /\bleak/i,
  /\bcorros/i,
  /\binsul/i,
  /\bcable/i,
  /\bsmoke/i,
  /\bsteam leak/i,
  /\bcrack/i,
  /\brust/i,
  /\bvibrat/i,
  /\bburn mark/i,
  /\bbroken gauge/i,
  /\bgauge broken/i,
  /\babnormal flame/i,
  /\bflame abnormal/i,
  /\babnormality/i,
  /\bvisual condition/i,
  /\bleakage/i,
];

const ABNORMAL_EVENT_PATTERNS = [
  /\btrip\b/i,
  /\balarm\b/i,
  /\binterlock/i,
  /\bemergency/i,
  /\bfailure/i,
  /\blockout/i,
  /\bshutdown/i,
  /\bunexpected shutdown/i,
];

const STATUS_PATTERNS = [
  /\brunning\b/i,
  /\bstopped\b/i,
  /\bstandby\b/i,
  /\bautomatic\b/i,
  /\bmanual\b/i,
  /\bopen\b/i,
  /\bclose\b/i,
  /\bhealthy\b/i,
];

export function classifyObservation(input: {
  variableCode: string;
  variableName: string;
  category?: string;
  dataType: string;
}): ObservationClassification {
  const haystack = `${input.variableCode} ${input.variableName}`;

  if (NUMERIC_READING_CODES.has(input.variableCode)) {
    return "NUMERIC_READING";
  }

  if (input.category === "alarm" || ABNORMAL_EVENT_PATTERNS.some((p) => p.test(haystack))) {
    return "ABNORMAL_EVENT";
  }

  if (VISUAL_CONDITION_PATTERNS.some((p) => p.test(haystack))) {
    return "VISUAL_CONDITION";
  }

  if (input.dataType === "text") {
    return "VISUAL_CONDITION";
  }

  if (input.category === "status") {
    return "STATUS";
  }

  if (input.dataType === "boolean") {
    return "STATUS";
  }

  if (input.dataType === "enum" && STATUS_PATTERNS.some((p) => p.test(haystack))) {
    return "STATUS";
  }

  if (input.dataType === "enum") {
    return "VISUAL_CONDITION";
  }

  if (NUMERIC_DATA_TYPES.has(input.dataType)) {
    return "NUMERIC_READING";
  }

  if (input.category && NUMERIC_CATEGORIES.has(input.category)) {
    return "NUMERIC_READING";
  }

  return "NUMERIC_READING";
}

export function isEvidenceRequiredForClassification(
  classification: ObservationClassification
): boolean {
  return classification === "VISUAL_CONDITION" || classification === "ABNORMAL_EVENT";
}

export function resolveEvidenceRequired(input: {
  variableCode: string;
  variableName: string;
  category?: string;
  dataType: string;
  observationClassification?: ObservationClassification;
}): boolean {
  const classification =
    input.observationClassification ?? classifyObservation(input);
  return isEvidenceRequiredForClassification(classification);
}
