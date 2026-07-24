# Volume 07 — Recommendation Engine

**Standard:** EAS-1.0 · **Export:** [AI_RECOMMENDATION_REGISTRY.csv](./AI_RECOMMENDATION_REGISTRY.csv)

---

## Recommendation Engine Architecture

Source: `features/engineering-recommendation/` — 20 seed recommendation templates.

Recommendations are generated from findings and ranked by:

- Default priority (CRITICAL / HIGH / MEDIUM / LOW)
- Confidence weight (0–100)
- Estimated saving percent
- Estimated cost and annual saving
- Shutdown requirement
- Required skill and difficulty

---

## Recommendation Priority Matrix

| Priority | Criteria | Examples |
| --- | --- | --- |
| **Safety-first** | Safety finding active | REC-PM-SCHED (FND-SAF-MARGIN) |
| **High ROI + High confidence** | Saving > 3%, confidence ≥ 75 | REC-BURN-TUNE, REC-COMB-OPT |
| **Medium ROI** | Saving 1–3%, confidence ≥ 65 | REC-BD-OPT, REC-COND-REC |
| **Low / deferred** | Saving < 1%, no urgency | REC-INSUL-IMP |

---

## Priority Dimensions

| Dimension | Weight | Description |
| --- | --- | --- |
| **Cost** | High | Estimated implementation cost vs annual saving |
| **Saving** | High | Fuel %, energy kWh, cost saving |
| **Safety** | Override | Safety findings always rank first |
| **Availability** | Medium | Shutdown required vs online action |
| **Reliability** | Medium | Risk if ignored — tube failure, trip |

---

## Recommendation Registry (20)

| Code | Title | Priority | Saving % | Annual Saving |
| --- | --- | --- | ---: | ---: |
| REC-BURN-TUNE | Burner Tuning | HIGH | 4% | 40,000 |
| REC-TUBE-CLEAN | Boiler Tube Cleaning | HIGH | 3% | 30,000 |
| REC-COMB-OPT | Combustion Optimization | HIGH | 4.5% | 45,000 |
| REC-HEAT-REC | Heat Recovery Optimization | MEDIUM | 3% | 30,000 |
| REC-STACK-TEMP | Stack Temperature Investigation | HIGH | 2.5% | 25,000 |
| REC-OPS-PARAM | Operational Parameter Optimization | MEDIUM | 3% | 30,000 |
| REC-BD-OPT | Blowdown Optimization | MEDIUM | 1% | 10,000 |
| REC-PM-SCHED | Preventive Maintenance Scheduling | HIGH | 2% | 30,000 |

Each recommendation maps to finding codes and knowledge references (KB-REC-*).

Full export: [AI_RECOMMENDATION_REGISTRY.csv](./AI_RECOMMENDATION_REGISTRY.csv)

---

## Benefit Template Structure

Each recommendation includes `benefitTemplate`:

```typescript
{
  fuelSavingPercent?: number;
  co2Reduction?: number;        // kg/year
  energySavingKwh?: number;
  costSaving?: number;          // annual
  steamImprovementPercent?: number;
  reliabilityImprovement?: string;
}
```

Used by decision engine ROI calculation and executive dashboard widgets.

---

## Action Plan

Every recommendation includes:

- `actionPlanSteps[]` — ordered engineering steps
- `actionPlanDuration` — estimated execution time
- `requiredSkill` — discipline requirement
- `shutdownRequired` — outage dependency
- `riskIfIgnored` — consequence statement

These feed work order generation (`engineering-work-order/`) and action center ranking.
