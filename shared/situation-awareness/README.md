# Situation Awareness Engine

**BUPMS-023D** — Permanent operational situation layer per boiler. Interprets all existing deterministic decision outputs into ONE situation awareness snapshot.

Does **not** perform engineering calculations, scoring, or recommendation generation. Consumes existing outputs only.

## 1. Folder Structure

```
shared/situation-awareness/
├── types.ts          # Contracts: SituationAwarenessResult, attention areas
├── metadata.ts       # Module metadata + platform readiness flags
├── registry.ts       # Situation, awareness, stability, urgency rules
├── status.ts         # Overall situation determination
├── awareness.ts      # Awareness level determination
├── risk.ts           # Risk level interpretation
├── stability.ts      # Stability interpretation
├── urgency.ts        # Urgency + today/shift focus
├── attention.ts      # Attention areas + system classification
├── mapping.ts        # Normalization + Mission Control/Workspace/Fleet mapping
├── engine.ts         # runSituationAwareness() orchestrator
├── query.ts          # Query API
├── index.ts          # Public exports
└── README.md
```

## 2. File Responsibilities

| File | Responsibility |
|------|----------------|
| `types.ts` | `SituationAwarenessResult`, input/output contracts |
| `metadata.ts` | Module identity, AI/Historian/Planner/Fleet readiness |
| `registry.ts` | **ALL** situation, awareness, stability, urgency rules |
| `status.ts` | Registry-driven overall situation |
| `awareness.ts` | Registry-driven awareness level |
| `risk.ts` | Risk escalation from executive/ops/health/signals |
| `stability.ts` | Registry-driven stability level |
| `urgency.ts` | Registry-driven urgency + focus builders |
| `attention.ts` | Attention areas, system classification, monitoring |
| `mapping.ts` | Normalize inputs; downstream consumer mapping |
| `engine.ts` | Full interpretation pipeline orchestrator |
| `query.ts` | Cached query API |

## 3. Pipeline

```
Normalize Inputs
        ↓
Collect Executive Decision Card
        ↓
Collect Boiler Health
        ↓
Collect Operational Priority
        ↓
Collect Engineering Opportunity
        ↓
Collect Timeline
        ↓
Collect Forecast
        ↓
Collect Signals
        ↓
Determine Situation (SITUATION_RULE_REGISTRY)
        ↓
Determine Stability (STABILITY_RULE_REGISTRY)
        ↓
Determine Risk (RISK_LEVEL_MAP + escalation)
        ↓
Determine Urgency (URGENCY_RULE_REGISTRY)
        ↓
Determine Awareness (AWARENESS_LEVEL_REGISTRY)
        ↓
Build Attention Areas + System Classification
        ↓
SituationAwarenessResult
```

## 4. Situation Flow

| Situation | Trigger (Registry) |
|-----------|-------------------|
| Emergency | CRITICAL executive + CRITICAL operational + immediate action |
| Critical | CRITICAL executive status |
| High Risk | HIGH RISK executive/operational |
| Degrading | Declining/rapid-decline trend + degrading forecast |
| Recovering | Improving/recovered trend |
| Attention Required | ATTENTION/WARNING executive or operational |
| Stable With Opportunity | NORMAL/GOOD + stable trend + opportunity present |
| Stable | NORMAL/GOOD + stable conditions, no opportunity |

## 5. Mission Control Mapping

Use `mapToMissionControl(result)`:

| Output | Content |
|--------|---------|
| Situation Banner | situation, awarenessLevel, headline, risk, urgency |
| Attention Badge | attention count, level, top area |
| Today's Focus | todayFocus, shiftFocus |
| Shift Status | situation, stability, urgency, ready flag |

## 6. Workspace Mapping

Use `mapToBoilerWorkspace(result)`:

| Output | Content |
|--------|---------|
| Situation Card | situation, awareness, stability, risk, urgency, headline |
| Monitoring Area | recommendedMonitoring, keySignals, positiveSystems |
| Attention List | attention areas with severity and source |
| Today's Focus | todayFocus, shiftFocus, recommendedAttention |

Fleet: `mapToFleetOverview(results[])`.

## 7. Examples

**High Risk (BLR-B-002):**
- Situation: High Risk
- Awareness: HIGH
- Headline: *Boiler at high operational risk — Optimize Burner Combustion requires action.*
- Today Focus: Optimize burner combustion...
- Shift Focus: Immediate priority action

**Stable With Opportunity:**
- Situation: Stable With Opportunity
- Awareness: MEDIUM
- Monitoring: optimization opportunity progress

## 8. Query API

```typescript
import {
  runSituationAwareness,
  getSituation,
  getAttentionAreas,
  getCurrentRisk,
  getShiftFocus,
} from "@/shared/situation-awareness";

const result = runSituationAwareness({
  executiveDecisionCard,
  operationalPriority,
  engineeringOpportunity,
  boilerHealth,
  timeline,
  forecast,
  signals,
  crossDisciplineCorrelation,
});

getSituation(result);
getAttentionAreas(result);
getCurrentRisk(result);
getShiftFocus(result);
```

## 9. Extension Guide

1. **New situation types** — extend `SITUATION_RULE_REGISTRY`.
2. **Awareness thresholds** — modify `AWARENESS_LEVEL_REGISTRY`.
3. **Stability rules** — extend `STABILITY_RULE_REGISTRY`.
4. **Urgency mapping** — extend `URGENCY_RULE_REGISTRY`.
5. **Shift handover** — consume `shiftFocus` + `attentionArea`.
6. **Mobile app** — use `mapToMissionControl().situationBanner`.
7. **Alarm prioritization** — use `attentionArea` severity ordering.

Do **not** add engineering calculations to this module.

## 10. Verification

| Criterion | Status |
|-----------|--------|
| No module modified | ✅ Foundation-only |
| No calculations | ✅ Interpretation only |
| Registry driven | ✅ All rules in `registry.ts` |
| Deterministic | ✅ Same inputs → same output |
| Mission Control compatible | ✅ `mapToMissionControl()` |
| Workspace compatible | ✅ `mapToBoilerWorkspace()` |
| Fleet compatible | ✅ `mapToFleetOverview()` |
| TypeScript clean | ✅ `npx tsc --noEmit` |

## Smoke Test

```bash
npx --yes tsx scripts/smoke-situation-awareness.mjs
```

Pipeline: Full decision stack → Executive Card → **Situation Awareness**.
