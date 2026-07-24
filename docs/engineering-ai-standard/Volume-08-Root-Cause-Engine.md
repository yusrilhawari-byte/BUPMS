# Volume 08 — Root Cause Engine

**Standard:** EAS-1.0 · **Export:** [AI_ROOT_CAUSE_REGISTRY.csv](./AI_ROOT_CAUSE_REGISTRY.csv)

---

## Root Cause Engine Architecture

Source: `shared/root-cause-reasoning/` — 9 registry rules + hypothesis engine.

Components:

| Component | Path | Role |
| --- | --- | --- |
| Registry | `registry.ts` | 9 problem-type rules |
| Hypothesis engine | `hypothesis.engine.ts` | Generate ranked hypotheses |
| Confidence | `confidence.ts` | Evidence-weighted scoring |
| Verification | `verification.ts` | Post-action validation |
| Validator | `engineering-verification/root-cause.validator.ts` | Post-monitoring check |

---

## Fishbone Philosophy

Root cause analysis follows Ishikawa (fishbone) categories mapped to BUPMS disciplines:

| Category | Discipline | Example Causes |
| --- | --- | --- |
| Combustion | combustion | Excess air, burner degradation, AFR out of range |
| Heat Transfer | combustion / heat-transfer | Scaling, fouling, stack loss |
| Water Chemistry | water-treatment | Softener failure, low CoC, high conductivity |
| Steam System | steam / feedwater | Leaks, trap failure, low condensate return |
| Measurement | fuel / instrumentation | Gas totalizer error, analyzer drift |
| Operations | operations | Load scheduling, turndown penalty |

---

## 5-Why Integration

Each root cause rule supports structured 5-Why drill-down:

```
Why is fuel consumption high?
  → Specific gas elevated
Why is specific gas elevated?
  → Combustion efficiency degraded
Why is combustion degraded?
  → Excess air + possible scaling
Why is scaling present?
  → Water hardness breakthrough
Why did hardness break through?
  → Softener resin exhaustion
Root Cause: Softener maintenance required → REC-WTR-TREAT
```

Documented in EKS Root-Cause.csv (40 entries) with runtime subset in RCA registry.

---

## Engineering Logic Tree

Decision trees link symptoms to root causes:

| Tree | Entry Condition | Root Cause | Action |
| --- | --- | --- | --- |
| DT-WTR-001 | Hardness breakthrough | Softener exhausted | REC-WTR-TREAT |
| DT-GAS-002 | Totalizer vs calc mismatch | Gas measurement error | REC-AFR-CAL |
| DT-O2-001 | O2 > 6% | Excess air | REC-BURN-TUNE |
| DT-STM-002 | Condensate return low | Recovery failure | REC-COND-REC |

---

## Root Cause Registry (9 Implemented)

| RCA ID | Title | Problem Type | Business Impact |
| --- | --- | --- | --- |
| RCA-FUEL-HIGH | Fuel Consumption High | fuel | fuel-cost |
| RCA-EFF-LOW | Boiler Efficiency Low | efficiency | fuel-efficiency |
| RCA-COND-HIGH | High Conductivity | water-chemistry | water-energy |
| RCA-HARD-HIGH | High Hardness | water-chemistry | reliability |
| RCA-STM-PRESS | Steam Pressure Low | steam | steam-availability |
| RCA-OXY-HIGH | High Oxygen | oxygen | corrosion |
| RCA-CHEM-HIGH | High Chemical Consumption | chemical | chemical |
| RCA-COND-LOW | Low Condensate Return | condensate | water-cost |
| RCA-GAS-MEAS | Gas Measurement Error | fuel | fuel-cost |

Full export: [AI_ROOT_CAUSE_REGISTRY.csv](./AI_ROOT_CAUSE_REGISTRY.csv)

---

## Failure Propagation Link

Root cause rules align with DTS-1.0 Failure-Propagation.csv chains:

```
Softener Failure → Feedwater Quality → Scaling → Heat Transfer → Stack Temp → Fuel → Executive KPI
```

RCA-HARD-HIGH activates at the hardness breakthrough node in this chain.
