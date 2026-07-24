# Volume 03 — Decision Engine

**Standard:** EAS-1.0 · **Export:** [AI_DECISION_TREE.csv](./AI_DECISION_TREE.csv)

---

## Decision Engine Architecture

Source: `features/engineering-decision/` — 25 decision strategy templates.

The decision engine ranks and authorizes engineering actions based on:

- Recommendation codes
- Priority and urgency weights
- ROI calculation
- Shutdown policy
- Minimum confidence threshold
- Minimum saving threshold

---

## Engineering Severity Levels

| Severity | Priority Code | Rule Examples | Decision Response |
| --- | --- | --- | --- |
| **Critical** | CRITICAL | SAF-MARGIN-LOW, BLR-LOAD-HIGH, SAF-HEALTH-CRIT | DEC-EMRG-SHUTDOWN, DEC-SAFETY-IMM |
| **High** | HIGH | BLR-EFF-LOW, HT-STACK-HIGH, STM-SFR-LOW | DEC-FUEL-SAVE, DEC-COMB-TUNE |
| **Medium** | MEDIUM | WTR-BD-HIGH, COMB-XS-AIR, ENG-FUEL-HIGH | DEC-COST-RED, DEC-BD-OPT |
| **Low** | LOW | HT-RECOVERY-OPP, BLR-LOAD-LOW | DEC-MONITOR, DEC-DEFER |
| **Informational** | INFO | Monitoring-only, no action required | DEC-MONITOR |

---

## Decision Strategies (25)

| Code | Strategy | Priority | Shutdown |
| --- | --- | --- | --- |
| DEC-EMRG-SHUTDOWN | EMERGENCY_SHUTDOWN | CRITICAL | Yes |
| DEC-SAFETY-IMM | IMMEDIATE_SAFETY | CRITICAL | No |
| DEC-PROD-PROT | PRODUCTION_PROTECTION | HIGH | No |
| DEC-ENERGY-OPT | ENERGY_OPTIMIZATION | HIGH | No |
| DEC-FUEL-SAVE | FUEL_SAVING | HIGH | No |
| DEC-COST-RED | COST_REDUCTION | MEDIUM | No |
| DEC-HEAT-REC | HEAT_RECOVERY | MEDIUM | Yes |
| DEC-ROI-APPROVE | ROI_APPROVAL | MEDIUM | No |
| DEC-DEFER | DEFER | LOW | No |
| DEC-ESCALATE | ESCALATE | CRITICAL | No |

Full list: seed-decisions.ts + [AI_REASONING_REGISTRY.csv](./AI_REASONING_REGISTRY.csv)

---

## Priority Logic

```
Decision Score = (urgencyWeight × severity) + (roiWeight × estimatedSaving) + confidenceBonus

Safety-critical decisions override cost-saving decisions regardless of ROI.

Shutdown-required decisions require outage window validation before authorization.
```

---

## Decision Tree Examples

| Tree ID | Condition | Action | Recommendation |
| --- | --- | --- | --- |
| DT-SAF-002 | Boiler Load > 100% | Reduce load immediately | DEC-EMRG-SHUTDOWN |
| DT-O2-001 | O2 > 6% | Check excess air damper | REC-BURN-TUNE |
| DT-GAS-001 | SFC High | Combustion tuning | REC-COMB-OPT |
| DT-EFF-001 | Efficiency Low + Stack high | Economizer clean | REC-ECO-CLEAN |
| DT-EXEC-001 | Fuel cost impact > threshold | ROI approval | DEC-ROI-APPROVE |

Full export: [AI_DECISION_TREE.csv](./AI_DECISION_TREE.csv) — 25 trees.

---

## Ranking Engine

`features/engineering-decision/` includes:

- ROI engine — net present value calculation
- Risk acceptance engine — safety vs cost tradeoff
- Ranking engine — multi-criteria sort
- Shutdown planner — outage window alignment

All decisions require `minConfidence` threshold before authorization.
