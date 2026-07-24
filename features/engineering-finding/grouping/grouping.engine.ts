import type { TriggeredRule } from "@/features/engineering-rule/types/rule.types";
import type {
  EngineeringFinding,
  FindingTemplate,
} from "@/features/engineering-finding/types/finding.types";
import {
  buildFindingFromRule,
  buildFindingFromTemplate,
} from "@/features/engineering-finding/builders/finding.builder";
import { findingRegistry } from "@/features/engineering-finding/registry/finding-registry";

export type GroupingResult = {
  findings: EngineeringFinding[];
  groupedRuleCodes: Set<string>;
};

/**
 * Groups related triggered rules into consolidated findings using registry templates.
 * Unmatched rules become standalone findings.
 */
export function groupTriggeredRules(triggeredRules: TriggeredRule[]): GroupingResult {
  const findings: EngineeringFinding[] = [];
  const groupedRuleCodes = new Set<string>();
  const templates = findingRegistry.list();

  for (const template of templates) {
    const matched = triggeredRules.filter((rule) =>
      template.ruleCodes.includes(rule.ruleCode)
    );

    if (matched.length >= template.minRulesToTrigger) {
      findings.push(buildFindingFromTemplate(template, matched));
      matched.forEach((rule) => groupedRuleCodes.add(rule.ruleCode));
    }
  }

  for (const rule of triggeredRules) {
    if (!groupedRuleCodes.has(rule.ruleCode)) {
      findings.push(buildFindingFromRule(rule));
      groupedRuleCodes.add(rule.ruleCode);
    }
  }

  return { findings, groupedRuleCodes };
}

/** Groups rules by a specific template. */
export function groupByTemplate(
  template: FindingTemplate,
  triggeredRules: TriggeredRule[]
): EngineeringFinding | null {
  const matched = triggeredRules.filter((rule) =>
    template.ruleCodes.includes(rule.ruleCode)
  );

  if (matched.length < template.minRulesToTrigger) return null;

  return buildFindingFromTemplate(template, matched);
}

export const groupingEngine = {
  name: "grouping-engine",
  group: groupTriggeredRules,
};
