import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import type {
  AdaptiveIntelligenceReport,
  AdaptiveProfile,
  AdaptiveSnapshot,
  AdaptiveWeight,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { buildAdaptiveSnapshot } from "@/features/engineering-adaptive-intelligence/builders/adaptive.builder";
import { buildAdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/builders/adaptive-report.builder";
import { generateAllProfiles } from "@/features/engineering-adaptive-intelligence/profile/adaptive-profile.builder";
import { learnAllPlantProfiles } from "@/features/engineering-adaptive-intelligence/plant-learning/plant-learning.engine";
import { learnAllRecommendations } from "@/features/engineering-adaptive-intelligence/recommendation-learning/recommendation-learning.engine";
import { learnAllDecisions } from "@/features/engineering-adaptive-intelligence/decision-learning/decision-learning.engine";
import { calculateAllAdaptiveWeights } from "@/features/engineering-adaptive-intelligence/weights/adaptive-weight.engine";
import { adaptiveRegistry } from "@/features/engineering-adaptive-intelligence/registry/adaptive-registry";
import { validateKnowledgeReinjectionReportInput } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/**
 * Stateless adaptive intelligence service — consumes KnowledgeReinjectionReport only.
 */
export class AdaptiveIntelligenceService {
  buildAdaptiveIntelligence(
    report: KnowledgeReinjectionReport
  ): Result<AdaptiveSnapshot> {
    const validation = validateKnowledgeReinjectionReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid knowledge reinjection report.");
    }

    const snapshot = buildAdaptiveSnapshot(report);
    return ok(snapshot, "Adaptive intelligence snapshot built.");
  }

  buildAdaptiveIntelligenceReport(
    report: KnowledgeReinjectionReport
  ): Result<AdaptiveIntelligenceReport> {
    const validation = validateKnowledgeReinjectionReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid knowledge reinjection report.");
    }

    const adaptiveReport = buildAdaptiveIntelligenceReport(report);
    return ok(adaptiveReport, "Adaptive intelligence report built.");
  }

  learn(report: KnowledgeReinjectionReport): AdaptiveSnapshot {
    return buildAdaptiveSnapshot(report);
  }

  rank<T extends { learningDelta?: number; effectivenessScore?: number; rankScore?: number }>(
    items: T[]
  ): T[] {
    return [...items].sort((a, b) => {
      const scoreA = a.rankScore ?? a.effectivenessScore ?? (a.learningDelta ?? 0) * 100;
      const scoreB = b.rankScore ?? b.effectivenessScore ?? (b.learningDelta ?? 0) * 100;
      return scoreB - scoreA;
    });
  }

  calculateAdaptiveWeights(report: KnowledgeReinjectionReport): AdaptiveWeight[] {
    return calculateAllAdaptiveWeights(report, adaptiveRegistry.list());
  }

  generateProfiles(report: KnowledgeReinjectionReport): AdaptiveProfile[] {
    const registry = adaptiveRegistry.list();
    const plantProfiles = learnAllPlantProfiles(report, registry);
    const recommendationLearning = learnAllRecommendations(report, registry);
    const decisionLearning = learnAllDecisions(report, registry);
    return generateAllProfiles(
      report,
      registry,
      plantProfiles,
      recommendationLearning,
      decisionLearning
    );
  }

  summarize(report: KnowledgeReinjectionReport): string[] {
    const adaptiveReport = buildAdaptiveIntelligenceReport(report);
    return adaptiveReport.summary;
  }
}

export const adaptiveIntelligenceService = new AdaptiveIntelligenceService();

/** Convenience: build AdaptiveIntelligenceReport directly from KnowledgeReinjectionReport. */
export function buildAdaptiveIntelligenceReportFromReinjection(
  report: KnowledgeReinjectionReport
): Result<AdaptiveIntelligenceReport> {
  return adaptiveIntelligenceService.buildAdaptiveIntelligenceReport(report);
}
