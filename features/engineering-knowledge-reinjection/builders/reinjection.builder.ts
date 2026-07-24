import { generateId } from "@/lib/core/utils/id";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import { calibrateAllConfidence } from "@/features/engineering-knowledge-reinjection/confidence/confidence-calibration.engine";
import { calibrateAllDecisions } from "@/features/engineering-knowledge-reinjection/decision/decision-calibration.engine";
import { trackAllEvolution } from "@/features/engineering-knowledge-reinjection/evolution/knowledge-evolution.engine";
import {
  promoteAllKnowledge,
  rankPromotedKnowledge,
} from "@/features/engineering-knowledge-reinjection/promotion/knowledge-promotion.engine";
import { calibrateAllPredictions } from "@/features/engineering-knowledge-reinjection/prediction/prediction-calibration.engine";
import { calibrateAllRecommendations } from "@/features/engineering-knowledge-reinjection/recommendation/recommendation-calibration.engine";
import { retireAllKnowledge } from "@/features/engineering-knowledge-reinjection/retirement/knowledge-retirement.engine";
import { reinjectionRegistry } from "@/features/engineering-knowledge-reinjection/registry/reinjection-registry";
import type {
  ReinjectionAction,
  ReinjectionSnapshot,
  ReinjectionTemplate,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { createAllKnowledgeVersions } from "@/features/engineering-knowledge-reinjection/versioning/knowledge-version.engine";

/** Builds reinjection action log from snapshot results. */
function buildReinjectionActions(snapshot: Omit<ReinjectionSnapshot, "reinjectionActions">): ReinjectionAction[] {
  const actions: ReinjectionAction[] = [];
  const now = new Date().toISOString();

  for (const promoted of snapshot.promotedKnowledge) {
    actions.push({
      id: generateId(),
      actionType: "PROMOTE",
      templateCode: promoted.code,
      targetCode: promoted.engineeringCategory,
      description: promoted.promotionReason,
      timestamp: now,
      success: true,
    });
  }

  for (const retired of snapshot.retiredKnowledge) {
    actions.push({
      id: generateId(),
      actionType: "RETIRE",
      templateCode: retired.code,
      targetCode: retired.engineeringCategory,
      description: retired.retirementReason,
      timestamp: now,
      success: true,
    });
  }

  for (const update of snapshot.confidenceUpdates) {
    actions.push({
      id: generateId(),
      actionType: "CALIBRATE",
      templateCode: update.targetCode,
      targetCode: update.targetType,
      description: `Confidence ${update.previousConfidence} → ${update.newConfidence}`,
      timestamp: now,
      success: true,
    });
  }

  for (const version of snapshot.knowledgeVersions) {
    actions.push({
      id: generateId(),
      actionType: "VERSION",
      templateCode: version.knowledgeCode,
      targetCode: version.currentVersion,
      description: version.revisionReason,
      timestamp: now,
      success: true,
    });
  }

  for (const evolution of snapshot.evolutionHistory) {
    actions.push({
      id: generateId(),
      actionType: "EVOLVE",
      templateCode: evolution.knowledgeCode,
      targetCode: evolution.stage,
      description: `Trend: ${evolution.trend}, maturity: ${evolution.maturityScore}`,
      timestamp: now,
      success: true,
    });
  }

  return actions;
}

/** Builds a complete reinjection snapshot from feedback report. */
export function buildReinjectionSnapshot(
  report: FeedbackReport,
  templates?: ReinjectionTemplate[]
): ReinjectionSnapshot {
  const registry = templates ?? reinjectionRegistry.list();

  const promotedKnowledge = rankPromotedKnowledge(promoteAllKnowledge(report, registry));
  const retiredKnowledge = retireAllKnowledge(report, registry);
  const confidenceUpdates = calibrateAllConfidence(report, registry);
  const recommendationUpdates = calibrateAllRecommendations(report, registry);
  const predictionUpdates = calibrateAllPredictions(report, registry);
  const decisionUpdates = calibrateAllDecisions(report, registry);
  const knowledgeVersions = createAllKnowledgeVersions(report, registry);
  const evolutionHistory = trackAllEvolution(report, registry);

  const partialSnapshot = {
    promotedKnowledge,
    retiredKnowledge,
    confidenceUpdates,
    recommendationUpdates,
    predictionUpdates,
    decisionUpdates,
    knowledgeVersions,
    evolutionHistory,
  };

  const reinjectionActions = buildReinjectionActions(partialSnapshot);

  return {
    ...partialSnapshot,
    reinjectionActions,
  };
}

export const reinjectionBuilder = {
  build: buildReinjectionSnapshot,
};
