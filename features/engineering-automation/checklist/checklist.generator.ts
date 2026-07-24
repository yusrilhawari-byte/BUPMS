import { generateId } from "@/lib/core/utils/id";
import type { EngineeringWorkOrder } from "@/features/engineering-work-order/types/work-order.types";
import type {
  AutomationChecklist,
  AutomationTemplate,
  ChecklistItem,
} from "@/features/engineering-automation/types/automation.types";

/** Builds checklist items from template and work order verification steps. */
function mergeChecklistItems(
  template: AutomationTemplate,
  workOrder: EngineeringWorkOrder
): ChecklistItem[] {
  const items: ChecklistItem[] = [];
  let order = 1;

  for (const item of template.checklistTemplate) {
    items.push({
      id: generateId(),
      order: order++,
      description: item.description,
      required: item.required,
      category: item.category,
    });
  }

  for (const step of workOrder.verificationChecklist) {
    const exists = items.some((i) => i.description === step);
    if (!exists) {
      items.push({
        id: generateId(),
        order: order++,
        description: step,
        required: true,
        category: "verification",
      });
    }
  }

  for (const step of workOrder.executionSteps) {
    const exists = items.some((i) => i.description === step);
    if (!exists && items.length < 12) {
      items.push({
        id: generateId(),
        order: order++,
        description: step,
        required: false,
        category: "execution",
      });
    }
  }

  return items;
}

/** Generates a template-based checklist for an automation. */
export function generateChecklist(
  automationId: string,
  automationCode: string,
  template: AutomationTemplate,
  workOrder: EngineeringWorkOrder
): AutomationChecklist {
  return {
    id: generateId(),
    automationId,
    automationCode,
    templateCode: template.code,
    title: `${template.title} — Checklist`,
    items: mergeChecklistItems(template, workOrder),
  };
}

/** Generates checklists for multiple automations. */
export function generateChecklists(
  pairs: {
    automationId: string;
    automationCode: string;
    template: AutomationTemplate;
    workOrder: EngineeringWorkOrder;
  }[]
): AutomationChecklist[] {
  return pairs.map((pair) =>
    generateChecklist(
      pair.automationId,
      pair.automationCode,
      pair.template,
      pair.workOrder
    )
  );
}

/** Counts required checklist items. */
export function countRequiredItems(checklist: AutomationChecklist): number {
  return checklist.items.filter((i) => i.required).length;
}

export const checklistGenerator = {
  generate: generateChecklist,
  generateAll: generateChecklists,
  countRequired: countRequiredItems,
};
