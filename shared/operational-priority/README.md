# Operational Priority Engine

**BUPMS-023A** — Single source of truth for operational prioritization across the BUPMS platform. Converts engineering findings, recommendations, business impacts, risks, health scores, timeline trends, forecast results, confidence, and root causes into ONE deterministic operational priority queue.

Does **not** perform engineering calculations. Consumes existing engineering outputs only.

## 1. Folder Structure

```
shared/operational-priority/
├── types.ts              # Contracts: OperationalPriorityResult, queue items
├── metadata.ts           # Module metadata + platform readiness flags
├── registry.ts           # Weights, merge rules, owner matrix, action windows
├── priority-score.ts     # Weighted priority score calculation
├── business-priority.ts    # Business category evaluation
├── risk-priority.ts      # Risk and operational status derivation
├── owner.ts              # Deterministic owner assignment
├── action-window.ts      # Deterministic action window assignment
├── queue.ts              # Queue build, merge, split
├── mapping.ts            # Input normalization + downstream mapping
├── priority-engine.ts    # runOperationalPriority() orchestrator
├── query.ts              # Query API
├── index.ts              # Public exports
└── README.md
```

## 2. File Responsibilities

| File | Responsibility |
|------|----------------|
| `types.ts` | `OperationalPriorityResult`, `OperationalQueueItem`, input/output contracts |
| `metadata.ts` | Module identity, AI/Historian/Planner/CMMS readiness flags |
| `registry.ts` | **ALL** ranking weights, merge groups, owner rules, action window rules |
| `priority-score.ts` | 8-factor weighted score → P1–P6 priority level |
| `business-priority.ts` | Business category from `shared/business` impacts |
| `risk-priority.ts` | Risk levels and operational status (NORMAL → CRITICAL) |
| `owner.ts` | Owner assignment from registry matrix |
| `action-window.ts` | Action window from priority + risk |
| `queue.ts` | Collect, merge duplicates, rank, split by category |
| `mapping.ts` | Normalize inputs; Mission Control + Workspace mapping |
| `priority-engine.ts` | Full pipeline orchestrator |
| `query.ts` | Cached query API |

## 3. Priority Engine Pipeline

```
Normalize Inputs
        ↓
Collect Active Recommendations
        ↓
Collect Root Causes (recommended actions)
        ↓
Collect Cross-Discipline Correlation Findings
        ↓
Collect Risks (health + signals + root cause)
        ↓
Collect Business Impact (shared/business)
        ↓
Collect Timeline Trend
        ↓
Collect Forecast Severity
        ↓
Merge Duplicate Findings (OPERATIONAL_MERGE_REGISTRY)
        ↓
Rank Operational Priority (RANKING_FACTOR_WEIGHTS)
        ↓
Assign Owner (OWNER_ASSIGNMENT_REGISTRY)
        ↓
Assign Action Window (ACTION_WINDOW_REGISTRY)
        ↓
Generate Executive Summary
        ↓
OperationalPriorityResult
```

## 4. Ranking Flow

Eight weighted factors from `registry.ts` only:

| Factor | Weight |
|--------|--------|
| Engineering Risk | 22% |
| Business Impact | 20% |
| Confidence | 12% |
| Timeline Trend | 10% |
| Forecast Severity | 10% |
| Health Score (inverted) | 10% |
| Signal Severity | 8% |
| Supporting Disciplines | 8% |

Score → Priority Level:

| Score | Level | Label |
|-------|-------|-------|
| ≥ 85 | P1 | Immediate |
| ≥ 70 | P2 | Today |
| ≥ 55 | P3 | Next Shift |
| ≥ 40 | P4 | Next Maintenance |
| ≥ 25 | P5 | Observe |
| < 25 | P6 | Future Improvement |

## 5. Owner Assignment Matrix

| Owner | Triggers |
|-------|----------|
| Operator | P1 combustion/steam/feedwater — pressure, pump, valve |
| Shift Leader | P1/P2 instability, critical items |
| Maintenance | P3/P4 inspect, repair, cleaning |
| Instrumentation | Analyzer, transmitter, sensor, calibration |
| Water Treatment | water-treatment discipline — conductivity, hardness, blowdown |
| Reliability Engineer | Scaling, root cause, tube, efficiency |
| Energy Engineer | Fuel, efficiency, specific gas, combustion |
| Utility Supervisor | Default for unmatched P2/P3 |
| Plant Manager | P1 production, shutdown, safety |

Rules defined in `OWNER_ASSIGNMENT_REGISTRY`.

## 6. Action Window Matrix

| Priority | Risk | Window | Duration |
|----------|------|--------|----------|
| P1 | critical | Immediate | 30–60 min |
| P1 | high | Within 2 Hours | 1–2 hours |
| P2 | high/medium | Today | 2–4 hours |
| P3 | medium/low | Next Shift | 4–8 hours |
| P4 | medium | This Week | 1–2 days |
| P4 | high | Shutdown | Planned outage |
| P5 | low | Long Term | Ongoing monitoring |
| P6 | low | Long Term | Future project |

