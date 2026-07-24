# Executive Decision Card Engine

**BUPMS-023C** — Single executive operational snapshot per boiler. Aggregates all existing engineering decision layers into ONE deterministic executive view.

Does **not** perform engineering calculations, health scoring, recommendation generation, or opportunity generation. Consumes existing deterministic outputs only.

## 1. Folder Structure

```
shared/executive-decision-card/
├── types.ts              # Contracts: ExecutiveDecisionCard, highlights
├── metadata.ts           # Module metadata + platform readiness flags
├── registry.ts           # Status rules, headline templates, summary sections
├── executive-status.ts   # Executive status + operational readiness
├── headline.ts           # ONE-sentence headline builder
├── summary.ts            # Deterministic narrative (max 200 words)
├── highlights.ts         # Top priority/opportunity/risk/root cause collector
├── owner.ts              # Consumes existing owner/window assignments
├── mapping.ts            # Normalization + Mission Control/Workspace mapping
├── executive-card.ts     # runExecutiveDecisionCard() orchestrator
├── query.ts              # Query API
├── index.ts              # Public exports
└── README.md
```

## 2. File Responsibilities

| File | Responsibility |
|------|----------------|
| `types.ts` | `ExecutiveDecisionCard`, `ExecutiveHighlight`, input/output contracts |
| `metadata.ts` | Module identity, AI/Historian/Planner/PDF readiness flags |
| `registry.ts` | **ALL** status rules, headline templates, summary sections, confidence weights |
| `executive-status.ts` | Registry-driven status derivation + operational readiness |
| `headline.ts` | ONE sentence headline from registry templates |
| `summary.ts` | Multi-section narrative, max 200 words |
| `highlights.ts` | Aggregates top items from all decision layers |
| `owner.ts` | Consumes owner/action from Priority + Opportunity — no new logic |
| `mapping.ts` | Normalize inputs; Mission Control + Boiler Workspace + Fleet Ranking |
| `executive-card.ts` | Full aggregation pipeline orchestrator |
| `query.ts` | Cached query API |

## 3. Executive Card Pipeline

```
Normalize Inputs
        ↓
Collect Boiler Health
        ↓
Collect Operational Priority
        ↓
Collect Engineering Opportunity
        ↓
Collect Root Cause
        ↓
Collect Timeline
        ↓
Collect Forecast
        ↓
Collect Business Impact
        ↓
Build Executive Headline
        ↓
Build Executive Summary
        ↓
Build Highlights
        ↓
ExecutiveDecisionCard
```

## 4. Headline Flow

1. Derive `overallStatus` from registry (`EXECUTIVE_STATUS_REGISTRY`).
2. Detect dominant factor: priority, opportunity, trend, risk, or stable.
3. Select template via `selectHeadlineTemplate()`.
4. Fill placeholders: `{topPriority}`, `{topOpportunity}`, `{trendLabel}`, `{healthScore}`, etc.
5. Return exactly ONE sentence.

**Examples:**

| Status | Headline |
|--------|----------|
| GOOD + opportunity | Boiler operating normally with Improve Condensate Recovery opportunity. |
| ATTENTION + trend | Boiler remains stable but declining trend requires attention. |
| CRITICAL | Boiler requires immediate attention — Optimize Burner Combustion. |

## 5. Summary Flow

1. Load sections from `SUMMARY_SECTION_REGISTRY` filtered by `overallStatus`.
2. Fill templates for: health, priority, opportunity, trend, forecast, business, action.
3. Join sections into single narrative.
4. Truncate to `MAX_SUMMARY_WORDS` (200).

## 6. Highlight Builder

| Highlight | Source |
|-----------|--------|
| Top Priority | `operationalPriority.topPriority.title` |
| Top Opportunity | `engineeringOpportunity.topOpportunity.title` |
| Top Risk | `operationalPriority.topRisk` or `boilerHealth.highestRisk` |
| Top Root Cause | `rootCauseReasoning.overallRootCause` |
| Top Business Impact | Health / Priority / Opportunity summaries |
| Top Action | Today actions → top priority → top opportunity |
| Top Owner | Consumed from Priority, then Opportunity |
| Confidence | Weighted from `CONFIDENCE_WEIGHTS` registry |

