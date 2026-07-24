# Fleet Intelligence Engine

**BUPMS-024A** — Permanent Plant Intelligence layer. Aggregates multiple Boiler Intelligence results into one `FleetIntelligenceResult`.

Does **not** perform engineering calculations. Consumes deterministic boiler outputs only.

## 1. Folder Structure

```
shared/fleet-intelligence/
├── types.ts          # Contracts: FleetIntelligenceResult, FleetInput
├── metadata.ts       # Module metadata + platform readiness
├── registry.ts       # Ranking weights, fleet status, operating status rules
├── collector.ts      # Normalize fleet input and boiler snapshots
├── aggregation.ts    # Fleet efficiency aggregation
├── ranking.ts        # Registry-driven fleet boiler ranking
├── capacity.ts       # Capacity aggregation (consumed values only)
├── availability.ts   # Operating/standby/maintenance counts
├── risk.ts           # Fleet risk aggregation
├── opportunity.ts    # Fleet opportunity aggregation
├── health.ts         # Fleet health aggregation + boiler highlights
├── mapping.ts        # Mission Control, Workspace, Executive mapping
├── fleet-engine.ts   # runFleetIntelligence() orchestrator
├── query.ts          # Query API
├── index.ts          # Public exports
└── README.md
```

## 2. Responsibilities

| File | Responsibility |
|------|----------------|
| `types.ts` | `FleetIntelligenceResult`, `BoilerFleetEntry`, `FleetInput` |
| `metadata.ts` | Module identity, Historian/Planner/Fleet readiness |
| `registry.ts` | **ALL** ranking weights, status rules, thresholds, labels |
| `collector.ts` | Normalize boilers, production snapshots, operating status |
| `health.ts` | Aggregate health scores, find highlight boilers |
| `capacity.ts` | Sum capacity/production from consumed values |
| `availability.ts` | Fleet availability and boiler operating counts |
| `aggregation.ts` | Fleet efficiency average |
| `risk.ts` | Fleet risk level and highest risk boiler |
| `opportunity.ts` | Fleet opportunity summary |
| `ranking.ts` | Composite fleet ranking (8 factors) |
| `mapping.ts` | Mission Control, Workspace, Executive mappings |
| `fleet-engine.ts` | Full fleet pipeline orchestrator |
| `query.ts` | Cached query API |

## 3. Fleet Pipeline

```
Normalize Fleet Input
        ↓
Collect Boiler Results (per boiler entry)
        ↓
Aggregate Health
        ↓
Aggregate Capacity
        ↓
Aggregate Availability
        ↓
Aggregate Risks
        ↓
Aggregate Opportunities
        ↓
Aggregate Actions + Signals
        ↓
Generate Fleet Ranking (FLEET_RANKING_WEIGHTS)
        ↓
Resolve Fleet Status (FLEET_STATUS_REGISTRY)
        ↓
Generate Fleet Summary + Executive Narrative
        ↓
FleetIntelligenceResult
```

## 4. Aggregation Flow

Each boiler provides pre-computed results:

- `BoilerHealthResult`
- `OperationalPriorityResult`
- `EngineeringOpportunityResult`
- `ExecutiveDecisionCard`
- `SituationAwarenessResult`
- `RiskRadarResult`
- `ActionCenterResult`
- Optional `productionSnapshot` (consumed values only)

Fleet aggregates via sum/average/max — no discipline formulas.

## 5. Fleet Ranking

Eight registry weights:

| Factor | Weight |
|--------|--------|
| Health | 20% |
| Efficiency | 12% |
| Risk | 18% |
| Availability | 10% |
| Opportunity | 8% |
| Production | 12% |
| Business Impact | 10% |
| Priority | 10% |

## 6. Capacity Aggregation

Consumes:

- `productionSnapshot.currentSteamProduction`
- `productionSnapshot.productionCapacity`
- Plant registry asset capacity (parsed, not calculated)
- `fleetSteamDemand` or per-boiler `steamDemand`

Derives: fleet capacity, available capacity, reserve capacity, demand coverage.

## 7. Fleet Risk Flow

- Reads `RiskRadarResult.riskLevel` per boiler
- Fleet risk = highest risk level across fleet
- `highestRiskBoiler` = boiler with max risk level

## 8. Fleet Opportunity Flow

- Reads `EngineeringOpportunityResult` per boiler
- Sums opportunity queue sizes
- `highestOpportunityBoiler` = max opportunity status

## 9. Mission Control Mapping

`mapToMissionControl(result)`:

- Fleet Health Card
- Fleet Ranking
- Fleet Risk
- Fleet Capacity
- Production Overview

## 10. Boiler Workspace Mapping

`mapToBoilerWorkspace(result)`:

- Fleet Overview
- Boiler Comparison
- Boiler Ranking
- Fleet Action Queue

## 11. Executive Mapping

`mapToExecutive(result)`:

- Overall Plant Status
- Executive Summary
- Highest Fleet Risk / Opportunity
- Production Readiness

## 12. Query API

```typescript
import {
  runFleetIntelligence,
  getFleetHealth,
  getFleetRanking,
  getFleetRisk,
  getFleetOpportunities,
  getFleetCapacity,
  getBestBoiler,
  getWorstBoiler,
} from "@/shared/fleet-intelligence";

const result = runFleetIntelligence({
  plantId: "plant-boiler-house-001",
  plantName: "Boiler House",
  boilers: [boilerEntry1, boilerEntry2],
  fleetSteamDemand: 45.2,
});
```

## 13. Smoke Test

```bash
npx --yes tsx scripts/smoke-fleet-intelligence.mjs
```

## 14. Verification

| Criterion | Status |
|-----------|--------|
| No module modified | ✅ Foundation-only |
| No engineering calculations | ✅ Aggregation only |
| Registry driven | ✅ `registry.ts` |
| Deterministic | ✅ Same inputs → same output |
| Mission Control compatible | ✅ |
| Fleet Dashboard compatible | ✅ |
| Historian / Digital Twin ready | ✅ |
| TypeScript clean | ✅ `npx tsc --noEmit` |

## 15. Architecture Compliance

This module is the **single source of truth** for fleet intelligence. Future modules must consume `FleetIntelligenceResult` — no duplicated aggregation elsewhere.

## 16. Extension Guide

1. Add boilers to `FleetInput.boilers[]` with full decision stack per boiler.
2. Provide `productionSnapshot` for accurate capacity (optional — falls back to plant registry).
3. Extend `FLEET_STATUS_REGISTRY` for new fleet statuses.
4. Extend `FLEET_RANKING_WEIGHTS` for ranking adjustments.
5. Multi-plant: one `FleetIntelligenceResult` per plant.