Rules defined in `ACTION_WINDOW_REGISTRY`.

## 7. Merge Strategy

Multiple recommendations pointing to the same engineering issue merge into ONE operational item via `OPERATIONAL_MERGE_REGISTRY`.

**Example:**

```
Combustion: Reduce Excess Air
+ Fuel Waste
+ Specific Gas High
        ↓
Optimize Burner Combustion
```

Six merge groups: burner combustion, feedwater stability, condensate recovery, water treatment, steam delivery, tube scaling.

## 8. Executive Summary Flow

Deterministic narrative from:
1. Top priority queue item title
2. Action window (Immediate vs Scheduled)
3. Recommended action text
4. Timeline trend (if declining)
5. Business impact severity
6. Confidence percentage

**Example:**

> Current operational priority is Feedwater instability. Immediate inspection of Feedwater Pump B is recommended because declining trend, high business impact, and high confidence were detected.

## 9. Mission Control Integration

`mapToMissionControl()` produces:

- Top Priority
- Top Opportunity
- Top Risk
- Immediate Action
- Priority Queue (top 10)
- Business Priority category
- Owner
- Confidence
- Operational Status

## 10. Boiler Workspace Integration

`mapToBoilerWorkspace()` produces:

- Operational Queue
- Action Cards
- Priority Timeline (Immediate → Today → Next Shift → Maintenance)
- Responsible Owner
- Evidence Link
- Executive Summary narrative

## 11. Query API

```typescript
import { runOperationalPriority } from "@/shared/operational-priority";

const result = runOperationalPriority({
  boilerHealth,
  recommendations,
  rootCauseReasoning,
  crossDisciplineCorrelation,
  timeline,
  signals: boilerHealth.signals,
});
```

| Function | Returns |
|----------|---------|
| `runOperationalPriority()` | Full `OperationalPriorityResult` |
| `getTopPriority()` | Highest-ranked queue item |
| `getPriorityQueue()` | Full ranked queue |
| `getImmediateActions()` | P1 / immediate category items |
| `getTodayActions()` | P2 / today category items |
| `getMaintenanceActions()` | P4 / maintenance category items |
| `getOwnerAssignments()` | Owner assignment list |

## 12. Future Extension Guide

1. **New merge group** — add entry to `OPERATIONAL_MERGE_REGISTRY`
2. **New owner rule** — add entry to `OWNER_ASSIGNMENT_REGISTRY`
3. **Adjust ranking** — modify `RANKING_FACTOR_WEIGHTS` in `registry.ts` only
4. **New business category** — extend `BUSINESS_CATEGORY_KEYWORDS`
5. **New input source** — add collector in `queue.ts`, wire in `priority-engine.ts`
6. **AI Planner** — consume `plannerMetadata` and `ownerAssignments`
7. **CMMS** — map `maintenanceActions` + `owner` + `targetWindow` to work orders

No engine logic changes required for registry extensions.

## 13. Success Criteria Verification

| Criterion | Status |
|-----------|--------|
| No engineering module modified | ✓ Foundation only |
| No scoring modified | ✓ Consumes outputs |
| Registry-driven weights | ✓ `registry.ts` |
| Duplicate merge | ✓ `OPERATIONAL_MERGE_REGISTRY` |
| Owner assignment deterministic | ✓ `OWNER_ASSIGNMENT_REGISTRY` |
| Action windows deterministic | ✓ `ACTION_WINDOW_REGISTRY` |
| Mission Control compatible | ✓ `mapToMissionControl()` |
| Boiler Workspace compatible | ✓ `mapToBoilerWorkspace()` |
| AI / Historian / Planner ready | ✓ Metadata contracts |
| `npx tsc --noEmit` | Run after implementation |

## Usage

```typescript
import { runBoilerHealthIndex } from "@/features/engineering-health/boiler-health";
import { runCrossDisciplineCorrelation } from "@/shared/cross-discipline-correlation";
import { runRootCauseReasoning } from "@/shared/root-cause-reasoning";
import { runOperationalPriority } from "@/shared/operational-priority";

const boilerHealth = runBoilerHealthIndex({ equipmentId: "BLR-B-002" });
const correlation = runCrossDisciplineCorrelation({ combustion, feedwater, steam, waterTreatment, boilerHealth });
const reasoning = runRootCauseReasoning({ combustion, feedwater, steam, waterTreatment, crossDisciplineCorrelation: correlation });

const priority = runOperationalPriority({
  boilerHealth,
  recommendations: reasoning.recommendedActions,
  rootCauseReasoning: reasoning,
  crossDisciplineCorrelation: correlation,
  timeline,
  signals: boilerHealth.signals,
});
```

## Operational Status

| Status | Condition |
|--------|-----------|
| CRITICAL | Health critical OR P1 + critical risk |
| HIGH RISK | Health warning OR critical/high risk |
| ATTENTION | Health attention |
| NORMAL | Healthy operations |

## Important

This module is the **SINGLE SOURCE OF TRUTH** for all operational prioritization. No other module may implement independent priority ranking logic.
