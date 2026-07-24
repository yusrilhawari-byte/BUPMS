# Recommendation Feedback Loop

**Sprint:** BACKLOG-011  
**Status:** Foundation — in-memory contracts and analytics only  
**Purpose:** Record recommendation execution status and engineering outcomes for continuous improvement

## Problem

BUPMS generates engineering recommendations across disciplines, but without a feedback loop the platform cannot measure:

- Whether recommendations were executed
- How long execution took
- Whether estimated benefits were realized
- Which actions are most effective over time

This module provides the **contract and in-memory foundation** for that loop — no database, no UI, no AI.

## Module Structure

```
shared/recommendation-feedback/
├── types.ts          # RecommendationFeedback contract
├── metadata.ts       # Historian / CMMS / ERP / AI capability flags
├── status.ts         # Lifecycle status definitions
├── effectiveness.ts  # Effectiveness classification
├── lifecycle.ts      # Deterministic state machine transitions
├── feedback.ts       # Record builders and mutators
├── registry.ts       # In-memory feedback store
├── analytics.ts      # Aggregation analytics API
├── mapping.ts        # Recommendation → feedback + Mission Control buckets
├── index.ts          # Public exports
└── README.md
```

## Architecture

```
EngineeringRecommendation (shared/recommendations)
        ↓
mapping.ts → RecommendationFeedback (status: generated)
        ↓
registry.ts → In-memory store (future: historian / CMMS / ERP)
        ↓
Lifecycle transitions (lifecycle.ts)
        ↓
analytics.ts → Completion rate, effectiveness, benefit realization
        ↓
mapping.ts → Mission Control feedback view (future UI)
```

**No duplicated business estimation.** Benefit and cost fields reuse `shared/business` contracts (`SavingProjection`, `CostProjection`, `BusinessImpactEstimate`).

## RecommendationFeedback Contract

| Field | Description |
| --- | --- |
| `recommendationId` | Source recommendation from merger or discipline |
| `equipmentId` | Target equipment |
| `discipline` | Engineering discipline |
| `status` | Lifecycle status |
| `executionDate` | When action was or will be executed |
| `completedBy` | Operator or engineer identifier |
| `estimatedBenefit` | `SavingProjection` from recommendation |
| `actualBenefit` | Measured saving after execution |
| `estimatedCost` | `CostProjection` for execution |
| `actualCost` | Actual execution cost |
| `estimatedDuration` | Planned duration (e.g. `"2h"`, `"45m"`) |
| `actualDuration` | Actual duration |
| `engineeringResult` | KPI improvement outcome |
| `businessResult` | Business impact outcome |
| `effectiveness` | Classified effectiveness level |
| `notes` | Free-text engineering notes |

## Lifecycle

```
Generated → Accepted → Planned → Scheduled → Executing → Completed → Verified
                ↓           ↓          ↓           ↓           ↓
             Rejected    Rejected   Rejected    Rejected    Rejected
                ↓
             Expired (from Generated, Accepted, Planned, Scheduled)
```

| Status | Meaning |
| --- | --- |
| Generated | Recommendation issued, awaiting acceptance |
| Accepted | Engineering team acknowledged |
| Planned | Added to maintenance or operations plan |
| Scheduled | Date assigned |
| Executing | Work in progress |
| Completed | Action finished, pending verification |
| Verified | Outcome confirmed against KPIs |
| Rejected | Declined or not applicable |
| Expired | No longer actionable |

## Effectiveness Levels

`unknown` · `very-low` · `low` · `medium` · `high` · `very-high`

Classified from recorded estimated vs actual benefit ratios — metadata scoring only, no AI.

## Analytics API

```typescript
import {
  calculateCompletionRate,
  calculateAverageExecutionTime,
  calculateRecommendationEffectiveness,
  calculateBusinessBenefit,
  calculateEngineeringBenefit,
  calculateFeedbackAnalytics,
} from "@/shared/recommendation-feedback";
```

| Function | Purpose |
| --- | --- |
| `calculateCompletionRate()` | Completed / actionable records |
| `calculateAverageExecutionTime()` | Mean actual duration in minutes |
| `calculateRecommendationEffectiveness()` | Effectiveness distribution and average score |
| `calculateBusinessBenefit()` | Estimated vs actual benefit totals |
| `calculateEngineeringBenefit()` | Engineering improvement rate |
| `calculateFeedbackAnalytics()` | Full executive snapshot |

## Mission Control Mapping (Future)

`mapToMissionControlFeedback()` produces:

- **Completed Actions**
- **Pending Actions**
- **Rejected Actions**
- **Delayed Actions** (past scheduled date, not completed)
- **Most Effective Actions** (top 5 by effectiveness)

No Mission Control UI changes in this sprint.

## Future Metadata

Each feedback record carries capability flags:

| Flag | Future Consumer |
| --- | --- |
| `historianReady` | Time-series outcome correlation |
| `plannerReady` | Maintenance planner scheduling |
| `workOrderReady` | Work order creation |
| `cmmsReady` | CMMS close-out sync |
| `erpReady` | ERP cost and benefit posting |
| `aiLearningReady` | Learning AI training data export |

## Future AI Learning

- Export verified feedback records as labeled training data
- Pair recommendation text + estimated benefit with actual outcome
- Use effectiveness classification as supervised label

## Future Planner

- Transition `accepted` → `planned` → `scheduled` via planner API
- Attach `executionDate` and `estimatedDuration` from maintenance windows

## Future CMMS

- Sync `executing` and `completed` status from work order close-out
- Map `completedBy` to technician ID

## Future ERP

- Post `actualCost` and `actualBenefit` to cost centers
- Reconcile against `estimatedBenefit` for ROI reporting

## Future Executive Dashboard

- `calculateFeedbackAnalytics()` feeds executive KPI tiles
- Completion rate, benefit realization, most effective actions

## Integration Boundaries

| System | Status |
| --- | --- |
| `shared/recommendations/` | Read-only mapping from `EngineeringRecommendation` |
| `shared/business/` | Reuses benefit/cost contracts |
| Boiler Health | No changes |
| Mission Control UI | No changes |
| Signal Bus | No changes |
| Database | Not implemented — in-memory registry only |

## Usage

```typescript
import {
  registerFeedback,
  transitionFeedbackStatus,
  calculateFeedbackAnalytics,
  mapRecommendationToFeedback,
  mapToMissionControlFeedback,
} from "@/shared/recommendation-feedback";

// Seed from merged recommendation
const feedback = mapRecommendationToFeedback(recommendation);
registerFeedback({ ...feedback, status: "generated" });

// Lifecycle progression
const accepted = transitionFeedbackStatus(feedback, "accepted");

// Analytics
const analytics = calculateFeedbackAnalytics(getAllFeedback());

// Mission Control buckets (future)
const mcView = mapToMissionControlFeedback(getAllFeedback());
```

## Versioning

Foundation v1.0.0 — in-memory store, deterministic lifecycle, analytics interfaces.

Persistence layer (historian, CMMS, ERP) is a future sprint.
