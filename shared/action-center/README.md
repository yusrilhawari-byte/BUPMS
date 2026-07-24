# Action Center Engine

**BUPMS-023F** — Permanent operational execution layer. Converts all deterministic engineering outputs into one unified actionable work queue.

Does **not** perform engineering calculations, health scoring, or business recalculation. Consumes existing outputs only.

## 1. Folder Structure

```
shared/action-center/
├── types.ts          # Contracts: ActionCenterResult, ActionCenterItem
├── metadata.ts       # Module metadata + CMMS/ERP/Planner readiness
├── registry.ts       # Rankings, merge groups, owners, windows, schedules
├── collector.ts      # Collect actions from all decision layers
├── deduplicator.ts   # Merge duplicate actions
├── ranking.ts        # Registry-weighted action ranking
├── owner.ts          # Owner assignment (registry + consumption)
├── schedule.ts       # Scheduling templates
├── window.ts         # Execution windows + timeline
├── mapping.ts        # Mission Control, Workspace, CMMS, Fleet mapping
├── engine.ts         # runActionCenter() orchestrator
├── query.ts          # Query API
├── index.ts          # Public exports
└── README.md
```

## 2. File Responsibilities

| File | Responsibility |
|------|----------------|
| `types.ts` | `ActionCenterResult`, `ActionCenterItem`, input/output contracts |
| `metadata.ts` | Module identity, CMMS/ERP/Historian/Planner readiness |
| `registry.ts` | **ALL** ranking weights, merge groups, owners, windows, types |
| `collector.ts` | Collect from Priority, Opportunity, Risk, Situation, Executive, Recommendations |
| `deduplicator.ts` | Registry-driven action merge |
| `ranking.ts` | Weighted rank score + queue splitting |
| `owner.ts` | Owner assignment and owner queue |
| `schedule.ts` | Schedule templates per action type |
| `window.ts` | Execution windows and action timeline |
| `mapping.ts` | Downstream consumer mappings |
| `engine.ts` | Full pipeline orchestrator |
| `query.ts` | Cached query API |

## 3. Pipeline

```
Normalize Inputs
        ↓
Collect Priority Actions
        ↓
Collect Opportunity Actions
        ↓
Collect Risk Radar Actions
        ↓
Collect Situation Actions
        ↓
Collect Executive Card Action
        ↓
Collect Timeline/Forecast Context
        ↓
Collect Recommendations
        ↓
Merge Actions (ACTION_MERGE_REGISTRY)
        ↓
Deduplicate
        ↓
Rank (ACTION_RANKING_WEIGHTS)
        ↓
Assign Owner (ACTION_OWNER_REGISTRY)
        ↓
Assign Execution Window (EXECUTION_WINDOW_REGISTRY)
        ↓
Build Executive Summary
        ↓
ActionCenterResult
```

## 4. Ranking Flow

Six weighted factors from `registry.ts`:

| Factor | Weight |
|--------|--------|
| Priority Score | 30% |
| Risk Score | 22% |
| Opportunity Score | 12% |
| Confidence | 12% |
| Business Impact | 14% |
| Urgency | 10% |

Actions sorted descending by `rankScore`.

## 5. Execution Flow

| Action Type | Typical Window |
|-------------|----------------|
| Immediate | Immediate |
| Today | Today |
| Next Shift | Next Shift |
| Planned | This Week |
| Monitoring | This Week |
| Optimization | Long Term |
| Inspection | This Week |
| Maintenance | Shutdown |
| Shutdown Preparation | Shutdown |

## 6. Mission Control Mapping

`mapToMissionControl(result)`:

| Output | Content |
|--------|---------|
| Top Actions | Top 10 ranked actions |
| Today's Actions | Immediate + Today queue |
| Owner Queue | Actions grouped by owner |
| Execution Queue | Window summary counts |
| Monitoring Queue | Monitoring actions |

## 7. Workspace Mapping

`mapToBoilerWorkspace(result)`:

| Output | Content |
|--------|---------|
| Operator Checklist | Today + next shift actions |
| Maintenance Queue | Maintenance + shutdown prep |
| Optimization Queue | Opportunity-derived actions |
| Engineering Queue | Priority + risk-radar actions |

## 8. CMMS Mapping

`mapToCmms(result)` — work order candidates:

- workOrderTitle, description, assignedTo, priority, scheduledWindow, discipline, evidence

## 9. Examples

**High Load (BLR-B-002):**
- Status: HIGH LOAD
- Top Action: Optimize Burner Combustion
- Today: 8+ actions | Monitoring: 6+ items
- Owner: Energy Engineer

## 10. Query API

```typescript
import {
  runActionCenter,
  getTopActions,
  getTodayActions,
  getMonitoringActions,
  getOwnerQueue,
  getActionTimeline,
} from "@/shared/action-center";

const result = runActionCenter({
  operationalPriority,
  engineeringOpportunity,
  riskRadar,
  situationAwareness,
  executiveDecisionCard,
  recommendationBundle,
  signals,
  timeline,
  forecast,
});
```

## 11. Extension Guide

1. **New merge groups** — add to `ACTION_MERGE_REGISTRY`.
2. **Ranking weights** — modify `ACTION_RANKING_WEIGHTS` only.
3. **Owner rules** — extend `ACTION_OWNER_REGISTRY`.
4. **CMMS integration** — consume `mapToCmms()` work orders.
5. **ERP integration** — consume `estimatedBusinessImpact`.
6. **Mobile app** — use `operatorChecklist` from workspace mapping.

## 12. Verification

| Criterion | Status |
|-----------|--------|
| No module modified | ✅ Foundation-only |
| No duplicated engineering logic | ✅ Consumes outputs |
| No duplicated business calculations | ✅ Summarizes existing estimates |
| Registry driven | ✅ All rules in `registry.ts` |
| Deterministic | ✅ Same inputs → same queue |
| Mission Control compatible | ✅ `mapToMissionControl()` |
| Workspace compatible | ✅ `mapToBoilerWorkspace()` |
| CMMS/ERP ready | ✅ `mapToCmms()` + planner metadata |
| TypeScript clean | ✅ `npx tsc --noEmit` |

## Smoke Test

```bash
npx --yes tsx scripts/smoke-action-center.mjs
```
