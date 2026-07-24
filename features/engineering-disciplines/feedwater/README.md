# Feedwater Intelligence

**Ticket:** BUPMS-020  
**Status:** Production-ready — permanent second engineering discipline  
**Template:** Reference implementation for all future engineering disciplines

## Discipline Philosophy

Feedwater Intelligence evaluates the complete feedwater path from makeup water to boiler entry. It consumes capability results only, publishes signals via the existing Signal Bus builder, and integrates with Boiler Health Index through discipline registration.

## Folder Structure

```
features/engineering-disciplines/feedwater/
├── index.ts                 # Orchestrator — runFeedwaterIntelligence()
├── types.ts                 # All contracts (AI, historian, twin, reporting)
├── metadata.ts              # Discipline metadata (cached)
├── registry.ts              # Capability weights + signal definitions
├── capability-runner.ts     # Runs all 8 capabilities (O(n))
├── normalizer.ts            # Normalizes capability results
├── scoring.ts               # Weighted discipline score
├── correlation.ts           # Internal engineering correlation rules
├── signals.ts               # Signal Bus publishing
├── executive-summary.ts     # Deterministic engineering summary
├── confidence.ts            # Multi-factor confidence aggregation
├── business-impact.ts       # Shared/business impact contracts
├── evidence.ts              # Executive evidence package
├── recommendation.ts        # Priority-ranked recommendations
├── readiness.ts             # AI / historian / digital twin metadata
├── map-to-health.ts         # Boiler Health discipline entry
├── map-to-dashboard.ts      # Mission Control contracts
├── map-to-workspace.ts      # Boiler Workspace contracts
├── map-to-drawer.ts         # Evidence Drawer contracts
├── README.md
└── capabilities/
    ├── feedwater-performance/
    ├── feedwater-pump/
    ├── deaerator-performance/
    ├── economizer-performance/
    ├── feedwater-temperature/
    ├── feedwater-pressure/
    ├── condensate-return/
    └── makeup-water-ratio/
```

## Responsibilities

| Module | Responsibility |
| --- | --- |
| `capability-runner` | Run 8 capabilities, no duplicated formulas |
| `normalizer` | Standardize capability output + root cause chain |
| `scoring` | Weighted Overall Feedwater Health Score (weights in registry only) |
| `correlation` | Deterministic internal engineering rules |
| `signals` | Publish 16 feedwater signals via Signal Bus builder |
| `executive-summary` | Deterministic engineering narrative |
| `confidence` | 6-factor confidence → Very High / High / Medium / Low / Unknown |
| `business-impact` | Fuel, steam, water, chemical, cost projections |
| `evidence` | Full executive evidence package |
| `recommendation` | Priority-ranked actions referencing findings |
| `readiness` | AI, historian, digital twin metadata contracts |
| `map-to-*` | Dashboard, workspace, health, drawer adapters |

## Capability Relationship Diagram

```mermaid
flowchart TB
  subgraph inputs [Plant Inputs]
    FW[Feedwater Flow / Temp / Pressure]
    PUMP[Pump Current / Freq / RPM]
    ECON[Economizer Temps / Effectiveness]
    DEA[Deaerator Temp / Pressure]
    COND[Condensate Return]
    MU[Makeup Water]
    STM[Steam Production / Boiler Load]
  end

  subgraph caps [8 Capabilities]
    FPI[feedwater-performance]
    PPI[feedwater-pump]
    DPI[deaerator-performance]
    EPI[economizer-performance]
    FTI[feedwater-temperature]
    PSI[feedwater-pressure]
    CRR[condensate-return]
    MWR[makeup-water-ratio]
  end

  inputs --> caps
  caps --> NORM[Normalizer]
  NORM --> SCORE[Engineering Score]
  SCORE --> CORR[Correlation]
  CORR --> SIG[Signals]
  SIG --> EV[Evidence]
  EV --> BI[Business Impact]
  BI --> REC[Recommendation]
  REC --> ES[Executive Summary]
  ES --> RESULT[FeedwaterIntelligenceResult]
```

## Feedwater Pipeline

```
Run Capabilities → Normalize → Score → Correlation → Signals → Evidence → Business Impact → Recommendation → Executive Summary → Confidence → FeedwaterIntelligenceResult
```

## Engineering Correlation Rules

| Rule | Condition | Finding |
| --- | --- | --- |
| Heat Recovery Loss | Temp Low + Economizer Low | heat-recovery-loss |
| Pump Fouling | Pressure Low + Pump Degraded | pump-fouling |
| Hydraulic Instability | Pump + Pressure degraded | feedwater-instability |
| Steam Loss | Condensate Low + Makeup High | steam-loss-risk |
| Poor Deaeration | Deaerator Temp + Pressure low | feedwater-conditioning-risk |
| Fuel Waste Risk | Temp Low + Makeup High | fuel-waste-risk |
| Heat Transfer Loss | Economizer + Temp low | heat-recovery-loss |
| Delivery Problem | Pump + Flow degraded | feedwater-flow-low |
| Makeup Dependency | Condensate + Temp low | makeup-water-high |

## Signal Flow

```
Capability Degradation → publishFeedwaterSignals() → buildEngineeringSignals() → EngineeringSignal[]
Correlation Tags → Additional signals (heat-recovery-loss, steam-loss-risk, etc.)
Overall Status → feedwater-healthy | feedwater-warning | feedwater-critical
```

## Business Impact Flow

```
Degraded Capabilities → Resource estimates (gas, steam, water, chemical)
                     → Daily / Monthly / Annual cost projections
                     → Potential saving opportunity
                     → BusinessImpactEstimate (shared/business contract)
```

## Boiler Health Integration

```
runBoilerHealthIndex()
  ├── runCombustionIntelligence()  — weight 0.6
  └── runFeedwaterIntelligence()   — weight 0.4
        → buildDisciplineScores()
        → aggregateBusinessImpact()
        → collectTopFindings()
        → priorityActions
        → combined signals
```

Registration only — no scoring logic redesign.

## Future Expansion Strategy

All future disciplines (Steam, Water Treatment, Energy, Emission) must:

1. Copy `feedwater/` folder structure exactly
2. Register in `engineering-disciplines/registry.ts`
3. Register weights in `engineering-health/registry.ts` and `boiler-health/registry.ts`
4. Add collector branch in `boiler-health/index.ts`
5. Expose via `map-to-dashboard`, `map-to-workspace`, `map-to-drawer`
6. Reuse `shared/business`, `shared/signals`, `shared/plant-model` contracts

No new architectural layers.

## Usage

```typescript
import { runFeedwaterIntelligence } from "@/features/engineering-disciplines/feedwater";

const result = runFeedwaterIntelligence({
  plantId: "plant-boiler-house-001",
  areaId: "feedwater-system",
  boilerId: "BLR-B-002",
  equipmentId: "BLR-B-002",
});
```

## Multi-Plant API

All public APIs accept: `plantId`, `areaId`, `boilerId`, `equipmentId`.

## Readiness Contracts

- **AI Ready:** `aiMetadata` (assumptions, formulaTrace, ruleTrace, confidenceBreakdown)
- **Historian Ready:** `historianMetadata` (snapshotId, timestamp, plantId, shift, operator)
- **Digital Twin Ready:** `digitalTwinMetadata` (assetContext, topologyPath)
- **Reporting Ready:** `FeedwaterIntelligenceResult` consumed directly — no adapters
- **Timeline Ready:** Compatible with health timeline via Boiler Health Index
