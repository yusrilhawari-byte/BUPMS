# Volume 05 — Root Cause Library

**Standard:** EKS-1.0 · **Export:** [Root-Cause.csv](./Root-Cause.csv)

---

## Purpose

For every abnormal condition, document possible causes with rank, type, and confidence.

---

## Abnormal Condition Catalog

### Stack Temperature High

| Rank | Cause | Type | RC ID |
| --- | --- | --- | --- |
| Primary | Economizer Fouling | Maintenance | RC-001 |
| Secondary | Scaling | Process | RC-002 |
| Secondary | Excess Air | Process | RC-003 |
| Secondary | Load Increase | Process | RC-004 |
| Secondary | Sensor Error | Instrumentation | RC-005 |

**Knowledge:** KB-HT-003, KN-DT-STACK-HIGH  
**Rule:** HT-STACK-HIGH  
**Recommendation:** REC-ECO-CLEAN, REC-STACK-TEMP

---

### Fuel Consumption High

| Cause | Registry ID |
| --- | --- |
| Excess Air | fuel-consumption-high |
| Burner Degradation | fuel-consumption-high |
| Tube Scaling | fuel-consumption-high |
| Steam Leakage | fuel-consumption-high |
| Poor Blowdown | fuel-consumption-high |

**Implemented:** `shared/root-cause-reasoning/registry.ts`

---

### Boiler Efficiency Low

| Cause | Evidence Required |
| --- | --- |
| Scale | water-hardness, boiler-efficiency |
| Poor Combustion | excess-air, combustion-efficiency |
| Steam Distribution Loss | steam-distribution |
| High Stack Loss | stack-loss |
| Improper Blowdown | blowdown-optimization |

---

## Cause Type Taxonomy

| Type | Description |
| --- | --- |
| Primary | Most probable root cause |
| Secondary | Contributing cause |
| Instrumentation Failure | Sensor/analyzer error |
| Operator Error | Procedure deviation |
| Maintenance Issue | Deferred PM |
| Process Change | Load/fuel/water change |
| Environmental Effect | Ambient/humidity |
| OEM Issue | Equipment defect |

---

## Root Cause → Recommendation Mapping

| Problem Type | Recommendation Group |
| --- | --- |
| fuel | combustion-fuel |
| efficiency | efficiency |
| water-chemistry | water-treatment |
| steam | steam-system |

Full export: [Root-Cause.csv](./Root-Cause.csv) — 40 entries
