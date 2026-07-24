# Volume 04 — Engineering Cause–Effect Library

**Standard:** EKS-1.0 · **Export:** [Cause-Effect.csv](./Cause-Effect.csv) — **50 chains**

---

## Chain 1 — High O₂ → Business Cost

```
High O₂
  ↓ KN-CE-001
High Excess Air
  ↓ KN-CE-002
Stack Heat Loss
  ↓ KN-CE-003
Fuel Increase
  ↓ KN-CE-004
Efficiency Loss
  ↓ KN-CE-005
Business Cost
```

**Formulas:** FMT-DSC-CMB-007 → FMT-HTL-001 → FMT-ENR-005  
**Knowledge:** KB-CMB-001, KB-HT-003, KB-ISO-001

---

## Chain 2 — High Conductivity → Cost

```
High Conductivity
  ↓ KN-CE-006
High Blowdown
  ↓ KN-CE-007
Energy Loss
  ↓ KN-CE-008
Fuel Consumption
  ↓ KN-CE-009
Cost
```

**Formulas:** FMT-WTR-001 → FMT-WTR-002 → FMT-HTL-002  
**Knowledge:** KB-WTR-001, KB-WTR-002

---

## Chain 3 — Scaling → Efficiency Reduction

```
Scaling
  ↓ KN-CE-010
Heat Transfer Reduction
  ↓ KN-CE-011
High Stack Temperature
  ↓ KN-CE-012
Fuel Increase
```

**Reasoning graph:** `chain-hardness-business-loss` (implemented)  
**Knowledge:** KB-BLR-001, KB-HT-002

---

## Chain 4 — Gas Totalizer → Executive KPI (Plant A)

```
GAS.METER.TOTALIZER.VB (operator patrol)
  ↓ KN-CE-013
Gas Usage (FMT-GAS-001)
  ↓ KN-CE-014
Fuel Energy (FMT-GAS-007)
  ↓ KN-CE-015
Boiler Efficiency (FMT-BLR-001)
  ↓ KN-GRAPH-005
Executive KPI
```

**Plant A knowledge:** KN-KB-PA-GAS-001 through KN-KB-PA-GAS-010

---

## Chain 5 — Condensate → Fuel Increase

```
Low Condensate Return
  ↓ KN-CE-016
Low Feedwater Temperature
  ↓ KN-CE-017
Economizer Loss
  ↓ KN-CE-018
Fuel Increase
```

**Reasoning graph:** `chain-condensate-production-cost` (implemented)  
**Knowledge:** KB-STM-003, KB-HT-001

---

## Implemented vs Documented

| Chain | Coded in reasoning-graph | Documented in EKS |
| --- | --- | --- |
| Hardness → Business Loss | Yes | Yes (CE-010..012) |
| Condensate → Production Cost | Yes | Yes (CE-016..018) |
| O₂ → Business Cost | Partial | Yes (CE-001..005) |
| Gas → Executive KPI | Yes (gas evidence) | Yes (CE-013..015) |

---

## Safety Cause–Effect Chains

| Chain | Knowledge |
| --- | --- |
| Low Water → Safety Trip | KN-CE-026, KB-SAF-002 |
| Flame Failure → Shutdown | KN-CE-027, KB-SAF-001 |
| Gas Leak → Safety Hazard | KN-CE-028, NFPA 54 |

Full export: [Cause-Effect.csv](./Cause-Effect.csv)
