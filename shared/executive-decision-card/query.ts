/**
 * Executive Decision Card query API.
 */

import { runExecutiveDecisionCard } from "./executive-card";
import type {
  ExecutiveDecisionCard,
  ExecutiveDecisionCardInput,
  ExecutiveHighlight,
} from "./types";

let lastCard: ExecutiveDecisionCard | null = null;

export function runExecutiveDecisionCardQuery(
  input: ExecutiveDecisionCardInput
): ExecutiveDecisionCard {
  const card = runExecutiveDecisionCard(input);
  lastCard = card;
  return card;
}

function requireCard(card?: ExecutiveDecisionCard): ExecutiveDecisionCard {
  const c = card ?? lastCard;
  if (!c) {
    throw new Error(
      "No executive decision card available. Call runExecutiveDecisionCard() first."
    );
  }
  return c;
}

export function getExecutiveCard(
  card?: ExecutiveDecisionCard
): ExecutiveDecisionCard {
  return requireCard(card);
}

export function getExecutiveHeadline(
  card?: ExecutiveDecisionCard
): string {
  return requireCard(card).headline;
}

export function getExecutiveSummary(
  card?: ExecutiveDecisionCard
): string {
  return requireCard(card).executiveSummary;
}

export function getHighlights(
  card?: ExecutiveDecisionCard
): ExecutiveHighlight {
  return requireCard(card).highlights;
}

export { runExecutiveDecisionCard };
