import type { BusinessImpactView, ExecutiveHeroView } from "@/features/experience/types/executive-view.types";
import type { DecisionCardView } from "@/features/experience/types/investigation.types";

export function mapHeroToDecisionCard(
  hero: ExecutiveHeroView,
  businessImpact?: BusinessImpactView
): DecisionCardView {
  return {
    greeting: hero.greeting,
    shiftLabel: hero.shiftLabel,
    plantStatus: hero.plantStatus,
    plantStatusLabel: hero.plantStatusLabel,
    whatHappened: hero.whatHappened,
    affectedEquipment: hero.affectedEquipment,
    probableCause: hero.probableCause,
    recommendedAction: hero.recommendedAction,
    potentialImpact: hero.potentialImpact,
    businessImpact: businessImpact
      ? `${businessImpact.productionRisk} · ${businessImpact.availabilityRisk}`
      : hero.potentialImpact,
    estimatedSaving: businessImpact?.expectedSaving ?? "—",
    priority: businessImpact?.priority ?? "Normal",
    investigateHref: hero.investigateHref,
    investigateLabel: hero.investigateLabel,
    metrics: hero.metrics,
  };
}
