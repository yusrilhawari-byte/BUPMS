# Cross Discipline Recommendation Merger

**Sprint:** BACKLOG-009  
**Status:** Foundation — deterministic merger only  
**Purpose:** Centralized executive action list from all engineering disciplines

## Problem

Each engineering discipline (Combustion, Feedwater, Steam) independently produces recommendations. Mission Control needs **one merged, prioritized, deduplicated executive action list** — not three separate streams.

## Module Structure

```
shared/recommendations/
├── recommendation.ts   # EngineeringRecommendation interface
├── priority.ts         # 9 priority levels + legacy mapping
├── impact.ts           # Business impact attachment (shared/business)
├── engineering-order.ts # Deterministic priority scoring engine
├── registry.ts         # Merge group definitions
├── deduplicator.ts     # Same-issue merge logic
├── mapping.ts          # Discipline bundle → EngineeringRecommendation
├── merger.ts           # Cross-discipline merge orchestrator
├── index.ts            # Public exports
└── README.md
```

## Recommendation Lifecycle

```
Discipline Intelligence Result
        ↓
DisciplineRecommendationBundle (mapping.ts)
        ↓
EngineeringRecommendation[] (per action)
        ↓
Deduplication (registry + deduplicator.ts)
        ↓
Ranking (engineering-order.ts)
        ↓
ExecutiveRecommendationList (merger.ts)
        ↓
Mission Control / Reports / Audit
```

## EngineeringRecommendation Contract

Every recommendation contains: `id`, `discipline`, `equipmentId`, `title`, `description`, `reason`, `severity`, `priority`, impact estimates, `executionCategory`, `estimatedDuration`, `relatedSignals`, `relatedEvidence`, `confidence`, plus AI-ready fields (`rankingScore`, `aiMetadata`, `historianMetadata`, `formulaTrace`).

## Priority Levels

| Level | Urgency |
| --- | --- |
| Immediate | Highest |
| Current Shift | |
| Today | |
| Next Shift | |
| This Week | |
| Maintenance | |
| Shutdown | |
| Observation | |
| Future Improvement | Lowest |

Legacy discipline priorities (`immediate`, `next-shift`, `next-maintenance`, `observation`, `future-improvement`) map automatically.

## Priority Scoring (Deterministic)

Ranking score (0–1000) from weighted factors:

| Factor | Weight |
| --- | --- |
| Safety risk | 25% |
| Engineering severity | 20% |
| Business impact | 20% |
| Production risk | 15% |
| Availability risk | 10% |
| Equipment health | 10% |
| + urgency bonus from execution category | |

No AI. Pure engineering rules.

## Merge Strategy

Registry-based deduplication groups similar actions:

| Merge Group | Example Inputs | Merged Output |
| --- | --- | --- |
| `optimize-combustion` | Reduce Excess Air, Optimize Burner | **Optimize Combustion** |
| `improve-feedwater-thermal` | Economizer, Feedwater Temperature | **Improve Feedwater Thermal Recovery** |
| `restore-condensate-system` | Condensate Return, Makeup Water | **Restore Condensate System Integrity** |
| `optimize-steam-delivery` | Header, Distribution, Demand | **Optimize Steam Delivery** |

## Business Impact

Reuses `shared/business` `BusinessImpactEstimate` contracts only. No duplicated estimation logic — attaches existing discipline impact summaries to recommendations.

## Usage

```typescript
import {
  mergeDisciplineRecommendations,
  mapToMissionControlActions,
  type DisciplineRecommendationBundle,
} from "@/shared/recommendations";

const bundles: DisciplineRecommendationBundle[] = [
  {
    disciplineId: "combustion",
    equipmentId: "BLR-B-002",
    priority: "immediate",
    primaryAction: "Reduce excess air to target band",
    secondaryActions: ["Optimize burner turndown"],
    rationale: "Elevated specific gas consumption",
    confidence: 82,
    businessImpact: combustionResult.businessImpactSummary,
    relatedSignals: ["specific-gas-warning"],
  },
  // feedwater, steam bundles...
];

const executive = mergeDisciplineRecommendations({
  equipmentId: "BLR-B-002",
  disciplines: bundles,
});

const missionControl = mapToMissionControlActions(executive);
// missionControl.topFive, .topOpportunity, .highestRisk, .immediate, .maintenance
```

## Mission Control Output

`ExecutiveRecommendationList` provides:

- **Top 5 Actions** — highest ranking score
- **Top Opportunity** — best cost/energy saving potential
- **Highest Risk** — safety or downtime risk
- **Immediate Actions** — immediate / current-shift / today
- **Maintenance Actions** — maintenance / shutdown / this-week

## Future Consumers

| Consumer | Usage |
| --- | --- |
| **Mission Control** | `mapToMissionControlActions()` |
| **Reporting** | `ExecutiveRecommendationList.allRecommendations` |
| **Audit** | Full recommendation trace with `mergedFrom` |
| **AI** | `aiMetadata`, `futureReasoning` contracts (empty) |
| **Historian** | `historianMetadata` per recommendation |
| **Planner** | `executionCategory`, `estimatedDuration` |
| **Digital Twin** | `relatedSignals`, equipment scope |

## Design Principles

- **No discipline changes** — consumes `DisciplineRecommendationBundle` adapters
- **No Boiler Health redesign** — optional future integration
- **No Signal Bus changes**
- **Registry-based** — merge groups in `registry.ts`
- **Deterministic** — same input → same output
- **Multi-plant ready** — `plantId`, `boilerId`, `equipmentId` on bundles

## Extension

1. Add merge group to `RECOMMENDATION_MERGE_REGISTRY`
2. Pass new discipline bundle shape via `DisciplineRecommendationBundle`
3. Call `mergeDisciplineRecommendations()` — no engine changes required
