# Risk Radar Engine

**BUPMS-023E** — Permanent predictive operational risk layer. Interprets Timeline, Forecast, Situation, Signals, Root Cause, Cross Discipline, Operational Priority, and Executive Card to predict emerging engineering risks.

Does **not** perform engineering formulas, health scoring, or business recalculation. Consumes deterministic outputs only.

## 1. Folder Structure

```
shared/risk-radar/
├── types.ts          # Contracts: RiskRadarResult, EmergingRisk
├── metadata.ts       # Module metadata + platform readiness flags
├── registry.ts       # ALL thresholds, severity, probability, windows, owners
├── severity.ts       # Severity interpretation
├── probability.ts    # Probability + emerging score ranking
├── impact.ts         # Business impact from shared/business outputs
├── time-window.ts    # Time window + risk timeline
├── owner.ts          # Owner assignment (registry + priority consumption)
├── risk.ts           # Emerging risk collection + merge + monitoring
├── mapping.ts        # Normalization + Mission Control/Workspace/Fleet mapping
├── engine.ts         # runRiskRadar() orchestrator
├── query.ts          # Query API
├── index.ts          # Public exports
└── README.md
```

## 2. File Responsibilities

| File | Responsibility |
|------|----------------|
| `types.ts` | `RiskRadarResult`, `EmergingRisk`, input/output contracts |
| `metadata.ts` | Module identity, AI/Historian/Planner/Fleet readiness |
| `registry.ts` | **ALL** severity, probability, time window, pattern, owner rules |
| `severity.ts` | Registry-driven severity mapping and escalation |
| `probability.ts` | Registry-driven probability + weighted emerging score |
| `impact.ts` | Consumes `BusinessImpactEstimate` — no duplicate logic |
| `time-window.ts` | Registry-driven time windows + risk timeline |
| `owner.ts` | Registry owners + consumes priority assignments |
| `risk.ts` | Collect, merge, rank emerging risks from all layers |
| `mapping.ts` | Normalize; Mission Control, Workspace, Fleet mapping |
| `engine.ts` | Full risk radar pipeline orchestrator |
| `query.ts` | Cached query API |

## 3. Pipeline

```
Normalize Inputs
        ↓
Collect Executive Decision Card
        ↓
Collect Boiler Health
        ↓
Collect Timeline + Forecast
        ↓
Collect Situation Awareness
        ↓
Collect Operational Priority
        ↓
Collect Root Cause + Cross Discipline
        ↓
Collect Signals
        ↓
Apply Risk Pattern Registry
        ↓
Determine Severity (SEVERITY_MAPPING_REGISTRY)
        ↓
Determine Probability (PROBABILITY_RULE_REGISTRY)
        ↓
Determine Impact (shared/business outputs)
        ↓
Assign Owner (OWNER_REGISTRY + priority consumption)
        ↓
Build Monitoring + Timeline
        ↓
RiskRadarResult
```

## 4. Risk Flow

| Risk Level | Typical Trigger |
|------------|----------------|
| Critical | Critical severity + very-likely probability + Emergency/Critical situation |
| Very High | Critical severity + likely probability |
| High | High severity + likely probability + High Risk situation |
| Moderate | Medium severity + possible probability |
| Low | Low severity + possible probability |
| Minimal | Low severity + unlikely probability + Stable situation |

## 5. Registry

All thresholds live in `registry.ts`:

- `SEVERITY_MAPPING_REGISTRY` — source → radar severity
- `PROBABILITY_RULE_REGISTRY` — trend + forecast + situation → probability
- `TIME_WINDOW_REGISTRY` — priority + category + ops status → window
- `OVERALL_RISK_LEVEL_REGISTRY` — aggregate risk level
- `RISK_PATTERN_REGISTRY` — emerging risk pattern matching
- `OWNER_REGISTRY` — discipline/keyword → owner
- `EMERGING_SCORE_WEIGHTS` — ranking weights (severity, probability, confidence, trend, forecast)
- `MONITORING_TEMPLATE_REGISTRY` — monitoring item templates

## 6. Mission Control Mapping

Use `mapToMissionControl(result)`:

| Output | Content |
|--------|---------|
| Risk Radar Panel | riskLevel, overallRisk, emerging count, confidence |
| Highest Risk | title, severity, probability, window, owner, action |
| Emerging Risks | top 5 with scores |
| Risk Trend | timeline, forecast, probability |
| Risk Timeline | window-ordered risk entries |

## 7. Workspace Mapping

Use `mapToBoilerWorkspace(result)`:

| Output | Content |
|--------|---------|
| Risk Card | level, highest risk, severity, probability, narrative |
| Monitoring Queue | monitoring items with priority |
| Next Inspection | highest risk action + owner + window |
| Operator Checklist | top 5 risk actions |

Fleet: `mapToFleetRiskRanking(results[])`.

## 8. Examples

**High Risk (BLR-B-002):**
- Risk Level: Very High / Critical
- Highest: Optimize Burner Combustion
- Window: Today
- Emerging risks from priority, correlation, signals, timeline

## 9. Query API

```typescript
import {
  runRiskRadar,
  getHighestRisk,
  getEmergingRisks,
  getMonitoringItems,
  getRiskTimeline,
} from "@/shared/risk-radar";

const result = runRiskRadar({
  boilerHealth,
  timeline,
  forecast,
  situationAwareness,
  operationalPriority,
  engineeringOpportunity,
  crossDisciplineCorrelation,
  rootCauseReasoning,
  executiveDecisionCard,
  signals,
});

getHighestRisk(result);
getEmergingRisks(result);
getMonitoringItems(result);
getRiskTimeline(result);
```

## 10. Extension Guide

1. **New risk patterns** — add to `RISK_PATTERN_REGISTRY`.
2. **Severity thresholds** — extend `SEVERITY_MAPPING_REGISTRY`.
3. **Probability rules** — extend `PROBABILITY_RULE_REGISTRY`.
4. **Time windows** — extend `TIME_WINDOW_REGISTRY`.
5. **Shift risk briefing** — consume `topFiveRisks` + `riskTimeline`.
6. **Weekly risk review** — persist `historianMetadata` snapshots.
7. **AI assistant** — consume `aiMetadata.registryTrace`.

Do **not** add engineering calculations to this module.

## 11. Verification

| Criterion | Status |
|-----------|--------|
| No module modified | ✅ Foundation-only |
| No engineering calculations | ✅ Interpretation only |
| No duplicated business logic | ✅ Consumes shared/business |
| Registry driven | ✅ All rules in `registry.ts` |
| Deterministic | ✅ Same inputs → same output |
| Mission Control compatible | ✅ `mapToMissionControl()` |
| Workspace compatible | ✅ `mapToBoilerWorkspace()` |
| Fleet compatible | ✅ `mapToFleetRiskRanking()` |
| Historian / Digital Twin ready | ✅ Metadata contracts |
| TypeScript clean | ✅ `npx tsc --noEmit` |

## Smoke Test

```bash
npx --yes tsx scripts/smoke-risk-radar.mjs
```

Pipeline: Full decision stack → Situation Awareness → **Risk Radar**.
