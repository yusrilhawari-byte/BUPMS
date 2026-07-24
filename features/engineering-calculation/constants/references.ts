import type { EngineeringReference } from "@/features/engineering-calculation/types/calculation.types";

/** Human-readable labels for engineering references. */
export const REFERENCE_LABELS: Record<EngineeringReference, string> = {
  ASME: "ASME PTC 4 — Fired Steam Generators",
  ISO_50001: "ISO 50001 — Energy Management Systems",
  COMPANY_STANDARD: "BUPMS Company Engineering Standard",
  GENERIC_ENGINEERING: "Generic Engineering Practice",
};
