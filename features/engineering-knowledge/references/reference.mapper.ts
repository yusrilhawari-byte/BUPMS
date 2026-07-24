import type {
  KnowledgeReference,
  ReferenceCategory,
} from "@/features/engineering-knowledge/types/knowledge.types";
import { REFERENCE_CATEGORY_LABELS } from "@/features/engineering-knowledge/constants/knowledge-config";

/** Creates a structured knowledge reference. */
export function createReference(
  category: ReferenceCategory,
  identifier: string,
  title?: string
): KnowledgeReference {
  return {
    category,
    title: title ?? REFERENCE_CATEGORY_LABELS[category],
    identifier,
  };
}

/** Maps plain string references to structured KnowledgeReference. */
export function mapStringReferences(
  refs: string[],
  defaultCategory: ReferenceCategory = "BEST_PRACTICE"
): KnowledgeReference[] {
  return refs.map((ref) => {
    const category = inferReferenceCategory(ref);
    return createReference(category ?? defaultCategory, ref, ref);
  });
}

/** Infers reference category from identifier string. */
export function inferReferenceCategory(ref: string): ReferenceCategory | null {
  const upper = ref.toUpperCase();

  if (upper.includes("ASME")) return "ASME";
  if (upper.includes("ISO 50001") || upper.includes("ISO_50001")) return "ISO_50001";
  if (upper.includes("ISO 50002") || upper.includes("ISO_50002")) return "ISO_50002";
  if (upper.includes("MANUAL") || upper.includes("OEM")) return "OEM_MANUAL";
  if (upper.includes("SOP") || upper.includes("STANDARD") || upper.includes("COMPANY")) return "PLANT_SOP";
  if (upper.includes("KB-") || upper.includes("INTERNAL")) return "INTERNAL_EXPERIENCE";

  return null;
}

/** Formats a reference for display. */
export function formatReference(ref: KnowledgeReference): string {
  return `[${ref.category}] ${ref.identifier}`;
}

export const referenceMapper = {
  create: createReference,
  mapStrings: mapStringReferences,
  infer: inferReferenceCategory,
  format: formatReference,
};
