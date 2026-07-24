# Volume 02 — Reasoning Chain

**Standard:** EAS-1.0 · **Export:** [AI_REASONING_REGISTRY.csv](./AI_REASONING_REGISTRY.csv)

---

## Reasoning Chain Definition

Every engineering conclusion in BUPMS follows this chain:

```
Observation → Evidence → Finding → Conclusion → Recommendation → Business Impact
```

| Link | Description | Implementation |
| --- | --- | --- |
| **Observation** | Raw input from operator, SCADA, lab | `engineering-observation/`, production-logsheet |
| **Evidence** | Validated data supporting a claim | `shared/explainability/evidence-chain.ts` |
| **Finding** | Multi-rule engineering diagnosis | `engineering-finding/` (15 templates) |
| **Conclusion** | Root cause hypothesis or correlation result | `root-cause-reasoning/`, `reasoning-graph/` |
| **Recommendation** | Actionable engineering response | `engineering-recommendation/` (20 templates) |
| **Business Impact** | Cost, fuel, CO₂, availability | `enterprise-intelligence/`, reasoning graph chains |

---

## Reasoning Graph (20 Nodes, 17 Edges, 2 Chains)

Source: `shared/reasoning-graph/registry.ts`

### Chain 1 — Hardness → Business Loss

```
Water Hardness (kpi-water-hardness)
  ↓ causes
Tube Scaling (finding-tube-scaling)
  ↓ causes
Heat Transfer Loss (finding-heat-transfer-loss)
  ↓ degrades
Boiler Efficiency (kpi-boiler-efficiency)
  ↓ influences
Specific Gas (kpi-specific-gas)
  ↓ causes
Fuel Cost (business-fuel-cost)
  ↓ produces
Business Loss (business-loss)
```

### Chain 2 — Condensate → Production Cost

```
Condensate Return (kpi-condensate-return)
  ↓ influences
Feedwater Temperature (kpi-feedwater-temperature)
  ↓ causes
Economizer Recovery Loss (finding-economizer-recovery-loss)
  ↓ causes
Fuel Increase (kpi-fuel-increase)
  ↓ produces
CO₂ Increase (finding-co2-increase)
  ↓ causes
Production Cost (business-production-cost)
```

---

## Finding Trigger Logic

Findings require rule combinations:

| Finding | Min Rules | Trigger Rules |
| --- | ---: | --- |
| FND-BOILER-FOUL | 2 | BLR-EFF-LOW + HT-STACK-HIGH |
| FND-COMB-DEG | 2 | BLR-EFF-LOW + HT-STACK-HIGH + COMB-XS-AIR |
| FND-POOR-WTR | 2 | WTR-COC-LOW + WTR-BD-HIGH |
| FND-ENG-DEG | 2 | ENG-DAILY-LOW + ENG-ENPI-POOR + ENG-FUEL-HIGH |
| FND-BURN-TUNE | 1 | COMB-XS-AIR / COMB-AFR-OUT / COMB-EFF-WARN |

Single-rule findings (minRulesToTrigger: 1) fire immediately when one rule activates.

---

## Node Types in Reasoning Graph

| nodeType | Count | Example |
| --- | ---: | --- |
| kpi | 6 | kpi-boiler-efficiency |
| finding | 4 | finding-tube-scaling |
| business-impact | 3 | business-fuel-cost |
| capability | 2 | capability-water-hardness |
| discipline | 4 | discipline-combustion |
| asset | 1 | asset-boiler |

Full registry: [AI_REASONING_REGISTRY.csv](./AI_REASONING_REGISTRY.csv) — 97 objects.