## 7. Mission Control Mapping

Use `mapToMissionControl(card)`:

| Card Type | Fields |
|-----------|--------|
| Plant Card | boilerName, overallStatus, healthScore, confidence, headline |
| Boiler Card | topPriority, topOpportunity, topRisk, action, owner, window |
| Fleet Ranking Card | equipmentId, status, healthScore, requiresAttention |
| Executive Card | Full headline, summary, highlights, business impact |

Multi-boiler: `mapToFleetRanking(cards[])`.

## 8. Boiler Workspace Mapping

Use `mapToBoilerWorkspace(card)`:

| Output | Content |
|--------|---------|
| Executive Overview | status, headline, health, trend, forecast, confidence |
| Summary Card | narrative, top priority/opportunity/risk/root cause, business |
| Today's Focus | action, owner, window, signals, recommendations, opportunities |

## 9. Query API

```typescript
import {
  runExecutiveDecisionCard,
  getExecutiveCard,
  getExecutiveHeadline,
  getExecutiveSummary,
  getHighlights,
} from "@/shared/executive-decision-card";

const card = runExecutiveDecisionCard({
  boilerHealth,
  operationalPriority,
  engineeringOpportunity,
  rootCauseReasoning,
  crossDisciplineCorrelation,
  timeline,
  forecast,
  recommendations,
  signals,
});

getExecutiveCard(card);
getExecutiveHeadline(card);
getExecutiveSummary(card);
getHighlights(card);
```

## 10. Executive Narrative Examples

**Normal + Opportunity:**
> Boiler B-002 health index is 78/100 (healthy). Largest optimization opportunity: Optimize Excess Air. Health trend: stable trend (stable). Forecast outlook: Stable forecast. Business impact: Estimated opportunity value across 9 opportunities. Today's focus: Tune excess air — assigned to Energy Engineer (This Week).

**Attention + Trend:**
> Boiler B-002 health index is 72/100 (attention). Top operational priority: Monitor Feedwater Conductivity. Health trend: declining trend (declining). Today's focus: Inspect feedwater system — assigned to Water Treatment (Today).

## 11. Future Extension Guide

1. **New status rules** — add to `EXECUTIVE_STATUS_REGISTRY`.
2. **New headline patterns** — add to `HEADLINE_TEMPLATE_REGISTRY`.
3. **Summary sections** — extend `SUMMARY_SECTION_REGISTRY`.
4. **PDF reports** — consume `ExecutiveDecisionCard` contract directly.
5. **Multi-plant** — use `mapToFleetRanking()` across boiler cards.
6. **AI executive assistant** — consume `aiMetadata.aggregationTrace` + `headline`.
7. **Historian** — persist `historianMetadata` snapshots.
8. **Morning meeting** — use `headline` + `highlights` + `recommendedTodayAction`.

Do **not** add engineering calculations to this module.

## 12. Success Criteria Verification

| Criterion | Status |
|-----------|--------|
| No engineering module modified | ✅ Foundation-only module |
| No Boiler Health modification | ✅ Consumes `BoilerHealthResult` |
| No Timeline/Forecast modification | ✅ Consumes optional timeline/forecast |
| No Priority modification | ✅ Consumes `OperationalPriorityResult` |
| No Opportunity modification | ✅ Consumes `EngineeringOpportunityResult` |
| Consumes existing outputs only | ✅ No calculations |
| Registry driven | ✅ Status/headline/summary in `registry.ts` |
| Mission Control compatible | ✅ `mapToMissionControl()` |
| Boiler Workspace compatible | ✅ `mapToBoilerWorkspace()` |
| Executive Dashboard compatible | ✅ Full card contract |
| AI / Historian / Planner / Digital Twin ready | ✅ Metadata contracts |
| TypeScript clean | ✅ `npx tsc --noEmit` |

## Smoke Test

```bash
npx --yes tsx scripts/smoke-executive-decision-card.mjs
```

Pipeline: Disciplines → Health → Timeline → Correlation → Root Cause → Priority → Opportunity → **Executive Decision Card**.
