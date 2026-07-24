# Volume 06 — Evidence Engine

**Standard:** EAS-1.0 · **Export:** [AI_EVIDENCE_CHAIN.csv](./AI_EVIDENCE_CHAIN.csv)

---

## Evidence Hierarchy

Evidence is ranked by reliability. Higher-tier evidence dominates lower-tier in conclusion formation.

| Rank | Source | Tier | Example |
| ---: | --- | --- | --- |
| 1 | **Sensor (SCADA/PLC)** | HIGH | BLR-001.O2, BLR-001.STACK.TEMP |
| 2 | **Operator Reading** | HIGH | GAS.METER.TOTALIZER.VB (patrol checkpoint 9) |
| 3 | **Laboratory** | HIGH | SFT.HARDNESS |
| 4 | **Calculated Variable** | MEDIUM | BLR.EFF.GROSS (FMT-BLR-001) |
| 5 | **Virtual Instrument** | LOW–MEDIUM | VI-DRAFT-PRESS, VI-ECON-DT |
| 6 | **Knowledge Reference** | HIGH (context) | KN-KB-CMB-001 |
| 7 | **External Standard** | HIGH (authority) | ASME PTC 4 |
| 8 | **Estimated** | LOW | VI-MAIN-WATER (make-up balance) |

---

## Evidence Chain Builder

Source: `shared/explainability/evidence-chain.ts`

Merges evidence from three intelligence sources:

```
rootCauseReasoning.supportingEvidence[]
rootCauseReasoning.contradictingEvidence[]
crossDisciplineCorrelation.findings[]
boilerHealth.disciplineScores[] (score < 75 = supporting; ≥ 85 = contradicting)
```

Output: `{ supporting: EvidenceChainItem[], contradicting: EvidenceChainItem[] }`

Each item carries: id, type, label, value, supports (boolean), source, chainOrder.

---

## Gas Measurement Evidence Chain

Source: `engineering-gas-measurement/evidence/gas-evidence-chain.ts`

Plant A authoritative fuel evidence chain:

```
Step 1: GAS.METER.TOTALIZER.VB (operator patrol — measured)
  ↓
Step 2: GAS.VB.NM3 (volume conversion — calculated, AGA8-G2)
  ↓
Step 3: GAS.USAGE.NM3H (average flow — calculated)
  ↓
Step 4: GAS.SFC (specific fuel consumption — calculated, FMT-GAS-001)
  ↓
Executive KPI: Fuel Cost
```

**Confidence rule CONF-021:** Gas evidence chain complete → confidence 88%.

---

## Evidence Objects (20)

| ID | Label | Source | Type |
| --- | --- | --- | --- |
| EVC-001 | Gas Totalizer Patrol | operator | Measured |
| EVC-002 | Stack Temperature SCADA | scada | Measured |
| EVC-003 | O2 Analyzer | scada | Measured |
| EVC-004 | Hardness Lab Test | laboratory | Measured |
| EVC-005 | Boiler Efficiency Calc | calculated | Calculated |
| EVC-009 | Rule BLR-EFF-LOW | rule | Expert Rule |
| EVC-011 | Cross-Discipline Correlation | correlation | Derived |
| EVC-012 | Root Cause Hypothesis | reasoning | Derived |
| EVC-013 | Knowledge KN-KB-CMB-001 | knowledge | Knowledge |
| EVC-014 | ASME PTC 4 Reference | external | External Standard |

Full export: [AI_EVIDENCE_CHAIN.csv](./AI_EVIDENCE_CHAIN.csv)

---

## Evidence-First Rule

No AI conclusion may be formed without at least one supporting evidence item. If all required evidence is missing, the conclusion status is **Unknown** — never fabricated.

Required evidence is defined per root cause rule in [AI_ROOT_CAUSE_REGISTRY.csv](./AI_ROOT_CAUSE_REGISTRY.csv).
